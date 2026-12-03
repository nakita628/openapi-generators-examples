import { Schema } from 'effect'

export const AdultInfoSchema = Schema.NullOr(
  Schema.Struct({
    adultScore: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Score from 0 to 1 that indicates how much the content is considered adult-oriented within the image.',
      }),
    ),
    goreScore: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Score from 0 to 1 that indicates how gory is the image.',
      }),
    ),
    isAdultContent: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'A value indicating if the image contains adult-oriented content.',
      }),
    ),
    isGoryContent: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'A value indicating if the image is gory.' }),
    ),
    isRacyContent: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'A value indicating if the image is racy.' }),
    ),
    racyScore: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Score from 0 to 1 that indicates how suggestive is the image.',
      }),
    ),
  }),
).annotate({
  description:
    'An object describing whether the image contains adult-oriented content and/or is racy.',
})

export type AdultInfoSchema = Schema.Schema.Type<typeof AdultInfoSchema>

export const BoundingRectSchema = Schema.Struct({
  h: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Height measured from the top-left point of the area, in pixels.',
    }),
  ),
  w: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Width measured from the top-left point of the area, in pixels.',
    }),
  ),
  x: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'X-coordinate of the top left point of the area, in pixels.',
    }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Y-coordinate of the top left point of the area, in pixels.',
    }),
  ),
}).annotate({ description: 'A bounding box for an area inside an image.' })

export type BoundingRectSchema = Schema.Schema.Type<typeof BoundingRectSchema>

export const ImageMetadataSchema = Schema.NullOr(
  Schema.Struct({
    format: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Image format.' }),
    ),
    height: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Image height, in pixels.' }),
    ),
    width: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Image width, in pixels.' }),
    ),
  }),
).annotate({ description: 'Image metadata.' })

export type ImageMetadataSchema = Schema.Schema.Type<typeof ImageMetadataSchema>

export const AreaOfInterestResultSchema = Schema.NullOr(
  Schema.Struct({
    areaOfInterest: Schema.optionalKey(BoundingRectSchema),
    metadata: Schema.optionalKey(ImageMetadataSchema),
    requestId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Id of the REST API request.' }),
    ),
  }),
).annotate({ description: 'Result of AreaOfInterest operation.' })

export type AreaOfInterestResultSchema = Schema.Schema.Type<typeof AreaOfInterestResultSchema>

export const FaceRectangleSchema = Schema.NullOr(
  Schema.Struct({
    height: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Height measured from the top-left point of the face, in pixels.',
      }),
    ),
    left: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'X-coordinate of the top left point of the face, in pixels.',
      }),
    ),
    top: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Y-coordinate of the top left point of the face, in pixels.',
      }),
    ),
    width: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Width measured from the top-left point of the face, in pixels.',
      }),
    ),
  }),
).annotate({ description: 'An object describing face rectangle.' })

export type FaceRectangleSchema = Schema.Schema.Type<typeof FaceRectangleSchema>

export const CelebritiesModelSchema = Schema.NullOr(
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Confidence level for the celebrity recognition as a value ranging from 0 to 1.',
      }),
    ),
    faceRectangle: Schema.optionalKey(FaceRectangleSchema),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Name of the celebrity.' }),
    ),
  }),
).annotate({ description: 'An object describing possible celebrity identification.' })

export type CelebritiesModelSchema = Schema.Schema.Type<typeof CelebritiesModelSchema>

export const LandmarksModelSchema = Schema.NullOr(
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Confidence level for the landmark recognition as a value ranging from 0 to 1.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Name of the landmark.' }),
    ),
  }),
).annotate({ description: 'A landmark recognized in the image.' })

export type LandmarksModelSchema = Schema.Schema.Type<typeof LandmarksModelSchema>

export const CategoryDetailSchema = Schema.NullOr(
  Schema.Struct({
    celebrities: Schema.optionalKey(
      Schema.NullOr(Schema.Array(CelebritiesModelSchema)).annotate({
        description: 'An array of celebrities if any identified.',
      }),
    ),
    landmarks: Schema.optionalKey(
      Schema.NullOr(Schema.Array(LandmarksModelSchema)).annotate({
        description: 'An array of landmarks if any identified.',
      }),
    ),
  }),
).annotate({ description: 'An object describing additional category details.' })

export type CategoryDetailSchema = Schema.Schema.Type<typeof CategoryDetailSchema>

