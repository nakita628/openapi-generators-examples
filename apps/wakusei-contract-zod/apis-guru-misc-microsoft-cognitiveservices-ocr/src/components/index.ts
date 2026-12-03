import * as z from 'zod'

export const BoundingBoxSchema = z
  .array(z.number())
  .meta({
    description:
      'Quadrangle bounding box, with coordinates in original image. The eight numbers represent the four points (x-coordinate, y-coordinate from the left-top corner of the image) of the detected rectangle from the left-top corner in the clockwise direction. For images, coordinates are in pixels. For PDF, coordinates are in inches.',
  })

export type BoundingBoxSchema = z.infer<typeof BoundingBoxSchema>

export const ComputerVisionErrorSchema = z
  .object({
    code: z
      .enum([
        'InvalidImageFormat',
        'UnsupportedMediaType',
        'InvalidImageUrl',
        'NotSupportedFeature',
        'NotSupportedImage',
        'Timeout',
        'InternalServerError',
        'InvalidImageSize',
        'BadArgument',
        'DetectFaceError',
        'NotSupportedLanguage',
        'InvalidThumbnailSize',
        'InvalidDetails',
        'InvalidModel',
        'CancelledRequest',
        'NotSupportedVisualFeature',
        'FailedToProcess',
        'Unspecified',
        'StorageException',
      ])
      .meta({ description: 'The error code.' }),
    message: z
      .string()
      .meta({ description: 'A message explaining the error reported by the service.' }),
    requestId: z.string().meta({ description: 'A unique request identifier.' }).exactOptional(),
  })
  .meta({ description: 'Details about the API request error.' })

export type ComputerVisionErrorSchema = z.infer<typeof ComputerVisionErrorSchema>

export const ImageUrlSchema = z.object({
  url: z.string().meta({ description: 'Publicly reachable URL of an image.' }),
})

export type ImageUrlSchema = z.infer<typeof ImageUrlSchema>

export const WordSchema = z
  .object({
    boundingBox: BoundingBoxSchema,
    confidence: z
      .enum(['High', 'Low'])
      .nullable()
      .meta({ description: 'Qualitative confidence measure.' })
      .exactOptional(),
    text: z.string().meta({ description: 'The text content of the word.' }),
  })
  .meta({ description: 'An object representing a recognized word.' })

export type WordSchema = z.infer<typeof WordSchema>

export const LineSchema = z
  .object({
    boundingBox: BoundingBoxSchema.exactOptional(),
    text: z.string().meta({ description: 'The text content of the line.' }).exactOptional(),
    words: z
      .array(WordSchema)
      .meta({ description: 'List of words in the text line.' })
      .exactOptional(),
  })
  .meta({ description: 'An object representing a recognized text line.' })

export type LineSchema = z.infer<typeof LineSchema>

export const OperationStatusSchema = z
  .enum(['NotStarted', 'Running', 'Failed', 'Succeeded'])
  .meta({ description: 'Status code of the text operation.' })

export type OperationStatusSchema = z.infer<typeof OperationStatusSchema>

export const TextRecognitionResultSchema = z
  .object({
    clockwiseOrientation: z
      .number()
      .meta({
        description:
          'The orientation of the image in degrees in the clockwise direction. Range between [0, 360).',
      })
      .exactOptional(),
    height: z
      .number()
      .meta({ description: 'The height of the image in pixels or the PDF in inches.' })
      .exactOptional(),
    lines: z.array(LineSchema).meta({ description: 'A list of recognized text lines.' }),
    page: z
      .int()
      .meta({ description: 'The 1-based page number of the recognition result.' })
      .exactOptional(),
    unit: z
      .enum(['pixel', 'inch'])
      .nullable()
      .meta({
        description:
          "The unit used in the Width, Height and BoundingBox. For images, the unit is 'pixel'. For PDF, the unit is 'inch'.",
      })
      .exactOptional(),
    width: z
      .number()
      .meta({ description: 'The width of the image in pixels or the PDF in inches.' })
      .exactOptional(),
  })
  .meta({ description: 'An object representing a recognized text region' })

export type TextRecognitionResultSchema = z.infer<typeof TextRecognitionResultSchema>

export const ReadOperationResultSchema = z
  .object({
    recognitionResults: z
      .array(TextRecognitionResultSchema)
      .meta({ description: 'An array of text recognition result of the read operation.' })
      .exactOptional(),
    status: OperationStatusSchema.exactOptional(),
  })
  .meta({ description: 'OCR result of the read operation.' })

export type ReadOperationResultSchema = z.infer<typeof ReadOperationResultSchema>

export const TextOperationResultSchema = z
  .object({
    recognitionResult: TextRecognitionResultSchema.exactOptional(),
    status: OperationStatusSchema.exactOptional(),
  })
  .meta({ description: 'Result of recognition text operation.' })

export type TextOperationResultSchema = z.infer<typeof TextOperationResultSchema>
