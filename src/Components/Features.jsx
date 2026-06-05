import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Brain, Zap, ShieldCheck, BarChart3, Search, Users } from 'lucide-react';

const Features = () => {
  const featureList = [
    {
      title: "AI Semantic Matching",
      description: "Our NLP engine understands context, not just keywords, matching candidates based on true intent.",
      icon: <Brain size={40} className="text-primary mb-3" />,
    },
    {
      title: "Instant Scoring",
      description: "Get real-time rankings with an AI score based on skills, experience, and job description relevance.",
      icon: <Zap size={40} className="text-warning mb-3" />,
    },
    {
      title: "Skill Extraction",
      description: "Automatically identifies and validates technical and soft skills from messy PDF structures.",
      icon: <Search size={40} className="text-success mb-3" />,
    },
    {
      title: "Experience Analysis",
      description: "Calculates years of relevant experience and career progression to find senior-level talent.",
      icon: <BarChart3 size={40} className="text-info mb-3" />,
    },
    {
      title: "Bias-Free Screening",
      description: "Ensure diversity by focusing purely on merit, skills, and data-driven metrics.",
      icon: <ShieldCheck size={40} className="text-danger mb-3" />,
    },
    {
      title: "Bulk Processing",
      description: "Upload hundreds of resumes simultaneously and get a sorted shortlist in seconds.",
      icon: <Users size={40} className="text-secondary mb-3" />,
    }
  ];

  return (
    <div style={{ padding: '80px 0', backgroundColor: '#f8f9fa' }}>
      <Container>
        {/* Header Section */}
        <Row className="justify-content-center text-center mb-5">
          <Col lg={8}>
            <h2 className="fw-bold mb-3">Powerful AI Features</h2>
            <p className="text-muted">
              Streamline your hiring workflow with our advanced machine learning models 
              designed to find the perfect candidate in a fraction of the time.
            </p>
          </Col>
        </Row>

        {/* Features Grid */}
        <Row>
          {featureList.map((feature, index) => (
            <Col key={index} lg={4} md={6} className="mb-4">
              <Card className="h-100 border-0 shadow-sm hover-shadow transition-all" 
                    style={{ borderRadius: '15px', overflow: 'hidden' }}>
                <Card.Body className="p-4 text-center">
                  <div className="d-flex justify-content-center">
                    {feature.icon}
                  </div>
                  <Card.Title className="fw-bold mb-3">{feature.title}</Card.Title>
                  <Card.Text className="text-muted">
                    {feature.description}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Features;