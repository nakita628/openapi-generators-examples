import * as z from 'zod'

export const AdultInfoSchema = z
  .object({
    adultScore: z
      .number()
      .meta({
        description:
          'Score from 0 to 1 that indicates how much the content is considered adult-oriented within the image.',
      })
      .exactOptional(),
    goreScore: z
      .number()
      .meta({ description: 'Score from 0 to 1 that indicates how gory is the image.' })
      .exactOptional(),
    isAdultContent: z
      .boolean()
      .meta({ description: 'A value indicating if the image contains adult-oriented content.' })
      .exactOptional(),
    isGoryContent: z
      .boolean()
      .meta({ description: 'A value indicating if the image is gory.' })
      .exactOptional(),
    isRacyContent: z
      .boolean()
      .meta({ description: 'A value indicating if the image is racy.' })
      .exactOptional(),
    racyScore: z
      .number()
      .meta({ description: 'Score from 0 to 1 that indicates how suggestive is the image.' })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'An object describing whether the image contains adult-oriented content and/or is racy.',
  })

export type AdultInfoSchema = z.infer<typeof AdultInfoSchema>

export const BoundingRectSchema = z
  .object({
    h: z
      .int32()
      .meta({ description: 'Height measured from the top-left point of the area, in pixels.' })
      .exactOptional(),
    w: z
      .int32()
      .meta({ description: 'Width measured from the top-left point of the area, in pixels.' })
      .exactOptional(),
    x: z
      .int32()
      .meta({ description: 'X-coordinate of the top left point of the area, in pixels.' })
      .exactOptional(),
    y: z
      .int32()
      .meta({ description: 'Y-coordinate of the top left point of the area, in pixels.' })
      .exactOptional(),
  })
  .meta({ description: 'A bounding box for an area inside an image.' })

export type BoundingRectSchema = z.infer<typeof BoundingRectSchema>

export const ImageMetadataSchema = z
  .object({
    format: z.string().nullable().meta({ description: 'Image format.' }).exactOptional(),
    height: z.int32().meta({ description: 'Image height, in pixels.' }).exactOptional(),
    width: z.int32().meta({ description: 'Image width, in pixels.' }).exactOptional(),
  })
  .nullable()
  .meta({ description: 'Image metadata.' })

export type ImageMetadataSchema = z.infer<typeof ImageMetadataSchema>

