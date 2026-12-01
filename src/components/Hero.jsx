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
                        color:"#7c4dff",
                        fontWeight:"bold",
                        letterSpacing:3
                        
                    }}>Crafting Clean<br></br>
                       code,creating
                       <Typography variant='h4'
                       sx={{
                        color:"#000",
                        fontWeight:"bold",
                        letterSpacing:3

                       }}>Impact 💡
                       </Typography>
                    </Typography>
                </Box>

                <Box sx={{
                    display:"flex",
                    alignItems:"center",
                }}>
                    <Typography variant='subtitle2'
                    sx={{
                        color:"#000",
                        letterSpacing:3,
                        fontWeight:"bold"
                    }}>Full-stack  developer bulding moderm
                    
                    <Typography variant='subtitle2'
                    sx={{
                        color:"#000",
                        fontWeight:"bold"
                    }}>
                        responsive web opps with focus on simplicity<br></br>
                        and performance

                    </Typography>
                    </Typography>
                </Box>
                 <Box component="form" sx={{
                        display:"flex",                  
                        width:"25ch",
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
                        minWidth:80
                        
                        

                        

                    }}>Connect </Button>
                    </Box>
                
            </Container>
        </Box>
    )
}


export default Hero