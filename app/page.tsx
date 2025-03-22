import { Box, Typography, Container } from '@mui/material';

export default function Home() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h1" component="h1" gutterBottom>
          Steel Plant ERP
        </Typography>
        <Typography variant="h2" component="h2" gutterBottom>
          AI-Powered Plant Management
        </Typography>
        <Typography variant="body1">
          Welcome to the next generation of steel plant management. Our AI-powered ERP system
          helps you optimize operations, reduce costs, and improve efficiency.
        </Typography>
      </Box>
    </Container>
  );
} 