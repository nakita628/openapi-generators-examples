import * as v from 'valibot'

export const BoundingBoxSchema = v.pipe(
  v.object({
    height: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Height.'),
      v.metadata({ readOnly: false }),
    ),
    left: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Coordinate of the left boundary.'),
      v.metadata({ readOnly: false }),
    ),
    top: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Coordinate of the top boundary.'),
      v.metadata({ readOnly: false }),
    ),
    width: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Width.'),
      v.metadata({ readOnly: false }),
    ),
  }),
  v.description('Bounding box that defines a region of an image.'),
)

export type BoundingBoxSchema = v.InferOutput<typeof BoundingBoxSchema>

export const CustomVisionErrorSchema = v.object({
  code: v.pipe(
    v.picklist([
      'NoError',
      'BadRequest',
      'BadRequestExceededBatchSize',
      'BadRequestNotSupported',
      'BadRequestInvalidIds',
      'BadRequestProjectName',
      'BadRequestProjectNameNotUnique',
      'BadRequestProjectDescription',
      'BadRequestProjectUnknownDomain',
      'BadRequestProjectUnknownClassification',
      'BadRequestProjectUnsupportedDomainTypeChange',
      'BadRequestProjectUnsupportedExportPlatform',
      'BadRequestProjectImagePreprocessingSettings',
      'BadRequestProjectDuplicated',
      'BadRequestIterationName',
      'BadRequestIterationNameNotUnique',
      'BadRequestIterationDescription',
      'BadRequestIterationIsNotTrained',
      'BadRequestIterationValidationFailed',
      'BadRequestWorkspaceCannotBeModified',
      'BadRequestWorkspaceNotDeletable',
      'BadRequestTagName',
      'BadRequestTagNameNotUnique',
      'BadRequestTagDescription',
      'BadRequestTagType',
      'BadRequestMultipleNegativeTag',
      'BadRequestImageTags',
      'BadRequestImageRegions',
      'BadRequestNegativeAndRegularTagOnSameImage',
      'BadRequestRequiredParamIsNull',
      'BadRequestIterationIsPublished',
      'BadRequestInvalidPublishName',
      'BadRequestInvalidPublishTarget',
      'BadRequestUnpublishFailed',
      'BadRequestIterationNotPublished',
      'BadRequestSubscriptionApi',
      'BadRequestExceedProjectLimit',
      'BadRequestExceedIterationPerProjectLimit',
      'BadRequestExceedTagPerProjectLimit',
      'BadRequestExceedTagPerImageLimit',
      'BadRequestExceededQuota',
      'BadRequestCannotMigrateProjectWithName',
      'BadRequestNotLimitedTrial',
      'BadRequestImageBatch',
      'BadRequestImageStream',
      'BadRequestImageUrl',
      'BadRequestImageFormat',
      'BadRequestImageSizeBytes',
      'BadRequestImageExceededCount',
      'BadRequestTrainingNotNeeded',
      'BadRequestTrainingNotNeededButTrainingPipelineUpdated',
      'BadRequestTrainingValidationFailed',
      'BadRequestClassificationTrainingValidationFailed',
      'BadRequestMultiClassClassificationTrainingValidationFailed',
      'BadRequestMultiLabelClassificationTrainingValidationFailed',
      'BadRequestDetectionTrainingValidationFailed',
      'BadRequestTrainingAlreadyInProgress',
      'BadRequestDetectionTrainingNotAllowNegativeTag',
      'BadRequestInvalidEmailAddress',
      'BadRequestDomainNotSupportedForAdvancedTraining',
      'BadRequestExportPlatformNotSupportedForAdvancedTraining',
      'BadRequestReservedBudgetInHoursNotEnoughForAdvancedTraining',
      'BadRequestExportValidationFailed',
      'BadRequestExportAlreadyInProgress',
      'BadRequestPredictionIdsMissing',
      'BadRequestPredictionIdsExceededCount',
      'BadRequestPredictionTagsExceededCount',
      'BadRequestPredictionResultsExceededCount',
      'BadRequestPredictionInvalidApplicationName',
      'BadRequestPredictionInvalidQueryParameters',
      'BadRequestInvalidImportToken',
      'BadRequestExportWhileTraining',
      'BadRequestInvalid',
      'UnsupportedMediaType',
      'Forbidden',
      'ForbiddenUser',
      'ForbiddenUserResource',
      'ForbiddenUserSignupDisabled',
      'ForbiddenUserSignupAllowanceExceeded',
      'ForbiddenUserDoesNotExist',
      'ForbiddenUserDisabled',
      'ForbiddenUserInsufficientCapability',
      'ForbiddenDRModeEnabled',
      'ForbiddenInvalid',
      'NotFound',
      'NotFoundProject',
      'NotFoundProjectDefaultIteration',
      'NotFoundIteration',
      'NotFoundIterationPerformance',
      'NotFoundTag',
      'NotFoundImage',
      'NotFoundDomain',
      'NotFoundApimSubscription',
      'NotFoundInvalid',
      'Conflict',
      'ConflictInvalid',
      'ErrorUnknown',
      'ErrorIterationCopyFailed',
      'ErrorPreparePerformanceMigrationFailed',
      'ErrorProjectInvalidWorkspace',
      'ErrorProjectInvalidPipelineConfiguration',
      'ErrorProjectInvalidDomain',
      'ErrorProjectTrainingRequestFailed',
      'ErrorProjectImportRequestFailed',
      'ErrorProjectExportRequestFailed',
      'ErrorFeaturizationServiceUnavailable',
      'ErrorFeaturizationQueueTimeout',
      'ErrorFeaturizationInvalidFeaturizer',
      'ErrorFeaturizationAugmentationUnavailable',
      'ErrorFeaturizationUnrecognizedJob',
      'ErrorFeaturizationAugmentationError',
      'ErrorExporterInvalidPlatform',
      'ErrorExporterInvalidFeaturizer',
      'ErrorExporterInvalidClassifier',
      'ErrorPredictionServiceUnavailable',
      'ErrorPredictionModelNotFound',
      'ErrorPredictionModelNotCached',
      'ErrorPrediction',
      'ErrorPredictionStorage',
      'ErrorRegionProposal',
      'ErrorInvalid',
    ]),
    v.description('The error code.'),
  ),
  message: v.pipe(
    v.string(),
    v.description('A message explaining the error reported by the service.'),
  ),
})

