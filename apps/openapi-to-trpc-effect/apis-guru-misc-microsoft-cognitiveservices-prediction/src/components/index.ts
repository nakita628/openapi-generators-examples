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
    'BadRequestIterationName',
    'BadRequestIterationNameNotUnique',
    'BadRequestIterationDescription',
    'BadRequestIterationIsNotTrained',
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
    'ErrorProjectInvalidWorkspace',
    'ErrorProjectInvalidPipelineConfiguration',
    'ErrorProjectInvalidDomain',
    'ErrorProjectTrainingRequestFailed',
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

export const ImageUrlSchema = Schema.Struct({
  url: Schema.String.annotate({ description: 'Url of the image.', readOnly: false }),
}).annotate({ description: 'Image url.' })

export type ImageUrlSchema = Schema.Schema.Type<typeof ImageUrlSchema>
