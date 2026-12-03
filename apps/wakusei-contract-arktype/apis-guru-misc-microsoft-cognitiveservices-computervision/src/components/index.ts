import { type, scope } from 'arktype'

export const AdultInfoSchema = type(
  type({
    'adultScore?': type('number').describe(
      'Score from 0 to 1 that indicates how much the content is considered adult-oriented within the image.',
    ),
    'goreScore?': type('number').describe(
      'Score from 0 to 1 that indicates how gory is the image.',
    ),
    'isAdultContent?': type('boolean').describe(
      'A value indicating if the image contains adult-oriented content.',
    ),
    'isGoryContent?': type('boolean').describe('A value indicating if the image is gory.'),
    'isRacyContent?': type('boolean').describe('A value indicating if the image is racy.'),
    'racyScore?': type('number').describe(
      'Score from 0 to 1 that indicates how suggestive is the image.',
    ),
  }),
)
  .or('null')
  .describe(
    'An object describing whether the image contains adult-oriented content and/or is racy.',
  )

export type AdultInfoSchema = typeof AdultInfoSchema.infer

export const BoundingRectSchema = type({
  'h?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Height measured from the top-left point of the area, in pixels.',
  ),
  'w?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Width measured from the top-left point of the area, in pixels.',
  ),
  'x?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'X-coordinate of the top left point of the area, in pixels.',
  ),
  'y?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Y-coordinate of the top left point of the area, in pixels.',
  ),
}).describe('A bounding box for an area inside an image.')

export type BoundingRectSchema = typeof BoundingRectSchema.infer

export const ImageMetadataSchema = type(
  type({
    'format?': type('string | null').describe('Image format.'),
    'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Image height, in pixels.',
    ),
    'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Image width, in pixels.',
    ),
  }),
)
  .or('null')
  .describe('Image metadata.')

export type ImageMetadataSchema = typeof ImageMetadataSchema.infer

export const AreaOfInterestResultSchema = type(
  type({
    'areaOfInterest?': BoundingRectSchema,
    'metadata?': ImageMetadataSchema,
    'requestId?': type('string | null').describe('Id of the REST API request.'),
  }),
)
  .or('null')
  .describe('Result of AreaOfInterest operation.')

export type AreaOfInterestResultSchema = typeof AreaOfInterestResultSchema.infer

export const FaceRectangleSchema = type(
  type({
    'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Height measured from the top-left point of the face, in pixels.',
    ),
    'left?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'X-coordinate of the top left point of the face, in pixels.',
    ),
    'top?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Y-coordinate of the top left point of the face, in pixels.',
    ),
    'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Width measured from the top-left point of the face, in pixels.',
    ),
  }),
)
  .or('null')
  .describe('An object describing face rectangle.')

export type FaceRectangleSchema = typeof FaceRectangleSchema.infer

export const CelebritiesModelSchema = type(
  type({
    'confidence?': type('number').describe(
      'Confidence level for the celebrity recognition as a value ranging from 0 to 1.',
    ),
    'faceRectangle?': FaceRectangleSchema,
    'name?': type('string | null').describe('Name of the celebrity.'),
  }),
)
  .or('null')
  .describe('An object describing possible celebrity identification.')

export type CelebritiesModelSchema = typeof CelebritiesModelSchema.infer

export const LandmarksModelSchema = type(
  type({
    'confidence?': type('number').describe(
      'Confidence level for the landmark recognition as a value ranging from 0 to 1.',
    ),
    'name?': type('string | null').describe('Name of the landmark.'),
  }),
)
  .or('null')
  .describe('A landmark recognized in the image.')

export type LandmarksModelSchema = typeof LandmarksModelSchema.infer

export const CategoryDetailSchema = type(
  type({
    'celebrities?': type(type(CelebritiesModelSchema).array())
      .or('null')
      .describe('An array of celebrities if any identified.'),
    'landmarks?': type(type(LandmarksModelSchema).array())
      .or('null')
      .describe('An array of landmarks if any identified.'),
  }),
)
  .or('null')
  .describe('An object describing additional category details.')

