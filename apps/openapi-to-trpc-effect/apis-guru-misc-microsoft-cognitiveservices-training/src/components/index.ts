import { Schema } from 'effect'

export const BoundingBoxSchema = Schema.Struct({
  height: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Height.', readOnly: false }),
  left: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Coordinate of the left boundary.', readOnly: false }),
  top: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Coordinate of the top boundary.', readOnly: false }),
  width: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Width.', readOnly: false }),
}).annotate({ description: 'Bounding box that defines a region of an image.' })

export type BoundingBoxSchema = Schema.Schema.Type<typeof BoundingBoxSchema>

export const CustomVisionErrorSchema = Schema.Struct({
  code: Schema.Literals([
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
  ]).annotate({ description: 'The error code.' }),
  message: Schema.String.annotate({
    description: 'A message explaining the error reported by the service.',
  }),
})

export type CustomVisionErrorSchema = Schema.Schema.Type<typeof CustomVisionErrorSchema>

export const DomainSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  exportable: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  type: Schema.optionalKey(
    Schema.Literals(['Classification', 'ObjectDetection']).annotate({ readOnly: true }),
  ),
})

export type DomainSchema = Schema.Schema.Type<typeof DomainSchema>

export const ExportSchema = Schema.Struct({
  downloadUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI used to download the model.', readOnly: true }),
  ),
  flavor: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'Linux',
        'Windows',
        'ONNX10',
        'ONNX12',
        'ARM',
        'TensorFlowNormal',
        'TensorFlowLite',
      ]),
    ).annotate({
      description:
        'Flavor of the export. These are specializations of the export platform.\r\nDocker platform has valid flavors: Linux, Windows, ARM.\r\nTensorflow platform has valid flavors: TensorFlowNormal, TensorFlowLite.\r\nONNX platform has valid flavors: ONNX10, ONNX12.',
      readOnly: true,
    }),
  ),
  newerVersionAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates an updated version of the export package is available and should be re-exported for the latest changes.',
      readOnly: true,
    }),
  ),
  platform: Schema.optionalKey(
    Schema.Literals(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK']).annotate({
      description: 'Platform of the export.',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['Exporting', 'Failed', 'Done']).annotate({
      description: 'Status of the export.',
      readOnly: true,
    }),
  ),
})

export type ExportSchema = Schema.Schema.Type<typeof ExportSchema>

export const ImageRegionSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  height: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Height.', readOnly: false }),
  left: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Coordinate of the left boundary.', readOnly: false }),
  regionId: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  tagId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Id of the tag associated with this region.',
    readOnly: false,
  }),
  tagName: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  top: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Coordinate of the top boundary.', readOnly: false }),
  width: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Width.', readOnly: false }),
})

export type ImageRegionSchema = Schema.Schema.Type<typeof ImageRegionSchema>

export const ImageTagSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  tagId: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  tagName: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type ImageTagSchema = Schema.Schema.Type<typeof ImageTagSchema>

export const ImageSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the image was created.', readOnly: true }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Height of the image.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Id of the image.',
      readOnly: true,
    }),
  ),
  originalImageUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI to the original uploaded image.',
      readOnly: true,
    }),
  ),
  regions: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ImageRegionSchema)).annotate({
      description: 'Regions associated with this image.',
      readOnly: true,
    }),
  ),
  resizedImageUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI to the (resized) image used for training.',
      readOnly: true,
    }),
  ),
  tags: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ImageTagSchema)).annotate({
      description: 'Tags associated with this image.',
      readOnly: true,
    }),
  ),
  thumbnailUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI to the thumbnail of the original image.',
      readOnly: true,
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Width of the image.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Image model to be sent as JSON.' })

export type ImageSchema = Schema.Schema.Type<typeof ImageSchema>

export const ImageCreateResultSchema = Schema.Struct({
  image: Schema.optionalKey(ImageSchema),
  sourceUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Source URL of the image.', readOnly: true }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Status of the image creation.', readOnly: true }),
  ),
})

