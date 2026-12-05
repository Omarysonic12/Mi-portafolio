import{Box,Button,colors,Container,Typography} from '@mui/material';

function Quiensoy(){
    return(
        <Box sx={{
            minHeight:"520px",
            display:"flex",
            alignItems:"center",
            backgroundColor:"#f7f7f7",
            py:6
        }}>
            <Container maxWidth="lg">
                <Box sx={{
                    display:"flex",
                    alignItems:"center",
                    gap:6
                }}>
                    <Box sx={{
                        display:"flex",
                        alignItems:"center"
                    }}>
                        <Box component="img"
                        src="/img/Yo.jpg"
                        alt='soy yo we'
                        sx={{
                            width:300,
                            height:400,
                            objectFit:"cover"
                            
                        }}></Box>
                    </Box>
                    <Typography variant='h4'
                    sx={{
                        color:"#000",
                        fontWeight:"bold",
                        letterSpacing:3,
                        gap:6,
                        padding:2
                    }}>Quien soy
                    </Typography>
                </Box>

                <Box sx={{
                    display:"flex",
                    alignItems:"center" 
                   
                }}>
                    <Typography variant='subtitle2'
                    sx={{
                        color:"#000",
                        fontWeight:"light"

                    }}>
                        Hola,soy Omar un desarrollador<br></br>
                        independiente que disfruta aprender<br></br>
                        resolver problemas y construir proyectos <br></br>
                        innovadores en la web.
                    </Typography>
                </Box>
            </Container>
        </Box>

    )
}

export default Quiensoy