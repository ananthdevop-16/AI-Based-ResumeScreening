import React from 'react'
//import Paper from '@mui/material/Paper';
import { Link, useNavigate } from 'react-router-dom';
//import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Button from '@mui/material/Button';
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import { Paper, Typography, Box, Container } from '@mui/material';
//import Grid from '@mui/material/Grid2'; // Using Grid2 for modern MUI projects
import Col from 'react-bootstrap/Col';
const Home = () => {
  let navigate=useNavigate();
  let handleGetStarted=()=>{
    navigate("/upload")
  }
  return (
    <div className="home-wrapper">
      <Container className="py-5">
        <Row className="align-items-center min-vh-75">
          {/* Left Side: Large Title */}
          <Col lg={6} md={12} className="mb-4 mb-lg-0">
            <div className="title-section">
              <p className="sub-title ">HireLens SmartMatch</p>
              <h1 className="main-heading">
                A bias-free way to match candidates and jobs
              </h1>
            </div>
          </Col>

          {/* Right Side: Detailed Description */}
          <Col lg={6} md={12}>
            <div className="description-section">
              <p className="description-text">
                HireLens AI will find the best-suited candidates for any given job, 
                and vice versa. These matches are based on the job's requirement, 
                candidate skill sets, and other criteria that you can specify. 
                Once the candidates are shortlisted for a job, you can bulk 
                associate these profiles to the job with ease. SmartMatch is an 
                easy way to filter out just the best candidates from a pile of 
                candidate records!
              </p>
            </div>
          </Col>
        </Row>
      </Container>
      <Container className="mb-5" style={{ maxWidth: '87%' }}> 
        <Paper 
            elevation={10} 
            sx={{
            backdropFilter: 'blur(10px)',
            p: { xs: 4, md: 8 }, 
            textAlign: 'center', 
            backgroundColor: 'rgba(155, 242, 238, 0.8)',
            borderRadius: '24px',
            border: '1px solid rgba(0,0,0,0.05)'
            }}
        >
            <Typography variant="subtitle1" sx={{ textDecoration: 'underline', fontWeight: 600, mb: 2 }}>
            Candidate Engagement
            </Typography>
            
            <Box sx={{ maxWidth: '800px', mx: 'auto' }}>
                <Typography variant="h4" sx={{ fontWeight: 550, mb: 3, fontSize: { xs: '2rem', md: '3.5rem' } }}>
                    A smart assistant to make life easy for you
                </Typography>
                
                <Typography variant="body1" sx={{ fontSize: '1.1rem', color: '#444', lineHeight: 1.7 }}>
                    Our AI Resume Screening system automates candidate evaluation by analyzing resumes using NLP and semantic 
                    matching techniques. By comparing resumes against job descriptions, it generates accurate match scores, skill 
                    alignment insights, and shortlist recommendations. This helps recruiters quickly identify the most suitable 
                    candidates while reducing manual effort and bias.
                </Typography>
            </Box>
        </Paper>
        </Container>
        <center>
            <Button onClick={()=>{handleGetStarted()}} variant="contained" style={{backgroundColor:' #000000ff',color:'white',borderRadius:'8px'}}>
                GET STARTED<MdOutlineKeyboardDoubleArrowRight color="#85f1e6ff" size="2rem"/>
            </Button>
        </center>
    </div>
  );
}

export default Home