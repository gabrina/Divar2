import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Router from "./router/router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import defaultOptions from "./configs/reactQuery";
function App() {
  
  const client = new QueryClient(defaultOptions);

  return (
    <QueryClientProvider client={client}>
      <BrowserRouter>
        <Router />
        <ToastContainer position="bottom-right" />
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