export const CategorySchema = Schema.NullOr(
  Schema.Struct({
    detail: Schema.optionalKey(CategoryDetailSchema),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Name of the category.' }),
    ),
    score: Schema.optionalKey(Schema.Number.annotate({ description: 'Scoring of the category.' })),
  }),
).annotate({ description: 'An object describing identified category.' })

export type CategorySchema = Schema.Schema.Type<typeof CategorySchema>

export const CelebrityResultsSchema = Schema.NullOr(
  Schema.Struct({
    celebrities: Schema.optionalKey(
      Schema.NullOr(Schema.Array(CelebritiesModelSchema)).annotate({
        description: 'List of celebrities recognized in the image.',
      }),
    ),
    metadata: Schema.optionalKey(ImageMetadataSchema),
    requestId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Id of the REST API request.' }),
    ),
  }),
).annotate({
  description: 'Result of domain-specific classifications for the domain of celebrities.',
})

export type CelebrityResultsSchema = Schema.Schema.Type<typeof CelebrityResultsSchema>

export const ColorInfoSchema = Schema.NullOr(
  Schema.Struct({
    accentColor: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Possible accent color.' }),
    ),
    dominantColorBackground: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Possible dominant background color.' }),
    ),
    dominantColorForeground: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Possible dominant foreground color.' }),
    ),
    dominantColors: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.NullOr(Schema.String))).annotate({
        description: 'An array of possible dominant colors.',
      }),
    ),
    isBWImg: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'A value indicating if the image is black and white.',
      }),
    ),
  }),
).annotate({ description: 'An object providing additional metadata describing color attributes.' })

export type ColorInfoSchema = Schema.Schema.Type<typeof ColorInfoSchema>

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

type ObjectHierarchyType = {
  confidence?: number
  object?: string | null
  parent?: ObjectHierarchyType
} | null

export const ObjectHierarchySchema: Schema.Codec<ObjectHierarchyType, unknown> = Schema.NullOr(
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Confidence score of having observed the object in the image, as a value ranging from 0 to 1.',
      }),
    ),
    object: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Label for the object.' }),
    ),
    parent: Schema.optionalKey(Schema.suspend(() => ObjectHierarchySchema)),
  }),
).annotate({ description: 'An object detected inside an image.' })

export type ObjectHierarchySchema = Schema.Schema.Type<typeof ObjectHierarchySchema>

export const DetectedObjectSchema = Schema.NullOr(
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Confidence score of having observed the object in the image, as a value ranging from 0 to 1.',
      }),
    ),
    object: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Label for the object.' }),
    ),
    parent: Schema.optionalKey(ObjectHierarchySchema),
    rectangle: Schema.optionalKey(BoundingRectSchema),
  }),
).annotate({ description: 'An object detected in an image.' })

export type DetectedObjectSchema = Schema.Schema.Type<typeof DetectedObjectSchema>

export const DetectResultSchema = Schema.NullOr(
  Schema.Struct({
    metadata: Schema.optionalKey(ImageMetadataSchema),
    objects: Schema.optionalKey(
      Schema.NullOr(Schema.Array(DetectedObjectSchema)).annotate({
        description: 'An array of detected objects.',
        readOnly: true,
      }),
    ),
    requestId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Id of the REST API request.' }),
    ),
  }),
).annotate({ description: 'Result of a DetectImage call.' })

export type DetectResultSchema = Schema.Schema.Type<typeof DetectResultSchema>

export const DetectedBrandSchema = Schema.NullOr(
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Confidence score of having observed the brand in the image, as a value ranging from 0 to 1.',
        readOnly: true,
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Label for the brand.',
        readOnly: true,
      }),
    ),
    rectangle: Schema.optionalKey(BoundingRectSchema),
  }),
).annotate({ description: 'A brand detected in an image.' })

export type DetectedBrandSchema = Schema.Schema.Type<typeof DetectedBrandSchema>

export const DomainModelResultsSchema = Schema.NullOr(
  Schema.Struct({
    metadata: Schema.optionalKey(ImageMetadataSchema),
    requestId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Id of the REST API request.' }),
    ),
    result: Schema.optionalKey(
      Schema.Struct({}).annotate({ description: 'Model-specific response.' }),
    ),
  }),
).annotate({
  description:
    'Result of image analysis using a specific domain model including additional metadata.',
})

export type DomainModelResultsSchema = Schema.Schema.Type<typeof DomainModelResultsSchema>

