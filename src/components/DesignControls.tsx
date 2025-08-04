'use client'

import { useState } from 'react'
import { DesignElement } from './TShirtDesigner'

interface DesignControlsProps {
  tshirtColor: string
  onTshirtColorChange: (color: string) => void
  designElements: DesignElement[]
  selectedElementId: string | null
  onAddText: (text: string) => void
  onAddImage: (imageSrc: string) => void
  onUpdateElement: (id: string, updates: Partial<DesignElement>) => void
  onDeleteElement: (id: string) => void
  onSelectElement: (id: string | null) => void
}

export default function DesignControls({
  tshirtColor,
  onTshirtColorChange,
  designElements,
  selectedElementId,
  onAddText,
  onAddImage,
  onUpdateElement,
  onDeleteElement,
  onSelectElement
}: DesignControlsProps) {
  const [newText, setNewText] = useState('')

  const selectedElement = designElements.find(el => el.id === selectedElementId)

  const handleAddText = () => {
    if (newText.trim()) {
      onAddText(newText.trim())
      setNewText('')
    }
  }

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const imageSrc = e.target?.result as string
        onAddImage(imageSrc)
      }
      reader.readAsDataURL(file)
    }
  }

  const tshirtColors = [
    { name: 'White', value: '#ffffff' },
    { name: 'Black', value: '#000000' },
    { name: 'Red', value: '#ff0000' },
    { name: 'Blue', value: '#0000ff' },
    { name: 'Green', value: '#00ff00' },
    { name: 'Yellow', value: '#ffff00' },
    { name: 'Purple', value: '#800080' },
    { name: 'Orange', value: '#ffa500' },
    { name: 'Pink', value: '#ffc0cb' },
    { name: 'Gray', value: '#808080' }
  ]

  const textColors = [
    '#000000', '#ffffff', '#ff0000', '#0000ff', '#00ff00', 
    '#ffff00', '#800080', '#ffa500', '#ffc0cb', '#808080'
  ]

  return (
    <div className="w-80 bg-white p-6 overflow-y-auto shadow-lg">
      <h2 className="text-2xl font-bold mb-6">T-Shirt Designer</h2>
      
      {/* T-shirt Color Section */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3">T-Shirt Color</h3>
        <div className="grid grid-cols-5 gap-2">
          {tshirtColors.map((color) => (
            <button
              key={color.value}
              className={`w-12 h-12 rounded border-2 ${
                tshirtColor === color.value ? 'border-blue-500 border-4' : 'border-gray-300'
              }`}
              style={{ backgroundColor: color.value }}
              onClick={() => onTshirtColorChange(color.value)}
              title={color.name}
            />
          ))}
        </div>
      </div>

      {/* Add Text Section */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3">Add Text</h3>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            placeholder="Enter text..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            onKeyPress={(e) => e.key === 'Enter' && handleAddText()}
          />
          <button
            onClick={handleAddText}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Add
          </button>
        </div>
      </div>

      {/* Add Image Section */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3">Add Image</h3>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Design Elements List */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3">Design Elements</h3>
        <div className="space-y-2">
          {designElements.map((element) => (
            <div
              key={element.id}
              className={`p-3 border rounded cursor-pointer ${
                selectedElementId === element.id ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
              }`}
              onClick={() => onSelectElement(element.id)}
            >
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">
                  {element.type === 'text' ? element.content : 'Image'}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onDeleteElement(element.id)
                  }}
                  className="text-red-500 hover:text-red-700"
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Element Properties */}
      {selectedElement && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">Element Properties</h3>
          
          {selectedElement.type === 'text' && (
            <>
              <div className="mb-3">
                <label className="block text-sm font-medium mb-1">Text Content</label>
                <input
                  type="text"
                  value={selectedElement.content}
                  onChange={(e) => onUpdateElement(selectedElement.id, { content: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div className="mb-3">
                <label className="block text-sm font-medium mb-1">Font Size</label>
                <input
                  type="range"
                  min="0.1"
                  max="0.5"
                  step="0.05"
                  value={selectedElement.fontSize || 0.2}
                  onChange={(e) => onUpdateElement(selectedElement.id, { fontSize: parseFloat(e.target.value) })}
                  className="w-full"
                />
                <span className="text-xs text-gray-500">{selectedElement.fontSize?.toFixed(2) || '0.20'}</span>
              </div>
              
              <div className="mb-3">
                <label className="block text-sm font-medium mb-1">Text Color</label>
                <div className="flex gap-1 flex-wrap">
                  {textColors.map((color) => (
                    <button
                      key={color}
                      className={`w-8 h-8 rounded border-2 ${
                        selectedElement.color === color ? 'border-blue-500' : 'border-gray-300'
                      }`}
                      style={{ backgroundColor: color }}
                      onClick={() => onUpdateElement(selectedElement.id, { color })}
                    />
                  ))}
                </div>
              </div>
            </>
          )}
          
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1">Scale</label>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={selectedElement.scale[0]}
              onChange={(e) => {
                const scale = parseFloat(e.target.value)
                onUpdateElement(selectedElement.id, { scale: [scale, scale, scale] })
              }}
              className="w-full"
            />
            <span className="text-xs text-gray-500">{selectedElement.scale[0].toFixed(1)}</span>
          </div>
        </div>
      )}
    </div>
  )
}