import React from "react";
import { Button } from "./components/ui/button";
const App = () => {
  const numero = 10;
  return (
    <div className="h-screen bg-orange-500 p-8 flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold text-white">¡Hola Tailwind CSS!</h1>
      <p className="mt-4 text-white">
        Tailwind CSS es increíblemente poderoso. ¡No puedo esperar para seguir
        explorándolo!
      </p>
      <Button className="" size="lg">
        Hola {numero}
      </Button>
    </div>
  );
};

export default App;
