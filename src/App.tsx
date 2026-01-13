import { useRoutes } from "react-router-dom";
import routesConfig from '@/routesConfig.tsx'
function App() {
    return (
        useRoutes(routesConfig)
    );
}
export default App;