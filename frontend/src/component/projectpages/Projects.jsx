import React from 'react'
import './project.css'
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
function Projects() {
    return (
        <>
            <div style={{
                
                borderRadius: '16px',
                padding: '52px',
                gap: '52px',
                color: '#fff',
                alignItems: 'center',
                flexWrap: 'wrap'
            }} className='container my-5 mycontain'>
                <div className='text-center'>
                    <h1 className='heading' style={{
                        fontFamily: ' "Playfair Display",serif'
                    }}>My projects</h1>
                </div>
                <div>
                    <Row xs={1} md={3} className="g-4">
                        <Col>
                            <Card className='scard'>
                                <Card.Img variant="top" src="project01.jpg" className='Card-img' />
                                <Card.Body>
                                    <Card.Title className='Card-title'>Todos App</Card.Title>
                                    <Card.Text>
                                    I build todo App using React,Bootstrap,Express,MongoDB for database and Node.js for Fetch data.
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col>
                            <Card className='scard'>
                               <Card.Img variant="top" src="./portfolio1.jpg" className='Card-img' />
                            
                                <Card.Body>
                                    <Card.Title className='Card-title'> Portfolio Page</Card.Title>
                                    <Card.Text>
                                       A modern and responsive personal portfolio designed to showcase my skills, projects, services, and professional journey with smooth animations and an interactive UI.
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                          <Col>
                            <Card className='scard'>
                                <Card.Img variant="top" src="jp.project.jpg" className='Card-img' />
                                <Card.Body>
                                    <Card.Title className='Card-title'> Job Portal</Card.Title>
                                    <Card.Text>
                                  A full-stack job portal with separate recruiter and job seeker roles, featuring authentication, job management, search & filtering, resume upload, and role-based access control.
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col>
                            <Card className='scard'>
                                <Card.Img variant="top" src="exam_system.jpg" className='Card-img' />
                                <Card.Body>
                                    <Card.Title className='Card-title'> Online-quiz</Card.Title>
                                    <Card.Text>
                                 An interactive online test platform with user authentication, timed tests, automatic result generation, leaderboard, and an admin panel for managing tests.
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                        
                    </Row>

                </div>

            </div>
        </>
    )
}

export default Projects