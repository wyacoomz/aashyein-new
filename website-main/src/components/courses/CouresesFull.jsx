import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Card, Button, Spinner, Alert } from "react-bootstrap";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import axios from "axios";
import DOMPurify from "dompurify";
import dayjs from "dayjs";
import { Layout } from "../../layouts/Layout";
import { SliderCard } from "../../common/SliderCard";
import OtherCoursesSlider from "../../pages/course/OtherCourses";
import SEO from "../../common/Seo";

const CouresesFull = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const handleCourseClick = (courseId) => {
    navigate(`/enroll/${courseId}`);
  };

  useEffect(() => {
    const fetchCourseData = async () => {
      if (!slug) return;
      try {
        setLoading(true);
        setError(null);

        const courseResponse = await axios.get(
          `https://backend.aashayeinjudiciary.com/api/course/slug/${slug}`
        );
        if (!courseResponse.data) {
          throw new Error("Course not found");
        }
        setCourse(courseResponse.data);
      } catch (err) {
        console.error("Failed to fetch course:", err);
        setError("Failed to load course details");
      } finally {
        setLoading(false);
      }
    };

    fetchCourseData();
  }, [slug]);

  const sanitize = (dirty) => {
    return DOMPurify.sanitize(dirty, {
      ALLOWED_TAGS: [
        "p", "strong", "em", "ul", "ol", "li", "br", "h1", "h2", "h3", "h4", "h5", "h6",
        "table", "thead", "tbody", "tr", "th", "td",
      ],
      ALLOWED_ATTR: ["style", "class", "border", "cellpadding", "cellspacing"],
    });
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Enroll anytime";
    return dayjs(dateString).format("MMMM D, YYYY");
  };

  if (loading) {
    return (
      <Container className='d-flex justify-content-center align-items-center' style={{ minHeight: "50vh" }}>
        <Spinner animation='border' variant='primary' />
        <span className='ms-3'>Loading course details...</span>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className='my-5'>
        <Alert variant='danger' className='text-center'>
          <h4>Error Loading Course</h4>
          <p>{error}</p>
        </Alert>
      </Container>
    );
  }

  if (!course) {
    return (
      <Container className='my-5'>
        <Alert variant='warning' className='text-center'>
          <h4>Course Not Found</h4>
        </Alert>
      </Container>
    );
  }

  return (
    <>
      <SEO
        title={course.metaTitle}
        description={course.metaDescription}
        keywords={course.metaKeywords}
        canonical={course.metaCanonical}
      />
      <div className='col-md-12'>
        <div className='td_height_112 td_height_lg_60' />
        <SliderCard />
      </div>
      <Layout header={9} footer={1}>
        <Container className='my-5'>
          <Card className='mb-5 shadow rounded-4 border-0'>
            <Card.Header
              style={{ backgroundColor: "#BE191D" }}
              className=' text-white d-flex justify-content-between align-items-center rounded-top-4 px-4 py-3'
            >
              <h2 className='mb-0 fs-4 text-white'>
                {course.Coursename || "Course Title"}
                <span className='ms-2'>
                  - {course?.subsubCategory?.name || "Self-paced"}
                </span>
              </h2>
            </Card.Header>
            <Card.Body className='px-0 py-0'>
              <div className='row g-0'>
                <div className='col-md-7 p-4'>
                  <div className='ratio ratio-16x9 rounded-3 overflow-hidden shadow-sm bg-dark'>
                    {course.URL ? (
                      <iframe src={course.URL} title={`${course.Coursename} preview`} allowFullScreen className='border-0'></iframe>
                    ) : (
                      <div className='d-flex justify-content-center align-items-center h-100 text-white'>
                        <img className=" h-full w-full" src={course.images} alt="" />
                      </div>
                    )}
                  </div>
                  <div className='mt-4'>
                    <h4>Course Description</h4>
                    <div
                      dangerouslySetInnerHTML={{
                        __html: sanitize(course.CourseDescription || "No description available."),
                      }}
                      className="table-responsive"
                    />
                  </div>
                </div>
                <div className='col-md-5 p-4 border-start'>
                  <div>
                    <h4 className='mb-3 text-secondary d-flex align-items-center gap-2'>
                      <span>🔹</span> Course Details
                    </h4>
                    <div className='bg-light p-3 rounded-3 mb-4'>
                      <div className='mb-2'>
                        <strong>💰 Price:</strong>
                        <span className='text-success fw-bold ms-2'>
                          {course.Price ? `₹${course.Price}` : "Free"}
                        </span>
                      </div>
                      <div className='mb-2'>
                        <strong>⏳ Duration:</strong>
                        <span className='ms-2'>{course.Durations || "Self-paced"}</span>
                      </div>
                      <div className='mb-2'>
                        <strong>👨‍🏫 Instructor:</strong>
                        <span className='ms-2'>{course.InstructorCourse || "Expert Team"}</span>
                      </div>
                      <div className='mb-2'>
                        <strong>📅 Start Date:</strong>
                        <span className='ms-2'>{formatDate(course.LastDate)}</span>
                      </div>
                    </div>
                    <div className='d-flex gap-2'>
                      <Button variant='primary' size='lg' className='th-btn td_btn_in td_white_color td_accent_bg py-2 mb-2 border-0 rounded w-100 fw-semibold' onClick={() => handleCourseClick(course._id)}>
                        🚀 Enroll Now
                      </Button>
                      {course.payNow && (
                        <Button variant='primary' size='lg' className='th-btn td_btn_in td_white_color td_accent_bg py-2 mb-2 border-0 rounded w-100 fw-semibold' onClick={() => window.open(course.payNow, "_blank")}>
                          🚀 Pay Now
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Container>
        <div className='col-md-12'>
          <OtherCoursesSlider />
        </div>
      </Layout>
    </>
  );
};
export default CouresesFull;