export type CustomVisionErrorSchema = v.InferOutput<typeof CustomVisionErrorSchema>

export const DomainSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    exportable: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    type: v.pipe(v.picklist(['Classification', 'ObjectDetection']), v.metadata({ readOnly: true })),
  }),
)

export type DomainSchema = v.InferOutput<typeof DomainSchema>

export const ExportSchema = v.partial(
  v.object({
    downloadUri: v.pipe(
      v.string(),
      v.description('URI used to download the model.'),
      v.metadata({ readOnly: true }),
    ),
    flavor: v.pipe(
      v.nullable(
        v.picklist([
          'Linux',
          'Windows',
          'ONNX10',
          'ONNX12',
          'ARM',
          'TensorFlowNormal',
          'TensorFlowLite',
        ]),
      ),
      v.description(
        'Flavor of the export. These are specializations of the export platform.\r\nDocker platform has valid flavors: Linux, Windows, ARM.\r\nTensorflow platform has valid flavors: TensorFlowNormal, TensorFlowLite.\r\nONNX platform has valid flavors: ONNX10, ONNX12.',
      ),
      v.metadata({ readOnly: true }),
    ),
    newerVersionAvailable: v.pipe(
      v.boolean(),
      v.description(
        'Indicates an updated version of the export package is available and should be re-exported for the latest changes.',
      ),
      v.metadata({ readOnly: true }),
    ),
    platform: v.pipe(
      v.picklist(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK']),
      v.description('Platform of the export.'),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(
      v.picklist(['Exporting', 'Failed', 'Done']),
      v.description('Status of the export.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type ExportSchema = v.InferOutput<typeof ExportSchema>

export const ImageRegionSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  height: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description('Height.'),
    v.metadata({ readOnly: false }),
  ),
  left: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description('Coordinate of the left boundary.'),
    v.metadata({ readOnly: false }),
  ),
  regionId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  tagId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Id of the tag associated with this region.'),
    v.metadata({ readOnly: false }),
  ),
  tagName: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  top: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description('Coordinate of the top boundary.'),
    v.metadata({ readOnly: false }),
  ),
  width: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description('Width.'),
    v.metadata({ readOnly: false }),
  ),
})

export type ImageRegionSchema = v.InferOutput<typeof ImageRegionSchema>

export const ImageTagSchema = v.partial(
  v.object({
    created: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    tagId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    tagName: v.pipe(v.string(), v.metadata({ readOnly: true })),
  }),
)

export type ImageTagSchema = v.InferOutput<typeof ImageTagSchema>