export const FaceDescriptionSchema = Schema.NullOr(
  Schema.Struct({
    age: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Possible age of the face.' }),
    ),
    faceRectangle: Schema.optionalKey(FaceRectangleSchema),
    gender: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['Male', 'Female'])).annotate({
        description: 'Possible gender of the face.',
      }),
    ),
  }),
).annotate({ description: 'An object describing a face identified in the image.' })

export type FaceDescriptionSchema = Schema.Schema.Type<typeof FaceDescriptionSchema>

export const ImageCaptionSchema = Schema.NullOr(
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The level of confidence the service has in the caption.',
      }),
    ),
    text: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The text of the caption.' }),
    ),
  }),
).annotate({ description: 'An image caption, i.e. a brief description of what the image depicts.' })

export type ImageCaptionSchema = Schema.Schema.Type<typeof ImageCaptionSchema>

export const ImageDescriptionDetailsSchema = Schema.NullOr(
  Schema.Struct({
    captions: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ImageCaptionSchema)).annotate({
        description: 'A list of captions, sorted by confidence level.',
      }),
    ),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.NullOr(Schema.String))).annotate({
        description: 'A collection of image tags.',
      }),
    ),
  }),
).annotate({
  description:
    'A collection of content tags, along with a list of captions sorted by confidence level, and image metadata.',
})

export type ImageDescriptionDetailsSchema = Schema.Schema.Type<typeof ImageDescriptionDetailsSchema>

export const ImageTypeSchema = Schema.NullOr(
  Schema.Struct({
    clipArtType: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Confidence level that the image is a clip art.',
      }),
    ),
    lineDrawingType: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Confidence level that the image is a line drawing.',
      }),
    ),
  }),
).annotate({
  description: 'An object providing possible image types and matching confidence levels.',
})

export type ImageTypeSchema = Schema.Schema.Type<typeof ImageTypeSchema>

export const ImageTagSchema = Schema.NullOr(
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The level of confidence that the entity was observed.',
      }),
    ),
    hint: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Optional hint/details for this tag.' }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Name of the entity.' }),
    ),
  }),
).annotate({ description: 'An entity observation in the image, along with the confidence score.' })

export type ImageTagSchema = Schema.Schema.Type<typeof ImageTagSchema>

export const ImageAnalysisSchema = Schema.NullOr(
  Schema.Struct({
    adult: Schema.optionalKey(AdultInfoSchema),
    brands: Schema.optionalKey(
      Schema.NullOr(Schema.Array(DetectedBrandSchema)).annotate({
        description: 'Array of brands detected in the image.',
      }),
    ),
    categories: Schema.optionalKey(
      Schema.NullOr(Schema.Array(CategorySchema)).annotate({
        description: 'An array indicating identified categories.',
      }),
    ),
    color: Schema.optionalKey(ColorInfoSchema),
    description: Schema.optionalKey(ImageDescriptionDetailsSchema),
    faces: Schema.optionalKey(
      Schema.NullOr(Schema.Array(FaceDescriptionSchema)).annotate({
        description: 'An array of possible faces within the image.',
      }),
    ),
    imageType: Schema.optionalKey(ImageTypeSchema),
    metadata: Schema.optionalKey(ImageMetadataSchema),
    objects: Schema.optionalKey(
      Schema.NullOr(Schema.Array(DetectedObjectSchema)).annotate({
        description: 'Array of objects describing what was detected in the image.',
      }),
    ),
    requestId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Id of the REST API request.' }),
    ),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ImageTagSchema)).annotate({
        description: 'A list of tags with confidence level.',
      }),
    ),
  }),
).annotate({ description: 'Result of AnalyzeImage operation.' })

export type ImageAnalysisSchema = Schema.Schema.Type<typeof ImageAnalysisSchema>

export const ImageDescriptionSchema = Schema.NullOr(
  Schema.Struct({
    description: Schema.optionalKey(ImageDescriptionDetailsSchema),
    metadata: Schema.optionalKey(ImageMetadataSchema),
    requestId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Id of the REST API request.' }),
    ),
  }),
).annotate({
  description:
    'A collection of content tags, along with a list of captions sorted by confidence level, and image metadata.',
})

export type ImageDescriptionSchema = Schema.Schema.Type<typeof ImageDescriptionSchema>

export const ImageUrlSchema = Schema.Struct({
  url: Schema.String.annotate({ description: 'Publicly reachable URL of an image.' }),
})

export type ImageUrlSchema = Schema.Schema.Type<typeof ImageUrlSchema>