export type ImageCreateResultSchema = Schema.Schema.Type<typeof ImageCreateResultSchema>

export const ImageCreateSummarySchema = Schema.Struct({
  images: Schema.optionalKey(
    Schema.Array(ImageCreateResultSchema).annotate({
      description: 'List of the image creation results.',
      readOnly: true,
    }),
  ),
  isBatchSuccessful: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if all of the images in the batch were created successfully, otherwise false.',
      readOnly: true,
    }),
  ),
})

export type ImageCreateSummarySchema = Schema.Schema.Type<typeof ImageCreateSummarySchema>

export const RegionSchema = Schema.Struct({
  height: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Height.', readOnly: false }),
  left: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Coordinate of the left boundary.', readOnly: false }),
  tagId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Id of the tag associated with this region.',
    readOnly: false,
  }),
  top: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Coordinate of the top boundary.', readOnly: false }),
  width: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Width.', readOnly: false }),
})

export type RegionSchema = Schema.Schema.Type<typeof RegionSchema>

export const ImageFileCreateEntrySchema = Schema.Struct({
  contents: Schema.optionalKey(Schema.String.annotate({ readOnly: false })),
  name: Schema.optionalKey(Schema.String.annotate({ readOnly: false })),
  regions: Schema.optionalKey(Schema.Array(RegionSchema).annotate({ readOnly: false })),
  tagIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({ readOnly: false }),
  ),
})

export type ImageFileCreateEntrySchema = Schema.Schema.Type<typeof ImageFileCreateEntrySchema>

export const ImageFileCreateBatchSchema = Schema.Struct({
  images: Schema.optionalKey(
    Schema.Array(ImageFileCreateEntrySchema).annotate({ readOnly: false }),
  ),
  tagIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({ readOnly: false }),
  ),
})

export type ImageFileCreateBatchSchema = Schema.Schema.Type<typeof ImageFileCreateBatchSchema>

export const ImageIdCreateEntrySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Id of the image.',
      readOnly: false,
    }),
  ),
  regions: Schema.optionalKey(Schema.Array(RegionSchema).annotate({ readOnly: false })),
  tagIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({ readOnly: false }),
  ),
})

export type ImageIdCreateEntrySchema = Schema.Schema.Type<typeof ImageIdCreateEntrySchema>

export const ImageIdCreateBatchSchema = Schema.Struct({
  images: Schema.optionalKey(Schema.Array(ImageIdCreateEntrySchema).annotate({ readOnly: false })),
  tagIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({ readOnly: false }),
  ),
})

export type ImageIdCreateBatchSchema = Schema.Schema.Type<typeof ImageIdCreateBatchSchema>

export const PredictionSchema = Schema.Struct({
  boundingBox: Schema.optionalKey(BoundingBoxSchema),
  probability: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Probability of the tag.', readOnly: true }),
  ),
  tagId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Id of the predicted tag.',
      readOnly: true,
    }),
  ),
  tagName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Name of the predicted tag.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Prediction result.' })

export type PredictionSchema = Schema.Schema.Type<typeof PredictionSchema>

export const ImagePerformanceSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  imageUri: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  predictions: Schema.optionalKey(
    Schema.NullOr(Schema.Array(PredictionSchema)).annotate({ readOnly: true }),
  ),
  regions: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ImageRegionSchema)).annotate({ readOnly: true }),
  ),
  tags: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ImageTagSchema)).annotate({ readOnly: true }),
  ),
  thumbnailUri: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  width: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true })),
}).annotate({ description: 'Image performance model.' })

export type ImagePerformanceSchema = Schema.Schema.Type<typeof ImagePerformanceSchema>

export const ImagePredictionSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date this prediction was created.', readOnly: true }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Prediction Id.',
      readOnly: true,
    }),
  ),
  iteration: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Iteration Id.', readOnly: true }),
  ),
  predictions: Schema.optionalKey(
    Schema.Array(PredictionSchema).annotate({
      description: 'List of predictions.',
      readOnly: true,
    }),
  ),
  project: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Project Id.', readOnly: true }),
  ),
}).annotate({ description: 'Result of an image prediction request.' })