export const ImageSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date the image was created.'),
        v.metadata({ readOnly: true }),
      ),
      height: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Height of the image.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Id of the image.'),
        v.metadata({ readOnly: true }),
      ),
      originalImageUri: v.pipe(
        v.string(),
        v.description('The URI to the original uploaded image.'),
        v.metadata({ readOnly: true }),
      ),
      regions: v.pipe(
        v.nullable(v.array(ImageRegionSchema)),
        v.description('Regions associated with this image.'),
        v.metadata({ readOnly: true }),
      ),
      resizedImageUri: v.pipe(
        v.string(),
        v.description('The URI to the (resized) image used for training.'),
        v.metadata({ readOnly: true }),
      ),
      tags: v.pipe(
        v.nullable(v.array(ImageTagSchema)),
        v.description('Tags associated with this image.'),
        v.metadata({ readOnly: true }),
      ),
      thumbnailUri: v.pipe(
        v.string(),
        v.description('The URI to the thumbnail of the original image.'),
        v.metadata({ readOnly: true }),
      ),
      width: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Width of the image.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Image model to be sent as JSON.'),
)

export type ImageSchema = v.InferOutput<typeof ImageSchema>

export const ImageCreateResultSchema = v.partial(
  v.object({
    image: ImageSchema,
    sourceUrl: v.pipe(
      v.string(),
      v.description('Source URL of the image.'),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(
      v.picklist([
        'OK',
        'OKDuplicate',
        'ErrorSource',
        'ErrorImageFormat',
        'ErrorImageSize',
        'ErrorStorage',
        'ErrorLimitExceed',
        'ErrorTagLimitExceed',
        'ErrorRegionLimitExceed',
        'ErrorUnknown',
        'ErrorNegativeAndRegularTagOnSameImage',
      ]),
      v.description('Status of the image creation.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type ImageCreateResultSchema = v.InferOutput<typeof ImageCreateResultSchema>

export const ImageCreateSummarySchema = v.partial(
  v.object({
    images: v.pipe(
      v.array(ImageCreateResultSchema),
      v.description('List of the image creation results.'),
      v.metadata({ readOnly: true }),
    ),
    isBatchSuccessful: v.pipe(
      v.boolean(),
      v.description(
        'True if all of the images in the batch were created successfully, otherwise false.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type ImageCreateSummarySchema = v.InferOutput<typeof ImageCreateSummarySchema>

export const RegionSchema = v.object({
  height: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description('Height.'),
    v.metadata({ readOnly: false }),
  ),
  left: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description('Coordinate of the left boundary.'),
    v.metadata({ readOnly: false }),
  ),
  tagId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Id of the tag associated with this region.'),
    v.metadata({ readOnly: false }),
  ),
  top: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description('Coordinate of the top boundary.'),
    v.metadata({ readOnly: false }),
  ),
  width: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description('Width.'),
    v.metadata({ readOnly: false }),
  ),
})

export type RegionSchema = v.InferOutput<typeof RegionSchema>

export const ImageFileCreateEntrySchema = v.partial(
  v.object({
    contents: v.pipe(v.string(), v.metadata({ readOnly: false })),
    name: v.pipe(v.string(), v.metadata({ readOnly: false })),
    regions: v.pipe(v.array(RegionSchema), v.metadata({ readOnly: false })),
    tagIds: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.metadata({ readOnly: false }),
    ),
  }),
)

export type ImageFileCreateEntrySchema = v.InferOutput<typeof ImageFileCreateEntrySchema>

export const ImageFileCreateBatchSchema = v.partial(
  v.object({
    images: v.pipe(v.array(ImageFileCreateEntrySchema), v.metadata({ readOnly: false })),
    tagIds: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.metadata({ readOnly: false }),
    ),
  }),
)

export type ImageFileCreateBatchSchema = v.InferOutput<typeof ImageFileCreateBatchSchema>

export const ImageIdCreateEntrySchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Id of the image.'),
      v.metadata({ readOnly: false }),
    ),
    regions: v.pipe(v.array(RegionSchema), v.metadata({ readOnly: false })),
    tagIds: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.metadata({ readOnly: false }),
    ),
  }),
)

export type ImageIdCreateEntrySchema = v.InferOutput<typeof ImageIdCreateEntrySchema>

export const ImageIdCreateBatchSchema = v.partial(
  v.object({
    images: v.pipe(v.array(ImageIdCreateEntrySchema), v.metadata({ readOnly: false })),
    tagIds: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.metadata({ readOnly: false }),
    ),
  }),
)

export type ImageIdCreateBatchSchema = v.InferOutput<typeof ImageIdCreateBatchSchema>

