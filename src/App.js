import React, { useState } from "react";
import Button from "./components/Button";
import Card from "./components/Card";
import Modal from "./components//Modal";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div style={{ padding: "20px" }}>
      
      <Card
        title="My Card"
        content="This is a card content"
        image="https://rare-gallery.com/thumbnail/84390-sunset-evening-silhouette-nature-hd-4k-5k.jpg"
      />
      
    <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2>Hello Modal</h2>
        <p>This is modal content</p>
      </Modal>
    </div>
  );
}

export default App;
