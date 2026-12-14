import { Box, Button, Card, Typography } from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { Link } from "react-router-dom";

function Proyectos(){
    return(
        <Box sx={{
            backgroundColor:"#f7f7ff",
            py:6,
            px:3,
            display:"flex",
            flexDirection:"column",
            alignItems:"center"
        }}>
            
            <Box sx={{ 
              position:"relative", 
              width:"100%", 
              maxWidth:1150, 
              textAlign:"center" 
              }}>
                <Box sx={{ 
                  display:"flex", 
                  justifyContent:"center", 
                  alignItems:"center", 
                  gap:2 
                  }}>
                    <Box sx={{ 
                      width:40, 
                      height:4, 
                      backgroundColor:"#3b8bf0" 
                      }}/>
                    <Typography variant="h4" sx={{ 
                      color:"#000", 
                      fontWeight:"bold" 
                      }}>
                        Proyectos
                    </Typography>
                </Box>
                <Typography sx={{ 
                  color:"#000" 
                   }}>
                    Algunos trabajos que he realizado
                </Typography>
                <Button component={Link} to="/Proyectos" variant="contained" sx={{
                    position:{ md:"absolute" },
                    right:0,
                    top:10,
                    mt:{ xs:2, md:0 },
                    borderRadius:999,
                    textTransform:"none",
                    fontWeight:"bold",
                    px:3
                }}>
                    Ver mas →
                </Button>
            </Box>

            
            <Box sx={{     
              display:"flex", 
              flexWrap:"wrap", 
              justifyContent:"center", 
              gap:4, 
              mt:4 }}>
                <Card sx={{ 
                  width:360, 
                  maxWidth:"100%", 
                  borderRadius:3 
                  }}>
                    <Box component="img" src="/img/primera.jpeg" alt="Primera"
                        sx={{ 
                          display:"block", 
                          width:"100%", 
                          height:140, 
                          objectFit:"cover"
                           }}/>
                    <Box sx={{ 
                      display:"flex", 
                      justifyContent:"space-between", 
                      alignItems:"center", 
                      p:2 
                      }}>
                        <Box>
                            <Typography sx={{ 
                              fontWeight:"bold"
                               }}>Panel Administrativo</Typography>
                            <Typography variant="body2">Gestión de usuarios y datos.</Typography>
                        </Box>
                        <OpenInNewIcon sx={{ 
                          color:"#3b8bf0" 
                          }}/>
                    </Box>
                </Card>

                <Card sx={{ 
                  width:360, 
                  maxWidth:"100%", 
                  borderRadius:3 
                  }}>
                    <Box component="img" src="/img/segunda.jpeg" alt="segunda"
                        sx={{ 
                          display:"block", 
                          width:"100%", 
                          height:140, 
                          objectFit:"cover" 
                          }}/>
                    <Box sx={{ 
                      display:"flex", 
                      justifyContent:"space-between", 
                      alignItems:"center", 
                      p:2 
                      }}>
                        <Box>
                            <Typography sx={{ 
                              fontWeight:"bold" 
                              }}>Landing Page</Typography>
                            <Typography variant="body2">Sitio web de viajes.</Typography>
                        </Box>
                        <OpenInNewIcon sx={{ 
                          color:"#3b8bf0"

                         }}/>
                    </Box>
                </Card>

                <Card sx={{
                   width:360,
                    maxWidth:"100%", 
                    borderRadius:3
                     }}>
                    <Box component="img" src="/img/tercera.jpeg" alt="tercera"
                        sx={{ 
                          display:"block", 
                          width:"100%", 
                          height:140, 
                          objectFit:"cover"
                           }}/>
                    <Box sx={{ 
                      display:"flex", 
                      justifyContent:"space-between", 
                      alignItems:"center", 
                      p:2 }}>
                        <Box>
                            <Typography sx={{ 
                              fontWeight:"bold" 
                              }}>Tienda en Línea</Typography>
                            <Typography variant="body2">Compra de productos.</Typography>
                        </Box>
                        <OpenInNewIcon sx={{ 
                          color:"#3b8bf0" 
                          }}/>
                    </Box>
                </Card>
            </Box>
        </Box>
    )
}

export default Proyectos