export type ImagePredictionSchema = Schema.Schema.Type<typeof ImagePredictionSchema>

export const ImageProcessingSettingsSchema = Schema.Struct({
  augmentationMethods: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Boolean)).annotate({
      description:
        'Gets or sets enabled image transforms. The key corresponds to the transform name. If value is set to true, then correspondent transform is enabled. Otherwise this transform will not be used.\r\nAugmentation will be uniformly distributed among enabled transforms.',
      readOnly: false,
    }),
  ),
}).annotate({ description: 'Represents image preprocessing settings used by image augmentation.' })

export type ImageProcessingSettingsSchema = Schema.Schema.Type<typeof ImageProcessingSettingsSchema>

export const ImageRegionCreateEntrySchema = Schema.Struct({
  height: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Height.', readOnly: false }),
  imageId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Id of the image.',
    readOnly: false,
  }),
  left: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Coordinate of the left boundary.', readOnly: false }),
  tagId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Id of the tag associated with this region.',
    readOnly: false,
  }),
  top: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Coordinate of the top boundary.', readOnly: false }),
  width: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Width.', readOnly: false }),
}).annotate({ description: 'Entry associating a region to an image.' })

export type ImageRegionCreateEntrySchema = Schema.Schema.Type<typeof ImageRegionCreateEntrySchema>

export const ImageRegionCreateBatchSchema = Schema.Struct({
  regions: Schema.optionalKey(
    Schema.Array(ImageRegionCreateEntrySchema).annotate({ readOnly: false }),
  ),
}).annotate({ description: 'Batch of image region information to create.' })

export type ImageRegionCreateBatchSchema = Schema.Schema.Type<typeof ImageRegionCreateBatchSchema>

export const ImageRegionCreateResultSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  height: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Height.', readOnly: false }),
  imageId: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  left: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Coordinate of the left boundary.', readOnly: false }),
  regionId: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  tagId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Id of the tag associated with this region.',
    readOnly: false,
  }),
  tagName: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  top: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Coordinate of the top boundary.', readOnly: false }),
  width: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Width.', readOnly: false }),
})

export type ImageRegionCreateResultSchema = Schema.Schema.Type<typeof ImageRegionCreateResultSchema>

export const ImageRegionCreateSummarySchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ImageRegionCreateResultSchema)).annotate({ readOnly: false }),
  ),
  duplicated: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ImageRegionCreateEntrySchema)).annotate({ readOnly: false }),
  ),
  exceeded: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ImageRegionCreateEntrySchema)).annotate({ readOnly: false }),
  ),
})

export type ImageRegionCreateSummarySchema = Schema.Schema.Type<
  typeof ImageRegionCreateSummarySchema
>

export const RegionProposalSchema = Schema.Struct({
  boundingBox: Schema.optionalKey(BoundingBoxSchema),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ readOnly: true }),
  ),
})

export type RegionProposalSchema = Schema.Schema.Type<typeof RegionProposalSchema>

export const ImageRegionProposalSchema = Schema.Struct({
  imageId: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  projectId: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  proposals: Schema.optionalKey(Schema.Array(RegionProposalSchema).annotate({ readOnly: true })),
})

export type ImageRegionProposalSchema = Schema.Schema.Type<typeof ImageRegionProposalSchema>

export const ImageTagCreateEntrySchema = Schema.Struct({
  imageId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Id of the image.',
      readOnly: false,
    }),
  ),
  tagId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Id of the tag.',
      readOnly: false,
    }),
  ),
}).annotate({ description: 'Entry associating a tag to an image.' })

export type ImageTagCreateEntrySchema = Schema.Schema.Type<typeof ImageTagCreateEntrySchema>

