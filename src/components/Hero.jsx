import{Box,Button,colors,Container,Typography} from '@mui/material';
import TextField from '@mui/material/TextField';

function Hero(){
    return(

        <Box sx={{
            minHeight:"520PX",
            display:"flex",
            alignItems:"center",
            backgroundColor:"#f7f7ff",
            py:6
        }}>
            <Container maxWidth="lg">
                <Box sx={{
                    display:"flex",
                    alignItems:"center",
                    gap:6
                }}>
                    <Typography variant="h4"
                    sx={{
                        color:"#000",
                        fontWeight:"bold",
                        letterSpacing:3
                        
                    }}>Desarrolla.<br></br>
                       Crea.Inpira
                    </Typography>
                </Box>

                <Box sx={{
                    display:"flex",
                    alignItems:"center",
                }}>
                    <Typography variant='subtitle2'
                    sx={{
                        color:"#000",
                        fontWeight:"bold"
                    }}>Soy un desarrollador apasionado por la tecnologia<br></br>
                    creando soluciones web que hacen la diferencia
                    
                    </Typography>
                </Box>
                 <Box component="form" sx={{
                        display:"flex",                  
                        width:"100%",
                        alignItems:"stretch",
                        height:56,
                        borderRadius:"4px 0 0 4px"
                      

                    }}>
                    <TextField id="outlined-basic" label="Outlined" variant="outlined" />
                    <Button variant='contained' 
                    sx={{
                        backgroundColor:"#7c4dff",
                        textTransform:"none",
                        height:56,
                        borderRadius:"0 4px 4px 0",
                        minWidth:80,
                        width:"15%"
                        
                        

                        

                    }}>Connect </Button>
                    </Box>
                
            </Container>
        </Box>
    )
}


export default Hero