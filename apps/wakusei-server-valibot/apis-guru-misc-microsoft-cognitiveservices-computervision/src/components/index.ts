import * as v from 'valibot'

export const AdultInfoSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        adultScore: v.pipe(
          v.number(),
          v.description(
            'Score from 0 to 1 that indicates how much the content is considered adult-oriented within the image.',
          ),
        ),
        goreScore: v.pipe(
          v.number(),
          v.description('Score from 0 to 1 that indicates how gory is the image.'),
        ),
        isAdultContent: v.pipe(
          v.boolean(),
          v.description('A value indicating if the image contains adult-oriented content.'),
        ),
        isGoryContent: v.pipe(
          v.boolean(),
          v.description('A value indicating if the image is gory.'),
        ),
        isRacyContent: v.pipe(
          v.boolean(),
          v.description('A value indicating if the image is racy.'),
        ),
        racyScore: v.pipe(
          v.number(),
          v.description('Score from 0 to 1 that indicates how suggestive is the image.'),
        ),
      }),
    ),
  ),
  v.description(
    'An object describing whether the image contains adult-oriented content and/or is racy.',
  ),
)

export type AdultInfoSchema = v.InferOutput<typeof AdultInfoSchema>

export const BoundingRectSchema = v.pipe(
  v.partial(
    v.object({
      h: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Height measured from the top-left point of the area, in pixels.'),
      ),
      w: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Width measured from the top-left point of the area, in pixels.'),
      ),
      x: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('X-coordinate of the top left point of the area, in pixels.'),
      ),
      y: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Y-coordinate of the top left point of the area, in pixels.'),
      ),
    }),
  ),
  v.description('A bounding box for an area inside an image.'),
)

export type BoundingRectSchema = v.InferOutput<typeof BoundingRectSchema>

export const ImageMetadataSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        format: v.pipe(v.nullable(v.string()), v.description('Image format.')),
        height: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Image height, in pixels.'),
        ),
        width: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Image width, in pixels.'),
        ),
      }),
    ),
  ),
  v.description('Image metadata.'),
)

export type ImageMetadataSchema = v.InferOutput<typeof ImageMetadataSchema>

export const AreaOfInterestResultSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        areaOfInterest: BoundingRectSchema,
        metadata: ImageMetadataSchema,
        requestId: v.pipe(v.nullable(v.string()), v.description('Id of the REST API request.')),
      }),
    ),
  ),
  v.description('Result of AreaOfInterest operation.'),
)

export type AreaOfInterestResultSchema = v.InferOutput<typeof AreaOfInterestResultSchema>

export const FaceRectangleSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        height: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Height measured from the top-left point of the face, in pixels.'),
        ),
        left: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('X-coordinate of the top left point of the face, in pixels.'),
        ),
        top: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Y-coordinate of the top left point of the face, in pixels.'),
        ),
        width: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Width measured from the top-left point of the face, in pixels.'),
        ),
      }),
    ),
  ),
  v.description('An object describing face rectangle.'),
)

export type FaceRectangleSchema = v.InferOutput<typeof FaceRectangleSchema>

export const CelebritiesModelSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.number(),
          v.description(
            'Confidence level for the celebrity recognition as a value ranging from 0 to 1.',
          ),
        ),
        faceRectangle: FaceRectangleSchema,
        name: v.pipe(v.nullable(v.string()), v.description('Name of the celebrity.')),
      }),
    ),
  ),
  v.description('An object describing possible celebrity identification.'),
)

export type CelebritiesModelSchema = v.InferOutput<typeof CelebritiesModelSchema>

export const LandmarksModelSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.number(),
          v.description(
            'Confidence level for the landmark recognition as a value ranging from 0 to 1.',
          ),
        ),
        name: v.pipe(v.nullable(v.string()), v.description('Name of the landmark.')),
      }),
    ),
  ),
  v.description('A landmark recognized in the image.'),
)

export type LandmarksModelSchema = v.InferOutput<typeof LandmarksModelSchema>

export const CategoryDetailSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        celebrities: v.pipe(
          v.nullable(v.array(CelebritiesModelSchema)),
          v.description('An array of celebrities if any identified.'),
        ),
        landmarks: v.pipe(
          v.nullable(v.array(LandmarksModelSchema)),
          v.description('An array of landmarks if any identified.'),
        ),
      }),
    ),
  ),
  v.description('An object describing additional category details.'),
)

