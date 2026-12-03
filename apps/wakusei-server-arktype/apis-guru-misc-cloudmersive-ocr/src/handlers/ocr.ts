import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BusinessCardRecognitionResultSchema,
  FormRecognitionResultSchema,
  GetPageAngleResultSchema,
  ImageToLinesWithLocationResultSchema,
  ImageToTextResponseSchema,
  ImageToWordsWithLocationResultSchema,
  PdfToLinesWithLocationResultSchema,
  PdfToTextResponseSchema,
  PdfToWordsWithLocationResultSchema,
  PhotoToWordsWithLocationResultSchema,
  ReceiptRecognitionResultSchema,
} from '../components'

export const postOcrImageToLinesWithLocation = os
  .route({
    method: 'POST',
    path: '/ocr/image/to/lines-with-location',
    tags: ['ImageOcr'],
    summary: 'Convert a scanned image into words with location',
    description:
      'Converts an uploaded image in common formats such as JPEG, PNG into lines/text with location information and other metdata via Optical Character Recognition.  This API is intended to be run on scanned documents.  If you want to OCR photos (e.g. taken with a smart phone camera), be sure to use the photo/toText API instead, as it is designed to unskew the image first.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
  })
  .output(ImageToLinesWithLocationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcrImageToWordsWithLocation = os
  .route({
    method: 'POST',
    path: '/ocr/image/to/words-with-location',
    tags: ['ImageOcr'],
    summary: 'Convert a scanned image into words with location',
    description:
      'Converts an uploaded image in common formats such as JPEG, PNG into words/text with location information and other metdata via Optical Character Recognition.  This API is intended to be run on scanned documents.  If you want to OCR photos (e.g. taken with a smart phone camera), be sure to use the photo/toText API instead, as it is designed to unskew the image first.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
  })
  .output(ImageToWordsWithLocationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcrImageToText = os
  .route({
    method: 'POST',
    path: '/ocr/image/toText',
    tags: ['ImageOcr'],
    summary: 'Convert a scanned image into text',
    description:
      'Converts an uploaded image in common formats such as JPEG, PNG into text via Optical Character Recognition.  This API is intended to be run on scanned documents.  If you want to OCR photos (e.g. taken with a smart phone camera), be sure to use the photo/toText API instead, as it is designed to unskew the image first.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
  })
  .output(ImageToTextResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcrPdfToLinesWithLocation = os
  .route({
    method: 'POST',
    path: '/ocr/pdf/to/lines-with-location',
    tags: ['PdfOcr'],
    summary: 'Convert a PDF into text lines with location',
    description:
      'Converts a PDF into lines/text with location information and other metdata via Optical Character Recognition.  This API is intended to be run on scanned documents.  If you want to OCR photos (e.g. taken with a smart phone camera), be sure to use the photo/toText API instead, as it is designed to unskew the image first.',
  })
  .output(PdfToLinesWithLocationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcrPdfToWordsWithLocation = os
  .route({
    method: 'POST',
    path: '/ocr/pdf/to/words-with-location',
    tags: ['PdfOcr'],
    summary: 'Convert a PDF into words with location',
    description:
      'Converts a PDF into words/text with location information and other metdata via Optical Character Recognition.  This API is intended to be run on scanned documents.  If you want to OCR photos (e.g. taken with a smart phone camera), be sure to use the photo/toText API instead, as it is designed to unskew the image first.',
  })
  .output(PdfToWordsWithLocationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcrPdfToText = os
  .route({
    method: 'POST',
    path: '/ocr/pdf/toText',
    tags: ['PdfOcr'],
    summary: 'Converts an uploaded PDF file into text via Optical Character Recognition.',
  })
  .output(PdfToTextResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcrPhotoRecognizeBusinessCard = os
  .route({
    method: 'POST',
    path: '/ocr/photo/recognize/business-card',
    tags: ['ImageOcr'],
    summary: 'Recognize a photo of a business card, extract key business information',
    description:
      'Analyzes a photograph of a business card as input, and outputs key business information such as the name of the person, name of the business, the address of the business, the phone number, the email address and more.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
  })
  .output(BusinessCardRecognitionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcrPhotoRecognizeForm = os
  .route({
    method: 'POST',
    path: '/ocr/photo/recognize/form',
    tags: ['ImageOcr'],
    summary: 'Recognize a photo of a form, extract key fields and business information',
    description:
      'Analyzes a photograph of a form as input, and outputs key business fields and information.  Customzie data to be extracted by defining fields for the form.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
  })
  .output(FormRecognitionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcrPhotoRecognizeFormAdvanced = os
  .route({
    method: 'POST',
    path: '/ocr/photo/recognize/form/advanced',
    tags: ['ImageOcr'],
    summary: 'Recognize a photo of a form, extract key fields using stored templates',
    description:
      'Analyzes a photograph of a form as input, and outputs key business fields and information.  Customzie data to be extracted by defining fields for the form.  Uses template definitions stored in Cloudmersive Configuration; to configure stored templates in a configuration bucket, log into Cloudmersive Management Portal and navigate to Settings &gt; API Configuration &gt; Create Bucket.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
  })
  .output(FormRecognitionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcrPhotoRecognizeReceipt = os
  .route({
    method: 'POST',
    path: '/ocr/photo/recognize/receipt',
    tags: ['ImageOcr'],
    summary: 'Recognize a photo of a receipt, extract key business information',
    description:
      'Analyzes a photograph of a receipt as input, and outputs key business information such as the name of the business, the address of the business, the phone number of the business, the total of the receipt, the date of the receipt, and more.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
  })
  .output(ReceiptRecognitionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcrPhotoToWordsWithLocation = os
  .route({
    method: 'POST',
    path: '/ocr/photo/to/words-with-location',
    tags: ['ImageOcr'],
    summary: 'Convert a photo of a document or receipt into words with location',
    description:
      'Converts a photo of a document or receipt in common formats such as JPEG, PNG into words/text with location information and other metdata via Optical Character Recognition.  This API is intended to be run on photographs of documents.  If you want to OCR scanned documents (e.g. taken with a scanner), be sure to use the image/toText API instead, as it is designed for that use case.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
  })
  .output(PhotoToWordsWithLocationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcrPhotoToText = os
  .route({
    method: 'POST',
    path: '/ocr/photo/toText',
    tags: ['ImageOcr'],
    summary: 'Convert a photo of a document into text',
    description:
      'Converts an uploaded photo of a document in common formats such as JPEG, PNG into text via Optical Character Recognition.  This API is intended to be run on photos of documents, e.g. taken with a smartphone and supports cases where other content, such as a desk, are in the frame and the camera is crooked.  If you want to OCR a scanned image, use the image/toText API call instead as it is designed for scanned images.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
  })
  .output(ImageToTextResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcrPreprocessingImageBinarize = os
  .route({
    method: 'POST',
    path: '/ocr/preprocessing/image/binarize',
    tags: ['Preprocessing'],
    summary: 'Convert an image of text into a binarized (light and dark) view',
    description:
      'Perform an adaptive binarization algorithm on the input image to prepare it for further OCR operations.',
  })
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcrPreprocessingImageBinarizeAdvanced = os
  .route({
    method: 'POST',
    path: '/ocr/preprocessing/image/binarize/advanced',
    tags: ['Preprocessing'],
    summary: 'Convert an image of text into a binary (light and dark) view with ML',
    description:
      'Perform an advanced adaptive, Deep Learning-based binarization algorithm on the input image to prepare it for further OCR operations.  Provides enhanced accuracy than adaptive binarization.  Image will be upsampled to 300 DPI if it has a DPI below 300.',
  })
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcrPreprocessingImageGetPageAngle = os
  .route({
    method: 'POST',
    path: '/ocr/preprocessing/image/get-page-angle',
    tags: ['Preprocessing'],
    summary: 'Get the angle of the page / document / receipt',
    description:
      'Analyzes a photo or image of a document and identifies the rotation angle of the page.',
  })
  .output(GetPageAngleResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcrPreprocessingImageUnrotate = os
  .route({
    method: 'POST',
    path: '/ocr/preprocessing/image/unrotate',
    tags: ['Preprocessing'],
    summary: 'Detect and unrotate a document image',
    description:
      'Detect and unrotate an image of a document (e.g. that was scanned at an angle).  Great for document scanning applications; once unskewed, this image is perfect for converting to PDF using the Convert API or optical character recognition using the OCR API.',
  })
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcrPreprocessingImageUnrotateAdvanced = os
  .route({
    method: 'POST',
    path: '/ocr/preprocessing/image/unrotate/advanced',
    tags: ['Preprocessing'],
    summary: 'Detect and unrotate a document image (advanced)',
    description:
      'Detect and unrotate an image of a document (e.g. that was scanned at an angle) using deep learning.  Great for document scanning applications; once unskewed, this image is perfect for converting to PDF using the Convert API or optical character recognition using the OCR API.',
  })
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcrPreprocessingImageUnskew = os
  .route({
    method: 'POST',
    path: '/ocr/preprocessing/image/unskew',
    tags: ['Preprocessing'],
    summary: 'Detect and unskew a photo of a document',
    description:
      'Detect and unskew a photo of a document (e.g. taken on a cell phone) into a perfectly square image.  Great for document scanning applications; once unskewed, this image is perfect for converting to PDF using the Convert API or optical character recognition using the OCR API.',
  })
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcrReceiptsPhotoToCsv = os
  .route({
    method: 'POST',
    path: '/ocr/receipts/photo/to/csv',
    tags: ['Receipts'],
    summary:
      'Convert a photo of a receipt into a CSV file containing structured information from the receipt',
    description:
      'Leverage Deep Learning to automatically turn a photo of a receipt into a CSV file containing the structured information from the receipt.',
    deprecated: true,
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
