import { type } from 'arktype'

export const BoundingBoxSchema = type('number[]').describe(
  'Quadrangle bounding box, with coordinates in original image. The eight numbers represent the four points (x-coordinate, y-coordinate from the left-top corner of the image) of the detected rectangle from the left-top corner in the clockwise direction. For images, coordinates are in pixels. For PDF, coordinates are in inches.',
)

export type BoundingBoxSchema = typeof BoundingBoxSchema.infer

export const ComputerVisionErrorSchema = type({
  code: type
    .enumerated(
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
    )
    .describe('The error code.'),
  message: type('string').describe('A message explaining the error reported by the service.'),
  'requestId?': type('string').describe('A unique request identifier.'),
}).describe('Details about the API request error.')

export type ComputerVisionErrorSchema = typeof ComputerVisionErrorSchema.infer

export const ImageUrlSchema = type({
  url: type('string').describe('Publicly reachable URL of an image.'),
})

export type ImageUrlSchema = typeof ImageUrlSchema.infer

export const WordSchema = type({
  boundingBox: BoundingBoxSchema,
  'confidence?': type("'High' | 'Low' | null").describe('Qualitative confidence measure.'),
  text: type('string').describe('The text content of the word.'),
}).describe('An object representing a recognized word.')

export type WordSchema = typeof WordSchema.infer

export const LineSchema = type({
  'boundingBox?': BoundingBoxSchema,
  'text?': type('string').describe('The text content of the line.'),
  'words?': type(WordSchema).array().describe('List of words in the text line.'),
}).describe('An object representing a recognized text line.')

export type LineSchema = typeof LineSchema.infer

export const OperationStatusSchema = type(
  "'NotStarted' | 'Running' | 'Failed' | 'Succeeded'",
).describe('Status code of the text operation.')

export type OperationStatusSchema = typeof OperationStatusSchema.infer

export const TextRecognitionResultSchema = type({
  'clockwiseOrientation?': type('number').describe(
    'The orientation of the image in degrees in the clockwise direction. Range between [0, 360).',
  ),
  'height?': type('number').describe('The height of the image in pixels or the PDF in inches.'),
  lines: type(LineSchema).array().describe('A list of recognized text lines.'),
  'page?': type('number.integer').describe('The 1-based page number of the recognition result.'),
  'unit?': type("'pixel' | 'inch' | null").describe(
    "The unit used in the Width, Height and BoundingBox. For images, the unit is 'pixel'. For PDF, the unit is 'inch'.",
  ),
  'width?': type('number').describe('The width of the image in pixels or the PDF in inches.'),
}).describe('An object representing a recognized text region')

export type TextRecognitionResultSchema = typeof TextRecognitionResultSchema.infer

export const ReadOperationResultSchema = type({
  'recognitionResults?': type(TextRecognitionResultSchema)
    .array()
    .describe('An array of text recognition result of the read operation.'),
  'status?': OperationStatusSchema,
}).describe('OCR result of the read operation.')

export type ReadOperationResultSchema = typeof ReadOperationResultSchema.infer

export const TextOperationResultSchema = type({
  'recognitionResult?': TextRecognitionResultSchema,
  'status?': OperationStatusSchema,
}).describe('Result of recognition text operation.')

export type TextOperationResultSchema = typeof TextOperationResultSchema.infer