export const PredictionSchema = v.pipe(
  v.partial(
    v.object({
      boundingBox: BoundingBoxSchema,
      probability: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Probability of the tag.'),
        v.metadata({ readOnly: true }),
      ),
      tagId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Id of the predicted tag.'),
        v.metadata({ readOnly: true }),
      ),
      tagName: v.pipe(
        v.nullable(v.string()),
        v.description('Name of the predicted tag.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Prediction result.'),
)

export type PredictionSchema = v.InferOutput<typeof PredictionSchema>

export const ImagePerformanceSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      height: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      imageUri: v.pipe(v.string(), v.metadata({ readOnly: true })),
      predictions: v.pipe(v.nullable(v.array(PredictionSchema)), v.metadata({ readOnly: true })),
      regions: v.pipe(v.nullable(v.array(ImageRegionSchema)), v.metadata({ readOnly: true })),
      tags: v.pipe(v.nullable(v.array(ImageTagSchema)), v.metadata({ readOnly: true })),
      thumbnailUri: v.pipe(v.string(), v.metadata({ readOnly: true })),
      width: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Image performance model.'),
)

export type ImagePerformanceSchema = v.InferOutput<typeof ImagePerformanceSchema>

export const ImagePredictionSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date this prediction was created.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Prediction Id.'),
        v.metadata({ readOnly: true }),
      ),
      iteration: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Iteration Id.'),
        v.metadata({ readOnly: true }),
      ),
      predictions: v.pipe(
        v.array(PredictionSchema),
        v.description('List of predictions.'),
        v.metadata({ readOnly: true }),
      ),
      project: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Project Id.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Result of an image prediction request.'),
)

export type ImagePredictionSchema = v.InferOutput<typeof ImagePredictionSchema>

export const ImageProcessingSettingsSchema = v.pipe(
  v.partial(
    v.object({
      augmentationMethods: v.pipe(
        v.nullable(v.record(v.string(), v.boolean())),
        v.description(
          'Gets or sets enabled image transforms. The key corresponds to the transform name. If value is set to true, then correspondent transform is enabled. Otherwise this transform will not be used.\r\nAugmentation will be uniformly distributed among enabled transforms.',
        ),
        v.metadata({ readOnly: false }),
      ),
    }),
  ),
  v.description('Represents image preprocessing settings used by image augmentation.'),
)

export type ImageProcessingSettingsSchema = v.InferOutput<typeof ImageProcessingSettingsSchema>

export const ImageRegionCreateEntrySchema = v.pipe(
  v.object({
    height: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Height.'),
      v.metadata({ readOnly: false }),
    ),
    imageId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Id of the image.'),
      v.metadata({ readOnly: false }),
    ),
    left: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Coordinate of the left boundary.'),
      v.metadata({ readOnly: false }),
    ),
    tagId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Id of the tag associated with this region.'),
      v.metadata({ readOnly: false }),
    ),
    top: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Coordinate of the top boundary.'),
      v.metadata({ readOnly: false }),
    ),
    width: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Width.'),
      v.metadata({ readOnly: false }),
    ),
  }),
  v.description('Entry associating a region to an image.'),
)

export type ImageRegionCreateEntrySchema = v.InferOutput<typeof ImageRegionCreateEntrySchema>

export const ImageRegionCreateBatchSchema = v.pipe(
  v.partial(
    v.object({
      regions: v.pipe(v.array(ImageRegionCreateEntrySchema), v.metadata({ readOnly: false })),
    }),
  ),
  v.description('Batch of image region information to create.'),
)

export type ImageRegionCreateBatchSchema = v.InferOutput<typeof ImageRegionCreateBatchSchema>

export const ImageRegionCreateResultSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  height: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description('Height.'),
    v.metadata({ readOnly: false }),
  ),
  imageId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  left: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description('Coordinate of the left boundary.'),
    v.metadata({ readOnly: false }),
  ),
  regionId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  tagId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Id of the tag associated with this region.'),
    v.metadata({ readOnly: false }),
  ),
  tagName: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  top: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description('Coordinate of the top boundary.'),
    v.metadata({ readOnly: false }),
  ),
  width: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description('Width.'),
    v.metadata({ readOnly: false }),
  ),
})

export type ImageRegionCreateResultSchema = v.InferOutput<typeof ImageRegionCreateResultSchema>

export const ImageRegionCreateSummarySchema = v.partial(
  v.object({
    created: v.pipe(
      v.nullable(v.array(ImageRegionCreateResultSchema)),
      v.metadata({ readOnly: false }),
    ),
    duplicated: v.pipe(
      v.nullable(v.array(ImageRegionCreateEntrySchema)),
      v.metadata({ readOnly: false }),
    ),
    exceeded: v.pipe(
      v.nullable(v.array(ImageRegionCreateEntrySchema)),
      v.metadata({ readOnly: false }),
    ),
  }),
)

