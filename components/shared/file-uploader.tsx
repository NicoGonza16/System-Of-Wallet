'use client'

import * as React from 'react'
import { FileUp, X, FileImage } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface FileUploaderProps {
  value?: string
  onChange?: (url: string | undefined) => void
  accept?: string
  maxSize?: number // in MB
  className?: string
}

export function FileUploader({
  value,
  onChange,
  accept = 'image/*',
  maxSize = 5,
  className,
}: FileUploaderProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = React.useState(false)
  const [preview, setPreview] = React.useState<string | null>(value || null)
  const [error, setError] = React.useState<string | null>(null)

  const handleFile = (file: File) => {
    setError(null)
    
    if (file.size > maxSize * 1024 * 1024) {
      setError(`El archivo no puede superar ${maxSize}MB`)
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      setPreview(result)
      onChange?.(result)
    }
    reader.readAsDataURL(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  const handleRemove = () => {
    setPreview(null)
    onChange?.(undefined)
    if (inputRef.current) {
      inputRef.current.value = ''
    }
  }

  return (
    <div className={cn('space-y-2', className)}>
      {preview ? (
        <div className="relative rounded-lg border border-border overflow-hidden">
          <img
            src={preview}
            alt="Preview"
            className="w-full h-40 object-cover"
          />
          <Button
            type="button"
            variant="destructive"
            size="icon"
            className="absolute top-2 right-2 h-8 w-8"
            onClick={handleRemove}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault()
            setIsDragging(true)
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={cn(
            'flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed p-6 cursor-pointer transition-colors',
            isDragging
              ? 'border-primary bg-primary/5'
              : 'border-border hover:border-primary/50'
          )}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
            <FileImage className="h-6 w-6 text-muted-foreground" />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium">
              <span className="text-primary">Click para subir</span> o arrastra y suelta
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              PNG, JPG hasta {maxSize}MB
            </p>
          </div>
        </div>
      )}
      
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="hidden"
      />
      
      {error && (
        <p className="text-xs text-destructive">{error}</p>
      )}
    </div>
  )
}
