"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";
import Image from "next/image";

export function ImageUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!file) {
      alert("Please select a file to upload.");
      return;
    }
    alert(`File "${file.name}" ready for upload.`);
    // Here you would typically handle the file upload to a server/storage
  };

  return (
    <Card className="max-w-xl mx-auto">
      <CardHeader>
        <CardTitle>Upload Project Image</CardTitle>
        <CardDescription>Select an image file from your device to upload.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="image-upload">Image File</Label>
            <Input id="image-upload" type="file" accept="image/*" onChange={handleFileChange} />
          </div>
          {preview && (
            <div className="mt-4">
                <p className="text-sm font-medium mb-2">Image Preview:</p>
                <Image src={preview} alt="Image preview" width={200} height={200} className="rounded-lg object-cover" />
            </div>
          )}
          <Button type="submit" className="w-full" disabled={!file}>
            <Upload className="mr-2 h-4 w-4" />
            Upload Image
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
