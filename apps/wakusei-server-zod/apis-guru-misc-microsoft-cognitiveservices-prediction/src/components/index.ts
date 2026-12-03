import * as z from 'zod'

export const BoundingBoxSchema = z
  .object({
    height: z.float32().meta({ description: 'Height.', readOnly: false }),
    left: z.float32().meta({ description: 'Coordinate of the left boundary.', readOnly: false }),
    top: z.float32().meta({ description: 'Coordinate of the top boundary.', readOnly: false }),
    width: z.float32().meta({ description: 'Width.', readOnly: false }),
  })
  .meta({ description: 'Bounding box that defines a region of an image.' })

export type BoundingBoxSchema = z.infer<typeof BoundingBoxSchema>

export const CustomVisionErrorSchema = z.object({
  code: z
    .enum([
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
    ])
    .meta({ description: 'The error code.' }),
  message: z
    .string()
    .meta({ description: 'A message explaining the error reported by the service.' }),
})

export type CustomVisionErrorSchema = z.infer<typeof CustomVisionErrorSchema>

export const PredictionSchema = z
  .object({
    boundingBox: BoundingBoxSchema.exactOptional(),
    probability: z
      .float32()
      .meta({ description: 'Probability of the tag.', readOnly: true })
      .exactOptional(),
    tagId: z
      .uuid()
      .meta({ description: 'Id of the predicted tag.', readOnly: true })
      .exactOptional(),
    tagName: z
      .string()
      .nullable()
      .meta({ description: 'Name of the predicted tag.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Prediction result.' })

export type PredictionSchema = z.infer<typeof PredictionSchema>

export const ImagePredictionSchema = z
  .object({
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date this prediction was created.', readOnly: true })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Prediction Id.', readOnly: true }).exactOptional(),
    iteration: z.uuid().meta({ description: 'Iteration Id.', readOnly: true }).exactOptional(),
    predictions: z
      .array(PredictionSchema)
      .meta({ description: 'List of predictions.', readOnly: true })
      .exactOptional(),
    project: z.uuid().meta({ description: 'Project Id.', readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Result of an image prediction request.' })

export type ImagePredictionSchema = z.infer<typeof ImagePredictionSchema>

export const ImageUrlSchema = z
  .object({ url: z.string().meta({ description: 'Url of the image.', readOnly: false }) })
  .meta({ description: 'Image url.' })

export type ImageUrlSchema = z.infer<typeof ImageUrlSchema>
