import * as v from 'valibot'

export const BoundingBoxSchema = v.pipe(
  v.array(v.number()),
  v.description(
    'Quadrangle bounding box, with coordinates in original image. The eight numbers represent the four points (x-coordinate, y-coordinate from the left-top corner of the image) of the detected rectangle from the left-top corner in the clockwise direction. For images, coordinates are in pixels. For PDF, coordinates are in inches.',
  ),
)

export type BoundingBoxSchema = v.InferOutput<typeof BoundingBoxSchema>

export const ComputerVisionErrorSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.picklist([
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
      ]),
      v.description('The error code.'),
    ),
    message: v.pipe(
      v.string(),
      v.description('A message explaining the error reported by the service.'),
    ),
    requestId: v.optional(v.pipe(v.string(), v.description('A unique request identifier.'))),
  }),
  v.description('Details about the API request error.'),
)

export type ComputerVisionErrorSchema = v.InferOutput<typeof ComputerVisionErrorSchema>

export const ImageUrlSchema = v.object({
  url: v.pipe(v.string(), v.description('Publicly reachable URL of an image.')),
})

export type ImageUrlSchema = v.InferOutput<typeof ImageUrlSchema>

export const WordSchema = v.pipe(
  v.object({
    boundingBox: BoundingBoxSchema,
    confidence: v.optional(
      v.pipe(
        v.nullable(v.picklist(['High', 'Low'])),
        v.description('Qualitative confidence measure.'),
      ),
    ),
    text: v.pipe(v.string(), v.description('The text content of the word.')),
  }),
  v.description('An object representing a recognized word.'),
)

export type WordSchema = v.InferOutput<typeof WordSchema>

export const LineSchema = v.pipe(
  v.partial(
    v.object({
      boundingBox: BoundingBoxSchema,
      text: v.pipe(v.string(), v.description('The text content of the line.')),
      words: v.pipe(v.array(WordSchema), v.description('List of words in the text line.')),
    }),
  ),
  v.description('An object representing a recognized text line.'),
)

export type LineSchema = v.InferOutput<typeof LineSchema>

export const OperationStatusSchema = v.pipe(
  v.picklist(['NotStarted', 'Running', 'Failed', 'Succeeded']),
  v.description('Status code of the text operation.'),
)

export type OperationStatusSchema = v.InferOutput<typeof OperationStatusSchema>

export const TextRecognitionResultSchema = v.pipe(
  v.object({
    clockwiseOrientation: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The orientation of the image in degrees in the clockwise direction. Range between [0, 360).',
        ),
      ),
    ),
    height: v.optional(
      v.pipe(v.number(), v.description('The height of the image in pixels or the PDF in inches.')),
    ),
    lines: v.pipe(v.array(LineSchema), v.description('A list of recognized text lines.')),
    page: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The 1-based page number of the recognition result.'),
      ),
    ),
    unit: v.optional(
      v.pipe(
        v.nullable(v.picklist(['pixel', 'inch'])),
        v.description(
          "The unit used in the Width, Height and BoundingBox. For images, the unit is 'pixel'. For PDF, the unit is 'inch'.",
        ),
      ),
    ),
    width: v.optional(
      v.pipe(v.number(), v.description('The width of the image in pixels or the PDF in inches.')),
    ),
  }),
  v.description('An object representing a recognized text region'),
)

export type TextRecognitionResultSchema = v.InferOutput<typeof TextRecognitionResultSchema>

export const ReadOperationResultSchema = v.pipe(
  v.partial(
    v.object({
      recognitionResults: v.pipe(
        v.array(TextRecognitionResultSchema),
        v.description('An array of text recognition result of the read operation.'),
      ),
      status: OperationStatusSchema,
    }),
  ),
  v.description('OCR result of the read operation.'),
)

export type ReadOperationResultSchema = v.InferOutput<typeof ReadOperationResultSchema>

export const TextOperationResultSchema = v.pipe(
  v.partial(
    v.object({ recognitionResult: TextRecognitionResultSchema, status: OperationStatusSchema }),
  ),
  v.description('Result of recognition text operation.'),
)

export type TextOperationResultSchema = v.InferOutput<typeof TextOperationResultSchema>