export type CategoryDetailSchema = typeof CategoryDetailSchema.infer

export const CategorySchema = type(
  type({
    'detail?': CategoryDetailSchema,
    'name?': type('string | null').describe('Name of the category.'),
    'score?': type('number').describe('Scoring of the category.'),
  }),
)
  .or('null')
  .describe('An object describing identified category.')

export type CategorySchema = typeof CategorySchema.infer

export const CelebrityResultsSchema = type(
  type({
    'celebrities?': type(type(CelebritiesModelSchema).array())
      .or('null')
      .describe('List of celebrities recognized in the image.'),
    'metadata?': ImageMetadataSchema,
    'requestId?': type('string | null').describe('Id of the REST API request.'),
  }),
)
  .or('null')
  .describe('Result of domain-specific classifications for the domain of celebrities.')

export type CelebrityResultsSchema = typeof CelebrityResultsSchema.infer

export const ColorInfoSchema = type(
  type({
    'accentColor?': type('string | null').describe('Possible accent color.'),
    'dominantColorBackground?': type('string | null').describe(
      'Possible dominant background color.',
    ),
    'dominantColorForeground?': type('string | null').describe(
      'Possible dominant foreground color.',
    ),
    'dominantColors?': type(type('string | null').array())
      .or('null')
      .describe('An array of possible dominant colors.'),
    'isBWImg?': type('boolean').describe('A value indicating if the image is black and white.'),
  }),
)
  .or('null')
  .describe('An object providing additional metadata describing color attributes.')

export type ColorInfoSchema = typeof ColorInfoSchema.infer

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

export const ObjectHierarchySchema = scope({
  ObjectHierarchySchema: [
    [
      {
        'confidence?': [
          'number',
          '@',
          'Confidence score of having observed the object in the image, as a value ranging from 0 to 1.',
        ],
        'object?': ['string | null', '@', 'Label for the object.'],
        'parent?': 'ObjectHierarchySchema',
      },
      '|',
      'null',
    ],
    '@',
    'An object detected inside an image.',
  ],
}).export().ObjectHierarchySchema

export type ObjectHierarchySchema = typeof ObjectHierarchySchema.infer

export const DetectedObjectSchema = type(
  type({
    'confidence?': type('number').describe(
      'Confidence score of having observed the object in the image, as a value ranging from 0 to 1.',
    ),
    'object?': type('string | null').describe('Label for the object.'),
    'parent?': ObjectHierarchySchema,
    'rectangle?': BoundingRectSchema,
  }),
)
  .or('null')
  .describe('An object detected in an image.')

export type DetectedObjectSchema = typeof DetectedObjectSchema.infer

export const DetectResultSchema = type(
  type({
    'metadata?': ImageMetadataSchema,
    'objects?': type(type(DetectedObjectSchema).array())
      .or('null')
      .describe('An array of detected objects.'),
    'requestId?': type('string | null').describe('Id of the REST API request.'),
  }),
)
  .or('null')
  .describe('Result of a DetectImage call.')

export type DetectResultSchema = typeof DetectResultSchema.infer

export const DetectedBrandSchema = type(
  type({
    'confidence?': type('number').describe(
      'Confidence score of having observed the brand in the image, as a value ranging from 0 to 1.',
    ),
    'name?': type('string | null').describe('Label for the brand.'),
    'rectangle?': BoundingRectSchema,
  }),
)
  .or('null')
  .describe('A brand detected in an image.')

export type DetectedBrandSchema = typeof DetectedBrandSchema.infer

export const DomainModelResultsSchema = type(
  type({
    'metadata?': ImageMetadataSchema,
    'requestId?': type('string | null').describe('Id of the REST API request.'),
    'result?': type({}).describe('Model-specific response.'),
  }),
)
  .or('null')
  .describe('Result of image analysis using a specific domain model including additional metadata.')

export type DomainModelResultsSchema = typeof DomainModelResultsSchema.infer

