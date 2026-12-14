import { Box, Button, Card, Chip, Container, Typography } from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import CodeIcon from "@mui/icons-material/Code";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import BrushIcon from "@mui/icons-material/Brush";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";

function Proyectos(){
    return(
        <Box sx={{ 
            py:6 
            }}>
            <Container maxWidth="lg">

                
                <Box sx={{ 
                    textAlign:"center",
                     mb:5 
                     }}>
                    <Typography variant="h3" sx={{ 
                        fontWeight:"bold", 
                        fontSize:{xs:"2.2rem", md:"3rem"} }}>
                        Mis Proyectos
                    </Typography>
                    <Typography>
                        Ideas que convertí en páginas y aplicaciones web
                    </Typography>
                </Box>

                
                <Box sx={{ 
                    display:"flex", 
                    flexWrap:"wrap", 
                    justifyContent:"center", 
                    gap:3 
                    }}>

              
                <Card sx={{ 
                    width:{xs:"100%", sm:"45%", md:"31%"},
                     borderRadius:3 
                     }}>
                    <Box component="img" src="/img/primera.jpeg" alt="Panel Administrativo"
                        sx={{ 
                            display:"block", 
                            width:"100%", 
                            height:170, 
                            objectFit:"cover" 
                            }}/>
                    <Box sx={{ 
                        p:2 
                        }}>
                        <Typography variant="h6" sx={{ 
                            fontWeight:"bold" 
                            }}>
                            Panel Administrativo
                        </Typography>
                        <Typography variant="body2" sx={{ 
                            minHeight:40 }}>
                            Gestión de usuarios, datos y reportes en un solo lugar.
                        </Typography>
                        <Box sx={{ 
                            display:"flex", 
                            gap:1, 
                            my:2 
                            }}>
                            <Chip label="React" size="small"/>
                            <Chip label="MySQL" size="small"/>
                        </Box>
                        <Box sx={{ 
                            display:"flex", 
                            gap:1 
                            }}>
                            <Button variant="contained" startIcon={<OpenInNewIcon/>}>
                                Ver demo
                            </Button>
                            <Button variant="outlined" startIcon={<CodeIcon/>}
                                sx={{ textTransform:"none" }}>
                                Código
                            </Button>
                        </Box>
                    </Box>
                </Card>

             
                <Card sx={{ 
                    width:{xs:"100%", sm:"45%", md:"31%"}, 
                    borderRadius:3 }}>
                    <Box component="img" src="/img/segunda.jpeg" alt="Landing Page de Viajes"
                        sx={{ 
                            display:"block", 
                            width:"100%",
                             height:170, 
                             objectFit:"cover" 
                             }}/>
                    <Box sx={{ 
                        p:2 }}>
                        <Typography variant="h6" sx={{ 
                            fontWeight:"bold" }}>
                            Landing Page de Viajes
                        </Typography>
                        <Typography variant="body2" sx={{ 
                            minHeight:40 }}>
                            Sitio para descubrir destinos y apartar tu próxima aventura.
                        </Typography>
                        <Box sx={{ display:"flex", 
                            gap:1, 
                            my:2 }}>
                            <Chip label="HTML" size="small"/>
                            <Chip label="CSS" size="small"/>
                        </Box>
                        <Box sx={{ 
                            display:"flex",
                             gap:1 }}>
                            <Button variant="contained" startIcon={<OpenInNewIcon/>}>
                                Ver demo
                            </Button>
                            <Button variant="outlined" startIcon={<CodeIcon/>}
                                sx={{ 
                                    textTransform:"none" }}>
                                Código
                            </Button>
                        </Box>
                    </Box>
                </Card>

                
                <Card sx={{ 
                    width:{xs:"100%", sm:"45%", md:"31%"}, 
                    borderRadius:3 }}>
                    <Box component="img" src="/img/tercera.jpeg" alt="Tienda en Línea"
                        sx={{ 
                            display:"block", 
                            width:"100%", 
                            height:170, 
                            objectFit:"cover" }}/>
                    <Box sx={{ 
                        p:2 }}>
                        <Typography variant="h6" sx={{ 
                            fontWeight:"bold" }}>
                            Tienda en Línea
                        </Typography>
                        <Typography variant="body2" sx={{ 
                            minHeight:40 }}>
                            Catálogo de productos con carrito de compras.
                        </Typography>
                        <Box sx={{ 
                            display:"flex", 
                            gap:1, 
                            my:2 }}>
                            <Chip label="React" size="small"/>
                            <Chip label="JavaScript" size="small"/>
                        </Box>
                        <Box sx={{ 
                            display:"flex", 
                            gap:1 }}>
                            <Button variant="contained" startIcon={<OpenInNewIcon/>}>
                                Ver demo
                            </Button>
                            <Button variant="outlined" startIcon={<CodeIcon/>}
                                sx={{ 
                                    textTransform:"none" }}>
                                Código
                            </Button>
                        </Box>
                    </Box>
                </Card>

              
                <Card sx={{ width:{xs:"100%", sm:"45%", md:"31%"}, 
                borderRadius:3 }}>
                    <Box component="img" src="/img/tareas.jpeg" alt="Lista de Tareas"
                        sx={{ 
                            display:"block", 
                            width:"100%", 
                            height:170, 
                            objectFit:"cover" }}/>
                    <Box sx={{ p:2 }}>
                        <Typography variant="h6" sx={{ 
                            fontWeight:"bold" 
                            }}>
                            Lista de Tareas
                        </Typography>
                        <Typography variant="body2" sx={{ 
                            minHeight:40 
                            }}>
                            Organiza tus pendientes y marca los terminados.
                        </Typography>
                        <Box sx={{ 
                            display:"flex", 
                            gap:1, 
                            my:2 }}>
                            <Chip label="JavaScript" size="small"/>
                            <Chip label="CSS" size="small"/>
                        </Box>
                        <Box sx={{ 
                            display:"flex", 
                            gap:1 }}>
                            <Button variant="contained" startIcon={<OpenInNewIcon/>}>
                                Ver demo
                            </Button>
                            <Button variant="outlined" startIcon={<CodeIcon/>}
                                sx={{ 
                                    textTransform:"none" }}>
                                Código
                            </Button>
                        </Box>
                    </Box>
                </Card>

              
                <Card sx={{ width:{xs:"100%", sm:"45%", md:"31%"}, 
                borderRadius:3 }}>
                    <Box component="img" src="/img/clima.jpeg" alt="App del Clima"
                        sx={{ 
                            display:"block", 
                            width:"100%", 
                            height:170, 
                            objectFit:"cover" }}/>
                    <Box sx={{ 
                        p:2 }}>
                        <Typography variant="h6" sx={{ 
                            fontWeight:"bold" }}>
                            App del Clima
                        </Typography>
                        <Typography variant="body2" sx={{ 
                            minHeight:40 }}>
                            Consulta el clima de cualquier ciudad.
                        </Typography>
                        <Box sx={{ 
                            display:"flex", 
                            gap:1, 
                            my:2 }}>
                            <Chip label="React" size="small"/>
                            <Chip label="API" size="small"/>
                        </Box>
                        <Box sx={{ 
                            display:"flex", 
                            gap:1 }}>
                            <Button variant="contained" startIcon={<OpenInNewIcon/>}>
                                Ver demo
                            </Button>
                            <Button variant="outlined" startIcon={<CodeIcon/>}
                                sx={{ 
                                    textTransform:"none" }}>
                                Código
                            </Button>
                        </Box>
                    </Box>
                </Card>

              
                <Card sx={{ width:{xs:"100%", sm:"45%", md:"31%"}, 
                borderRadius:3 }}>
                    <Box component="img" src="/img/inventario.jpeg" alt="Sistema de Inventario"
                        sx={{ 
                            display:"block", 
                            width:"100%", 
                            height:170, 
                            objectFit:"cover" }}/>
                    <Box sx={{ p:2 }}>
                        <Typography variant="h6" sx={{ 
                            fontWeight:"bold" }}>
                            Sistema de Inventario
                        </Typography>
                        <Typography variant="body2" sx={{ 
                            minHeight:40 }}>
                            Control de entradas, salidas y existencias.
                        </Typography>
                        <Box sx={{ 
                            display:"flex", 
                            gap:1, 
                            my:2 }}>
                            <Chip label="Python" size="small"/>
                            <Chip label="MySQL" size="small"/>
                        </Box>
                        <Box sx={{ 
                            display:"flex",
                             gap:1 }}>
                            <Button variant="contained" startIcon={<OpenInNewIcon/>}>
                                Ver demo
                            </Button>
                            <Button variant="outlined" startIcon={<CodeIcon/>}
                                sx={{ 
                                    textTransform:"none" }}>
                                Código
                            </Button>
                        </Box>
                    </Box>
                </Card>
                </Box>

              
                <Typography variant="h4" sx={{ 
                    fontWeight:"bold", 
                    textAlign:"center", 
                    mt:8, 
                    mb:3 }}>
                    ¿Cómo trabajo?
                </Typography>
                <Box sx={{ 
                    display:"flex", 
                    flexDirection:{xs:"column", md:"row"}, 
                    justifyContent:"center", 
                    gap:3 }}>

                <Card sx={{ 
                    width:{xs:"100%", md:"30%"}, 
                    borderRadius:3, 
                    p:3, 
                    textAlign:"center" }}>
                    <LightbulbIcon sx={{ 
                        fontSize:49 }}/>
                    <Typography variant="h6" sx={{ 
                        fontWeight:"bold" }}>1. Idea</Typography>
                    <Typography variant="body2">Entiendo qué necesitas y planeo la solución.</Typography>
                </Card>

                <Card sx={{ width:{xs:"100%", md:"30%"},
                borderRadius:3, 
                p:3, 
                textAlign:"center" }}>
                    <BrushIcon sx={{ fontSize:49 }}/>
                    <Typography variant="h6" sx={{ 
                        fontWeight:"bold" }}>2. Diseño y código</Typography>
                    <Typography variant="body2">Diseño la interfaz y la programo.</Typography>
                </Card>

                <Card sx={{ 
                    width:{xs:"100%", md:"30%"}, 
                    borderRadius:3, 
                    p:3, 
                    textAlign:"center" }}>
                    <RocketLaunchIcon sx={{ 
                        fontSize:49 }}/>
                    <Typography variant="h6" sx={{ 
                        fontWeight:"bold" }}>3. Entrega</Typography>
                    <Typography variant="body2">Pruebo, ajusto y publico el proyecto.</Typography>
                </Card>
                </Box>

              
                <Box sx={{ mt:8, 
                    textAlign:"center" }}>
                    <Typography variant="h5">¿Trabajamos juntos?</Typography>
                    <Typography>Estoy disponible para nuevos proyectos y colaboraciones.</Typography>
                    <Button variant="outlined" sx={{ 
                        mt:2 }}>Contáctame</Button>
                </Box>

            </Container>
        </Box>
    )
}

export default Proyectos