export const ImageTagCreateBatchSchema = Schema.Struct({
  tags: Schema.optionalKey(
    Schema.Array(ImageTagCreateEntrySchema).annotate({
      description: 'Image Tag entries to include in this batch.',
      readOnly: false,
    }),
  ),
}).annotate({ description: 'Batch of image tags.' })

export type ImageTagCreateBatchSchema = Schema.Schema.Type<typeof ImageTagCreateBatchSchema>

export const ImageTagCreateSummarySchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ImageTagCreateEntrySchema)).annotate({ readOnly: false }),
  ),
  duplicated: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ImageTagCreateEntrySchema)).annotate({ readOnly: false }),
  ),
  exceeded: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ImageTagCreateEntrySchema)).annotate({ readOnly: false }),
  ),
})

export type ImageTagCreateSummarySchema = Schema.Schema.Type<typeof ImageTagCreateSummarySchema>

export const ImageUrlSchema = Schema.Struct({
  url: Schema.String.annotate({ description: 'Url of the image.', readOnly: false }),
}).annotate({ description: 'Image url.' })

export type ImageUrlSchema = Schema.Schema.Type<typeof ImageUrlSchema>

export const ImageUrlCreateEntrySchema = Schema.Struct({
  regions: Schema.optionalKey(Schema.Array(RegionSchema).annotate({ readOnly: false })),
  tagIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({ readOnly: false }),
  ),
  url: Schema.String.annotate({ description: 'Url of the image.', readOnly: false }),
})

export type ImageUrlCreateEntrySchema = Schema.Schema.Type<typeof ImageUrlCreateEntrySchema>

export const ImageUrlCreateBatchSchema = Schema.Struct({
  images: Schema.optionalKey(Schema.Array(ImageUrlCreateEntrySchema).annotate({ readOnly: false })),
  tagIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({ readOnly: false }),
  ),
})

export type ImageUrlCreateBatchSchema = Schema.Schema.Type<typeof ImageUrlCreateBatchSchema>

export const IterationSchema = Schema.Struct({
  classificationType: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['Multiclass', 'Multilabel'])).annotate({
      description: 'Gets the classification type of the project.',
      readOnly: true,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Gets the time this iteration was completed.', readOnly: true }),
  ),
  domainId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Get or sets a guid of the domain the iteration has been trained on.',
      readOnly: true,
    }),
  ),
  exportable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the iteration can be exported to another format for download.',
      readOnly: true,
    }),
  ),
  exportableTo: Schema.optionalKey(
    Schema.Array(Schema.Literals(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK'])).annotate(
      { description: 'A set of platforms this iteration can export to.', readOnly: true },
    ),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Gets the id of the iteration.',
      readOnly: true,
    }),
  ),
  lastModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Gets the time this iteration was last modified.', readOnly: true }),
  ),
  name: Schema.String.annotate({
    description: 'Gets or sets the name of the iteration.',
    readOnly: false,
  }),
  originalPublishResourceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Resource Provider Id this iteration was originally published to.',
      readOnly: true,
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Gets the project id of the iteration.',
      readOnly: true,
    }),
  ),
  publishName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the published model.', readOnly: true }),
  ),
  reservedBudgetInHours: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Gets the reserved advanced training budget for the iteration.',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Gets the current iteration status.', readOnly: true }),
  ),
  trainedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Gets the time this iteration was last modified.', readOnly: true }),
  ),
  trainingTimeInMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Gets the training time for the iteration.',
      readOnly: true,
    }),
  ),
  trainingType: Schema.optionalKey(
    Schema.Literals(['Regular', 'Advanced']).annotate({
      description: 'Gets the training type of the iteration.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Iteration model to be sent over JSON.' })

export type IterationSchema = Schema.Schema.Type<typeof IterationSchema>

export const TagPerformanceSchema = Schema.Struct({
  averagePrecision: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({ description: 'Gets the average precision when applicable.', readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  precision: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Gets the precision.', readOnly: true }),
  ),
  precisionStdDeviation: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Gets the standard deviation for the precision.', readOnly: true }),
  ),
  recall: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Gets the recall.', readOnly: true }),
  ),
  recallStdDeviation: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Gets the standard deviation for the recall.', readOnly: true }),
  ),
}).annotate({
  description: 'Represents performance data for a particular tag in a trained iteration.',
})