export type ImageRegionCreateSummarySchema = v.InferOutput<typeof ImageRegionCreateSummarySchema>

export const RegionProposalSchema = v.partial(
  v.object({
    boundingBox: BoundingBoxSchema,
    confidence: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type RegionProposalSchema = v.InferOutput<typeof RegionProposalSchema>

export const ImageRegionProposalSchema = v.partial(
  v.object({
    imageId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    projectId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    proposals: v.pipe(v.array(RegionProposalSchema), v.metadata({ readOnly: true })),
  }),
)

export type ImageRegionProposalSchema = v.InferOutput<typeof ImageRegionProposalSchema>

export const ImageTagCreateEntrySchema = v.pipe(
  v.partial(
    v.object({
      imageId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Id of the image.'),
        v.metadata({ readOnly: false }),
      ),
      tagId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Id of the tag.'),
        v.metadata({ readOnly: false }),
      ),
    }),
  ),
  v.description('Entry associating a tag to an image.'),
)

export type ImageTagCreateEntrySchema = v.InferOutput<typeof ImageTagCreateEntrySchema>

export const ImageTagCreateBatchSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.pipe(
        v.array(ImageTagCreateEntrySchema),
        v.description('Image Tag entries to include in this batch.'),
        v.metadata({ readOnly: false }),
      ),
    }),
  ),
  v.description('Batch of image tags.'),
)

export type ImageTagCreateBatchSchema = v.InferOutput<typeof ImageTagCreateBatchSchema>

export const ImageTagCreateSummarySchema = v.partial(
  v.object({
    created: v.pipe(
      v.nullable(v.array(ImageTagCreateEntrySchema)),
      v.metadata({ readOnly: false }),
    ),
    duplicated: v.pipe(
      v.nullable(v.array(ImageTagCreateEntrySchema)),
      v.metadata({ readOnly: false }),
    ),
    exceeded: v.pipe(
      v.nullable(v.array(ImageTagCreateEntrySchema)),
      v.metadata({ readOnly: false }),
    ),
  }),
)

export type ImageTagCreateSummarySchema = v.InferOutput<typeof ImageTagCreateSummarySchema>

export const ImageUrlSchema = v.pipe(
  v.object({
    url: v.pipe(v.string(), v.description('Url of the image.'), v.metadata({ readOnly: false })),
  }),
  v.description('Image url.'),
)

export type ImageUrlSchema = v.InferOutput<typeof ImageUrlSchema>

export const ImageUrlCreateEntrySchema = v.object({
  regions: v.optional(v.pipe(v.array(RegionSchema), v.metadata({ readOnly: false }))),
  tagIds: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.metadata({ readOnly: false }),
    ),
  ),
  url: v.pipe(v.string(), v.description('Url of the image.'), v.metadata({ readOnly: false })),
})

export type ImageUrlCreateEntrySchema = v.InferOutput<typeof ImageUrlCreateEntrySchema>

export const ImageUrlCreateBatchSchema = v.partial(
  v.object({
    images: v.pipe(v.array(ImageUrlCreateEntrySchema), v.metadata({ readOnly: false })),
    tagIds: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.metadata({ readOnly: false }),
    ),
  }),
)

export type ImageUrlCreateBatchSchema = v.InferOutput<typeof ImageUrlCreateBatchSchema>

