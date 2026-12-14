import { Box, IconButton, Typography } from "@mui/material";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { FaGithub, FaLinkedinIn, FaYoutube, FaXTwitter } from "react-icons/fa6";

function Footer(){
    return(
        <Box component="footer" sx={{
            backgroundColor:"#0b1630",
            color:"#fff",
            borderRadius:"60px 60px 0 0",
            px:4,
            py:5,
            display:"flex",
            flexDirection:{xs:"column", md:"row"},
            justifyContent:"space-around",
            alignItems:"center",
            gap:3
        }}>
            {/* Logo */}
            <Box sx={{ display:"flex", alignItems:"center", gap:2 }}>
                <Typography sx={{ color:"#3b8bf0", fontSize:60, fontWeight:"bold", lineHeight:1 }}>
                    G
                </Typography>
                <Box>
                    <Typography variant="h6" sx={{ fontWeight:"bold" }}>
                        Gingka<Box component="span" sx={{ color:"#3b8bf0" }}>Dev</Box>
                    </Typography>
                    <Typography variant="body2">
                        Código que da vida a tus ideas.
                    </Typography>
                </Box>
            </Box>

            {/* Redes */}
            <Box sx={{
                display:"flex",
                gap:4,
                px:{md:8},
                borderLeft:{md:"1px solid #5a6482"},
                borderRight:{md:"1px solid #5a6482"}
            }}>
                <FaGithub size={28}/>
                <FaLinkedinIn size={28}/>
                <FaYoutube size={28}/>
                <FaXTwitter size={28}/>
            </Box>

            <Typography variant="body2">
                © 2026 GingkaDev. Todos los derechos reservados.
            </Typography>

            {/* Botón para subir */}
            <IconButton
                aria-label="Volver arriba"
                onClick={() => window.scrollTo({ top:0, behavior:"smooth" })}
                sx={{ backgroundColor:"#3b8bf0", color:"#fff", "&:hover":{ backgroundColor:"#2f74cc" } }}
            >
                <KeyboardArrowUpIcon/>
            </IconButton>
        </Box>
    )
}

export default Footer