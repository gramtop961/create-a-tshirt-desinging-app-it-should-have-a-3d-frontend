'use client'

import { useRef, useState } from 'react'
import { Text, Html } from '@react-three/drei'
import * as THREE from 'three'
import { DesignElement } from './TShirtDesigner'

interface TShirtModelProps {
  color: string
  designElements: DesignElement[]
  selectedElementId: string | null
  onElementSelect: (id: string | null) => void
  onElementUpdate: (id: string, updates: Partial<DesignElement>) => void
}

function DesignElementComponent({ 
  element, 
  isSelected, 
  onSelect, 
  onUpdate 
}: {
  element: DesignElement
  isSelected: boolean
  onSelect: () => void
  onUpdate: (updates: Partial<DesignElement>) => void
}) {
  const meshRef = useRef<THREE.Group>(null)
  const [isDragging, setIsDragging] = useState(false)

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handlePointerDown = (event: any) => {
    event.stopPropagation()
    setIsDragging(true)
    onSelect()
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handlePointerMove = (event: any) => {
    if (isDragging && meshRef.current) {
      const { x, y } = event.uv || { x: 0.5, y: 0.5 }
      const newX = (x - 0.5) * 2
      const newY = (y - 0.5) * 2
      onUpdate({ position: [newX, newY, element.position[2]] })
    }
  }

  const handlePointerUp = () => {
    setIsDragging(false)
  }

  if (element.type === 'text') {
    return (
      <group
        ref={meshRef}
        position={element.position}
        rotation={element.rotation}
        scale={element.scale}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        <Text
          fontSize={element.fontSize || 0.2}
          color={element.color || '#000000'}
          anchorX="center"
          anchorY="middle"
        >
          {element.content}
        </Text>
        {isSelected && (
          <mesh>
            <boxGeometry args={[1.2, 0.4, 0.01]} />
            <meshBasicMaterial color="blue" transparent opacity={0.2} />
          </mesh>
        )}
      </group>
    )
  }

  if (element.type === 'image') {
    return (
      <group
        ref={meshRef}
        position={element.position}
        rotation={element.rotation}
        scale={element.scale}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        <mesh>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial>
            <Html transform occlude>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={element.content} 
                alt="Design element" 
                style={{ width: '100px', height: '100px', objectFit: 'cover' }}
              />
            </Html>
          </meshBasicMaterial>
        </mesh>
        {isSelected && (
          <mesh>
            <boxGeometry args={[1.2, 1.2, 0.01]} />
            <meshBasicMaterial color="blue" transparent opacity={0.2} />
          </mesh>
        )}
      </group>
    )
  }

  return null
}

export default function TShirtModel({ 
  color, 
  designElements, 
  selectedElementId, 
  onElementSelect, 
  onElementUpdate 
}: TShirtModelProps) {
  const tshirtRef = useRef<THREE.Group>(null)

  // Create a simple t-shirt shape using basic geometries
  return (
    <group ref={tshirtRef}>
      {/* T-shirt body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2, 2.5, 0.1]} />
        <meshLambertMaterial color={color} />
      </mesh>
      
      {/* T-shirt sleeves */}
      <mesh position={[-1.3, 0.8, 0]}>
        <boxGeometry args={[0.6, 1, 0.1]} />
        <meshLambertMaterial color={color} />
      </mesh>
      <mesh position={[1.3, 0.8, 0]}>
        <boxGeometry args={[0.6, 1, 0.1]} />
        <meshLambertMaterial color={color} />
      </mesh>
      
      {/* T-shirt collar */}
      <mesh position={[0, 1.1, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.1, 8]} />
        <meshLambertMaterial color={color} />
      </mesh>

      {/* Design elements */}
      {designElements.map((element) => (
        <DesignElementComponent
          key={element.id}
          element={element}
          isSelected={selectedElementId === element.id}
          onSelect={() => onElementSelect(element.id)}
          onUpdate={(updates) => onElementUpdate(element.id, updates)}
        />
      ))}
    </group>
  )
}