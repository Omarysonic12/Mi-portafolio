import { Box, Button, Card, Container, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { SiHtml5, SiMysql } from "react-icons/si";
import { FaCss3Alt, FaReact, FaPython, FaGitAlt, FaGithub, FaNodeJs } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";

function TecnologiasKh(){
    return(
        <Box sx={{ 
            py:6 }}>
            <Container maxWidth="lg">

                
                <Box sx={{ 
                    textAlign:"center"
                     }}>
                    <Typography variant="h3" sx={{ 
                        fontWeight:"bold", 
                        fontSize:{xs:"2.2rem", md:"3rem"} }}>
                        Mis Tecnologías
                    </Typography>
                    <Typography>
                        Herramientas con las que construyo mis proyectos
                    </Typography>
                </Box>

               
                <Typography variant="h4" sx={{ 
                    fontWeight:"bold", 
                    textAlign:"center", 
                    mt:6, 
                    mb:3 }}>
                    Frontend
                </Typography>
                <Box sx={{ 
                    display:"flex", 
                    flexWrap:"wrap", 
                    justifyContent:"center", 
                    gap:3 }}>

                    <Card sx={{ 
                        width:{xs:"100%", sm:"45%", md:"31%"}, 
                        borderRadius:3, 
                        p:3, 
                        textAlign:"center" }}>
                        <SiHtml5 size={48} color="#e34f26"/>
                        <Typography variant="h6" sx={{ 
                            fontWeight:"bold" }}>HTML5</Typography>
                        <Typography variant="body2">Estructura de las páginas web.</Typography>
                    </Card>

                    <Card sx={{ 
                        width:{xs:"100%", sm:"45%", md:"31%"}, 
                        borderRadius:3, 
                        p:3, textAlign:"center" }}>
                        <FaCss3Alt size={48} color="#1572b6"/>
                        <Typography variant="h6" sx={{ 
                            fontWeight:"bold" }}>CSS3</Typography>
                        <Typography variant="body2">Estilos y diseño adaptable a celular.</Typography>
                    </Card>

                    <Card sx={{ 
                        width:{xs:"100%", sm:"45%", md:"31%"}, 
                        borderRadius:3, 
                        p:3, 
                        textAlign:"center" }}>
                        <IoLogoJavascript size={48} color="#d4b800"/>
                        <Typography variant="h6" sx={{ 
                            fontWeight:"bold" }}>JavaScript</Typography>
                        <Typography variant="body2">Interacción y lógica en el navegador.</Typography>
                    </Card>

                    <Card sx={{ 
                        width:{xs:"100%", sm:"45%", md:"31%"}, 
                        borderRadius:3, 
                        p:3, 
                        textAlign:"center" }}>
                        <FaReact size={48} color="#149eca"/>
                        <Typography variant="h6" sx={{ 
                            fontWeight:"bold" }}>React</Typography>
                        <Typography variant="body2">Interfaces hechas con componentes.</Typography>
                    </Card>
                </Box>

                
                
                <Typography variant="h4" sx={{ 
                    fontWeight:"bold", 
                    textAlign:"center", 
                    mt:6, 
                    mb:3 }}>
                    Backend y base de datos
                </Typography>
                <Box sx={{ 
                    display:"flex", 
                    flexWrap:"wrap", 
                    justifyContent:"center", 
                    gap:3 }}>

                    <Card sx={{ 
                        width:{xs:"100%", sm:"45%", md:"31%"}, 
                        borderRadius:3, 
                        p:3, 
                        textAlign:"center" }}>
                        <FaPython size={48} color="#3776ab"/>
                        <Typography variant="h6" sx={{ 
                            fontWeight:"bold" }}>Python</Typography>
                        <Typography variant="body2">Programación de la lógica y automatización.</Typography>
                    </Card>

                    <Card sx={{ 
                        width:{xs:"100%", sm:"45%", md:"31%"}, 
                        borderRadius:3, 
                        p:3, 
                        textAlign:"center" }}>
                        <FaNodeJs size={48} color="#3c873a"/>
                        <Typography variant="h6" sx={{ 
                            fontWeight:"bold" }}>Node.js</Typography>
                        <Typography variant="body2">JavaScript del lado del servidor.</Typography>
                    </Card>

                    <Card sx={{ width:{xs:"100%", sm:"45%", md:"31%"}, 
                    borderRadius:3, 
                    p:3, 
                    textAlign:"center" }}>
                        <SiMysql size={48} color="#4479a1"/>
                        <Typography variant="h6" sx={{ 
                            fontWeight:"bold" }}>MySQL</Typography>
                        <Typography variant="body2">Guardar y consultar información.</Typography>
                    </Card>
                </Box>

                
                
                <Typography variant="h4" sx={{ 
                    fontWeight:"bold", 
                    textAlign:"center", 
                    mt:6,
                     mb:3 }}>
                    Herramientas
                </Typography>
                <Box sx={{ 
                    display:"flex", 
                    flexWrap:"wrap", 
                    justifyContent:"center",
                     gap:3 }}>

                    <Card sx={{ 
                        width:{xs:"100%", sm:"45%", md:"31%"}, 
                        borderRadius:3, 
                        p:3, 
                        textAlign:"center" }}>
                        <FaGitAlt size={48} color="#f05032"/>
                        <Typography variant="h6" sx={{ 
                            fontWeight:"bold" }}>Git</Typography>
                        <Typography variant="body2">Control de versiones del código.</Typography>
                    </Card>

                    <Card sx={{ 
                        width:{xs:"100%", sm:"45%", md:"31%"}, 
                        borderRadius:3, 
                        p:3, 
                        textAlign:"center" }}>
                        <FaGithub size={48} color="#181717"/>
                        <Typography variant="h6" sx={{ 
                            fontWeight:"bold" }}>GitHub</Typography>
                        <Typography variant="body2">Publicar y compartir proyectos.</Typography>
                    </Card>
                </Box>

              
              
                <Box sx={{ 
                    mt:8, 
                    textAlign:"center" }}>
                    <Typography variant="h5">¿Quieres ver lo que hago con ellas?</Typography>
                    <Button component={Link} to="/proyectos" variant="outlined" sx={{ mt:2 }}>
                        Ver proyectos
                    </Button>
                </Box>

            </Container>
        </Box>
    )
}

export default TecnologiasKh