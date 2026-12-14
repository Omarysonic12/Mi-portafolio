import{Box,Button,Card,colors,Container,Typography} from '@mui/material';
import HorizontalRuleIcon from '@mui/icons-material/HorizontalRule';
import HtmlIcon from '@mui/icons-material/Html';
import { SiHtml5 } from "react-icons/si";
import { FaCss3Alt } from "react-icons/fa";
import CssIcon from '@mui/icons-material/Css';
import { IoLogoJavascript } from "react-icons/io5";
import JavascriptIcon from '@mui/icons-material/Javascript';
import { FaReact } from "react-icons/fa";
import { FaPython } from "react-icons/fa";
import { IoLogoGithub } from "react-icons/io5";
import { SiMysql } from "react-icons/si";


function Tecnologias(){
    return(
        <Box sx={{
            minHeight:"120px",
            display:"flex",
            alignItems:"center",
            backgroundColor:"#f7f7f7",
            py:"10px"
        }}>
            <Container maxWidth="lg" sx={{
                display:"flex",
                alignItems:"center",
                gap:6
            }}>
            <Box sx={{
                display:"flex",
                flexDirection:"column",
                alignItems:"center",
                width:"100%"
            }}>
                <Typography variant='h4'sx={{
                    color:"#000",
                    fontWeight:"bold"
                }}>
                    <HorizontalRuleIcon sx={{
                        color:"#90d5ff",
                        fontSize:40
                    }}/>Tecnologias
                </Typography>
                <Typography variant='subtitle2' sx={{
                color:"#000",
                fontWeight:"light",
                ml:4

            }}> Herramientas con las que trabajo</Typography>


            <Box sx={{
                display:"flex",
                flexDirection:"row",
                alignItems:"center",
                gap:3,
                width:"100%"
            }}>
                <Card 
                sx={{
                width:"12%",
                py:2,
                borderRadius:3
            }}> 
              <Box sx={{
                display:"flex",
                flexDirection:"column",
                alignItems:"center"
              }}>
               <SiHtml5 
               size={48}
               color='#e34f26'/>

               <HtmlIcon sx={{
                fontSize:40,
                fontWeight:"#0000",

                
               }}/>
               </Box>
                  

                </Card>  

                <Card sx={{
                    width:"12%",
                    py:2,
                    borderRadius:3
                }}>

                    <Box sx={{
                        display:"flex",
                        flexDirection:"column",
                        alignItems:"center"
                    }}>
                    <FaCss3Alt
                    size={48}
                    color="#090273"/>

                    <CssIcon sx={{
                        fontSize:40,
                        fontWeight:"#000",
                        
                    }}/>
                    </Box>


                    </Card>  

                      <Card sx={{
                            width:"12%",
                            py:2,
                            borderRadius:3
                        }}>
                       
                    
                      <Box sx={{
                       display:"flex",
                       flexDirection:"column",
                       alignItems:"center",
                    }}>
                         <IoLogoJavascript
                            size={48}
                            color='#ffff00'/>
                            
                            <JavascriptIcon sx={{
                                fontSize:40,
                                fontWeight:"#000"
                            }}/>
                    </Box>
                           
                        
                    </Card>

                    <Card sx={{
                        width:"12%",
                        py:2,
                        borderRadius:3
                    }}>
                        <Box sx={{
                            display:"flex",
                            flexDirection:"column",
                            alignItems:"center"
                        }}>
                            <FaReact 
                            size={48}
                            color='#90d5ff'/>
                            <Typography sx={{
                                color:"#000",
                                fontWeight:"bold"
                            }}>
                                React
                            </Typography>

                        </Box>
                    </Card>

                    <Card sx={{
                        width:"12%",
                        py:2,
                        borderRadius:3
                    }}>
                        <Box sx={{
                         display:"flex",
                         flexDirection:"column",
                         alignItems:"center"
                        }}>
                            <FaPython 
                            size={48}
                            color=' #090273'/>

                            <Typography sx={{
                                color:"#000",
                                fontWeight:"bold"
                            }}>Python</Typography>

                        </Box>
                    </Card>

                    <Card sx={{
                        width:"12%",
                        py:2,
                        borderRadius:3
                    }}>
                        <Box sx={{
                            display:"flex",
                            flexDirection:"column",
                            alignItems:"center"
                        }}>

                            <IoLogoGithub 
                            size={48}
                            color='#e34f26'/>
                            <Typography sx={{
                                color:"#000",
                                fontWeight:"bold"
                            }}>Git</Typography>

                        </Box>
                    </Card>

                    <Card sx={{
                        width:"12%",
                        py:2,
                        borderRadius:3
                    }}>
                        <Box sx={{
                            display:"flex",
                            flexDirection:"column",
                            alignItems:"center"
                        }}>
                            <SiMysql 
                            size={48}
                            color='#90d5ff'/>
                            
                            <Typography sx={{
                                color:"#000",
                                fontWeight:"bold"

                            }}>Mysql</Typography>

                        </Box>
                    </Card>




            </Box>



            </Box>
 

           








            </Container>
        </Box>

    )

}

export default Tecnologias