export type CategoryDetailSchema = v.InferOutput<typeof CategoryDetailSchema>

export const CategorySchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        detail: CategoryDetailSchema,
        name: v.pipe(v.nullable(v.string()), v.description('Name of the category.')),
        score: v.pipe(v.number(), v.description('Scoring of the category.')),
      }),
    ),
  ),
  v.description('An object describing identified category.'),
)

export type CategorySchema = v.InferOutput<typeof CategorySchema>

export const CelebrityResultsSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        celebrities: v.pipe(
          v.nullable(v.array(CelebritiesModelSchema)),
          v.description('List of celebrities recognized in the image.'),
        ),
        metadata: ImageMetadataSchema,
        requestId: v.pipe(v.nullable(v.string()), v.description('Id of the REST API request.')),
      }),
    ),
  ),
  v.description('Result of domain-specific classifications for the domain of celebrities.'),
)

export type CelebrityResultsSchema = v.InferOutput<typeof CelebrityResultsSchema>

export const ColorInfoSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        accentColor: v.pipe(v.nullable(v.string()), v.description('Possible accent color.')),
        dominantColorBackground: v.pipe(
          v.nullable(v.string()),
          v.description('Possible dominant background color.'),
        ),
        dominantColorForeground: v.pipe(
          v.nullable(v.string()),
          v.description('Possible dominant foreground color.'),
        ),
        dominantColors: v.pipe(
          v.nullable(v.array(v.nullable(v.string()))),
          v.description('An array of possible dominant colors.'),
        ),
        isBWImg: v.pipe(
          v.boolean(),
          v.description('A value indicating if the image is black and white.'),
        ),
      }),
    ),
  ),
  v.description('An object providing additional metadata describing color attributes.'),
)

export type ColorInfoSchema = v.InferOutput<typeof ColorInfoSchema>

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

type ObjectHierarchyType = {
  confidence?: number | undefined
  object?: (string | null) | undefined
  parent?: ObjectHierarchyType | undefined
} | null

export const ObjectHierarchySchema: v.GenericSchema<ObjectHierarchyType> = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.number(),
          v.description(
            'Confidence score of having observed the object in the image, as a value ranging from 0 to 1.',
          ),
        ),
        object: v.pipe(v.nullable(v.string()), v.description('Label for the object.')),
        parent: v.lazy(() => ObjectHierarchySchema),
      }),
    ),
  ),
  v.description('An object detected inside an image.'),
)

export type ObjectHierarchySchema = v.InferOutput<typeof ObjectHierarchySchema>

export const DetectedObjectSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.number(),
          v.description(
            'Confidence score of having observed the object in the image, as a value ranging from 0 to 1.',
          ),
        ),
        object: v.pipe(v.nullable(v.string()), v.description('Label for the object.')),
        parent: ObjectHierarchySchema,
        rectangle: BoundingRectSchema,
      }),
    ),
  ),
  v.description('An object detected in an image.'),
)

export type DetectedObjectSchema = v.InferOutput<typeof DetectedObjectSchema>

export const DetectResultSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        metadata: ImageMetadataSchema,
        objects: v.pipe(
          v.nullable(v.array(DetectedObjectSchema)),
          v.description('An array of detected objects.'),
          v.metadata({ readOnly: true }),
        ),
        requestId: v.pipe(v.nullable(v.string()), v.description('Id of the REST API request.')),
      }),
    ),
  ),
  v.description('Result of a DetectImage call.'),
)

export type DetectResultSchema = v.InferOutput<typeof DetectResultSchema>

export const DetectedBrandSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.number(),
          v.description(
            'Confidence score of having observed the brand in the image, as a value ranging from 0 to 1.',
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.nullable(v.string()),
          v.description('Label for the brand.'),
          v.metadata({ readOnly: true }),
        ),
        rectangle: BoundingRectSchema,
      }),
    ),
  ),
  v.description('A brand detected in an image.'),
)

export type DetectedBrandSchema = v.InferOutput<typeof DetectedBrandSchema>

export const DomainModelResultsSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        metadata: ImageMetadataSchema,
        requestId: v.pipe(v.nullable(v.string()), v.description('Id of the REST API request.')),
        result: v.pipe(v.object({}), v.description('Model-specific response.')),
      }),
    ),
  ),
  v.description(
    'Result of image analysis using a specific domain model including additional metadata.',
  ),
)

export type DomainModelResultsSchema = v.InferOutput<typeof DomainModelResultsSchema>

