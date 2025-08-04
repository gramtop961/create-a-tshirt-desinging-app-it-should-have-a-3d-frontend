'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useState } from 'react'
import TShirtModel from './TShirtModel'
import DesignControls from './DesignControls'

export interface DesignElement {
  id: string
  type: 'text' | 'image'
  content: string
  position: [number, number, number]
  rotation: [number, number, number]
  scale: [number, number, number]
  color?: string
  fontSize?: number
}

export default function TShirtDesigner() {
  const [tshirtColor, setTshirtColor] = useState('#ffffff')
  const [designElements, setDesignElements] = useState<DesignElement[]>([])
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null)

  const addTextElement = (text: string) => {
    const newElement: DesignElement = {
      id: Date.now().toString(),
      type: 'text',
      content: text,
      position: [0, 0, 0.01],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      color: '#000000',
      fontSize: 0.2
    }
    setDesignElements([...designElements, newElement])
  }

  const addImageElement = (imageSrc: string) => {
    const newElement: DesignElement = {
      id: Date.now().toString(),
      type: 'image',
      content: imageSrc,
      position: [0, 0, 0.01],
      rotation: [0, 0, 0],
      scale: [0.5, 0.5, 0.5]
    }
    setDesignElements([...designElements, newElement])
  }

  const updateElement = (id: string, updates: Partial<DesignElement>) => {
    setDesignElements(elements =>
      elements.map(element =>
        element.id === id ? { ...element, ...updates } : element
      )
    )
  }

  const deleteElement = (id: string) => {
    setDesignElements(elements => elements.filter(element => element.id !== id))
    setSelectedElementId(null)
  }

  return (
    <div className="w-full h-screen flex">
      <div className="flex-1 bg-gray-100">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <pointLight position={[-10, -10, -5]} intensity={0.5} />
          
          <TShirtModel 
            color={tshirtColor}
            designElements={designElements}
            selectedElementId={selectedElementId}
            onElementSelect={setSelectedElementId}
            onElementUpdate={updateElement}
          />
          
          <OrbitControls 
            enableZoom={true}
            enablePan={true}
            enableRotate={true}
            maxDistance={10}
            minDistance={2}
          />
        </Canvas>
      </div>
      
      <DesignControls
        tshirtColor={tshirtColor}
        onTshirtColorChange={setTshirtColor}
        designElements={designElements}
        selectedElementId={selectedElementId}
        onAddText={addTextElement}
        onAddImage={addImageElement}
        onUpdateElement={updateElement}
        onDeleteElement={deleteElement}
        onSelectElement={setSelectedElementId}
      />
    </div>
  )
}