export const FaceDescriptionSchema = type(
  type({
    'age?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Possible age of the face.',
    ),
    'faceRectangle?': FaceRectangleSchema,
    'gender?': type("'Male' | 'Female' | null").describe('Possible gender of the face.'),
  }),
)
  .or('null')
  .describe('An object describing a face identified in the image.')

export type FaceDescriptionSchema = typeof FaceDescriptionSchema.infer

export const ImageCaptionSchema = type(
  type({
    'confidence?': type('number').describe(
      'The level of confidence the service has in the caption.',
    ),
    'text?': type('string | null').describe('The text of the caption.'),
  }),
)
  .or('null')
  .describe('An image caption, i.e. a brief description of what the image depicts.')

export type ImageCaptionSchema = typeof ImageCaptionSchema.infer

export const ImageDescriptionDetailsSchema = type(
  type({
    'captions?': type(type(ImageCaptionSchema).array())
      .or('null')
      .describe('A list of captions, sorted by confidence level.'),
    'tags?': type(type('string | null').array()).or('null').describe('A collection of image tags.'),
  }),
)
  .or('null')
  .describe(
    'A collection of content tags, along with a list of captions sorted by confidence level, and image metadata.',
  )

export type ImageDescriptionDetailsSchema = typeof ImageDescriptionDetailsSchema.infer

export const ImageTypeSchema = type(
  type({
    'clipArtType?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Confidence level that the image is a clip art.',
    ),
    'lineDrawingType?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('Confidence level that the image is a line drawing.'),
  }),
)
  .or('null')
  .describe('An object providing possible image types and matching confidence levels.')

export type ImageTypeSchema = typeof ImageTypeSchema.infer

export const ImageTagSchema = type(
  type({
    'confidence?': type('number').describe('The level of confidence that the entity was observed.'),
    'hint?': type('string | null').describe('Optional hint/details for this tag.'),
    'name?': type('string | null').describe('Name of the entity.'),
  }),
)
  .or('null')
  .describe('An entity observation in the image, along with the confidence score.')

export type ImageTagSchema = typeof ImageTagSchema.infer

export const ImageAnalysisSchema = type(
  type({
    'adult?': AdultInfoSchema,
    'brands?': type(type(DetectedBrandSchema).array())
      .or('null')
      .describe('Array of brands detected in the image.'),
    'categories?': type(type(CategorySchema).array())
      .or('null')
      .describe('An array indicating identified categories.'),
    'color?': ColorInfoSchema,
    'description?': ImageDescriptionDetailsSchema,
    'faces?': type(type(FaceDescriptionSchema).array())
      .or('null')
      .describe('An array of possible faces within the image.'),
    'imageType?': ImageTypeSchema,
    'metadata?': ImageMetadataSchema,
    'objects?': type(type(DetectedObjectSchema).array())
      .or('null')
      .describe('Array of objects describing what was detected in the image.'),
    'requestId?': type('string | null').describe('Id of the REST API request.'),
    'tags?': type(type(ImageTagSchema).array())
      .or('null')
      .describe('A list of tags with confidence level.'),
  }),
)
  .or('null')
  .describe('Result of AnalyzeImage operation.')

export type ImageAnalysisSchema = typeof ImageAnalysisSchema.infer

export const ImageDescriptionSchema = type(
  type({
    'description?': ImageDescriptionDetailsSchema,
    'metadata?': ImageMetadataSchema,
    'requestId?': type('string | null').describe('Id of the REST API request.'),
  }),
)
  .or('null')
  .describe(
    'A collection of content tags, along with a list of captions sorted by confidence level, and image metadata.',
  )

export type ImageDescriptionSchema = typeof ImageDescriptionSchema.infer

export const ImageUrlSchema = type({
  url: type('string').describe('Publicly reachable URL of an image.'),
})

export type ImageUrlSchema = typeof ImageUrlSchema.infer