export const FaceDescriptionSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        age: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Possible age of the face.'),
        ),
        faceRectangle: FaceRectangleSchema,
        gender: v.pipe(
          v.nullable(v.picklist(['Male', 'Female'])),
          v.description('Possible gender of the face.'),
        ),
      }),
    ),
  ),
  v.description('An object describing a face identified in the image.'),
)

export type FaceDescriptionSchema = v.InferOutput<typeof FaceDescriptionSchema>

export const ImageCaptionSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.number(),
          v.description('The level of confidence the service has in the caption.'),
        ),
        text: v.pipe(v.nullable(v.string()), v.description('The text of the caption.')),
      }),
    ),
  ),
  v.description('An image caption, i.e. a brief description of what the image depicts.'),
)

export type ImageCaptionSchema = v.InferOutput<typeof ImageCaptionSchema>

export const ImageDescriptionDetailsSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        captions: v.pipe(
          v.nullable(v.array(ImageCaptionSchema)),
          v.description('A list of captions, sorted by confidence level.'),
        ),
        tags: v.pipe(
          v.nullable(v.array(v.nullable(v.string()))),
          v.description('A collection of image tags.'),
        ),
      }),
    ),
  ),
  v.description(
    'A collection of content tags, along with a list of captions sorted by confidence level, and image metadata.',
  ),
)

export type ImageDescriptionDetailsSchema = v.InferOutput<typeof ImageDescriptionDetailsSchema>

export const ImageTypeSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        clipArtType: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Confidence level that the image is a clip art.'),
        ),
        lineDrawingType: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Confidence level that the image is a line drawing.'),
        ),
      }),
    ),
  ),
  v.description('An object providing possible image types and matching confidence levels.'),
)

export type ImageTypeSchema = v.InferOutput<typeof ImageTypeSchema>

export const ImageTagSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.number(),
          v.description('The level of confidence that the entity was observed.'),
        ),
        hint: v.pipe(v.nullable(v.string()), v.description('Optional hint/details for this tag.')),
        name: v.pipe(v.nullable(v.string()), v.description('Name of the entity.')),
      }),
    ),
  ),
  v.description('An entity observation in the image, along with the confidence score.'),
)

export type ImageTagSchema = v.InferOutput<typeof ImageTagSchema>

export const ImageAnalysisSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        adult: AdultInfoSchema,
        brands: v.pipe(
          v.nullable(v.array(DetectedBrandSchema)),
          v.description('Array of brands detected in the image.'),
        ),
        categories: v.pipe(
          v.nullable(v.array(CategorySchema)),
          v.description('An array indicating identified categories.'),
        ),
        color: ColorInfoSchema,
        description: ImageDescriptionDetailsSchema,
        faces: v.pipe(
          v.nullable(v.array(FaceDescriptionSchema)),
          v.description('An array of possible faces within the image.'),
        ),
        imageType: ImageTypeSchema,
        metadata: ImageMetadataSchema,
        objects: v.pipe(
          v.nullable(v.array(DetectedObjectSchema)),
          v.description('Array of objects describing what was detected in the image.'),
        ),
        requestId: v.pipe(v.nullable(v.string()), v.description('Id of the REST API request.')),
        tags: v.pipe(
          v.nullable(v.array(ImageTagSchema)),
          v.description('A list of tags with confidence level.'),
        ),
      }),
    ),
  ),
  v.description('Result of AnalyzeImage operation.'),
)

export type ImageAnalysisSchema = v.InferOutput<typeof ImageAnalysisSchema>

export const ImageDescriptionSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        description: ImageDescriptionDetailsSchema,
        metadata: ImageMetadataSchema,
        requestId: v.pipe(v.nullable(v.string()), v.description('Id of the REST API request.')),
      }),
    ),
  ),
  v.description(
    'A collection of content tags, along with a list of captions sorted by confidence level, and image metadata.',
  ),
)

export type ImageDescriptionSchema = v.InferOutput<typeof ImageDescriptionSchema>

export const ImageUrlSchema = v.object({
  url: v.pipe(v.string(), v.description('Publicly reachable URL of an image.')),
})

export type ImageUrlSchema = v.InferOutput<typeof ImageUrlSchema>

export const LandmarkResultsSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        landmarks: v.pipe(
          v.nullable(v.array(LandmarksModelSchema)),
          v.description('List of landmarks recognized in the image.'),
        ),
        metadata: ImageMetadataSchema,
        requestId: v.pipe(v.nullable(v.string()), v.description('Id of the REST API request.')),
      }),
    ),
  ),
  v.description('Result of domain-specific classifications for the domain of landmarks.'),
)

