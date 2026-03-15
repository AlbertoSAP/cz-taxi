import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  Stack,
} from "@mui/material";
import BoltIcon from "@mui/icons-material/Bolt";
import SecurityIcon from "@mui/icons-material/Security";
import PaidIcon from "@mui/icons-material/Paid";
import { useNavigate } from "react-router-dom";

const PublicDashboard = () => {
  const navigate = useNavigate();

  return (
    <Box>
      {/* NAVBAR */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          backdropFilter: "blur(12px)",
          background: "rgba(15,15,20,0.6)",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <Toolbar>
          <Typography sx={{ flexGrow: 1, fontWeight: 700 }}>RideX</Typography>

          <Button color="inherit" onClick={() => navigate("/login")}>
            Login
          </Button>

          <Button
            variant="contained"
            sx={{
              ml: 2,
              background: "linear-gradient(45deg, #7C4DFF 30%, #00E5FF 90%)",
            }}
            onClick={() => navigate("/register")}
          >
            Get Started
          </Button>
        </Toolbar>
      </AppBar>

      {/* HERO */}
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          background:
            "radial-gradient(circle at 20% 30%, rgba(124,77,255,0.25), transparent 40%), radial-gradient(circle at 80% 70%, rgba(0,229,255,0.2), transparent 40%)",
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h2" sx={{ mb: 3 }}>
                The Future of
                <br />
                Smart Mobility
              </Typography>

              <Typography variant="h6" sx={{ opacity: 0.7, mb: 4 }}>
                Connect passengers and drivers in a seamless, secure, and
                intelligent platform.
              </Typography>

              <Stack direction="row" spacing={3}>
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    px: 4,
                    background:
                      "linear-gradient(45deg, #7C4DFF 30%, #00E5FF 90%)",
                  }}
                  onClick={() => navigate("/login")}
                >
                  Start Riding
                </Button>

                <Button
                  variant="outlined"
                  size="large"
                  sx={{
                    px: 4,
                    borderColor: "primary.main",
                  }}
                  onClick={() => navigate("/register")}
                >
                  Drive & Earn
                </Button>
              </Stack>
            </Grid>

            {/* Glass Card */}
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  height: 400,
                  borderRadius: 6,
                  background: "rgba(255,255,255,0.05)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  boxShadow: "0 30px 60px rgba(0,0,0,0.6)",
                }}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* FEATURES */}
      <Container maxWidth="lg" sx={{ py: 14 }}>
        <Typography variant="h4" align="center" sx={{ mb: 8 }}>
          Why RideX?
        </Typography>

        <Grid container spacing={4}>
          {[
            {
              icon: <BoltIcon fontSize="large" />,
              title: "Instant Matching",
              desc: "AI-powered ride matching system.",
            },
            {
              icon: <SecurityIcon fontSize="large" />,
              title: "Enterprise Security",
              desc: "Encrypted & protected transactions.",
            },
            {
              icon: <PaidIcon fontSize="large" />,
              title: "High Earnings",
              desc: "Flexible income opportunities.",
            },
          ].map((feature, i) => (
            <Grid item xs={12} md={4} key={i}>
              <Card
                sx={{
                  p: 4,
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.05)",
                  backdropFilter: "blur(8px)",
                  transition: "0.4s",
                  "&:hover": {
                    transform: "translateY(-10px)",
                    boxShadow: "0 20px 40px rgba(124,77,255,0.3)",
                  },
                }}
              >
                <CardContent>
                  {feature.icon}
                  <Typography variant="h6" sx={{ mt: 3 }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.7, mt: 1 }}>
                    {feature.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* FOOTER */}
      <Box
        sx={{
          py: 6,
          textAlign: "center",
          borderTop: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <Typography variant="body2" sx={{ opacity: 0.5 }}>
          © {new Date().getFullYear()} RideX. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
};

export default PublicDashboard;
