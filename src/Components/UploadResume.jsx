import axios from 'axios';
import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Table, Card, Spinner } from 'react-bootstrap';
import Swal from 'sweetalert2'; 
import { FaCloudUploadAlt, FaRobot, FaCheckCircle, FaFilePdf, FaFilter } from 'react-icons/fa';
//import Alert from '@mui/material/Alert';
const UploadResume = () => {
  const [loading, setLoading] = useState(false);
  const [topCount, setTopCount] = useState(10); // State for HR choice
  const [jd,setjd]=useState("");
  let[result,setresult]=useState([]);
  let[file,setfile]=useState([]);
  // Simulated Results with PDF links
  let[filteredres,setfilteredres]=useState([]);
  // Filter logic: Sort by match and take the top N
  const filteredResults = [...result]
    .sort((a, b) => b.match - a.match)
    .slice(0, topCount);
  
  const handleProcess = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formdata=new FormData();
    formdata.append("job_description",jd)
    file.forEach((files)=>formdata.append("files",files));
    try{
  
      let response=await axios.post("http://localhost:8081/api/upload",formdata,{
        headers:{
          "Content-Type":"multipart/form-data"
        }
      })
      console.log("hi "+response.data);
      setfilteredres(response.data);
      setresult(response.data);
      //<Alert severity="success">This is a success Alert.</Alert>
      //console.log(result);
      //alert("Data sended to server successfully");
    }catch(error){
      Swal.fire({
                  title: '404 Error',
                  text: 'Wait for the server to connect with You',
                  icon: 'error', // Optional: adds a green checkmark
                  confirmButtonText: 'Cool'
              });
      //alert(error.message+" in post method")
    }
    finally{
      setLoading(false);
    }
    //setTimeout(() => setLoading(false), 1500);
  };
  // if(result!=null){
  //   console.log(result);
  // }
  let handlefilechange=(e)=>{
    // Convert FileList to a standard Array
    const filesfrominput=Array.from(e.target.files);
    setfile(filesfrominput);
  }
  const viewPdf = async (id) => {
    try {
      // 1. Request the blob from Spring Boot
      const response = await axios.get(`http://localhost:8081/api/viewPdf/${id}`, {
        responseType: 'blob', // IMPORTANT: Tells Axios to treat response as binary
      });

      // 2. Create a Blob object from the response data
      const file = new Blob([response.data], { type: 'application/pdf' });

      // 3. Create a temporary URL for the blob
      const fileURL = URL.createObjectURL(file);

      // 4. Open the URL in a new browser tab
      const pdfWindow = window.open();
      if (pdfWindow) {
        pdfWindow.location.href = fileURL;
      } else {
        Swal.fire({
                  title: 'Allow',
                  text: 'Please allow pop-ups to view the PDF',
                  icon: 'warning', // Optional: adds a green checkmark
                  confirmButtonText: 'OK'
              });
        //alert("Please allow pop-ups to view the PDF");
      }

      // Optional: Clean up the URL after a delay to save memory
      //setTimeout(() => URL.revokeObjectURL(fileURL), 10000);

    } catch (error) {
      Swal.fire({
                  title: 'Error',
                  text: 'Error opening PDF',
                  icon: 'error', // Optional: adds a green checkmark
                  confirmButtonText: 'Wait'
              });
      //console.error("Error opening PDF:", error);
      //alert("Could not retrieve the PDF from the server.");
    }
  };
  let handleClick=()=>{
    //setTopCount(e.target.value);
    console.log(topCount);
    const filteredResults = [...result]
    .sort((a, b) => b.match - a.match)
    .slice(0, topCount);
    setfilteredres(filteredResults);
  }
  return (
    <div className="upload-page py-5">
      <Container>
        <Row className="gy-4">
          {/* LEFT SIDE: Input Section */}
          <Col lg={4}>
            <Card className="p-4 shadow-sm border-0 upload-card sticky-top" style={{ top: '100px' }}>
              <h3 className="fw-bold mb-4">Control Panel</h3>
              <Form onSubmit={handleProcess}>
                
                {/* NEW FEATURE: Top Selection Filter */}
                <Form.Group className="mb-4">
                  <Form.Label className="fw-semibold d-flex align-items-center gap-2">
                    <FaFilter className="text-primary" /> Select Top Candidates
                  </Form.Label>
                  <Form.Control type="Number" value={topCount} onChange={(e)=>{setTopCount(e.target.value)}} className='mb-3' placeholder="Top N candidates to Filter" />
                  <Button  className="btn-get-started w-100 py-3 d-flex align-items-center justify-content-center gap-2 mb-3" onClick={()=>{handleClick()}}>
                    <><FaRobot /> FILTER </>
                  </Button>
                  {/* <Form.Select
                    value={topCount}
                    onChange={(e) => setTopCount(Number(e.target.value))}
                    className="custom-input"
                  >
                    <option value={1}>Top 1 Candidates</option>
                    <option value={3}>Top 3 Candidates</option>
                    <option value={5}>Top 5 Candidates</option>
                    <option value={10}>Top 10 Candidates</option>
                    <option value={15}>Top 15 Candidates</option>
                  </Form.Select> */}
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="fw-semibold">Job Description</Form.Label>
                  <Form.Control as="textarea" rows={4} value={jd} onChange={(e)=>setjd(e.target.value)} placeholder="Required skills..." className="custom-input"/>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="fw-semibold">Upload Resumes</Form.Label>
                  <div className="upload-dropzone">
                    <FaCloudUploadAlt size={30} className="text-primary mb-2" />
                    <input type="file" multiple className="file-input" onChange={(e)=>{handlefilechange(e)}}/>
                    <p className="small text-muted mb-0">PDF.. supported</p>
                  </div>
                </Form.Group>

                <Button type="submit"  className="btn-get-started w-100 py-3 d-flex align-items-center justify-content-center gap-2">
                   {loading ? <Spinner size="sm" /> : <><FaRobot /> Analyze Now</>}
                </Button>
              </Form>
            </Card>
          </Col>

          {/* RIGHT SIDE: Results Section */}
          <Col lg={8}>
            <div className="results-section bg-white p-4 rounded-4 shadow-sm">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="fw-bold m-0">Ranked Matches</h4>
                <div className="text-muted small">Showing top {topCount} sorted by AI Score</div>
              </div>

              {loading && result.length==0 ? (
                <div className="text-center py-5"><Spinner animation="grow" variant="primary" /></div>
              ) : (
                <div className="table-responsive">
                  <Table hover className="align-middle custom-table">
                    <thead>
                      <tr>
                        <th>Rank</th>
                        <th>Candidate Name</th>
                        <th>AI Score</th>
                        <th>Resume</th> 
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredres.map((user, index) => (
                        <tr key={user.id}>
                          <td>#{index + 1}</td>
                          <td className="fw-bold">{user.name}</td>
                          <td style={{ width: '150px' }}>
                            <div className="d-flex align-items-center gap-2">
                              <span className="small fw-bold">{user.score}%</span>
                              <div className="progress flex-grow-1" style={{ height: '6px' }}>
                                <div className="progress-bar" style={{ width: `${user.score}%`, backgroundColor: '#38bdf8' }}></div>
                              </div>
                            </div>
                          </td>
                          <td>
                            {/* NEW FEATURE: Link to Resume */}
                            <Button variant="link" className="p-0 text-danger d-flex align-items-center gap-1" onClick={() => {viewPdf(user.id)}}>
                              <FaFilePdf /> <small>View PDF</small>
                            </Button>
                          </td>
                          <td>
                            <span className="status-pill"><FaCheckCircle className="text-success" /> {user.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default UploadResume;