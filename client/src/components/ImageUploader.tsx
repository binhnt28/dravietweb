import { useState, useEffect } from "react";
import Uppy from "@uppy/core";
import { DashboardModal } from "@uppy/react";
import "@uppy/core/dist/style.min.css";
import "@uppy/dashboard/dist/style.min.css";
import AwsS3 from "@uppy/aws-s3";
import type { UploadResult } from "@uppy/core";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";

interface ImageUploaderProps {
  onComplete: (imageUrl: string) => void;
  maxFileSize?: number;
  buttonText?: string;
  buttonClassName?: string;
}

export function ImageUploader({
  onComplete,
  maxFileSize = 5 * 1024 * 1024, // 5MB default
  buttonText = "Tải ảnh lên",
  buttonClassName,
}: ImageUploaderProps) {
  const [showModal, setShowModal] = useState(false);
  const [uppy] = useState(() =>
    new Uppy({
      restrictions: {
        maxNumberOfFiles: 1,
        maxFileSize,
        allowedFileTypes: ['image/*'],
      },
      autoProceed: false,
    })
      .use(AwsS3, {
        shouldUseMultipart: false,
        getUploadParameters: async (file) => {
          const res = await fetch('/api/images/upload-url', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ fileName: file.name }),
          });
          const { uploadURL } = await res.json();
          return {
            method: 'PUT' as const,
            url: uploadURL,
          };
        },
      })
      .on("complete", async (result: UploadResult) => {
        if (result.successful && result.successful.length > 0) {
          const uploadURL = result.successful[0].uploadURL;
          if (uploadURL) {
            // Get the public URL from the upload URL
            const res = await fetch('/api/images/public-url', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ uploadURL }),
            });
            const { publicURL } = await res.json();
            onComplete(publicURL);
            setShowModal(false);
            uppy.cancelAll();
          }
        }
      })
  );

  // Cleanup Uppy instance on unmount
  useEffect(() => {
    return () => {
      uppy.close();
    };
  }, [uppy]);

  return (
    <>
      <Button 
        type="button"
        onClick={() => setShowModal(true)} 
        className={buttonClassName}
        variant="outline"
      >
        <Upload className="w-4 h-4 mr-2" />
        {buttonText}
      </Button>

      <DashboardModal
        uppy={uppy}
        open={showModal}
        onRequestClose={() => setShowModal(false)}
        proudlyDisplayPoweredByUppy={false}
        locale={{
          strings: {
            dropPasteFiles: 'Kéo thả ảnh vào đây hoặc %{browse}',
            browse: 'chọn file',
            uploadXFiles: {
              0: 'Tải lên %{smart_count} file',
              1: 'Tải lên %{smart_count} files',
            },
            xFilesSelected: {
              0: '%{smart_count} file đã chọn',
              1: '%{smart_count} files đã chọn',
            },
          },
        }}
      />
    </>
  );
}