export const LandmarkResultsSchema = Schema.NullOr(
  Schema.Struct({
    landmarks: Schema.optionalKey(
      Schema.NullOr(Schema.Array(LandmarksModelSchema)).annotate({
        description: 'List of landmarks recognized in the image.',
      }),
    ),
    metadata: Schema.optionalKey(ImageMetadataSchema),
    requestId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Id of the REST API request.' }),
    ),
  }),
).annotate({
  description: 'Result of domain-specific classifications for the domain of landmarks.',
})

export type LandmarkResultsSchema = Schema.Schema.Type<typeof LandmarkResultsSchema>

export const ModelDescriptionSchema = Schema.NullOr(
  Schema.Struct({
    categories: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.NullOr(Schema.String))).annotate({
        description: 'Categories of the model.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The name of the model.' }),
    ),
  }),
).annotate({ description: 'An object describing supported model by name and categories.' })

export type ModelDescriptionSchema = Schema.Schema.Type<typeof ModelDescriptionSchema>

export const ListModelsResultSchema = Schema.NullOr(
  Schema.Struct({
    models: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ModelDescriptionSchema)).annotate({
        description: 'An array of supported models.',
        readOnly: true,
      }),
    ),
  }),
).annotate({ description: 'Result of the List Domain Models operation.' })

export type ListModelsResultSchema = Schema.Schema.Type<typeof ListModelsResultSchema>

export const OcrWordSchema = Schema.NullOr(
  Schema.Struct({
    boundingBox: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Bounding box of a recognized word. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
      }),
    ),
    text: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'String value of a recognized word.' }),
    ),
  }),
).annotate({ description: 'Information on a recognized word.' })

export type OcrWordSchema = Schema.Schema.Type<typeof OcrWordSchema>

export const OcrLineSchema = Schema.NullOr(
  Schema.Struct({
    boundingBox: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Bounding box of a recognized line. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
      }),
    ),
    words: Schema.optionalKey(
      Schema.NullOr(Schema.Array(OcrWordSchema)).annotate({
        description: 'An array of objects, where each object represents a recognized word.',
      }),
    ),
  }),
).annotate({ description: 'An object describing a single recognized line of text.' })

export type OcrLineSchema = Schema.Schema.Type<typeof OcrLineSchema>

export const OcrRegionSchema = Schema.NullOr(
  Schema.Struct({
    boundingBox: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Bounding box of a recognized region. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
      }),
    ),
    lines: Schema.optionalKey(
      Schema.NullOr(Schema.Array(OcrLineSchema)).annotate({
        description: 'An array of recognized lines of text.',
      }),
    ),
  }),
).annotate({
  description:
    'A region consists of multiple lines (e.g. a column of text in a multi-column document).',
})

export type OcrRegionSchema = Schema.Schema.Type<typeof OcrRegionSchema>

export const OcrResultSchema = Schema.NullOr(
  Schema.Struct({
    language: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The BCP-47 language code of the text in the image.',
      }),
    ),
    orientation: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "Orientation of the text recognized in the image, if requested. The value (up, down, left, or right) refers to the direction that the top of the recognized text is facing, after the image has been rotated around its center according to the detected text angle (see textAngle property).\r\nIf detection of the orientation was not requested, or no text is detected, the value is 'NotDetected'.",
      }),
    ),
    regions: Schema.optionalKey(
      Schema.NullOr(Schema.Array(OcrRegionSchema)).annotate({
        description:
          'An array of objects, where each object represents a region of recognized text.',
      }),
    ),
    textAngle: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'The angle, in radians, of the detected text with respect to the closest horizontal or vertical direction. After rotating the input image clockwise by this angle, the recognized text lines become horizontal or vertical. In combination with the orientation property it can be used to overlay recognition results correctly on the original image, by rotating either the original image or recognition results by a suitable angle around the center of the original image. If the angle cannot be confidently detected, this property is not present. If the image contains text at different angles, only part of the text will be recognized correctly.',
      }),
    ),
  }),
)

export type OcrResultSchema = Schema.Schema.Type<typeof OcrResultSchema>

export const TagResultSchema = Schema.NullOr(
  Schema.Struct({
    metadata: Schema.optionalKey(ImageMetadataSchema),
    requestId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Id of the REST API request.' }),
    ),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ImageTagSchema)).annotate({
        description: 'A list of tags with confidence level.',
      }),
    ),
  }),
).annotate({
  description: 'The results of a image tag operation, including any tags and image metadata.',
})

export type TagResultSchema = Schema.Schema.Type<typeof TagResultSchema>