export type LandmarkResultsSchema = v.InferOutput<typeof LandmarkResultsSchema>

export const ModelDescriptionSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        categories: v.pipe(
          v.nullable(v.array(v.nullable(v.string()))),
          v.description('Categories of the model.'),
        ),
        name: v.pipe(v.nullable(v.string()), v.description('The name of the model.')),
      }),
    ),
  ),
  v.description('An object describing supported model by name and categories.'),
)

export type ModelDescriptionSchema = v.InferOutput<typeof ModelDescriptionSchema>

export const ListModelsResultSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        models: v.pipe(
          v.nullable(v.array(ModelDescriptionSchema)),
          v.description('An array of supported models.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  ),
  v.description('Result of the List Domain Models operation.'),
)

export type ListModelsResultSchema = v.InferOutput<typeof ListModelsResultSchema>

export const OcrWordSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        boundingBox: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Bounding box of a recognized word. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
          ),
        ),
        text: v.pipe(v.nullable(v.string()), v.description('String value of a recognized word.')),
      }),
    ),
  ),
  v.description('Information on a recognized word.'),
)

export type OcrWordSchema = v.InferOutput<typeof OcrWordSchema>

export const OcrLineSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        boundingBox: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Bounding box of a recognized line. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
          ),
        ),
        words: v.pipe(
          v.nullable(v.array(OcrWordSchema)),
          v.description('An array of objects, where each object represents a recognized word.'),
        ),
      }),
    ),
  ),
  v.description('An object describing a single recognized line of text.'),
)

export type OcrLineSchema = v.InferOutput<typeof OcrLineSchema>

export const OcrRegionSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        boundingBox: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Bounding box of a recognized region. The four integers represent the x-coordinate of the left edge, the y-coordinate of the top edge, width, and height of the bounding box, in the coordinate system of the input image, after it has been rotated around its center according to the detected text angle (see textAngle property), with the origin at the top-left corner, and the y-axis pointing down.',
          ),
        ),
        lines: v.pipe(
          v.nullable(v.array(OcrLineSchema)),
          v.description('An array of recognized lines of text.'),
        ),
      }),
    ),
  ),
  v.description(
    'A region consists of multiple lines (e.g. a column of text in a multi-column document).',
  ),
)

export type OcrRegionSchema = v.InferOutput<typeof OcrRegionSchema>

export const OcrResultSchema = v.nullable(
  v.partial(
    v.object({
      language: v.pipe(
        v.nullable(v.string()),
        v.description('The BCP-47 language code of the text in the image.'),
      ),
      orientation: v.pipe(
        v.nullable(v.string()),
        v.description(
          "Orientation of the text recognized in the image, if requested. The value (up, down, left, or right) refers to the direction that the top of the recognized text is facing, after the image has been rotated around its center according to the detected text angle (see textAngle property).\r\nIf detection of the orientation was not requested, or no text is detected, the value is 'NotDetected'.",
        ),
      ),
      regions: v.pipe(
        v.nullable(v.array(OcrRegionSchema)),
        v.description(
          'An array of objects, where each object represents a region of recognized text.',
        ),
      ),
      textAngle: v.pipe(
        v.number(),
        v.description(
          'The angle, in radians, of the detected text with respect to the closest horizontal or vertical direction. After rotating the input image clockwise by this angle, the recognized text lines become horizontal or vertical. In combination with the orientation property it can be used to overlay recognition results correctly on the original image, by rotating either the original image or recognition results by a suitable angle around the center of the original image. If the angle cannot be confidently detected, this property is not present. If the image contains text at different angles, only part of the text will be recognized correctly.',
        ),
      ),
    }),
  ),
)

export type OcrResultSchema = v.InferOutput<typeof OcrResultSchema>

export const TagResultSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        metadata: ImageMetadataSchema,
        requestId: v.pipe(v.nullable(v.string()), v.description('Id of the REST API request.')),
        tags: v.pipe(
          v.nullable(v.array(ImageTagSchema)),
          v.description('A list of tags with confidence level.'),
        ),
      }),
    ),
  ),
  v.description('The results of a image tag operation, including any tags and image metadata.'),
)

export type TagResultSchema = v.InferOutput<typeof TagResultSchema>