export type TagPerformanceSchema = Schema.Schema.Type<typeof TagPerformanceSchema>

export const IterationPerformanceSchema = Schema.Struct({
  averagePrecision: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({ description: 'Gets the average precision when applicable.', readOnly: true }),
  ),
  perTagPerformance: Schema.optionalKey(
    Schema.Array(TagPerformanceSchema).annotate({
      description: 'Gets the per-tag performance details for this iteration.',
      readOnly: true,
    }),
  ),
  precision: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Gets the precision.', readOnly: true }),
  ),
  precisionStdDeviation: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Gets the standard deviation for the precision.', readOnly: true }),
  ),
  recall: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Gets the recall.', readOnly: true }),
  ),
  recallStdDeviation: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Gets the standard deviation for the recall.', readOnly: true }),
  ),
}).annotate({ description: 'Represents the detailed performance data for a trained iteration.' })

export type IterationPerformanceSchema = Schema.Schema.Type<typeof IterationPerformanceSchema>

export const StoredImagePredictionSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date this prediction was created.', readOnly: true }),
  ),
  domain: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Domain used for the prediction.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Prediction Id.',
      readOnly: true,
    }),
  ),
  iteration: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Iteration Id.', readOnly: true }),
  ),
  originalImageUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI to the original prediction image.',
      readOnly: true,
    }),
  ),
  predictions: Schema.optionalKey(
    Schema.Array(PredictionSchema).annotate({
      description: 'List of predictions.',
      readOnly: true,
    }),
  ),
  project: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Project Id.', readOnly: true }),
  ),
  resizedImageUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI to the (resized) prediction image.',
      readOnly: true,
    }),
  ),
  thumbnailUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI to the thumbnail of the original prediction image.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Result of an image prediction request.' })

export type StoredImagePredictionSchema = Schema.Schema.Type<typeof StoredImagePredictionSchema>

export const PredictionQueryTagSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: false })),
  maxThreshold: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ readOnly: false }),
  ),
  minThreshold: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ readOnly: false }),
  ),
})

export type PredictionQueryTagSchema = Schema.Schema.Type<typeof PredictionQueryTagSchema>

export const PredictionQueryTokenSchema = Schema.Struct({
  application: Schema.optionalKey(Schema.String.annotate({ readOnly: false })),
  continuation: Schema.optionalKey(Schema.String.annotate({ readOnly: false })),
  endTime: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: false }),
  ),
  iterationId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({ readOnly: false }),
  ),
  maxCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ readOnly: false })),
  orderBy: Schema.optionalKey(
    Schema.Literals(['Newest', 'Oldest', 'Suggested']).annotate({ readOnly: false }),
  ),
  session: Schema.optionalKey(Schema.String.annotate({ readOnly: false })),
  startTime: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: false }),
  ),
  tags: Schema.optionalKey(Schema.Array(PredictionQueryTagSchema).annotate({ readOnly: false })),
})

export type PredictionQueryTokenSchema = Schema.Schema.Type<typeof PredictionQueryTokenSchema>

export const PredictionQueryResultSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(StoredImagePredictionSchema).annotate({
      description: 'Result of an prediction request.',
      readOnly: true,
    }),
  ),
  token: Schema.optionalKey(PredictionQueryTokenSchema),
}).annotate({
  description: 'Query result of the prediction images that were sent to your prediction endpoint.',
})

export type PredictionQueryResultSchema = Schema.Schema.Type<typeof PredictionQueryResultSchema>