export const IterationSchema = v.pipe(
  v.object({
    classificationType: v.optional(
      v.pipe(
        v.nullable(v.picklist(['Multiclass', 'Multilabel'])),
        v.description('Gets the classification type of the project.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Gets the time this iteration was completed.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    domainId: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('Get or sets a guid of the domain the iteration has been trained on.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    exportable: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the iteration can be exported to another format for download.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    exportableTo: v.optional(
      v.pipe(
        v.array(v.picklist(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK'])),
        v.description('A set of platforms this iteration can export to.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Gets the id of the iteration.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    lastModified: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Gets the time this iteration was last modified.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Gets or sets the name of the iteration.'),
      v.metadata({ readOnly: false }),
    ),
    originalPublishResourceId: v.optional(
      v.pipe(
        v.string(),
        v.description('Resource Provider Id this iteration was originally published to.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    projectId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Gets the project id of the iteration.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    publishName: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of the published model.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    reservedBudgetInHours: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Gets the reserved advanced training budget for the iteration.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description('Gets the current iteration status.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    trainedAt: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Gets the time this iteration was last modified.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    trainingTimeInMinutes: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Gets the training time for the iteration.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    trainingType: v.optional(
      v.pipe(
        v.picklist(['Regular', 'Advanced']),
        v.description('Gets the training type of the iteration.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('Iteration model to be sent over JSON.'),
)

export type IterationSchema = v.InferOutput<typeof IterationSchema>

export const TagPerformanceSchema = v.pipe(
  v.partial(
    v.object({
      averagePrecision: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description('Gets the average precision when applicable.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      precision: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Gets the precision.'),
        v.metadata({ readOnly: true }),
      ),
      precisionStdDeviation: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Gets the standard deviation for the precision.'),
        v.metadata({ readOnly: true }),
      ),
      recall: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Gets the recall.'),
        v.metadata({ readOnly: true }),
      ),
      recallStdDeviation: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Gets the standard deviation for the recall.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents performance data for a particular tag in a trained iteration.'),
)

export type TagPerformanceSchema = v.InferOutput<typeof TagPerformanceSchema>

export const IterationPerformanceSchema = v.pipe(
  v.partial(
    v.object({
      averagePrecision: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description('Gets the average precision when applicable.'),
        v.metadata({ readOnly: true }),
      ),
      perTagPerformance: v.pipe(
        v.array(TagPerformanceSchema),
        v.description('Gets the per-tag performance details for this iteration.'),
        v.metadata({ readOnly: true }),
      ),
      precision: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Gets the precision.'),
        v.metadata({ readOnly: true }),
      ),
      precisionStdDeviation: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Gets the standard deviation for the precision.'),
        v.metadata({ readOnly: true }),
      ),
      recall: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Gets the recall.'),
        v.metadata({ readOnly: true }),
      ),
      recallStdDeviation: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Gets the standard deviation for the recall.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents the detailed performance data for a trained iteration.'),
)

export type IterationPerformanceSchema = v.InferOutput<typeof IterationPerformanceSchema>

export const StoredImagePredictionSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date this prediction was created.'),
        v.metadata({ readOnly: true }),
      ),
      domain: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Domain used for the prediction.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Prediction Id.'),
        v.metadata({ readOnly: true }),
      ),
      iteration: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Iteration Id.'),
        v.metadata({ readOnly: true }),
      ),
      originalImageUri: v.pipe(
        v.string(),
        v.description('The URI to the original prediction image.'),
        v.metadata({ readOnly: true }),
      ),
      predictions: v.pipe(
        v.array(PredictionSchema),
        v.description('List of predictions.'),
        v.metadata({ readOnly: true }),
      ),
      project: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Project Id.'),
        v.metadata({ readOnly: true }),
      ),
      resizedImageUri: v.pipe(
        v.string(),
        v.description('The URI to the (resized) prediction image.'),
        v.metadata({ readOnly: true }),
      ),
      thumbnailUri: v.pipe(
        v.string(),
        v.description('The URI to the thumbnail of the original prediction image.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Result of an image prediction request.'),
)

export type StoredImagePredictionSchema = v.InferOutput<typeof StoredImagePredictionSchema>

export const PredictionQueryTagSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: false }),
    ),
    maxThreshold: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.metadata({ readOnly: false }),
    ),
    minThreshold: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.metadata({ readOnly: false }),
    ),
  }),
)

export type PredictionQueryTagSchema = v.InferOutput<typeof PredictionQueryTagSchema>

export const PredictionQueryTokenSchema = v.partial(
  v.object({
    application: v.pipe(v.string(), v.metadata({ readOnly: false })),
    continuation: v.pipe(v.string(), v.metadata({ readOnly: false })),
    endTime: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: false }),
    ),
    iterationId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.metadata({ readOnly: false }),
    ),
    maxCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ readOnly: false }),
    ),
    orderBy: v.pipe(v.picklist(['Newest', 'Oldest', 'Suggested']), v.metadata({ readOnly: false })),
    session: v.pipe(v.string(), v.metadata({ readOnly: false })),
    startTime: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ readOnly: false }),
    ),
    tags: v.pipe(v.array(PredictionQueryTagSchema), v.metadata({ readOnly: false })),
  }),
)

export type PredictionQueryTokenSchema = v.InferOutput<typeof PredictionQueryTokenSchema>

export const PredictionQueryResultSchema = v.pipe(
  v.partial(
    v.object({
      results: v.pipe(
        v.array(StoredImagePredictionSchema),
        v.description('Result of an prediction request.'),
        v.metadata({ readOnly: true }),
      ),
      token: PredictionQueryTokenSchema,
    }),
  ),
  v.description(
    'Query result of the prediction images that were sent to your prediction endpoint.',
  ),
)

export type PredictionQueryResultSchema = v.InferOutput<typeof PredictionQueryResultSchema>