export const LandmarkResultsSchema = type(
  type({
    'landmarks?': type(type(LandmarksModelSchema).array())
      .or('null')
      .describe('List of landmarks recognized in the image.'),
    'metadata?': ImageMetadataSchema,
    'requestId?': type('string | null').describe('Id of the REST API request.'),
  }),
)
  .or('null')
  .describe('Result of domain-specific classifications for the domain of landmarks.')

export type LandmarkResultsSchema = typeof LandmarkResultsSchema.infer

export const ModelDescriptionSchema = type(
  type({
    'categories?': type(type('string | null').array())
      .or('null')
      .describe('Categories of the model.'),
    'name?': type('string | null').describe('The name of the model.'),
  }),
)
  .or('null')
  .describe('An object describing supported model by name and categories.')

export type ModelDescriptionSchema = typeof ModelDescriptionSchema.infer

export const ListModelsResultSchema = type(
  type({
    'models?': type(type(ModelDescriptionSchema).array())
      .or('null')
      .describe('An array of supported models.'),
  }),
)
  .or('null')
  .describe('Result of the List Domain Models operation.')

export type ListModelsResultSchema = typeof ListModelsResultSchema.infer

export const OcrWordSchema = type(
  type({
    'boundingBox?': type('string | null').describe(
      'Bounding box of a recognized word. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
    ),
    'text?': type('string | null').describe('String value of a recognized word.'),
  }),
)
  .or('null')
  .describe('Information on a recognized word.')

export type OcrWordSchema = typeof OcrWordSchema.infer

export const OcrLineSchema = type(
  type({
    'boundingBox?': type('string | null').describe(
      'Bounding box of a recognized line. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
    ),
    'words?': type(type(OcrWordSchema).array())
      .or('null')
      .describe('An array of objects, where each object represents a recognized word.'),
  }),
)
  .or('null')
  .describe('An object describing a single recognized line of text.')

export type OcrLineSchema = typeof OcrLineSchema.infer

export const OcrRegionSchema = type(
  type({
    'boundingBox?': type('string | null').describe(
      'Bounding box of a recognized region. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
    ),
    'lines?': type(type(OcrLineSchema).array())
      .or('null')
      .describe('An array of recognized lines of text.'),
  }),
)
  .or('null')
  .describe(
    'A region consists of multiple lines (e.g. a column of text in a multi-column document).',
  )

export type OcrRegionSchema = typeof OcrRegionSchema.infer

export const OcrResultSchema = type(
  type({
    'language?': type('string | null').describe(
      'The BCP-47 language code of the text in the image.',
    ),
    'orientation?': type('string | null').describe(
      "Orientation of the text recognized in the image, if requested. The value (up, down, left, or right) refers to the direction that the top of the recognized text is facing, after the image has been rotated around its center according to the detected text angle (see textAngle property).\r\nIf detection of the orientation was not requested, or no text is detected, the value is 'NotDetected'.",
    ),
    'regions?': type(type(OcrRegionSchema).array())
      .or('null')
      .describe('An array of objects, where each object represents a region of recognized text.'),
    'textAngle?': type('number').describe(
      'The angle, in radians, of the detected text with respect to the closest horizontal or vertical direction. After rotating the input image clockwise by this angle, the recognized text lines become horizontal or vertical. In combination with the orientation property it can be used to overlay recognition results correctly on the original image, by rotating either the original image or recognition results by a suitable angle around the center of the original image. If the angle cannot be confidently detected, this property is not present. If the image contains text at different angles, only part of the text will be recognized correctly.',
    ),
  }),
).or('null')

export type OcrResultSchema = typeof OcrResultSchema.infer

export const TagResultSchema = type(
  type({
    'metadata?': ImageMetadataSchema,
    'requestId?': type('string | null').describe('Id of the REST API request.'),
    'tags?': type(type(ImageTagSchema).array())
      .or('null')
      .describe('A list of tags with confidence level.'),
  }),
)
  .or('null')
  .describe('The results of a image tag operation, including any tags and image metadata.')

export type TagResultSchema = typeof TagResultSchema.infer