export const ProjectSettingsSchema = Schema.Struct({
  classificationType: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['Multiclass', 'Multilabel'])).annotate({
      description: 'Gets or sets the classification type of the project.',
      readOnly: false,
    }),
  ),
  detectionParameters: Schema.optionalKey(
    Schema.String.annotate({ description: 'Detection parameters in use, if any.', readOnly: true }),
  ),
  domainId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Gets or sets the id of the Domain to use with this project.',
      readOnly: false,
    }),
  ),
  imageProcessingSettings: Schema.optionalKey(ImageProcessingSettingsSchema),
  targetExportPlatforms: Schema.optionalKey(
    Schema.Array(Schema.Literals(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK'])).annotate(
      {
        description: 'A list of ExportPlatform that the trained model should be able to support.',
        readOnly: false,
      },
    ),
  ),
  useNegativeSet: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Indicates if negative set is being used.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents settings associated with a project.' })

export type ProjectSettingsSchema = Schema.Schema.Type<typeof ProjectSettingsSchema>

export const ProjectSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Gets the date this project was created.', readOnly: true }),
  ),
  description: Schema.NullOr(Schema.String).annotate({
    description: 'Gets or sets the description of the project.',
    readOnly: false,
  }),
  drModeEnabled: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Gets if the Disaster Recovery (DR) mode is on, indicating the project is temporarily read-only.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Gets the project id.',
      readOnly: true,
    }),
  ),
  lastModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Gets the date this project was last modified.', readOnly: true }),
  ),
  name: Schema.String.annotate({
    description: 'Gets or sets the name of the project.',
    readOnly: false,
  }),
  settings: ProjectSettingsSchema,
  status: Schema.optionalKey(
    Schema.Literals(['Succeeded', 'Importing', 'Failed']).annotate({
      description: 'Gets the status of the project.',
      readOnly: false,
    }),
  ),
  thumbnailUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Gets the thumbnail url representing the image.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents a project.' })

export type ProjectSchema = Schema.Schema.Type<typeof ProjectSchema>

export const ProjectExportSchema = Schema.Struct({
  estimatedImportTimeInMS: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Estimated time this project will take to import, can change based on network connectivity and load between\r\nsource and destination regions.',
      readOnly: true,
    }),
  ),
  imageCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Count of images that will be exported.',
      readOnly: true,
    }),
  ),
  iterationCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Count of iterations that will be exported.',
      readOnly: true,
    }),
  ),
  regionCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Count of regions that will be exported.',
      readOnly: true,
    }),
  ),
  tagCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Count of tags that will be exported.',
      readOnly: true,
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque token that should be passed to ImportProject to perform the import. This token grants access to import this\r\nproject to all that have the token.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents information about a project export.' })

export type ProjectExportSchema = Schema.Schema.Type<typeof ProjectExportSchema>

export const StoredSuggestedTagAndRegionSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date this prediction was created.', readOnly: true }),
  ),
  domain: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Domain used for the prediction.',
      readOnly: true,
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Height of the resized image.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Prediction Id.',
      readOnly: true,
    }),
  ),
  iteration: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Iteration Id.', readOnly: true }),
  ),
  originalImageUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI to the original prediction image.',
      readOnly: true,
    }),
  ),
  predictionUncertainty: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Uncertainty (entropy) of suggested tags or regions per image.',
      readOnly: true,
    }),
  ),
  predictions: Schema.optionalKey(
    Schema.Array(PredictionSchema).annotate({
      description: 'List of predictions.',
      readOnly: true,
    }),
  ),
  project: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Project Id.', readOnly: true }),
  ),
  resizedImageUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI to the (resized) prediction image.',
      readOnly: true,
    }),
  ),
  thumbnailUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI to the thumbnail of the original prediction image.',
      readOnly: true,
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Width of the resized image.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'Result of a suggested tags and regions request of the untagged image.',
})

export type StoredSuggestedTagAndRegionSchema = Schema.Schema.Type<
  typeof StoredSuggestedTagAndRegionSchema
>

export const SuggestedTagAndRegionSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date this prediction was created.', readOnly: true }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Prediction Id.',
      readOnly: true,
    }),
  ),
  iteration: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Iteration Id.', readOnly: true }),
  ),
  predictionUncertainty: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Uncertainty (entropy) of suggested tags or regions per image.',
      readOnly: true,
    }),
  ),
  predictions: Schema.optionalKey(
    Schema.Array(PredictionSchema).annotate({
      description: 'List of predictions.',
      readOnly: true,
    }),
  ),
  project: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Project Id.', readOnly: true }),
  ),
}).annotate({ description: 'Result of a suggested tags and regions request.' })

export type SuggestedTagAndRegionSchema = Schema.Schema.Type<typeof SuggestedTagAndRegionSchema>

export const SuggestedTagAndRegionQueryTokenSchema = Schema.Struct({
  continuation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Continuation Id for database pagination. Initially null but later used to paginate.',
      readOnly: false,
    }),
  ),
  maxCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum number of results you want to be returned in the response.',
      readOnly: false,
    }),
  ),
  session: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'SessionId for database query. Initially set to null but later used to paginate.',
      readOnly: false,
    }),
  ),
  sortBy: Schema.optionalKey(
    Schema.Literals(['UncertaintyAscending', 'UncertaintyDescending']).annotate({
      description: 'OrderBy. Ordering mechanism for your results.',
      readOnly: false,
    }),
  ),
  tagIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Existing TagIds in project to filter suggested tags on.',
      readOnly: false,
    }),
  ),
  threshold: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Confidence threshold to filter suggested tags on.',
      readOnly: false,
    }),
  ),
}).annotate({
  description:
    'Contains properties we need to fetch suggested tags for. For the first call, Session and continuation set to null.\r\nThen on subsequent calls, uses the session/continuation from the previous SuggestedTagAndRegionQuery result to fetch additional results.',
})

export type SuggestedTagAndRegionQueryTokenSchema = Schema.Schema.Type<
  typeof SuggestedTagAndRegionQueryTokenSchema
>

export const SuggestedTagAndRegionQuerySchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(StoredSuggestedTagAndRegionSchema).annotate({
      description: 'Result of a suggested tags and regions request of the untagged image.',
      readOnly: true,
    }),
  ),
  token: Schema.optionalKey(SuggestedTagAndRegionQueryTokenSchema),
}).annotate({
  description:
    'The array of result images and token containing session and continuation Ids for the next query.',
})

export type SuggestedTagAndRegionQuerySchema = Schema.Schema.Type<
  typeof SuggestedTagAndRegionQuerySchema
>

export const TagSchema = Schema.Struct({
  description: Schema.NullOr(Schema.String).annotate({
    description: 'Gets or sets the description of the tag.',
    readOnly: false,
  }),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Gets the Tag ID.',
      readOnly: true,
    }),
  ),
  imageCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Gets the number of images with this tag.',
      readOnly: true,
    }),
  ),
  name: Schema.String.annotate({
    description: 'Gets or sets the name of the tag.',
    readOnly: false,
  }),
  type: Schema.Literals(['Regular', 'Negative']).annotate({
    description: 'Gets or sets the type of the tag.',
    readOnly: false,
  }),
}).annotate({ description: 'Represents a Tag.' })

export type TagSchema = Schema.Schema.Type<typeof TagSchema>

export const TagFilterSchema = Schema.Struct({
  tagIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Existing TagIds in project to get suggested tags count for.',
      readOnly: false,
    }),
  ),
  threshold: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Confidence threshold to filter suggested tags on.',
      readOnly: false,
    }),
  ),
}).annotate({
  description:
    'Model that query for counting of images whose suggested tags match given tags and their probability are greater than or equal to the given threshold.',
})

export type TagFilterSchema = Schema.Schema.Type<typeof TagFilterSchema>

export const TrainingParametersSchema = Schema.Struct({
  selectedTags: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'List of tags selected for this training session, other tags in the project will be ignored.',
      readOnly: false,
    }),
  ),
}).annotate({ description: 'Parameters used for training.' })

export type TrainingParametersSchema = Schema.Schema.Type<typeof TrainingParametersSchema>