export const ProjectSettingsSchema = v.pipe(
  v.partial(
    v.object({
      classificationType: v.pipe(
        v.nullable(v.picklist(['Multiclass', 'Multilabel'])),
        v.description('Gets or sets the classification type of the project.'),
        v.metadata({ readOnly: false }),
      ),
      detectionParameters: v.pipe(
        v.string(),
        v.description('Detection parameters in use, if any.'),
        v.metadata({ readOnly: true }),
      ),
      domainId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Gets or sets the id of the Domain to use with this project.'),
        v.metadata({ readOnly: false }),
      ),
      imageProcessingSettings: ImageProcessingSettingsSchema,
      targetExportPlatforms: v.pipe(
        v.array(v.picklist(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK'])),
        v.description('A list of ExportPlatform that the trained model should be able to support.'),
        v.metadata({ readOnly: false }),
      ),
      useNegativeSet: v.pipe(
        v.nullable(v.boolean()),
        v.description('Indicates if negative set is being used.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents settings associated with a project.'),
)

export type ProjectSettingsSchema = v.InferOutput<typeof ProjectSettingsSchema>

export const ProjectSchema = v.pipe(
  v.object({
    created: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Gets the date this project was created.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('Gets or sets the description of the project.'),
      v.metadata({ readOnly: false }),
    ),
    drModeEnabled: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Gets if the Disaster Recovery (DR) mode is on, indicating the project is temporarily read-only.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Gets the project id.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    lastModified: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Gets the date this project was last modified.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Gets or sets the name of the project.'),
      v.metadata({ readOnly: false }),
    ),
    settings: ProjectSettingsSchema,
    status: v.optional(
      v.pipe(
        v.picklist(['Succeeded', 'Importing', 'Failed']),
        v.description('Gets the status of the project.'),
        v.metadata({ readOnly: false }),
      ),
    ),
    thumbnailUri: v.optional(
      v.pipe(
        v.string(),
        v.description('Gets the thumbnail url representing the image.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('Represents a project.'),
)

export type ProjectSchema = v.InferOutput<typeof ProjectSchema>

export const ProjectExportSchema = v.pipe(
  v.partial(
    v.object({
      estimatedImportTimeInMS: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Estimated time this project will take to import, can change based on network connectivity and load between\r\nsource and destination regions.',
        ),
        v.metadata({ readOnly: true }),
      ),
      imageCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Count of images that will be exported.'),
        v.metadata({ readOnly: true }),
      ),
      iterationCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Count of iterations that will be exported.'),
        v.metadata({ readOnly: true }),
      ),
      regionCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Count of regions that will be exported.'),
        v.metadata({ readOnly: true }),
      ),
      tagCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Count of tags that will be exported.'),
        v.metadata({ readOnly: true }),
      ),
      token: v.pipe(
        v.string(),
        v.description(
          'Opaque token that should be passed to ImportProject to perform the import. This token grants access to import this\r\nproject to all that have the token.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents information about a project export.'),
)

export type ProjectExportSchema = v.InferOutput<typeof ProjectExportSchema>

export const StoredSuggestedTagAndRegionSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date this prediction was created.'),
        v.metadata({ readOnly: true }),
      ),
      domain: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Domain used for the prediction.'),
        v.metadata({ readOnly: true }),
      ),
      height: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Height of the resized image.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Prediction Id.'),
        v.metadata({ readOnly: true }),
      ),
      iteration: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Iteration Id.'),
        v.metadata({ readOnly: true }),
      ),
      originalImageUri: v.pipe(
        v.string(),
        v.description('The URI to the original prediction image.'),
        v.metadata({ readOnly: true }),
      ),
      predictionUncertainty: v.pipe(
        v.number(),
        v.description('Uncertainty (entropy) of suggested tags or regions per image.'),
        v.metadata({ readOnly: true }),
      ),
      predictions: v.pipe(
        v.array(PredictionSchema),
        v.description('List of predictions.'),
        v.metadata({ readOnly: true }),
      ),
      project: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Project Id.'),
        v.metadata({ readOnly: true }),
      ),
      resizedImageUri: v.pipe(
        v.string(),
        v.description('The URI to the (resized) prediction image.'),
        v.metadata({ readOnly: true }),
      ),
      thumbnailUri: v.pipe(
        v.string(),
        v.description('The URI to the thumbnail of the original prediction image.'),
        v.metadata({ readOnly: true }),
      ),
      width: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Width of the resized image.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Result of a suggested tags and regions request of the untagged image.'),
)

export type StoredSuggestedTagAndRegionSchema = v.InferOutput<
  typeof StoredSuggestedTagAndRegionSchema
>

export const SuggestedTagAndRegionSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date this prediction was created.'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Prediction Id.'),
        v.metadata({ readOnly: true }),
      ),
      iteration: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Iteration Id.'),
        v.metadata({ readOnly: true }),
      ),
      predictionUncertainty: v.pipe(
        v.number(),
        v.description('Uncertainty (entropy) of suggested tags or regions per image.'),
        v.metadata({ readOnly: true }),
      ),
      predictions: v.pipe(
        v.array(PredictionSchema),
        v.description('List of predictions.'),
        v.metadata({ readOnly: true }),
      ),
      project: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Project Id.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Result of a suggested tags and regions request.'),
)

export type SuggestedTagAndRegionSchema = v.InferOutput<typeof SuggestedTagAndRegionSchema>

export const SuggestedTagAndRegionQueryTokenSchema = v.pipe(
  v.partial(
    v.object({
      continuation: v.pipe(
        v.string(),
        v.description(
          'Continuation Id for database pagination. Initially null but later used to paginate.',
        ),
        v.metadata({ readOnly: false }),
      ),
      maxCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum number of results you want to be returned in the response.'),
        v.metadata({ readOnly: false }),
      ),
      session: v.pipe(
        v.string(),
        v.description(
          'SessionId for database query. Initially set to null but later used to paginate.',
        ),
        v.metadata({ readOnly: false }),
      ),
      sortBy: v.pipe(
        v.picklist(['UncertaintyAscending', 'UncertaintyDescending']),
        v.description('OrderBy. Ordering mechanism for your results.'),
        v.metadata({ readOnly: false }),
      ),
      tagIds: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('Existing TagIds in project to filter suggested tags on.'),
        v.metadata({ readOnly: false }),
      ),
      threshold: v.pipe(
        v.number(),
        v.description('Confidence threshold to filter suggested tags on.'),
        v.metadata({ readOnly: false }),
      ),
    }),
  ),
  v.description(
    'Contains properties we need to fetch suggested tags for. For the first call, Session and continuation set to null.\r\nThen on subsequent calls, uses the session/continuation from the previous SuggestedTagAndRegionQuery result to fetch additional results.',
  ),
)

export type SuggestedTagAndRegionQueryTokenSchema = v.InferOutput<
  typeof SuggestedTagAndRegionQueryTokenSchema
>

export const SuggestedTagAndRegionQuerySchema = v.pipe(
  v.partial(
    v.object({
      results: v.pipe(
        v.array(StoredSuggestedTagAndRegionSchema),
        v.description('Result of a suggested tags and regions request of the untagged image.'),
        v.metadata({ readOnly: true }),
      ),
      token: SuggestedTagAndRegionQueryTokenSchema,
    }),
  ),
  v.description(
    'The array of result images and token containing session and continuation Ids for the next query.',
  ),
)

export type SuggestedTagAndRegionQuerySchema = v.InferOutput<
  typeof SuggestedTagAndRegionQuerySchema
>

export const TagSchema = v.pipe(
  v.object({
    description: v.pipe(
      v.nullable(v.string()),
      v.description('Gets or sets the description of the tag.'),
      v.metadata({ readOnly: false }),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Gets the Tag ID.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    imageCount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Gets the number of images with this tag.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Gets or sets the name of the tag.'),
      v.metadata({ readOnly: false }),
    ),
    type: v.pipe(
      v.picklist(['Regular', 'Negative']),
      v.description('Gets or sets the type of the tag.'),
      v.metadata({ readOnly: false }),
    ),
  }),
  v.description('Represents a Tag.'),
)

export type TagSchema = v.InferOutput<typeof TagSchema>

export const TagFilterSchema = v.pipe(
  v.partial(
    v.object({
      tagIds: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('Existing TagIds in project to get suggested tags count for.'),
        v.metadata({ readOnly: false }),
      ),
      threshold: v.pipe(
        v.number(),
        v.description('Confidence threshold to filter suggested tags on.'),
        v.metadata({ readOnly: false }),
      ),
    }),
  ),
  v.description(
    'Model that query for counting of images whose suggested tags match given tags and their probability are greater than or equal to the given threshold.',
  ),
)

export type TagFilterSchema = v.InferOutput<typeof TagFilterSchema>

export const TrainingParametersSchema = v.pipe(
  v.partial(
    v.object({
      selectedTags: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'List of tags selected for this training session, other tags in the project will be ignored.',
        ),
        v.metadata({ readOnly: false }),
      ),
    }),
  ),
  v.description('Parameters used for training.'),
)

export type TrainingParametersSchema = v.InferOutput<typeof TrainingParametersSchema>
