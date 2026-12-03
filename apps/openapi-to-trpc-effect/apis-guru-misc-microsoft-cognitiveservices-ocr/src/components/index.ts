import { Schema } from 'effect'

export const BoundingBoxSchema = Schema.Array(Schema.Number).annotate({
  description:
    'Quadrangle bounding box, with coordinates in original image. The eight numbers represent the four points (x-coordinate, y-coordinate from the left-top corner of the image) of the detected rectangle from the left-top corner in the clockwise direction. For images, coordinates are in pixels. For PDF, coordinates are in inches.',
})

export type BoundingBoxSchema = Schema.Schema.Type<typeof BoundingBoxSchema>

export const ComputerVisionErrorSchema = Schema.Struct({
  code: Schema.Literals([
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
  ]).annotate({ description: 'The error code.' }),
  message: Schema.String.annotate({
    description: 'A message explaining the error reported by the service.',
  }),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A unique request identifier.' }),
  ),
}).annotate({ description: 'Details about the API request error.' })

export type ComputerVisionErrorSchema = Schema.Schema.Type<typeof ComputerVisionErrorSchema>

export const ImageUrlSchema = Schema.Struct({
  url: Schema.String.annotate({ description: 'Publicly reachable URL of an image.' }),
})

export type ImageUrlSchema = Schema.Schema.Type<typeof ImageUrlSchema>

export const WordSchema = Schema.Struct({
  boundingBox: BoundingBoxSchema,
  confidence: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['High', 'Low'])).annotate({
      description: 'Qualitative confidence measure.',
    }),
  ),
  text: Schema.String.annotate({ description: 'The text content of the word.' }),
}).annotate({ description: 'An object representing a recognized word.' })

export type WordSchema = Schema.Schema.Type<typeof WordSchema>

export const LineSchema = Schema.Struct({
  boundingBox: Schema.optionalKey(BoundingBoxSchema),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text content of the line.' }),
  ),
  words: Schema.optionalKey(
    Schema.Array(WordSchema).annotate({ description: 'List of words in the text line.' }),
  ),
}).annotate({ description: 'An object representing a recognized text line.' })

export type LineSchema = Schema.Schema.Type<typeof LineSchema>

export const OperationStatusSchema = Schema.Literals([
  'NotStarted',
  'Running',
  'Failed',
  'Succeeded',
]).annotate({ description: 'Status code of the text operation.' })

export type OperationStatusSchema = Schema.Schema.Type<typeof OperationStatusSchema>

export const TextRecognitionResultSchema = Schema.Struct({
  clockwiseOrientation: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The orientation of the image in degrees in the clockwise direction. Range between [0, 360).',
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The height of the image in pixels or the PDF in inches.',
    }),
  ),
  lines: Schema.Array(LineSchema).annotate({ description: 'A list of recognized text lines.' }),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The 1-based page number of the recognition result.',
    }),
  ),
  unit: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['pixel', 'inch'])).annotate({
      description:
        "The unit used in the Width, Height and BoundingBox. For images, the unit is 'pixel'. For PDF, the unit is 'inch'.",
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The width of the image in pixels or the PDF in inches.',
    }),
  ),
}).annotate({ description: 'An object representing a recognized text region' })

export type TextRecognitionResultSchema = Schema.Schema.Type<typeof TextRecognitionResultSchema>

export const ReadOperationResultSchema = Schema.Struct({
  recognitionResults: Schema.optionalKey(
    Schema.Array(TextRecognitionResultSchema).annotate({
      description: 'An array of text recognition result of the read operation.',
    }),
  ),
  status: Schema.optionalKey(OperationStatusSchema),
}).annotate({ description: 'OCR result of the read operation.' })

export type ReadOperationResultSchema = Schema.Schema.Type<typeof ReadOperationResultSchema>

export const TextOperationResultSchema = Schema.Struct({
  recognitionResult: Schema.optionalKey(TextRecognitionResultSchema),
  status: Schema.optionalKey(OperationStatusSchema),
}).annotate({ description: 'Result of recognition text operation.' })

export type TextOperationResultSchema = Schema.Schema.Type<typeof TextOperationResultSchema>
