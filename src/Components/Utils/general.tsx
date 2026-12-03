import Container from "@mui/material/Container";
import CssBaseline from "@mui/material/CssBaseline";
import Header from "./Header/Header";
import Footer from "./Footer/Footer";
import { BACKEND_TO_FRONTEND_CATEGORIES } from "./constants";


export function BuildAppStructure(fn: any, middle: React.JSX.Element): React.JSX.Element {
  return (
    <div>
    <CssBaseline />
    <Container 
      maxWidth={false}
      disableGutters 
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column'
      }}>
      <Header setIdToken={fn} />
      {middle}
      <Footer/>
    </Container>
    </div>
  )
}

export function BackendCategoryToFrontendCategory(category: string): string {
  return BACKEND_TO_FRONTEND_CATEGORIES[category]
}

export function FrontendCategorytoBackendCategory(category: string): string {
  const FRONTEND_TO_BACKEND_CATEGORIES: Record<string, string> = Object.fromEntries(
    Object.entries(BACKEND_TO_FRONTEND_CATEGORIES).map(([key, value]) => [value, key])
  );
  return FRONTEND_TO_BACKEND_CATEGORIES[category]
}