export const AreaOfInterestResultSchema = z
  .object({
    areaOfInterest: BoundingRectSchema.exactOptional(),
    metadata: ImageMetadataSchema.exactOptional(),
    requestId: z
      .string()
      .nullable()
      .meta({ description: 'Id of the REST API request.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Result of AreaOfInterest operation.' })

export type AreaOfInterestResultSchema = z.infer<typeof AreaOfInterestResultSchema>

export const FaceRectangleSchema = z
  .object({
    height: z
      .int32()
      .meta({ description: 'Height measured from the top-left point of the face, in pixels.' })
      .exactOptional(),
    left: z
      .int32()
      .meta({ description: 'X-coordinate of the top left point of the face, in pixels.' })
      .exactOptional(),
    top: z
      .int32()
      .meta({ description: 'Y-coordinate of the top left point of the face, in pixels.' })
      .exactOptional(),
    width: z
      .int32()
      .meta({ description: 'Width measured from the top-left point of the face, in pixels.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'An object describing face rectangle.' })

export type FaceRectangleSchema = z.infer<typeof FaceRectangleSchema>

export const CelebritiesModelSchema = z
  .object({
    confidence: z
      .number()
      .meta({
        description:
          'Confidence level for the celebrity recognition as a value ranging from 0 to 1.',
      })
      .exactOptional(),
    faceRectangle: FaceRectangleSchema.exactOptional(),
    name: z.string().nullable().meta({ description: 'Name of the celebrity.' }).exactOptional(),
  })
  .nullable()
  .meta({ description: 'An object describing possible celebrity identification.' })

export type CelebritiesModelSchema = z.infer<typeof CelebritiesModelSchema>

export const LandmarksModelSchema = z
  .object({
    confidence: z
      .number()
      .meta({
        description:
          'Confidence level for the landmark recognition as a value ranging from 0 to 1.',
      })
      .exactOptional(),
    name: z.string().nullable().meta({ description: 'Name of the landmark.' }).exactOptional(),
  })
  .nullable()
  .meta({ description: 'A landmark recognized in the image.' })

export type LandmarksModelSchema = z.infer<typeof LandmarksModelSchema>

export const CategoryDetailSchema = z
  .object({
    celebrities: z
      .array(CelebritiesModelSchema)
      .nullable()
      .meta({ description: 'An array of celebrities if any identified.' })
      .exactOptional(),
    landmarks: z
      .array(LandmarksModelSchema)
      .nullable()
      .meta({ description: 'An array of landmarks if any identified.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'An object describing additional category details.' })

export type CategoryDetailSchema = z.infer<typeof CategoryDetailSchema>

export const CategorySchema = z
  .object({
    detail: CategoryDetailSchema.exactOptional(),
    name: z.string().nullable().meta({ description: 'Name of the category.' }).exactOptional(),
    score: z.number().meta({ description: 'Scoring of the category.' }).exactOptional(),
  })
  .nullable()
  .meta({ description: 'An object describing identified category.' })

export type CategorySchema = z.infer<typeof CategorySchema>

export const CelebrityResultsSchema = z
  .object({
    celebrities: z
      .array(CelebritiesModelSchema)
      .nullable()
      .meta({ description: 'List of celebrities recognized in the image.' })
      .exactOptional(),
    metadata: ImageMetadataSchema.exactOptional(),
    requestId: z
      .string()
      .nullable()
      .meta({ description: 'Id of the REST API request.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Result of domain-specific classifications for the domain of celebrities.' })

export type CelebrityResultsSchema = z.infer<typeof CelebrityResultsSchema>

export const ColorInfoSchema = z
  .object({
    accentColor: z
      .string()
      .nullable()
      .meta({ description: 'Possible accent color.' })
      .exactOptional(),
    dominantColorBackground: z
      .string()
      .nullable()
      .meta({ description: 'Possible dominant background color.' })
      .exactOptional(),
    dominantColorForeground: z
      .string()
      .nullable()
      .meta({ description: 'Possible dominant foreground color.' })
      .exactOptional(),
    dominantColors: z
      .array(z.string().nullable())
      .nullable()
      .meta({ description: 'An array of possible dominant colors.' })
      .exactOptional(),
    isBWImg: z
      .boolean()
      .meta({ description: 'A value indicating if the image is black and white.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'An object providing additional metadata describing color attributes.' })

export type ColorInfoSchema = z.infer<typeof ColorInfoSchema>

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

type ObjectHierarchyType = {
  confidence?: number
  object?: string | null
  parent?: ObjectHierarchyType
} | null

export const ObjectHierarchySchema: z.ZodType<ObjectHierarchyType> = z
  .object({
    confidence: z
      .number()
      .meta({
        description:
          'Confidence score of having observed the object in the image, as a value ranging from 0 to 1.',
      })
      .exactOptional(),
    object: z.string().nullable().meta({ description: 'Label for the object.' }).exactOptional(),
    parent: z.lazy(() => ObjectHierarchySchema).exactOptional(),
  })
  .nullable()
  .meta({ description: 'An object detected inside an image.' })

export type ObjectHierarchySchema = z.infer<typeof ObjectHierarchySchema>

export const DetectedObjectSchema = z
  .object({
    confidence: z
      .number()
      .meta({
        description:
          'Confidence score of having observed the object in the image, as a value ranging from 0 to 1.',
      })
      .exactOptional(),
    object: z.string().nullable().meta({ description: 'Label for the object.' }).exactOptional(),
    parent: ObjectHierarchySchema.exactOptional(),
    rectangle: BoundingRectSchema.exactOptional(),
  })
  .nullable()
  .meta({ description: 'An object detected in an image.' })

export type DetectedObjectSchema = z.infer<typeof DetectedObjectSchema>

export const DetectResultSchema = z
  .object({
    metadata: ImageMetadataSchema.exactOptional(),
    objects: z
      .array(DetectedObjectSchema)
      .nullable()
      .meta({ description: 'An array of detected objects.', readOnly: true })
      .exactOptional(),
    requestId: z
      .string()
      .nullable()
      .meta({ description: 'Id of the REST API request.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Result of a DetectImage call.' })

export type DetectResultSchema = z.infer<typeof DetectResultSchema>

export const DetectedBrandSchema = z
  .object({
    confidence: z
      .number()
      .meta({
        description:
          'Confidence score of having observed the brand in the image, as a value ranging from 0 to 1.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'Label for the brand.', readOnly: true })
      .exactOptional(),
    rectangle: BoundingRectSchema.exactOptional(),
  })
  .nullable()
  .meta({ description: 'A brand detected in an image.' })

export type DetectedBrandSchema = z.infer<typeof DetectedBrandSchema>

export const DomainModelResultsSchema = z
  .object({
    metadata: ImageMetadataSchema.exactOptional(),
    requestId: z
      .string()
      .nullable()
      .meta({ description: 'Id of the REST API request.' })
      .exactOptional(),
    result: z.object({}).meta({ description: 'Model-specific response.' }).exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Result of image analysis using a specific domain model including additional metadata.',
  })

export type DomainModelResultsSchema = z.infer<typeof DomainModelResultsSchema>

export const FaceDescriptionSchema = z
  .object({
    age: z.int32().meta({ description: 'Possible age of the face.' }).exactOptional(),
    faceRectangle: FaceRectangleSchema.exactOptional(),
    gender: z
      .enum(['Male', 'Female'])
      .nullable()
      .meta({ description: 'Possible gender of the face.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'An object describing a face identified in the image.' })

export type FaceDescriptionSchema = z.infer<typeof FaceDescriptionSchema>

export const ImageCaptionSchema = z
  .object({
    confidence: z
      .number()
      .meta({ description: 'The level of confidence the service has in the caption.' })
      .exactOptional(),
    text: z.string().nullable().meta({ description: 'The text of the caption.' }).exactOptional(),
  })
  .nullable()
  .meta({ description: 'An image caption, i.e. a brief description of what the image depicts.' })

export type ImageCaptionSchema = z.infer<typeof ImageCaptionSchema>

export const ImageDescriptionDetailsSchema = z
  .object({
    captions: z
      .array(ImageCaptionSchema)
      .nullable()
      .meta({ description: 'A list of captions, sorted by confidence level.' })
      .exactOptional(),
    tags: z
      .array(z.string().nullable())
      .nullable()
      .meta({ description: 'A collection of image tags.' })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'A collection of content tags, along with a list of captions sorted by confidence level, and image metadata.',
  })

export type ImageDescriptionDetailsSchema = z.infer<typeof ImageDescriptionDetailsSchema>

export const ImageTypeSchema = z
  .object({
    clipArtType: z
      .int32()
      .meta({ description: 'Confidence level that the image is a clip art.' })
      .exactOptional(),
    lineDrawingType: z
      .int32()
      .meta({ description: 'Confidence level that the image is a line drawing.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'An object providing possible image types and matching confidence levels.' })

export type ImageTypeSchema = z.infer<typeof ImageTypeSchema>

export const ImageTagSchema = z
  .object({
    confidence: z
      .number()
      .meta({ description: 'The level of confidence that the entity was observed.' })
      .exactOptional(),
    hint: z
      .string()
      .nullable()
      .meta({ description: 'Optional hint/details for this tag.' })
      .exactOptional(),
    name: z.string().nullable().meta({ description: 'Name of the entity.' }).exactOptional(),
  })
  .nullable()
  .meta({ description: 'An entity observation in the image, along with the confidence score.' })

export type ImageTagSchema = z.infer<typeof ImageTagSchema>

export const ImageAnalysisSchema = z
  .object({
    adult: AdultInfoSchema.exactOptional(),
    brands: z
      .array(DetectedBrandSchema)
      .nullable()
      .meta({ description: 'Array of brands detected in the image.' })
      .exactOptional(),
    categories: z
      .array(CategorySchema)
      .nullable()
      .meta({ description: 'An array indicating identified categories.' })
      .exactOptional(),
    color: ColorInfoSchema.exactOptional(),
    description: ImageDescriptionDetailsSchema.exactOptional(),
    faces: z
      .array(FaceDescriptionSchema)
      .nullable()
      .meta({ description: 'An array of possible faces within the image.' })
      .exactOptional(),
    imageType: ImageTypeSchema.exactOptional(),
    metadata: ImageMetadataSchema.exactOptional(),
    objects: z
      .array(DetectedObjectSchema)
      .nullable()
      .meta({ description: 'Array of objects describing what was detected in the image.' })
      .exactOptional(),
    requestId: z
      .string()
      .nullable()
      .meta({ description: 'Id of the REST API request.' })
      .exactOptional(),
    tags: z
      .array(ImageTagSchema)
      .nullable()
      .meta({ description: 'A list of tags with confidence level.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Result of AnalyzeImage operation.' })

export type ImageAnalysisSchema = z.infer<typeof ImageAnalysisSchema>

export const ImageDescriptionSchema = z
  .object({
    description: ImageDescriptionDetailsSchema.exactOptional(),
    metadata: ImageMetadataSchema.exactOptional(),
    requestId: z
      .string()
      .nullable()
      .meta({ description: 'Id of the REST API request.' })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'A collection of content tags, along with a list of captions sorted by confidence level, and image metadata.',
  })

export type ImageDescriptionSchema = z.infer<typeof ImageDescriptionSchema>

export const ImageUrlSchema = z.object({
  url: z.string().meta({ description: 'Publicly reachable URL of an image.' }),
})

export type ImageUrlSchema = z.infer<typeof ImageUrlSchema>

export const LandmarkResultsSchema = z
  .object({
    landmarks: z
      .array(LandmarksModelSchema)
      .nullable()
      .meta({ description: 'List of landmarks recognized in the image.' })
      .exactOptional(),
    metadata: ImageMetadataSchema.exactOptional(),
    requestId: z
      .string()
      .nullable()
      .meta({ description: 'Id of the REST API request.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Result of domain-specific classifications for the domain of landmarks.' })

export type LandmarkResultsSchema = z.infer<typeof LandmarkResultsSchema>

export const ModelDescriptionSchema = z
  .object({
    categories: z
      .array(z.string().nullable())
      .nullable()
      .meta({ description: 'Categories of the model.' })
      .exactOptional(),
    name: z.string().nullable().meta({ description: 'The name of the model.' }).exactOptional(),
  })
  .nullable()
  .meta({ description: 'An object describing supported model by name and categories.' })

export type ModelDescriptionSchema = z.infer<typeof ModelDescriptionSchema>

export const ListModelsResultSchema = z
  .object({
    models: z
      .array(ModelDescriptionSchema)
      .nullable()
      .meta({ description: 'An array of supported models.', readOnly: true })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Result of the List Domain Models operation.' })

export type ListModelsResultSchema = z.infer<typeof ListModelsResultSchema>

export const OcrWordSchema = z
  .object({
    boundingBox: z
      .string()
      .nullable()
      .meta({
        description:
          'Bounding box of a recognized word. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
      })
      .exactOptional(),
    text: z
      .string()
      .nullable()
      .meta({ description: 'String value of a recognized word.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Information on a recognized word.' })

export type OcrWordSchema = z.infer<typeof OcrWordSchema>

export const OcrLineSchema = z
  .object({
    boundingBox: z
      .string()
      .nullable()
      .meta({
        description:
          'Bounding box of a recognized line. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
      })
      .exactOptional(),
    words: z
      .array(OcrWordSchema)
      .nullable()
      .meta({ description: 'An array of objects, where each object represents a recognized word.' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'An object describing a single recognized line of text.' })

export type OcrLineSchema = z.infer<typeof OcrLineSchema>

export const OcrRegionSchema = z
  .object({
    boundingBox: z
      .string()
      .nullable()
      .meta({
        description:
          'Bounding box of a recognized region. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
      })
      .exactOptional(),
    lines: z
      .array(OcrLineSchema)
      .nullable()
      .meta({ description: 'An array of recognized lines of text.' })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'A region consists of multiple lines (e.g. a column of text in a multi-column document).',
  })

export type OcrRegionSchema = z.infer<typeof OcrRegionSchema>

export const OcrResultSchema = z
  .object({
    language: z
      .string()
      .nullable()
      .meta({ description: 'The BCP-47 language code of the text in the image.' })
      .exactOptional(),
    orientation: z
      .string()
      .nullable()
      .meta({
        description:
          "Orientation of the text recognized in the image, if requested. The value (up, down, left, or right) refers to the direction that the top of the recognized text is facing, after the image has been rotated around its center according to the detected text angle (see textAngle property).\r\nIf detection of the orientation was not requested, or no text is detected, the value is 'NotDetected'.",
      })
      .exactOptional(),
    regions: z
      .array(OcrRegionSchema)
      .nullable()
      .meta({
        description:
          'An array of objects, where each object represents a region of recognized text.',
      })
      .exactOptional(),
    textAngle: z
      .number()
      .meta({
        description:
          'The angle, in radians, of the detected text with respect to the closest horizontal or vertical direction. After rotating the input image clockwise by this angle, the recognized text lines become horizontal or vertical. In combination with the orientation property it can be used to overlay recognition results correctly on the original image, by rotating either the original image or recognition results by a suitable angle around the center of the original image. If the angle cannot be confidently detected, this property is not present. If the image contains text at different angles, only part of the text will be recognized correctly.',
      })
      .exactOptional(),
  })
  .nullable()

export type OcrResultSchema = z.infer<typeof OcrResultSchema>

export const TagResultSchema = z
  .object({
    metadata: ImageMetadataSchema.exactOptional(),
    requestId: z
      .string()
      .nullable()
      .meta({ description: 'Id of the REST API request.' })
      .exactOptional(),
    tags: z
      .array(ImageTagSchema)
      .nullable()
      .meta({ description: 'A list of tags with confidence level.' })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description: 'The results of a image tag operation, including any tags and image metadata.',
  })

export type TagResultSchema = z.infer<typeof TagResultSchema>
