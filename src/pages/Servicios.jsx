import{Box,Button,Card,colors,Container,Typography} from '@mui/material';
import HorizontalRuleIcon from '@mui/icons-material/HorizontalRule';
import ComputerIcon from '@mui/icons-material/Computer';
import PaletteIcon from '@mui/icons-material/Palette';
import { BsNut } from "react-icons/bs";
import CodeIcon from '@mui/icons-material/Code';


function Servicios() {
  return (

    <Box sx={{
      minHeight:"120px",
      display:"flex",
      alignItems:"center",
      backgroundColor:"#f7f7f7ff",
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
          <Typography variant='h4' sx={{

            color:"#000",
            fontWeight:"bold"

          }}>
            <HorizontalRuleIcon sx={{
              color:"#90d5ff",
              fontSize:40
            }}/>
            Servicios
          </Typography>
          <Typography  variant="subtitle2" 
          sx={{
            color:"#000",
            fontWeight:"light",
            ml:4 
          }}>
            Que puedo ofrecer?
          </Typography>



          <Box sx={{
            display:"flex",
            flexDirection:"row",
            alignItems:"center",
            gap:3,
            width:"100%"
          }}>
            <Card sx={{
              width:"20%",
              py:2,
              borderRadius:3
            }}>

              <Box sx={{
                display:"flex",
                flexDirection:"column",
                alignItems:"center"
              }}>
                <ComputerIcon sx={{
                  fontSize:49,
                  color:"#90d5ff"
                }}/>
                <Typography variant='h5' sx={{
                  color:"#000",
                  fontWeight:"bold"

                }}> Desarrollo web
                </Typography>
                <Typography sx={{
                  color:"#000",
                  fontWeight:"light",
                  ml:2
                }}>Sitios web modernos<br>
                </br>
                y responsivos
                </Typography>
              </Box>
            </Card>


            <Card sx={{
              width:"20%",
              py:2,
              borderRadius:3
            }}>
              <Box sx={{
              display:"flex",
              flexDirection:"column",
              alignItems:"center"
            }}>
              <PaletteIcon sx={{
                fontSize:49,
                color:"#90d5ff"
              }}/>
              <Typography variant='h5' sx={{
                color:"#000",
                fontWeight:"bold"
              }}>
                Diseño UI/UX
              </Typography>
              <Typography sx={{
                color:"#000",
                fontWeight:"light"
              }}>
                interfaces atractivas y <br></br>
                experencias unicas.

              </Typography>

            </Box>
            </Card>


            <Card sx={{
              width:"20%",
              py:2,
              borderRadius:3
            }}>
              <Box sx={{
                display:"flex",
                flexDirection:"column",
                alignItems:"center"
              }}>
                <BsNut 
                size={49}
                color='#90d5ff'/>
                <Typography  variant="h5"sx={{
                  color:"#000",
                  fontWeight:"bold"
                }}>
                  Mantenimiento 
                </Typography>
                <Typography sx={{
                  color:"#000",
                  fontWeight:"light"
                }}>
                  Soporte y actualizaciones <br></br>
                  para tus proyectos.
                </Typography>

              </Box>
            </Card>
            
            <Card sx={{
              width:"20%",
              py:2,
              borderRadius:3
            }}>
              <Box sx={{
                display:"flex",
                flexDirection:"column",
                alignItems:"center"
              }}>
                <CodeIcon sx={{
                  fontSize:49,
                  color:"#90d5ff"
                }}/>
                <Typography variant='h5' sx={{
                  color:"#000",
                  fontWeight:"bold"
                }}>
                  Consultoria
                </Typography>
                <Typography sx={{
                  color:"#000",
                  fontWeight:"light"
                }}>
                  Asesoria en desarrollo  <br></br>
                  y tecnologias
                </Typography>

              </Box>
            </Card>
          </Box>



        </Box>











      </Container>
    </Box>
    
  )
}

export default Servicios