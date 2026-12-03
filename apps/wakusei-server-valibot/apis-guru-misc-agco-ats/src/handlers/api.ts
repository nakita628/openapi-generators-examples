import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AGCOPowerServicesModelsECUSchema,
  AGCOPowerServicesModelsProductionDataSchema,
  AGCOPowerServicesModelsUserStatusSchema,
  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema,
  APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
  APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema,
  APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema,
  APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema,
  APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema,
  APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema,
  APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema,
  APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema,
  APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema,
  APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema,
  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema,
  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema,
  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema,
  APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema,
  APIIPagedResponseOASSupportSharedModelsTranslationKeySchema,
  APIModelsAuthenticatedUserSchema,
  APIModelsCredentialsSchema,
  APIModelsLogSchema,
  APIModelsNotificationSchema,
  APIModelsPasswordResetRequestSchema,
  APIModelsPasswordResetSchema,
  APIModelsPermissionSchema,
  APIModelsRoleSchema,
  APIModelsUserSchema,
  APIPagedResponseAPIModelsLogSchema,
  APIPagedResponseAPIModelsPermissionSchema,
  APIPagedResponseAPIModelsRoleSchema,
  APIPagedResponseAPIModelsUserEffectivePermissionSchema,
  APIPagedResponseAPIModelsUserSchema,
  APIPagedResponseBuildSystemSharedDTOActivityRunSchema,
  APIPagedResponseBuildSystemSharedDTOActivitySchema,
  APIPagedResponseBuildSystemSharedDTOAgentSchema,
  APIPagedResponseBuildSystemSharedDTOJobRunSchema,
  APIPagedResponseBuildSystemSharedDTOJobSchema,
  APIPagedResponseBuildSystemSharedDTOStepSchema,
  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
  APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
  APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema,
  APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
  APIPagedResponseDealerDBModelsDealerSchema,
  APIPagedResponseDealerDBModelsDealersPerCountrySchema,
  APIPagedResponseDealerDBModelsLicenseSchema,
  APIPagedResponseDealerDBModelsVoucherHistorySchema,
  APIPagedResponseDealerDBModelsVoucherSchema,
  APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema,
  APIPagedResponseUpdateSystemModelsBundleSchema,
  APIPagedResponseUpdateSystemModelsClientSchema,
  APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema,
  APIPagedResponseUpdateSystemModelsPackageSchema,
  APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema,
  APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema,
  APIPagedResponseUpdateSystemModelsPackageTypeSchema,
  APIPagedResponseUpdateSystemModelsPriorityPackageSchema,
  APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema,
  APIPagedResponseUpdateSystemModelsUpdateGroupSchema,
  APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema,
  AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema,
  AuthorizationCodesSharedModelsAuthorizationCodeSchema,
  AuthorizationCodesSharedModelsAuthorizationContactInformationSchema,
  AuthorizationCodesSharedModelsCategorySchema,
  AuthorizationCodesSharedModelsCodeValidationModelSchema,
  AuthorizationCodesSharedModelsDataFieldSchema,
  AuthorizationCodesSharedModelsParameterSchema,
  AuthorizationCodesSharedModelsValidationFieldSchema,
  BuildSystemSharedDTOActivityRunSchema,
  BuildSystemSharedDTOActivityRunStatusSchema,
  BuildSystemSharedDTOActivitySchema,
  BuildSystemSharedDTOActivityStepSchema,
  BuildSystemSharedDTOAgentSchema,
  BuildSystemSharedDTOAgentStatusSchema,
  BuildSystemSharedDTOJobActivitySchema,
  BuildSystemSharedDTOJobRunSchema,
  BuildSystemSharedDTOJobSchema,
  BuildSystemSharedDTOParameterSchema,
  BuildSystemSharedDTOParameterValueSchema,
  BuildSystemSharedDTOStepConfigurationSchema,
  BuildSystemSharedDTOStepSchema,
  BuildSystemSharedInterfacesIJobRunSchema,
  ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema,
  ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema,
  ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema,
  ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema,
  ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema,
  ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema,
  ContentSubmissionSharedBusinessEntitiesReleaseSchema,
  ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema,
  DealerDBModelsDealerSchema,
  DealerDBModelsEDTLiteRegistrationSchema,
  DealerDBModelsLicenseActivationCreateSchema,
  DealerDBModelsLicenseActivationSchema,
  DealerDBModelsLicenseSchema,
  DealerDBModelsVoucherSchema,
  GlobalResourcesSharedModelsFileDownloadSchema,
  GlobalResourcesSharedModelsGlobalImageCategorySchema,
  GlobalResourcesSharedModelsGlobalImageSchema,
  GlobalResourcesSharedModelsLanguageSchema,
  GlobalResourcesSharedModelsStringDefinitionSchema,
  GlobalResourcesSharedModelsStringTranslationSchema,
  GlobalResourcesSharedModelsTranslationRequestSchema,
  GlobalResourcesSharedModelsTranslationSetAttributeSchema,
  GlobalResourcesSharedModelsTranslationSetSchema,
  GlobalResourcesSharedModelsTranslationSetStatisticsSchema,
  OASSupportSharedModelsTranslationKeySchema,
  SystemObjectSchema,
  UpdateSystemModelsBundleSchema,
  UpdateSystemModelsCategorySchema,
  UpdateSystemModelsCheckinResultSchema,
  UpdateSystemModelsClientInfoSchema,
  UpdateSystemModelsClientSchema,
  UpdateSystemModelsPackageReportSchema,
  UpdateSystemModelsPackageSchema,
  UpdateSystemModelsPackageStatusSummarySchema,
  UpdateSystemModelsPackageTypeIDtoBundleSchema,
  UpdateSystemModelsPackageTypeSchema,
  UpdateSystemModelsPriorityPackageSchema,
  UpdateSystemModelsUpdateGroupClientRelationshipSchema,
  UpdateSystemModelsUpdateGroupSchema,
  UpdateSystemModelsUpdateGroupSubscriptionSchema,
  UpdateSystemModelsUpdateMetricsDataSchema,
} from '../components'

export const getApiV2AftermarketServicesCertificates = os
  .route({
    method: 'GET',
    path: '/api/v2/AftermarketServices/Certificates',
    tags: ['AftermarketServices'],
    summary: 'No Documentation Found.',
    description: 'No Documentation Found.',
  })
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2AftermarketServicesECUsSerialNumber = os
  .route({
    method: 'PUT',
    path: '/api/v2/AftermarketServices/ECUs/{serialNumber}',
    tags: ['AftermarketServices'],
    summary: 'Activate or Deactivate an ECU, or Report an ECU as Damaged.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      serialNumber: v.string(),
      EDTInstanceId: v.string(),
      ActivationCode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The code used to activate the ECU. May not be modified. Returned only on activation.',
          ),
        ),
      ),
      DamagedDescription: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{0,4096}$/)),
          v.description('A description why the ECU cannot be deactivated.'),
        ),
      ),
      EngineSerialNumber: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /(^[A-Z][0-9]+$)|(^[ABCDEFGHJKLMNPRSTVWX1-9][5CMBL][ED][0-5][0-9][0-7][0-9][0-9][0-9]$)/,
          ),
        ),
        v.description('The serial number of the ECU’s engine'),
      ),
      ReplacesECUSerialNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^0?\d{23}$/)),
          v.description(
            'The serial number of the ECU that this ECU replaces. Required if activating an ECU..',
          ),
        ),
      ),
      SerialNumber: v.pipe(
        v.pipe(v.string(), v.regex(/^0?\d{23}$/)),
        v.description('The serial number of the ECU'),
      ),
      State: v.pipe(
        v.picklist(['Active', 'Inactive', 'Damaged']),
        v.description('The state of the ECU'),
      ),
    }),
  )
  .output(AGCOPowerServicesModelsECUSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AftermarketServicesEnginesSerialNumberIQACodes = os
  .route({
    method: 'GET',
    path: '/api/v2/AftermarketServices/Engines/{serialNumber}/IQACodes',
    tags: ['AftermarketServices'],
    summary: 'Get injector codes given engine.',
    description: 'No Documentation Found.',
  })
  .input(v.object({ serialNumber: v.string(), EDTInstanceId: v.string() }))
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2AftermarketServicesEnginesSerialNumberIQACodes = os
  .route({
    method: 'PUT',
    path: '/api/v2/AftermarketServices/Engines/{serialNumber}/IQACodes',
    tags: ['AftermarketServices'],
    summary: 'Report the IQA codes used by an engine',
    description: 'No Documentation Found.',
  })
  .input(v.object({ serialNumber: v.string(), EDTInstanceId: v.string() }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AftermarketServicesEnginesSerialNumberProductionData = os
  .route({
    method: 'GET',
    path: '/api/v2/AftermarketServices/Engines/{serialNumber}/ProductionData',
    tags: ['AftermarketServices'],
    summary: 'Get production calibration data for given engine.',
    description: 'No Documentation Found.',
  })
  .input(v.object({ serialNumber: v.string(), EDTInstanceId: v.string() }))
  .output(v.array(AGCOPowerServicesModelsProductionDataSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AftermarketServicesHello = os
  .route({
    method: 'GET',
    path: '/api/v2/AftermarketServices/Hello',
    tags: ['AftermarketServices'],
    summary: 'Check whether there is connectivity to AGCO Power Web Services',
    description: 'No Documentation Found.',
  })
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AftermarketServicesUserStatuses = os
  .route({
    method: 'GET',
    path: '/api/v2/AftermarketServices/UserStatuses',
    tags: ['AftermarketServices'],
    summary: 'Retrieve the status of an EDT Kit Registration with AGCO Power Web Services',
    description: 'No Documentation Found.',
  })
  .input(v.object({ voucherCode: v.string(), dealerCode: v.string() }))
  .output(AGCOPowerServicesModelsUserStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2AftermarketServicesUserStatuses = os
  .route({
    method: 'PUT',
    path: '/api/v2/AftermarketServices/UserStatuses',
    tags: ['AftermarketServices'],
    summary: 'Update the status of an EDT Kit Registration with AGCO Power Web Services',
    description: 'No Documentation Found.',
  })
  .input(AGCOPowerServicesModelsUserStatusSchema)
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2AuthenticatedUsersUserIDTokens = os
  .route({
    method: 'PUT',
    path: '/api/v2/AuthenticatedUsers/{UserID}/Tokens',
    tags: ['Authentication'],
    summary: 'Manage API tokens.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      UserID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      BearerAction: v.optional(
        v.pipe(
          v.picklist(['None', 'Reset', 'Disable']),
          v.description('The action to perform on the bearer token. Optional. Defaults to ‘None’.'),
        ),
      ),
      MACAction: v.optional(
        v.pipe(
          v.picklist(['None', 'Reset', 'Disable']),
          v.description('The action to perform on the MAC token. Optional. Defaults to ‘None’.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Authentication = os
  .route({
    method: 'POST',
    path: '/api/v2/Authentication',
    tags: ['Authentication'],
    summary: 'Authenticate a user.',
    description: 'No Documentation Found.',
  })
  .input(APIModelsCredentialsSchema)
  .output(APIModelsAuthenticatedUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AuthenticationIsAlive = os
  .route({
    method: 'GET',
    path: '/api/v2/Authentication/IsAlive',
    tags: ['Authentication'],
    summary: 'Acknowledges the connection to the API',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2AuthenticationRequestPasswordReset = os
  .route({
    method: 'POST',
    path: '/api/v2/Authentication/RequestPasswordReset',
    tags: ['Authentication'],
    summary: 'Request a password reset.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(APIModelsPasswordResetRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2AuthenticationResetPasword = os
  .route({
    method: 'POST',
    path: '/api/v2/Authentication/ResetPasword',
    tags: ['Authentication'],
    summary: 'Reset a password',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(APIModelsPasswordResetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AuthorizationCategories = os
  .route({
    method: 'GET',
    path: '/api/v2/AuthorizationCategories',
    tags: ['AuthorizationCategories'],
    summary: 'Get authorization categories.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      userID: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      definitionID: v.optional(v.string()),
    }),
  )
  .output(APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2AuthorizationCategories = os
  .route({
    method: 'POST',
    path: '/api/v2/AuthorizationCategories',
    tags: ['AuthorizationCategories'],
    summary: 'Add an authorization category.',
    description: 'No Documentation Found.',
  })
  .input(AuthorizationCodesSharedModelsCategorySchema)
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AuthorizationCategoriesUsers = os
  .route({
    method: 'GET',
    path: '/api/v2/AuthorizationCategories/Users',
    tags: ['AuthorizationCategories'],
    summary: 'Returns a report of access that users have to Authorization Categories.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      userIDs: v.optional(v.string()),
      categoryIDs: v.optional(v.string()),
      includeCategories: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      includeUsers: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      userSearch: v.optional(v.string()),
    }),
  )
  .output(APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2AuthorizationCategoriesId = os
  .route({
    method: 'PUT',
    path: '/api/v2/AuthorizationCategories/{id}',
    tags: ['AuthorizationCategories'],
    summary: 'Update an authorization category.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.string(),
      Description: v.optional(v.pipe(v.string(), v.description('A description of the Category.'))),
      ID: v.optional(v.pipe(v.string(), v.description('The ID of the Category.'))),
      Name: v.optional(v.pipe(v.string(), v.description('The Name of the Category.'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2AuthorizationCategoriesId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/AuthorizationCategories/{id}',
    tags: ['AuthorizationCategories'],
    summary: 'Remove an authorization category.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2AuthorizationCategoriesIdUsersUserID = os
  .route({
    method: 'POST',
    path: '/api/v2/AuthorizationCategories/{id}/Users/{userID}',
    tags: ['AuthorizationCategories'],
    summary: 'Add a category that a user can see.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.string(),
      userID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2AuthorizationCategoriesIdUsersUserID = os
  .route({
    method: 'DELETE',
    path: '/api/v2/AuthorizationCategories/{id}/Users/{userID}',
    tags: ['AuthorizationCategories'],
    summary: 'Deletes a category a user could see.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.string(),
      userID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AuthorizationCodeDefinitions = os
  .route({
    method: 'GET',
    path: '/api/v2/AuthorizationCodeDefinitions',
    tags: ['AuthorizationCodeDefinitions'],
    summary: 'Get authorization code definitions.',
    description:
      'Additional searches: validationFields[Name]=true and dataFields[Name]=true. These can be used to search for authorization code definitions that have the specified data or validation fields.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      name: v.optional(v.string()),
      createdByUserID: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      deletedByUserID: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      includeDeleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      categoryID: v.optional(v.string()),
    }),
  )
  .output(APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2AuthorizationCodeDefinitions = os
  .route({
    method: 'POST',
    path: '/api/v2/AuthorizationCodeDefinitions',
    tags: ['AuthorizationCodeDefinitions'],
    summary: 'Add an authorization code definition.',
    description: 'No Documentation Found.',
  })
  .input(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema)
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryID = os
  .route({
    method: 'POST',
    path: '/api/v2/AuthorizationCodeDefinitions/{ID}/Categories/{categoryID}',
    tags: ['AuthorizationCodeDefinitions'],
    summary: 'Add a category to an authorizationCodeDefintion.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(v.object({ ID: v.string(), categoryID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryID = os
  .route({
    method: 'DELETE',
    path: '/api/v2/AuthorizationCodeDefinitions/{ID}/Categories/{categoryID}',
    tags: ['AuthorizationCodeDefinitions'],
    summary: 'Deletes the category from the authorization code definition.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(v.object({ ID: v.string(), categoryID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AuthorizationCodeDefinitionsId = os
  .route({
    method: 'GET',
    path: '/api/v2/AuthorizationCodeDefinitions/{id}',
    tags: ['AuthorizationCodeDefinitions'],
    summary: 'Get an authorization code definition by its ID',
    description: 'No Documentation Found.',
  })
  .input(v.object({ id: v.string() }))
  .output(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2AuthorizationCodeDefinitionsId = os
  .route({
    method: 'PUT',
    path: '/api/v2/AuthorizationCodeDefinitions/{id}',
    tags: ['AuthorizationCodeDefinitions'],
    summary: 'Update an authorization code definition',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.string(),
      AuthorizationID: v.optional(
        v.pipe(v.string(), v.description('The value used for securing codes generated.')),
      ),
      CreatedByUserID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the user that created this definition. Read only.'),
        ),
      ),
      CreatedDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('A timestamp of when this definition was created. Read only.'),
        ),
      ),
      DataFields: v.optional(
        v.pipe(
          v.array(AuthorizationCodesSharedModelsDataFieldSchema),
          v.description(
            'The defined fields to include in authorization codes generated from this definition. May not be updated.',
          ),
        ),
      ),
      DeletedByUserID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the user that deleted this definition. Read only.'),
        ),
      ),
      DeletedDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('A timestamp of when this definition was deleted. Read only.'),
        ),
      ),
      Description: v.optional(
        v.pipe(v.string(), v.description('A description of this definition. May not be updated.')),
      ),
      DurationAccuracy: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of bits used for timestamp verification. Defaults to 5. May not be updated.',
          ),
        ),
      ),
      DurationAmount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The amount of duration for the specified duration unit used to calculate the Authorization Code. Defaults to 1. May not be updated.',
          ),
        ),
      ),
      DurationUnits: v.optional(
        v.pipe(
          v.picklist(['Weeks', 'Days', 'Hours', 'Minutes']),
          v.description(
            "The units of duration used to calculate the Authorization Code. Defaults to 'Days'. May not be updated.",
          ),
        ),
      ),
      HashLength: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The bit length of the hash data which will be used for the authorization code. Defaults to 20. May not be updated.',
          ),
        ),
      ),
      ID: v.optional(
        v.pipe(
          v.string(),
          v.description('The ID of the authorization code definition. Read only.'),
        ),
      ),
      IsDeleted: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether this definition is enabled. True if generating codes is disabled.',
          ),
        ),
      ),
      Name: v.pipe(
        v.string(),
        v.description('The name of the authorization code definition. May not be updated.'),
      ),
      RandomLength: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The bit length of random data which will be included in the authorization code.  This is necessary to allow creation of "identical" authorization codes containing the same timestamp. Defaults to 5. May not be updated.',
          ),
        ),
      ),
      ValidationFields: v.optional(
        v.pipe(
          v.array(AuthorizationCodesSharedModelsValidationFieldSchema),
          v.description(
            'The defined fields to verify when reading authorization codes generated from this definition. May not be updated.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2AuthorizationCodeDefinitionsId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/AuthorizationCodeDefinitions/{id}',
    tags: ['AuthorizationCodeDefinitions'],
    summary: 'Disable an authorization code definition',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AuthorizationCodes = os
  .route({
    method: 'GET',
    path: '/api/v2/AuthorizationCodes',
    tags: ['AuthorizationCodes'],
    summary: 'Get authorization codes.',
    description:
      'Additional searches: validationParameters[Name]=Value and dataParameters[Name]=Value. These can be used to search for authorization codes that have been generated using specified values for data or validation parameters.',
  })
  .input(
    v.object({
      code: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      definitionID: v.optional(v.string()),
      createdByUserID: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      deletedByUserID: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      includeDeleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2AuthorizationCodes = os
  .route({
    method: 'POST',
    path: '/api/v2/AuthorizationCodes',
    tags: ['AuthorizationCodes'],
    summary: 'Generates an authorization code using the provided definition and parameters.',
    description: 'No Documentation Found.',
  })
  .input(AuthorizationCodesSharedModelsAuthorizationCodeSchema)
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AuthorizationCodesId = os
  .route({
    method: 'GET',
    path: '/api/v2/AuthorizationCodes/{id}',
    tags: ['AuthorizationCodes'],
    summary: 'Get an authorization code by its ID.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(AuthorizationCodesSharedModelsAuthorizationCodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2AuthorizationCodesId = os
  .route({
    method: 'PUT',
    path: '/api/v2/AuthorizationCodes/{id}',
    tags: ['AuthorizationCodes'],
    summary: 'Update an authorization code.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      Code: v.optional(
        v.pipe(v.string(), v.description('The code to enter to unlock a feature. Read only.')),
      ),
      CreatedByUserID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the user that created this authorization code. Read only.'),
        ),
      ),
      CreatedDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('A timestamp of when this code was created. Read only.'),
        ),
      ),
      DataParameters: v.optional(
        v.pipe(
          v.array(AuthorizationCodesSharedModelsParameterSchema),
          v.description(
            'The parameters and values contained as data in this authorization code. May not be updated.',
          ),
        ),
      ),
      DefinitionID: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The id of the definition for this authorization code. May not be updated.',
          ),
        ),
      ),
      DeletedByUserID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the user that deleted this authorization code. Read only.'),
        ),
      ),
      DeletedDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('A timestamp of when this authorization code was deleted. Read only.'),
        ),
      ),
      EffectiveDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'A date at which this code should begin being valid. Optional. Set on create only.',
          ),
        ),
      ),
      ID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The identifier for the authorization code. Read only.'),
        ),
      ),
      IsDeleted: v.optional(
        v.pipe(v.boolean(), v.description('Indicates whether this code is deleted.')),
      ),
      ValidationParameters: v.optional(
        v.pipe(
          v.array(AuthorizationCodesSharedModelsParameterSchema),
          v.description(
            'The parameters and values used to validate this authorization code. May not be updated.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2AuthorizationCodesId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/AuthorizationCodes/{id}',
    tags: ['AuthorizationCodes'],
    summary: 'Hide an authorization code.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AuthorizationCodesIdContactInformation = os
  .route({
    method: 'GET',
    path: '/api/v2/AuthorizationCodes/{id}/ContactInformation',
    tags: ['AuthorizationCodes'],
    summary: 'Get contact information for an authorization code.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(AuthorizationCodesSharedModelsAuthorizationContactInformationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AuthorizationCodesIdValidate = os
  .route({
    method: 'GET',
    path: '/api/v2/AuthorizationCodes/{id}/Validate',
    tags: ['AuthorizationCodes'],
    summary: 'No Documentation Found.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(AuthorizationCodesSharedModelsCodeValidationModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AuthorizationContactInformation = os
  .route({
    method: 'GET',
    path: '/api/v2/AuthorizationContactInformation',
    tags: ['AuthorizationContactInformation'],
    summary: 'Get contact information for authorization codes.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      authorizationCode: v.optional(v.string()),
      afterDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      beforeDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      dealerCode: v.optional(v.string()),
    }),
  )
  .output(APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2AuthorizationContactInformation = os
  .route({
    method: 'POST',
    path: '/api/v2/AuthorizationContactInformation',
    tags: ['AuthorizationContactInformation'],
    summary: 'Add contact information for authorization code.',
    description: 'No Documentation Found.',
  })
  .input(AuthorizationCodesSharedModelsAuthorizationContactInformationSchema)
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Brands = os
  .route({
    method: 'GET',
    path: '/api/v2/Brands',
    tags: ['Brands'],
    summary: 'Gets a list of Brands.',
    description: 'No Documentation Found.',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Bundles = os
  .route({
    method: 'GET',
    path: '/api/v2/Bundles',
    tags: ['Bundles'],
    summary: 'Get the list of bundles.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      UpdateGroupID: v.optional(v.string()),
      Active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      BundleNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseUpdateSystemModelsBundleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Bundles = os
  .route({
    method: 'POST',
    path: '/api/v2/Bundles',
    tags: ['Bundles'],
    summary: 'Add a Bundle to the Update System.',
    description: 'No Documentation Found.',
  })
  .input(UpdateSystemModelsBundleSchema)
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2BundlesID = os
  .route({
    method: 'GET',
    path: '/api/v2/Bundles/{ID}',
    tags: ['Bundles'],
    summary: 'Get a specific Bundle by ID.',
    description: 'No Documentation Found.',
  })
  .input(v.object({ ID: v.string() }))
  .output(UpdateSystemModelsBundleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2BundlesID = os
  .route({
    method: 'PUT',
    path: '/api/v2/Bundles/{ID}',
    tags: ['Bundles'],
    summary: 'Modify a Bundle in the Update System.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      ID: v.string(),
      Active: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Default Value: false. During the creation of the Bundle, this field must be false.',
          ),
        ),
      ),
      BundleID: v.optional(v.pipe(v.string(), v.description('Read-Only.'))),
      BundleNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The bundle number'),
      ),
      Description: v.pipe(v.string(), v.description('The Bundle description.')),
      UpdateGroupID: v.pipe(v.string(), v.description('The update group this bundle belongs to.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2BundlesID = os
  .route({
    method: 'DELETE',
    path: '/api/v2/Bundles/{ID}',
    tags: ['Bundles'],
    summary: 'Delete a Bundle.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(v.object({ ID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Clients = os
  .route({
    method: 'GET',
    path: '/api/v2/Clients',
    tags: ['Clients'],
    summary: 'Get a List of Clients in the Update System.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      Tag: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseUpdateSystemModelsClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ClientsClientIDCachedFiles = os
  .route({
    method: 'GET',
    path: '/api/v2/Clients/{ClientID}/CachedFiles',
    tags: ['UpdateSystem'],
    summary: 'Get a list of Cached Files installed on the client Machine.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      ClientID: v.string(),
      Expired: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ClientsClientIDPackageReports = os
  .route({
    method: 'GET',
    path: '/api/v2/Clients/{ClientID}/PackageReports',
    tags: ['PackageReports'],
    summary: 'Get the package reports for a client.',
    description: 'No Documentation Found.',
  })
  .input(v.object({ ClientID: v.string() }))
  .output(v.array(UpdateSystemModelsPackageReportSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ClientsClientIDPackageReports = os
  .route({
    method: 'PUT',
    path: '/api/v2/Clients/{ClientID}/PackageReports',
    tags: ['PackageReports'],
    summary: 'Submit a package report',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      ClientID: v.string(),
      Categories: v.optional(
        v.pipe(
          v.array(UpdateSystemModelsCategorySchema),
          v.description("The package report's categories."),
        ),
      ),
      PackageDescription: v.optional(
        v.pipe(v.string(), v.description('Read Only. The package description')),
      ),
      PackageID: v.optional(v.pipe(v.string(), v.description('The PackageID.'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ClientsClientIDPackageReportsBatch = os
  .route({
    method: 'PUT',
    path: '/api/v2/Clients/{ClientID}/PackageReports/Batch',
    tags: ['PackageReports'],
    summary: 'Submit a batch of package reports',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(v.object({ ClientID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ClientsID = os
  .route({
    method: 'GET',
    path: '/api/v2/Clients/{ID}',
    tags: ['Clients'],
    summary: 'Get a Client in the Update System.',
    description: 'No Documentation Found.',
  })
  .input(v.object({ ID: v.string() }))
  .output(UpdateSystemModelsClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ClientsID = os
  .route({
    method: 'PUT',
    path: '/api/v2/Clients/{ID}',
    tags: ['Clients'],
    summary: 'Update a Client.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      ID: v.string(),
      ClientID: v.optional(v.pipe(v.string(), v.description('Read Only. The id of the client'))),
      LastCheckin: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description("Read Only. The time of the client's last checkin with the server."),
        ),
      ),
      Tag: v.optional(
        v.pipe(
          v.string(),
          v.description('A description of the client that can be used for easy reference'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ClientsIDAvailableUpdateGroupSubscriptions = os
  .route({
    method: 'GET',
    path: '/api/v2/Clients/{ID}/AvailableUpdateGroupSubscriptions',
    tags: ['Clients'],
    summary: "Get a Client's Available Update Group Subscriptions",
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      ID: v.string(),
      UpdateGroupID: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ClientsIDUpdateGroupSubscriptions = os
  .route({
    method: 'GET',
    path: '/api/v2/Clients/{ID}/UpdateGroupSubscriptions',
    tags: ['Clients'],
    summary: "Get a Client's Current Update Group Subscriptions",
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      ID: v.string(),
      UpdateGroupID: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ContentDefinitionAttributesBatch = os
  .route({
    method: 'PUT',
    path: '/api/v2/ContentDefinitionAttributes/Batch',
    tags: ['ContentDefinitions'],
    summary: 'No Documentation Found.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ContentDefinitionAttributesContentDefinitionAttributeID = os
  .route({
    method: 'PUT',
    path: '/api/v2/ContentDefinitionAttributes/{contentDefinitionAttributeID}',
    tags: ['ContentDefinitions'],
    summary: 'Update an Attribute for a ContentDefinition',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      contentDefinitionAttributeID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ContentDefinitionID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the content definition to which this attribute belongs.'),
        ),
      ),
      ID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of this attribute.'),
        ),
      ),
      Name: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
        v.description('The name of this Attribute.'),
      ),
      Value: v.optional(v.pipe(v.string(), v.description('The value of this Attribute'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ContentDefinitionAttributesContentDefinitionAttributeID = os
  .route({
    method: 'DELETE',
    path: '/api/v2/ContentDefinitionAttributes/{contentDefinitionAttributeID}',
    tags: ['ContentDefinitions'],
    summary: 'Remove an Attribute from a ContentDefinition',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      contentDefinitionAttributeID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ContentDefinitions = os
  .route({
    method: 'GET',
    path: '/api/v2/ContentDefinitions',
    tags: ['ContentDefinitions'],
    summary: 'Get ContentDefinitions',
    description:
      'Gets a collection of ContentDefinitions. When successful, the response is a PagedResponse of ContentDefinitions.\r\n            If unsuccessful, an appropriate ApiError is returned.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      userID: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      includeAttributes: v.optional(v.string()),
      name: v.optional(v.string()),
      typeID: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      packageTypeID: v.optional(v.string()),
    }),
  )
  .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ContentDefinitions = os
  .route({
    method: 'POST',
    path: '/api/v2/ContentDefinitions',
    tags: ['ContentDefinitions'],
    summary: 'Create a ContentDefinition',
    description:
      'Creates a ContentDefinition.  The body of the POST is the ContentDefinition to create.\r\n            The ContentDefinitionID will be assigned on creation of the Job.  When successful, the response\r\n            is the JobID.  If unsuccessful, an appropriate ApiError is returned.',
  })
  .input(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema)
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ContentDefinitionsContentDefinitionID = os
  .route({
    method: 'GET',
    path: '/api/v2/ContentDefinitions/{contentDefinitionID}',
    tags: ['ContentDefinitions'],
    summary: 'Get a ContentDefinition by ID',
    description:
      'Gets a ContentDefinition by ID. When successful, the response is the requested ContentDefinition.\r\n            If unsuccessful, an appropriate ApiError is returned.',
  })
  .input(
    v.object({
      contentDefinitionID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      includeAttributes: v.optional(v.string()),
    }),
  )
  .output(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ContentDefinitionsContentDefinitionID = os
  .route({
    method: 'PUT',
    path: '/api/v2/ContentDefinitions/{contentDefinitionID}',
    tags: ['ContentDefinitions'],
    summary: 'Update a ContentDefinition',
    description:
      'Updates a ContentDefinition.  The body of the PUT is the updated ContentDefinition.  \r\n            When successful, the response is empty.  If unsuccessful, an appropriate ApiError is returned.',
    successStatus: 204,
  })
  .input(
    v.object({
      contentDefinitionID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      Attributes: v.optional(
        v.pipe(
          v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
          v.description('Attributes of this ContentDefinition'),
        ),
      ),
      ContentDefinitionID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of this content definition.'),
        ),
      ),
      Description: v.pipe(
        v.string(),
        v.description('The description used on the package type in the AGCO Update System'),
      ),
      Name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name of this content. Name must be valid for Attribute on PackageType.',
          ),
        ),
      ),
      PackageTypeID: v.optional(
        v.pipe(
          v.string(),
          v.description('Read Only. The ID of the package type used for this content.'),
        ),
      ),
      TypeID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The type of content.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ContentDefinitionsContentDefinitionID = os
  .route({
    method: 'DELETE',
    path: '/api/v2/ContentDefinitions/{contentDefinitionID}',
    tags: ['ContentDefinitions'],
    summary: 'Delete a ContentDefinition',
    description:
      'Deletes an ContentDefinition. When successful, the response is empty.  If unsuccessful, an appropriate\r\n            ApiError is returned.',
    successStatus: 204,
  })
  .input(
    v.object({
      contentDefinitionID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ContentDefinitionsContentDefinitionIDAttributes = os
  .route({
    method: 'GET',
    path: '/api/v2/ContentDefinitions/{contentDefinitionID}/Attributes',
    tags: ['ContentDefinitions'],
    summary: 'Get Attributes for a ContentDefinition',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      contentDefinitionID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      name: v.optional(v.string()),
    }),
  )
  .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ContentDefinitionsContentDefinitionIDAttributes = os
  .route({
    method: 'POST',
    path: '/api/v2/ContentDefinitions/{contentDefinitionID}/Attributes',
    tags: ['ContentDefinitions'],
    summary: 'Add an Attribute to a ContentDefinition',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      contentDefinitionID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ContentDefinitionID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the content definition to which this attribute belongs.'),
        ),
      ),
      ID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of this attribute.'),
        ),
      ),
      Name: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
        v.description('The name of this Attribute.'),
      ),
      Value: v.optional(v.pipe(v.string(), v.description('The value of this Attribute'))),
    }),
  )
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ContentDefinitionsContentDefinitionIDAttributesBatch = os
  .route({
    method: 'POST',
    path: '/api/v2/ContentDefinitions/{contentDefinitionID}/Attributes/Batch',
    tags: ['ContentDefinitions'],
    summary: 'No Documentation Found.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      contentDefinitionID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ContentReleases = os
  .route({
    method: 'GET',
    path: '/api/v2/ContentReleases',
    tags: ['ContentRelease'],
    summary: 'Get ContentReleaseVersion',
    description:
      'Gets a collection of ContentReleaseVersion. When successful, the response is a PagedResponse of ContentReleaseVersion.\r\n            If unsuccessful, an appropriate ApiError is returned.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      deleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      releaseID: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      contentDefinitionID: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ContentReleases = os
  .route({
    method: 'POST',
    path: '/api/v2/ContentReleases',
    tags: ['ContentRelease'],
    summary: 'Create a ContentReleaseVersion',
    description:
      'Creates a ContentReleaseVersion.  The body of the POST is the ContentReleaseVersion to create.\r\n            The ContentReleaseId will be assigned on creation of the Job.  When successful, the response\r\n            is the contentReleaseId.  If unsuccessful, an appropriate ApiError is returned.',
  })
  .input(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema)
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ContentReleasesContentReleaseId = os
  .route({
    method: 'GET',
    path: '/api/v2/ContentReleases/{ContentReleaseId}',
    tags: ['ContentRelease'],
    summary: 'Get a Content Release Version by ID',
    description:
      'Gets a ContentReleaseVersion by ID. When successful, the response is the requested ContentReleaseVersion.\r\n            If unsuccessful, an appropriate ApiError is returned.',
  })
  .input(
    v.object({
      ContentReleaseId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ContentReleasesContentReleaseId = os
  .route({
    method: 'PUT',
    path: '/api/v2/ContentReleases/{ContentReleaseId}',
    tags: ['ContentRelease'],
    summary: 'Update a ContentReleaseVersion',
    description:
      'Updates a ContentReleaseVersion.  The body of the PUT is the updated ContentReleaseVersion.  \r\n            When successful, the response is empty.  If unsuccessful, an appropriate ApiError is returned.',
    successStatus: 204,
  })
  .input(
    v.object({
      ContentReleaseId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ContentDefinitionID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('ContentDefinitionID'),
        ),
      ),
      ContentReleaseID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('ContentReleaseID'),
        ),
      ),
      Deleted: v.optional(v.pipe(v.boolean(), v.description('deleted flag'))),
      PublisherUserID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('PublisherUser ID'),
        ),
      ),
      ReleaseID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('rele4ase Id'),
        ),
      ),
      TestReportUrl: v.optional(
        v.pipe(
          v.string(),
          v.description('The URL at which test reports for this content can be found'),
        ),
      ),
      UpdatedDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Updated Date'),
        ),
      ),
      Version: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('version'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ContentReleasesContentReleaseId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/ContentReleases/{ContentReleaseId}',
    tags: ['ContentRelease'],
    summary: 'Delete a ContentReleaseVersion',
    description:
      'Deletes an ContentReleaseVersion. When successful, the response is empty.  If unsuccessful, an appropriate\r\n            ApiError is returned.',
    successStatus: 204,
  })
  .input(
    v.object({
      ContentReleaseId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ContentSubmissionAttributesBatch = os
  .route({
    method: 'PUT',
    path: '/api/v2/ContentSubmissionAttributes/Batch',
    tags: ['ContentSubmissions'],
    summary: 'No Documentation Found.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ContentSubmissionAttributesContentSubmissionAttributeID = os
  .route({
    method: 'PUT',
    path: '/api/v2/ContentSubmissionAttributes/{contentSubmissionAttributeID}',
    tags: ['ContentSubmissions'],
    summary: 'Update an Attribute for a ContentSubmission',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      contentSubmissionAttributeID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ContentSubmissionID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the content submission to which this attribute belongs.'),
        ),
      ),
      ID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of this attribute.'),
        ),
      ),
      Name: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
        v.description('The name of this Attribute.'),
      ),
      Value: v.optional(v.pipe(v.string(), v.description('The value of this Attribute'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ContentSubmissionAttributesContentSubmissionAttributeID = os
  .route({
    method: 'DELETE',
    path: '/api/v2/ContentSubmissionAttributes/{contentSubmissionAttributeID}',
    tags: ['ContentSubmissions'],
    summary: 'Remove an Attribute from a ContentSubmission',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      contentSubmissionAttributeID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ContentSubmissionTypes = os
  .route({
    method: 'GET',
    path: '/api/v2/ContentSubmissionTypes',
    tags: ['ContentSubmissionTypes'],
    summary: 'Returns available Content Submission Types.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ContentSubmissionTypes = os
  .route({
    method: 'POST',
    path: '/api/v2/ContentSubmissionTypes',
    tags: ['ContentSubmissionTypes'],
    summary: 'Add a Content Submission Type',
    description: 'No Documentation Found.',
  })
  .input(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema)
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ContentSubmissionTypesId = os
  .route({
    method: 'GET',
    path: '/api/v2/ContentSubmissionTypes/{id}',
    tags: ['ContentSubmissionTypes'],
    summary: 'Retrieves a Content Submission Type by its ID.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ContentSubmissionTypesId = os
  .route({
    method: 'PUT',
    path: '/api/v2/ContentSubmissionTypes/{id}',
    tags: ['ContentSubmissionTypes'],
    summary: 'Update a Content Submission Type',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      AttributeTemplate: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A template for the Attribute from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
          ),
        ),
      ),
      BuildDefinitionID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "The ID of the Azure DevOps Build Definition for which to create a Build. Either 'BuildDefinitionID' or 'JobID' is required.",
          ),
        ),
      ),
      CategoryTemplate: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A template for the category from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
          ),
        ),
      ),
      Description: v.pipe(
        v.string(),
        v.description('A description for the Content Submission Type'),
      ),
      Enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates whether this submission type is available to be used'),
        ),
      ),
      ID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the Content Submission Type'),
        ),
      ),
      InventoryPackageID: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The ID of the Inventory Package from which to read the version of the package installed.',
          ),
        ),
      ),
      JobID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "The ID of the JobDefinition for which to initiate a Job. A value of '0' will cause a submission to fail. Either 'BuildDefinitionID' or 'JobID' is required.",
          ),
        ),
      ),
      Name: v.pipe(v.string(), v.description('The Name of the Content Submission Type')),
      ReleaseNotesDescription: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A description of how release notes for this Content Submission Type are used',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ContentSubmissionTypesId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/ContentSubmissionTypes/{id}',
    tags: ['ContentSubmissionTypes'],
    summary: 'Remove a Content Submission Type',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ContentSubmissions = os
  .route({
    method: 'GET',
    path: '/api/v2/ContentSubmissions',
    tags: ['ContentSubmissions'],
    summary: 'Get ContentSubmissions',
    description:
      'Gets a collection of ContentSubmissions. When successful, the response is a PagedResponse of ContentSubmissions. Additional searches: attributes[Name]=Value. This can be used to search for submissions that have the specified values for attributes. Beginning and ending wildcard (*) supported for value.\r\n            If unsuccessful, an appropriate ApiError is returned.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      userID: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      contentDefinitionID: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      includeAttributes: v.optional(v.string()),
      releaseID: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      typeID: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      includeDefinition: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ContentSubmissions = os
  .route({
    method: 'POST',
    path: '/api/v2/ContentSubmissions',
    tags: ['ContentSubmissions'],
    summary: 'Create a ContentSubmission',
    description:
      'Creates a ContentSubmission.  The body of the POST is the ContentSubmission to create.\r\n            The ContentSubmissionID will be assigned on creation of the Job.  When successful, the response\r\n            is the ContentSubmissionID.  If unsuccessful, an appropriate ApiError is returned.',
  })
  .input(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema)
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ContentSubmissionsContentSubmissionID = os
  .route({
    method: 'GET',
    path: '/api/v2/ContentSubmissions/{contentSubmissionID}',
    tags: ['ContentSubmissions'],
    summary: 'Get a ContentSubmission by ID',
    description:
      'Gets a ContentSubmission by ID. When successful, the response is the requested ContentSubmission.\r\n            If unsuccessful, an appropriate ApiError is returned.',
  })
  .input(
    v.object({
      contentSubmissionID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      includeAttributes: v.optional(v.string()),
    }),
  )
  .output(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ContentSubmissionsContentSubmissionID = os
  .route({
    method: 'PUT',
    path: '/api/v2/ContentSubmissions/{contentSubmissionID}',
    tags: ['ContentSubmissions'],
    summary: 'Update a ContentSubmission',
    description:
      'Updates a ContentSubmission.  The body of the PUT is the updated ContentSubmission.  \r\n            When successful, the response is empty.  If unsuccessful, an appropriate ApiError is returned.',
    successStatus: 204,
  })
  .input(
    v.object({
      contentSubmissionID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      Attributes: v.optional(
        v.pipe(
          v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
          v.description('Attributes of this ContentSubmission'),
        ),
      ),
      BuildID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'ReadOnly. The ID of the Azure DevOps Build which will build the content package.',
          ),
        ),
      ),
      ContentDefinitionID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the Content Definition.'),
        ),
      ),
      ContentSubmissionID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of this Content Submission.'),
        ),
      ),
      Definition: v.optional(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema),
      JobRunID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('ReadOnly. The ID of the JobRun which will build the content package.'),
        ),
      ),
      PackageID: v.optional(
        v.pipe(
          v.string(),
          v.description('The ID of package generated by this content submission.'),
        ),
      ),
      ReleaseNotes: v.optional(
        v.pipe(v.string(), v.description('Release Notes for this ContentSubmission')),
      ),
      Repository: v.optional(
        v.pipe(
          v.string(),
          v.description('The SVN repository used as the source of this content submission'),
        ),
      ),
      Revision: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The SVN revision used as the source of this content submission.'),
        ),
      ),
      SubmissionDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Read Only. The UTC date and time the content submission was made.'),
        ),
      ),
      UserID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Read Only. The ID of the user who submitted the content'),
        ),
      ),
      Version: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Optional.  The version number assigned to this Content Submission and the resulting Package.\r\n            If not provided, version shall be 1 if it is the first content submission for the \r\n            ContentDefinitionID otherwise it shall be the highest content submission version for the\r\n            specified ContentDefinitionID incremented by 1.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ContentSubmissionsContentSubmissionID = os
  .route({
    method: 'DELETE',
    path: '/api/v2/ContentSubmissions/{contentSubmissionID}',
    tags: ['ContentSubmissions'],
    summary: 'Delete a ContentSubmission',
    description:
      'Deletes an ContentSubmission. When successful, the response is empty.  If unsuccessful, an appropriate\r\n            ApiError is returned.',
    successStatus: 204,
  })
  .input(
    v.object({
      contentSubmissionID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ContentSubmissionsContentSubmissionIDAttributes = os
  .route({
    method: 'GET',
    path: '/api/v2/ContentSubmissions/{contentSubmissionID}/Attributes',
    tags: ['ContentSubmissions'],
    summary: 'Get Attributes for a ContentSubmission',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      contentSubmissionID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      name: v.optional(v.string()),
    }),
  )
  .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ContentSubmissionsContentSubmissionIDAttributes = os
  .route({
    method: 'POST',
    path: '/api/v2/ContentSubmissions/{contentSubmissionID}/Attributes',
    tags: ['ContentSubmissions'],
    summary: 'Add an Attribute to a ContentSubmission',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      contentSubmissionID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ContentSubmissionID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the content submission to which this attribute belongs.'),
        ),
      ),
      ID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of this attribute.'),
        ),
      ),
      Name: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
        v.description('The name of this Attribute.'),
      ),
      Value: v.optional(v.pipe(v.string(), v.description('The value of this Attribute'))),
    }),
  )
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ContentSubmissionsContentSubmissionIDAttributesBatch = os
  .route({
    method: 'POST',
    path: '/api/v2/ContentSubmissions/{contentSubmissionID}/Attributes/Batch',
    tags: ['ContentSubmissions'],
    summary: 'No Documentation Found.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      contentSubmissionID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ContentSubmissionsContentSubmissionIDStatus = os
  .route({
    method: 'GET',
    path: '/api/v2/ContentSubmissions/{contentSubmissionID}/Status',
    tags: ['ContentSubmissions'],
    summary: 'Get the status of a ContentSubmission',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      contentSubmissionID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      includeActivityRunDetails: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(BuildSystemSharedInterfacesIJobRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2DealerByCountry = os
  .route({
    method: 'GET',
    path: '/api/v2/DealerByCountry',
    tags: ['DealerByCountry'],
    summary: 'Get a total count of dealers per country',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseDealerDBModelsDealersPerCountrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Dealers = os
  .route({
    method: 'GET',
    path: '/api/v2/Dealers',
    tags: ['Dealers'],
    summary: 'Get a list of dealers.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      Brand: v.optional(v.string()),
      ShippingCountry: v.optional(v.string()),
      DealerName: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseDealerDBModelsDealerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2DealersDealerCode = os
  .route({
    method: 'GET',
    path: '/api/v2/Dealers/{DealerCode}',
    tags: ['Dealers'],
    summary: 'Lookup a dealer using a dealer code.',
    description: 'No Documentation Found.',
  })
  .input(v.object({ DealerCode: v.string() }))
  .output(DealerDBModelsDealerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Files = os
  .route({
    method: 'GET',
    path: '/api/v2/Files',
    tags: ['Files'],
    summary: 'Get a paged response of file metadata.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      includeDeleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Files = os
  .route({
    method: 'POST',
    path: '/api/v2/Files',
    tags: ['Files'],
    summary:
      "Create the metadata for a file before uploading. The State of the File should be 'Created'.",
    description: 'No Documentation Found.',
  })
  .input(GlobalResourcesSharedModelsFileDownloadSchema)
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2FilesID = os
  .route({
    method: 'GET',
    path: '/api/v2/Files/{ID}',
    tags: ['Files'],
    summary: "Gets a file's metadata.",
    description: 'No Documentation Found.',
  })
  .input(v.object({ ID: v.string() }))
  .output(GlobalResourcesSharedModelsFileDownloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2FilesID = os
  .route({
    method: 'PUT',
    path: '/api/v2/Files/{ID}',
    tags: ['Files'],
    summary: 'Update the metadata for a file. Size may not be modified by the client.',
    description:
      "Update the metadata for a file. Size may not be modified by the client. \r\n                Set status to 'Available' to publish a file. The file must be uploaded.\r\n                Set status to 'Created' to reset a file's contents and re-upload. \r\n                A file may only be 'Removed' by the DELETE method.",
    successStatus: 204,
  })
  .input(
    v.object({
      ID: v.string(),
      CRC: v.pipe(
        v.string(),
        v.description(
          'The crc of the file (SHA256, HEX-encoded). Must be provided when creating a file.',
        ),
      ),
      ContentType: v.pipe(
        v.string(),
        v.description('The type of file; sent as the content-type header.'),
      ),
      Description: v.pipe(v.string(), v.description('The description of the file.')),
      Id: v.optional(v.pipe(v.string(), v.description('The Id of the file.'))),
      IsPublic: v.pipe(
        v.boolean(),
        v.description('Indicates whether this file is available to the public for download.'),
      ),
      Name: v.pipe(v.string(), v.description('The name of the file when downloaded.')),
      Path: v.pipe(v.string(), v.description('The Path of the file.')),
      Size: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
          ),
        ),
      ),
      State: v.pipe(
        v.picklist(['Created', 'Available', 'Removed']),
        v.description("Indicates the state of this file. Must be 'Created' when created."),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2FilesID = os
  .route({
    method: 'DELETE',
    path: '/api/v2/Files/{ID}',
    tags: ['Files'],
    summary:
      "Mark a file as 'Removed'. Disables download of the file and hides metadata from GET all method",
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(v.object({ ID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2FilesIDFileContents = os
  .route({
    method: 'GET',
    path: '/api/v2/Files/{ID}/FileContents',
    tags: ['Files'],
    summary:
      "Download the contents of a file. The current State of the File should be 'Available'.",
    description: 'No Documentation Found.',
  })
  .input(v.object({ ID: v.string() }))
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2FilesIDFileContents = os
  .route({
    method: 'PUT',
    path: '/api/v2/Files/{ID}/FileContents',
    tags: ['Files'],
    summary: "Upload the contents of a file. The current State of the File should be 'Created'.",
    description: 'No Documentation Found.',
  })
  .input(v.object({ ID: v.string() }))
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GlobalImageCategories = os
  .route({
    method: 'GET',
    path: '/api/v2/GlobalImageCategories',
    tags: ['GlobalImageCategories'],
    summary: 'Get a paged response of file metadata.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2GlobalImageCategories = os
  .route({
    method: 'POST',
    path: '/api/v2/GlobalImageCategories',
    tags: ['GlobalImageCategories'],
    summary: "Create the metadata for a file before uploading. The State should be 'Created'.",
    description: 'No Documentation Found.',
  })
  .input(GlobalResourcesSharedModelsGlobalImageCategorySchema)
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GlobalImageCategoriesID = os
  .route({
    method: 'GET',
    path: '/api/v2/GlobalImageCategories/{ID}',
    tags: ['GlobalImageCategories'],
    summary: "Gets a file's metadata.",
    description: 'No Documentation Found.',
  })
  .input(v.object({ ID: v.string() }))
  .output(GlobalResourcesSharedModelsGlobalImageCategorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GlobalImages = os
  .route({
    method: 'GET',
    path: '/api/v2/GlobalImages',
    tags: ['GlobalImages'],
    summary: 'Get a paged response of GlobalImage.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      search: v.optional(v.string()),
      categoryId: v.optional(v.string()),
      publisher: v.optional(v.string()),
      includeDeleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2GlobalImages = os
  .route({
    method: 'POST',
    path: '/api/v2/GlobalImages',
    tags: ['GlobalImages'],
    summary:
      "Create the metadata for a GlobalImage before uploading. The State should be 'Created'.",
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      overridePublisherOrDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      CRC: v.pipe(v.string(), v.description('The Hash of the file (SHA256, HEX-encoded).')),
      Categories: v.optional(
        v.pipe(
          v.array(GlobalResourcesSharedModelsGlobalImageCategorySchema),
          v.description('The category of the file.'),
        ),
      ),
      Date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date of the file.'),
        ),
      ),
      Description: v.pipe(v.string(), v.description('The description of the file.')),
      Height: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The height of the file.'),
      ),
      Id: v.optional(v.pipe(v.string(), v.description('The Id of the GlobalImage Metadata.'))),
      Name: v.pipe(v.string(), v.description('The name of the file when downloaded.')),
      Publisher: v.optional(v.pipe(v.string(), v.description('The Publisher of the file.'))),
      Size: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
          ),
        ),
      ),
      State: v.pipe(
        v.picklist(['Created', 'Available', 'Removed']),
        v.description(
          "Indicates the state of this file. Must be 'Created' when created. Read Only.",
        ),
      ),
      ThumbnailCRC: v.pipe(
        v.string(),
        v.description('The Hash of the thumbnail file (SHA256, HEX-encoded).'),
      ),
      ThumbnailSize: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            "The size of the thumbnail file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
          ),
        ),
      ),
      Width: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The width of the file.'),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GlobalImagesID = os
  .route({
    method: 'GET',
    path: '/api/v2/GlobalImages/{ID}',
    tags: ['GlobalImages'],
    summary: "Gets a GlobalImage's metadata.",
    description: 'No Documentation Found.',
  })
  .input(v.object({ ID: v.string() }))
  .output(GlobalResourcesSharedModelsGlobalImageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2GlobalImagesID = os
  .route({
    method: 'PUT',
    path: '/api/v2/GlobalImages/{ID}',
    tags: ['GlobalImages'],
    summary: 'Update the metadata for an image.',
    description:
      "Update the metadata for an image. Size may not be modified by the client. \r\n                Set status to 'Available' to publish an image. Both the image and thumbnail must be uploaded.\r\n                Set status to 'Created' to reset an image's contents and re-upload. \r\n                A file may only be 'Removed' by the DELETE method.",
    successStatus: 204,
  })
  .input(
    v.object({
      ID: v.string(),
      overridePublisherOrDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      CRC: v.pipe(v.string(), v.description('The Hash of the file (SHA256, HEX-encoded).')),
      Categories: v.optional(
        v.pipe(
          v.array(GlobalResourcesSharedModelsGlobalImageCategorySchema),
          v.description('The category of the file.'),
        ),
      ),
      Date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date of the file.'),
        ),
      ),
      Description: v.pipe(v.string(), v.description('The description of the file.')),
      Height: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The height of the file.'),
      ),
      Id: v.optional(v.pipe(v.string(), v.description('The Id of the GlobalImage Metadata.'))),
      Name: v.pipe(v.string(), v.description('The name of the file when downloaded.')),
      Publisher: v.optional(v.pipe(v.string(), v.description('The Publisher of the file.'))),
      Size: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
          ),
        ),
      ),
      State: v.pipe(
        v.picklist(['Created', 'Available', 'Removed']),
        v.description(
          "Indicates the state of this file. Must be 'Created' when created. Read Only.",
        ),
      ),
      ThumbnailCRC: v.pipe(
        v.string(),
        v.description('The Hash of the thumbnail file (SHA256, HEX-encoded).'),
      ),
      ThumbnailSize: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            "The size of the thumbnail file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
          ),
        ),
      ),
      Width: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The width of the file.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2GlobalImagesID = os
  .route({
    method: 'DELETE',
    path: '/api/v2/GlobalImages/{ID}',
    tags: ['GlobalImages'],
    summary:
      "Mark a file as 'Removed'. Disables download of the image and hides metadata from GET all method",
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(v.object({ ID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GlobalImagesIDImageContents = os
  .route({
    method: 'GET',
    path: '/api/v2/GlobalImages/{ID}/ImageContents',
    tags: ['GlobalImages'],
    summary:
      "Download the contents of a GlobalImage. The current State of the GlobalImage should be 'Available'.",
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      ID: v.string(),
      isFullImage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2GlobalImagesIDImageContents = os
  .route({
    method: 'PUT',
    path: '/api/v2/GlobalImages/{ID}/ImageContents',
    tags: ['GlobalImages'],
    summary:
      "Upload the contents of a GlobalImage. The current State of the File for the GlobalImage should be 'Created'.",
    description:
      "Both the image and thumbnail must be uploaded.\r\n                Set isFullImage = 'True' for Full Image, isFullImage = 'False' for Thumbnail",
  })
  .input(
    v.object({
      ID: v.string(),
      isFullImage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Languages = os
  .route({
    method: 'GET',
    path: '/api/v2/Languages',
    tags: ['Languages'],
    summary:
      'Get a list of the languages for which translations are supported. Returns a PagedResponse of Language objects.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      includeDeleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Languages = os
  .route({
    method: 'POST',
    path: '/api/v2/Languages',
    tags: ['Languages'],
    summary:
      'Add a Language to support for translations. Accepts a Language object. Returns the Id of the created object.',
    description: 'No Documentation Found.',
  })
  .input(GlobalResourcesSharedModelsLanguageSchema)
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2LanguagesLocaleID = os
  .route({
    method: 'GET',
    path: '/api/v2/Languages/{LocaleID}',
    tags: ['Languages'],
    summary: 'Get a language by its id. Returns a Language object',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      LocaleID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(GlobalResourcesSharedModelsLanguageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2LanguagesLocaleID = os
  .route({
    method: 'PUT',
    path: '/api/v2/Languages/{LocaleID}',
    tags: ['Languages'],
    summary: 'Update a language’s description. Accepts a Language object.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      LocaleID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      Description: v.pipe(
        v.string(),
        v.description('The description of the language (e.g. “English – United States”).'),
      ),
      IsDeleted: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the API supports the language. Must be false when created. Read Only.',
          ),
        ),
      ),
      LocaleId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The Locale Id of the language.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2LanguagesLocaleID = os
  .route({
    method: 'DELETE',
    path: '/api/v2/Languages/{LocaleID}',
    tags: ['Languages'],
    summary: 'Remove a Language from those supported for translations. Marks language as deleted.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      LocaleID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2LicenseActivations = os
  .route({
    method: 'POST',
    path: '/api/v2/LicenseActivations',
    tags: ['LicenseActivations'],
    summary: 'Create a license activation.',
    description: 'No Documentation Found.',
  })
  .input(DealerDBModelsLicenseActivationCreateSchema)
  .output(DealerDBModelsLicenseActivationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2LicenseActivationsRegisterEDTLite = os
  .route({
    method: 'POST',
    path: '/api/v2/LicenseActivations/RegisterEDTLite',
    tags: ['LicenseActivations'],
    summary: 'Register an EDT Lite with the Server',
    description: 'No Documentation Found.',
  })
  .input(DealerDBModelsEDTLiteRegistrationSchema)
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2LicenseActivationsID = os
  .route({
    method: 'PUT',
    path: '/api/v2/LicenseActivations/{ID}',
    tags: ['LicenseActivations'],
    summary: 'Update a license activiation.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      ID: v.string(),
      LicenseVersion: v.pipe(v.string(), v.description('The license version to update')),
      SystemInfo: v.optional(
        v.pipe(v.string(), v.description('Information about  the system being activated')),
      ),
    }),
  )
  .output(DealerDBModelsLicenseActivationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2LicenseActivationsIDConfirm = os
  .route({
    method: 'PUT',
    path: '/api/v2/LicenseActivations/{ID}/Confirm',
    tags: ['LicenseActivations'],
    summary: 'Confirm that the client has applied the updated license.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      ID: v.string(),
      LicenseVersion: v.pipe(v.string(), v.description('The license version to confirm')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Licenses = os
  .route({
    method: 'GET',
    path: '/api/v2/Licenses',
    tags: ['Licenses'],
    summary: 'Gets a list of licenses with the specified criteria.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      VoucherCode: v.optional(v.string()),
      DealerCode: v.optional(v.string()),
      Status: v.optional(v.picklist(['Active', 'Inactive', 'All'])),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseDealerDBModelsLicenseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2LicensesID = os
  .route({
    method: 'GET',
    path: '/api/v2/Licenses/{ID}',
    tags: ['Licenses'],
    summary: 'Get a license.',
    description: 'No Documentation Found.',
  })
  .input(v.object({ ID: v.string() }))
  .output(DealerDBModelsLicenseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Logs = os
  .route({
    method: 'GET',
    path: '/api/v2/Logs',
    tags: ['Logs'],
    summary: 'Get the API System logs, most recent first.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseAPIModelsLogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Logs = os
  .route({
    method: 'POST',
    path: '/api/v2/Logs',
    tags: ['Logs'],
    summary: 'Add a Log entry',
    description: 'No Documentation Found.',
  })
  .input(v.object({ Message: v.string() }))
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2LogsID = os
  .route({
    method: 'GET',
    path: '/api/v2/Logs/{ID}',
    tags: ['Logs'],
    summary: 'Get a log by ID',
    description: 'No Documentation Found.',
  })
  .input(v.object({ ID: v.string() }))
  .output(APIModelsLogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Notifications = os
  .route({
    method: 'POST',
    path: '/api/v2/Notifications',
    tags: ['Notifications'],
    summary: 'Sends an email message.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(APIModelsNotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PackageTypes = os
  .route({
    method: 'GET',
    path: '/api/v2/PackageTypes',
    tags: ['PackageTypes'],
    summary: 'Get all of the Package Types.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      userID: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseUpdateSystemModelsPackageTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2PackageTypes = os
  .route({
    method: 'POST',
    path: '/api/v2/PackageTypes',
    tags: ['PackageTypes'],
    summary: 'Add a Package Type.',
    description: 'No Documentation Found.',
  })
  .input(UpdateSystemModelsPackageTypeSchema)
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PackageTypesID = os
  .route({
    method: 'GET',
    path: '/api/v2/PackageTypes/{ID}',
    tags: ['PackageTypes'],
    summary: 'Get a specific Package Type.',
    description: 'No Documentation Found.',
  })
  .input(v.object({ ID: v.string() }))
  .output(UpdateSystemModelsPackageTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2PackageTypesID = os
  .route({
    method: 'PUT',
    path: '/api/v2/PackageTypes/{ID}',
    tags: ['PackageTypes'],
    summary: 'Modify a Package Type.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      ID: v.string(),
      Attribute: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The inventory attribute (from the InventoryPackage) used to determine what version of this package type is installed.',
          ),
        ),
      ),
      Category: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The inventory category (from the InventoryPackage) used to determine what version of this package type is installed.',
          ),
        ),
      ),
      Description: v.pipe(v.string(), v.description('The description of the package type')),
      Icon: v.optional(
        v.pipe(
          v.string(),
          v.description('Optional.  The icon to use for the PackageType, in base 64'),
        ),
      ),
      InventoryFrequency: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of minutes to wait before requesting another inventory.  The default value is 1440 (24 hours).',
          ),
        ),
      ),
      InventoryPackage: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The inventory package used to determine what version of this package type is installed.',
          ),
        ),
      ),
      LocalizedDescription: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional. The StringID used to localize the description of the PackageType',
          ),
        ),
      ),
      LocalizedName: v.optional(
        v.pipe(
          v.string(),
          v.description('Optional. The StringID used to localize the name of the PackageType'),
        ),
      ),
      MaxDeltaPackages: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The maximum number of "chained" delta packages to use when updating the client',
          ),
        ),
      ),
      PackageTypeID: v.optional(
        v.pipe(v.string(), v.description('Read Only. The package type id.')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2PackageTypesID = os
  .route({
    method: 'DELETE',
    path: '/api/v2/PackageTypes/{ID}',
    tags: ['PackageTypes'],
    summary: 'Delete a Package Type.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(v.object({ ID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2PackageTypesIdUsersUserID = os
  .route({
    method: 'POST',
    path: '/api/v2/PackageTypes/{id}/Users/{userID}',
    tags: ['PackageTypes'],
    summary: 'Add a package type that a user can see.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.string(),
      userID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2PackageTypesIdUsersUserID = os
  .route({
    method: 'DELETE',
    path: '/api/v2/PackageTypes/{id}/Users/{userID}',
    tags: ['PackageTypes'],
    summary: 'Deletes a package type a user could see.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.string(),
      userID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PackageTypetoBundles = os
  .route({
    method: 'GET',
    path: '/api/v2/PackageTypetoBundles',
    tags: ['PackageTypetoBundles'],
    summary: 'Get all of the Package Type to Bundle Relationships.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      BundleID: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2PackageTypetoBundles = os
  .route({
    method: 'POST',
    path: '/api/v2/PackageTypetoBundles',
    tags: ['PackageTypetoBundles'],
    summary: 'Add a new Package Type ID to Bundle Relationship.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(UpdateSystemModelsPackageTypeIDtoBundleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2PackageTypetoBundles = os
  .route({
    method: 'PUT',
    path: '/api/v2/PackageTypetoBundles',
    tags: ['PackageTypetoBundles'],
    summary: 'Update a Package Type ID to Bundle Relationship.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(UpdateSystemModelsPackageTypeIDtoBundleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2PackageTypetoBundles = os
  .route({
    method: 'DELETE',
    path: '/api/v2/PackageTypetoBundles',
    tags: ['PackageTypetoBundles'],
    summary: 'Delete a Package Type to Bundle Relationship.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(v.object({ BundleID: v.string(), PackageTypeID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Packages = os
  .route({
    method: 'GET',
    path: '/api/v2/Packages',
    tags: ['Packages'],
    summary: 'List Packages.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      PackageTypeID: v.optional(v.string()),
      Version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      Released: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(APIPagedResponseUpdateSystemModelsPackageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Packages = os
  .route({
    method: 'POST',
    path: '/api/v2/Packages',
    tags: ['Packages'],
    summary: 'Add a Package to the Update System.',
    description: 'No Documentation Found.',
  })
  .input(UpdateSystemModelsPackageSchema)
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PackagesID = os
  .route({
    method: 'GET',
    path: '/api/v2/Packages/{ID}',
    tags: ['Packages'],
    summary: 'Find a Package.',
    description: 'No Documentation Found.',
  })
  .input(v.object({ ID: v.string() }))
  .output(UpdateSystemModelsPackageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2PackagesID = os
  .route({
    method: 'PUT',
    path: '/api/v2/Packages/{ID}',
    tags: ['Packages'],
    summary: 'Modify a Packge to the Update System.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      ID: v.string(),
      Autorun: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Value is true if package should run automatically. Default value is false.',
          ),
        ),
      ),
      CRC: v.pipe(v.string(), v.description('The CRC used to validate the download.')),
      Description: v.pipe(v.string(), v.description('The package description')),
      LocalizedName: v.optional(
        v.pipe(
          v.string(),
          v.description('Optional. The StringID used to localize the name of the Package'),
        ),
      ),
      Notes: v.optional(v.pipe(v.string(), v.description('Notes about the package'))),
      PackageID: v.optional(v.pipe(v.string(), v.description('Read Only. The package ID'))),
      PackageTypeID: v.pipe(
        v.string(),
        v.description('The id of the package type this package belongs to.'),
      ),
      PreviousVersion: v.optional(
        v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
          v.description(
            'For delta packages, the previous version required.  For non-delta packages, the Previous version is 0.  Default value is 0.',
          ),
        ),
      ),
      ReleaseDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the package was released'),
      ),
      Released: v.optional(
        v.pipe(
          v.boolean(),
          v.description('True if the package is released.  Default value is False.'),
        ),
      ),
      RemoveOnSuccess: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'True to remove the package after successful execution.  Default value is False.',
          ),
        ),
      ),
      Size: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The size of the file at the specified URL.  If a size is not supplied at creation time, the size will be determined by the response from the URL.\r\n            If the size provided does not match the size in the response from the URL an error will be returned.',
          ),
        ),
      ),
      Switches: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The command line arguments for the package.  Default value is an empty string.',
          ),
        ),
      ),
      Url: v.pipe(v.string(), v.description('The Url to download the package from.')),
      Version: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
        v.description('The version.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2PackagesID = os
  .route({
    method: 'DELETE',
    path: '/api/v2/Packages/{ID}',
    tags: ['Packages'],
    summary: 'Delete a Package.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(v.object({ ID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Permissions = os
  .route({
    method: 'GET',
    path: '/api/v2/Permissions',
    tags: ['Permissions'],
    summary: 'List Permissions',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      name: v.optional(v.string()),
    }),
  )
  .output(APIPagedResponseAPIModelsPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Permissions = os
  .route({
    method: 'POST',
    path: '/api/v2/Permissions',
    tags: ['Permissions'],
    summary: 'Adds a Permission',
    description: 'No Documentation Found.',
  })
  .input(APIModelsPermissionSchema)
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PermissionsId = os
  .route({
    method: 'GET',
    path: '/api/v2/Permissions/{id}',
    tags: ['Permissions'],
    summary: 'Gets a Permission',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(APIModelsPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2PermissionsId = os
  .route({
    method: 'PUT',
    path: '/api/v2/Permissions/{id}',
    tags: ['Permissions'],
    summary: 'Updates a Permission',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      DataDescription: v.optional(
        v.pipe(
          v.string(),
          v.description('Description of data to be provided with Role Authorization'),
        ),
      ),
      DataRequired: v.pipe(
        v.picklist(['Yes', 'No', 'Optional']),
        v.description('Indicates if data is required or optional'),
      ),
      Description: v.optional(v.string()),
      Id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The identifier of the permission.'),
        ),
      ),
      Name: v.pipe(v.string(), v.description('The name of the permission.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2PermissionsId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/Permissions/{id}',
    tags: ['Permissions'],
    summary: 'Deletes a Permission',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PriorityPackages = os
  .route({
    method: 'GET',
    path: '/api/v2/PriorityPackages',
    tags: ['PriorityPackages'],
    summary: 'Get a list of Priority Packages by Client.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      ClientID: v.optional(v.string()),
      Status: v.optional(v.picklist(['Active', 'Completed', 'All'])),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseUpdateSystemModelsPriorityPackageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2PriorityPackages = os
  .route({
    method: 'POST',
    path: '/api/v2/PriorityPackages',
    tags: ['PriorityPackages'],
    summary: 'Add a Priority Package for a Client.',
    description: 'No Documentation Found.',
  })
  .input(UpdateSystemModelsPriorityPackageSchema)
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PriorityPackagesID = os
  .route({
    method: 'GET',
    path: '/api/v2/PriorityPackages/{ID}',
    tags: ['PriorityPackages'],
    summary: 'Get a Priority Packages for a Client.',
    description: 'No Documentation Found.',
  })
  .input(v.object({ ID: v.string() }))
  .output(UpdateSystemModelsPriorityPackageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2PriorityPackagesID = os
  .route({
    method: 'DELETE',
    path: '/api/v2/PriorityPackages/{ID}',
    tags: ['PriorityPackages'],
    summary: 'Delete a Priority Package for a Client.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(v.object({ ID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Releases = os
  .route({
    method: 'GET',
    path: '/api/v2/Releases',
    tags: ['Release'],
    summary: 'Get Release',
    description:
      'Gets a collection of Release. When successful, the response is a PagedResponse of Release.\r\n            If unsuccessful, an appropriate ApiError is returned.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      visible: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      bundleID: v.optional(v.string()),
    }),
  )
  .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Releases = os
  .route({
    method: 'POST',
    path: '/api/v2/Releases',
    tags: ['Release'],
    summary: 'Create a Release',
    description:
      'Creates a Release.  The body of the POST is the Release to create.\r\n            The ReleaseId will be assigned on creation of the Job.  When successful, the response\r\n            is the Release Id.  If unsuccessful, an appropriate ApiError is returned.',
  })
  .input(ContentSubmissionSharedBusinessEntitiesReleaseSchema)
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ReleasesReleaseId = os
  .route({
    method: 'GET',
    path: '/api/v2/Releases/{ReleaseId}',
    tags: ['Release'],
    summary: 'Get a  Release by ID',
    description:
      'Gets a Release by ID. When successful, the response is the requested Release.\r\n            If unsuccessful, an appropriate ApiError is returned.',
  })
  .input(
    v.object({
      ReleaseId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ContentSubmissionSharedBusinessEntitiesReleaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ReleasesReleaseIdBundleBundleId = os
  .route({
    method: 'POST',
    path: '/api/v2/Releases/{ReleaseId}/Bundle/{BundleId}',
    tags: ['Release'],
    summary: 'Associates the release with a bundle.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      ReleaseId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      BundleId: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ReleasesReleaseIdBundleBundleId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/Releases/{ReleaseId}/Bundle/{BundleId}',
    tags: ['Release'],
    summary: 'Deletes the association between a release and a bundle.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      ReleaseId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      BundleId: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ReleasesReleaseId = os
  .route({
    method: 'PUT',
    path: '/api/v2/Releases/{releaseId}',
    tags: ['Release'],
    summary: 'Update a Release',
    description:
      'Updates a Release.  The body of the PUT is the updated Release.  \r\n            When successful, the response is empty.  If unsuccessful, an appropriate ApiError is returned.',
    successStatus: 204,
  })
  .input(
    v.object({
      releaseId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      BuildDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Build Date'),
        ),
      ),
      BundleIDs: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('IDs of AUC Bundles associated with this Release.'),
        ),
      ),
      ReleaseDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Release Date'),
        ),
      ),
      ReleaseID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Release ID'),
        ),
      ),
      ReleaseNumber: v.optional(v.pipe(v.string(), v.description('Release Number'))),
      Visible: v.optional(v.pipe(v.boolean(), v.description('Visible'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ReportingBundleStatusSummary = os
  .route({
    method: 'GET',
    path: '/api/v2/Reporting/BundleStatusSummary',
    tags: ['Reporting'],
    summary: 'Get a summary of all Packages in a Bundle',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      BundleID: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ReportingBundlesInUpdateGroup = os
  .route({
    method: 'GET',
    path: '/api/v2/Reporting/BundlesInUpdateGroup',
    tags: ['Reporting'],
    summary: 'Get a list of bundles for UpdateGroup.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      ID: v.string(),
      IncludeInactive: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseUpdateSystemModelsBundleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ReportingClientInfo = os
  .route({
    method: 'GET',
    path: '/api/v2/Reporting/ClientInfo',
    tags: ['Reporting'],
    summary: 'Get Client Information',
    description: 'No Documentation Found.',
  })
  .input(v.object({ ClientID: v.string() }))
  .output(UpdateSystemModelsClientInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ReportingCurrentPackagesInUpdateGroup = os
  .route({
    method: 'GET',
    path: '/api/v2/Reporting/CurrentPackagesInUpdateGroup',
    tags: ['Reporting'],
    summary: 'Get the current packages for an update group.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      ID: v.string(),
      SubscriptionTypeFilter: v.optional(v.picklist(['RequiredOnly', 'Default', 'All'])),
    }),
  )
  .output(v.array(UpdateSystemModelsPackageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ReportingGetClient = os
  .route({
    method: 'GET',
    path: '/api/v2/Reporting/GetClient',
    tags: ['Reporting'],
    summary: 'Get a Client in the Update System.',
    description: 'No Documentation Found.',
  })
  .input(v.object({ ID: v.string() }))
  .output(UpdateSystemModelsClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ReportingGetSubscriptions = os
  .route({
    method: 'GET',
    path: '/api/v2/Reporting/GetSubscriptions',
    tags: ['Reporting'],
    summary: 'Get a list of current Client Subscriptions.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      ClientID: v.optional(v.string()),
      UpdateGroupID: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ReportingPackageStatusSummary = os
  .route({
    method: 'GET',
    path: '/api/v2/Reporting/PackageStatusSummary',
    tags: ['Reporting'],
    summary: 'Get a summary report for a Specific Package',
    description: 'No Documentation Found.',
  })
  .input(v.object({ PackageID: v.string() }))
  .output(UpdateSystemModelsPackageStatusSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ReportingRegisteredClients = os
  .route({
    method: 'GET',
    path: '/api/v2/Reporting/RegisteredClients',
    tags: ['Reporting'],
    summary: 'Get a list of subscribed clients',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      UpdateGroupID: v.optional(v.string()),
      ClientID: v.optional(v.string()),
      Tag: v.optional(v.string()),
      ReportResult: v.optional(v.string()),
      ReportResultIsValid: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ReportValue: v.optional(v.string()),
      LastCheckInBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      LastCheckInAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      OrderBy: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(
    APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema,
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ReportingUpdateGroups = os
  .route({
    method: 'GET',
    path: '/api/v2/Reporting/UpdateGroups',
    tags: ['Reporting'],
    summary:
      'Get a list of Update Groups.  Update Groups are used by the client to register for a specific type of update.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseUpdateSystemModelsUpdateGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ReportingUpdateMetrics = os
  .route({
    method: 'GET',
    path: '/api/v2/Reporting/UpdateMetrics',
    tags: ['Reporting'],
    summary: 'Get data for pie charts in UpdateMetrics.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      UpdateGroupID: v.string(),
      bundleNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(UpdateSystemModelsUpdateMetricsDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Roles = os
  .route({
    method: 'GET',
    path: '/api/v2/Roles',
    tags: ['Roles'],
    summary: 'List Roles',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      name: v.optional(v.string()),
      permissionID: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      permissionName: v.optional(v.string()),
    }),
  )
  .output(APIPagedResponseAPIModelsRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Roles = os
  .route({
    method: 'POST',
    path: '/api/v2/Roles',
    tags: ['Roles'],
    summary: 'Adds a User Role',
    description: 'No Documentation Found.',
  })
  .input(APIModelsRoleSchema)
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RolesId = os
  .route({
    method: 'GET',
    path: '/api/v2/Roles/{id}',
    tags: ['Roles'],
    summary: 'Gets a User Role',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(APIModelsRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2RolesId = os
  .route({
    method: 'PUT',
    path: '/api/v2/Roles/{id}',
    tags: ['Roles'],
    summary: 'Updates a User Role',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      Description: v.pipe(v.string(), v.description('Role description')),
      Id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description("The role's identifier."),
        ),
      ),
      Name: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]*?[a-zA-Z]+[0-9a-zA-Z]*$/)),
        v.description(
          'The name of the role. Must be alpha-numeric strings separated by a period (.).',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2RolesId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/Roles/{id}',
    tags: ['Roles'],
    summary: 'Deletes a User Role',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RolesIdPermissions = os
  .route({
    method: 'GET',
    path: '/api/v2/Roles/{id}/Permissions',
    tags: ['Roles'],
    summary: 'Get the Permissions for a Role',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      name: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseAPIModelsPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2RolesIdPermissions = os
  .route({
    method: 'PUT',
    path: '/api/v2/Roles/{id}/Permissions',
    tags: ['Roles'],
    summary: 'Manage the Permissions for a Role',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RolesIdUsers = os
  .route({
    method: 'GET',
    path: '/api/v2/Roles/{id}/Users',
    tags: ['UserPermissions'],
    summary: "Get all user's in a role",
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseAPIModelsUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2RolesIdUsers = os
  .route({
    method: 'PUT',
    path: '/api/v2/Roles/{id}/Users',
    tags: ['UserPermissions'],
    summary: "Update a Role's users",
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2StringDefinitions = os
  .route({
    method: 'GET',
    path: '/api/v2/StringDefinitions',
    tags: ['StringDefinitions'],
    summary: 'Get a paged response of Global String Definitions.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      modifiedAfterTimestamp: v.optional(v.string()),
      includeTranslations: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      stringText: v.optional(v.string()),
      descriptionText: v.optional(v.string()),
      useFullText: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      includeDeletedLanguages: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      languageIds: v.optional(v.string()),
      stringIds: v.optional(v.string()),
      matchingTranslationsOnly: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2StringDefinitionsBatch = os
  .route({
    method: 'POST',
    path: '/api/v2/StringDefinitions/Batch',
    tags: ['StringDefinitions'],
    summary:
      'Create StringDefinition object. The originating translation must be provided. Accepts an array of StringDefinition objects. Returns nothing.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(v.array(GlobalResourcesSharedModelsStringDefinitionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2StringDefinitionsBatch = os
  .route({
    method: 'PUT',
    path: '/api/v2/StringDefinitions/Batch',
    tags: ['StringDefinitions'],
    summary:
      'Update StringDefinition objects. Accepts an array of StringDefinition objects. This endpoint will add StringDefinitionChange objects to the database. The DescriptionForTranslator may not be modified after a String is submitted for translation.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(v.array(GlobalResourcesSharedModelsStringDefinitionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2StringDefinitionsID = os
  .route({
    method: 'GET',
    path: '/api/v2/StringDefinitions/{ID}',
    tags: ['StringDefinitions'],
    summary: 'Get a paged response of Global String Definitions.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      ID: v.string(),
      includeTranslations: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      includeDeletedLanguages: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      languageIds: v.optional(v.string()),
    }),
  )
  .output(GlobalResourcesSharedModelsStringDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2StringTranslations = os
  .route({
    method: 'GET',
    path: '/api/v2/StringTranslations',
    tags: ['StringTranslations'],
    summary: 'Get a paged response of Global String Translations.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      modifiedAfterTimestamp: v.optional(v.string()),
    }),
  )
  .output(APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2StringTranslationsBatch = os
  .route({
    method: 'PUT',
    path: '/api/v2/StringTranslations/Batch',
    tags: ['StringTranslations'],
    summary: 'Update corrections to string translations',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(v.array(GlobalResourcesSharedModelsStringTranslationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2StringTranslationsStringIdLanguageId = os
  .route({
    method: 'GET',
    path: '/api/v2/StringTranslations/{stringId}/{languageId}',
    tags: ['StringTranslations'],
    summary: 'Get a single translation based upon stringId and languageId',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      stringId: v.string(),
      languageId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(GlobalResourcesSharedModelsStringTranslationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2StringTranslationsStringIdLanguageId = os
  .route({
    method: 'PUT',
    path: '/api/v2/StringTranslations/{stringId}/{languageId}',
    tags: ['StringTranslations'],
    summary: 'Update a string value or a state for a string translation.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      stringId: v.string(),
      languageId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      AuthorId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The id of the user to last edit thie translation'),
        ),
      ),
      LanguageId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The id of the language of the translation'),
        ),
      ),
      State: v.optional(
        v.pipe(
          v.picklist([
            'Original',
            'Requested',
            'Processing',
            'Processed',
            'Validated',
            'Invalidated',
            'RequestPending',
            'CreatePending',
          ]),
          v.description('The state of the translation'),
        ),
      ),
      StringId: v.optional(
        v.pipe(v.string(), v.description('The id of the string that is translated')),
      ),
      StringValue: v.pipe(v.string(), v.description('The translated string')),
      Timestamp: v.optional(
        v.pipe(
          v.string(),
          v.description('A value indicating the last modification of this translation. Read Only.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TranslationKeys = os
  .route({
    method: 'GET',
    path: '/api/v2/TranslationKeys',
    tags: ['TranslationKeys'],
    summary: 'Get a paged response of TranslationKeys.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      keyNames: v.optional(v.string()),
    }),
  )
  .output(APIIPagedResponseOASSupportSharedModelsTranslationKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TranslationKeys = os
  .route({
    method: 'POST',
    path: '/api/v2/TranslationKeys',
    tags: ['TranslationKeys'],
    summary: 'Create a translationKey object.',
    description: 'No Documentation Found.',
  })
  .input(OASSupportSharedModelsTranslationKeySchema)
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TranslationKeysID = os
  .route({
    method: 'GET',
    path: '/api/v2/TranslationKeys/{ID}',
    tags: ['TranslationKeys'],
    summary: 'Get TranslationKey by ID',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      ID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(OASSupportSharedModelsTranslationKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TranslationKeysID = os
  .route({
    method: 'PUT',
    path: '/api/v2/TranslationKeys/{ID}',
    tags: ['TranslationKeys'],
    summary: 'Update the StringID of the translationKey object.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      ID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      KeyName: v.pipe(
        v.string(),
        v.description('The key name of the item. One example is tkODX_HWIKM14R01'),
      ),
      StringID: v.pipe(v.string(), v.description('Foreign key to StringDefinitionID')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TranslationRequests = os
  .route({
    method: 'GET',
    path: '/api/v2/TranslationRequests',
    tags: ['TranslationRequests'],
    summary:
      'Get all TranslationRequest objects. Returns a PagedResponse of TranslationRequest objects with their language ids and string ids.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TranslationRequests = os
  .route({
    method: 'POST',
    path: '/api/v2/TranslationRequests',
    tags: ['TranslationRequests'],
    summary:
      'Create a translation request. Accepts a TranslationRequest object. Returns the Id of the created object. The state of the TranslationRequest must be ‘NotSubmitted’.',
    description: 'No Documentation Found.',
  })
  .input(GlobalResourcesSharedModelsTranslationRequestSchema)
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TranslationRequestsId = os
  .route({
    method: 'GET',
    path: '/api/v2/TranslationRequests/{Id}',
    tags: ['TranslationRequests'],
    summary:
      'Get a TranslationRequest object by id. Returns TranslationRequest object with its language ids and string ids.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      Id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(GlobalResourcesSharedModelsTranslationRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TranslationRequestsId = os
  .route({
    method: 'PUT',
    path: '/api/v2/TranslationRequests/{Id}',
    tags: ['TranslationRequests'],
    summary: 'Update a TranslationRequest object by id. Accepts a TranslationRequest object.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      Id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      doResendRequest: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ApprovalUserId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the user from which approval for the request is required'),
        ),
      ),
      CCEmailAddresses: v.pipe(
        v.array(v.string()),
        v.description('Additional email addresses to CC on emails pertaining to the request'),
      ),
      ChargeToAccount: v.pipe(v.string(), v.description('The account to charge for the request')),
      Deadline: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date by which the translations in the request are needed. Defaults to 30 days from the current date',
        ),
      ),
      LocaleIds: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description('Locale IDs to which these strings are requested to be translated'),
      ),
      Notes: v.pipe(v.string(), v.description('Additional notes or comments about the request')),
      QuestionsUserId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the user to which to address questions regarding the request'),
        ),
      ),
      State: v.pipe(
        v.picklist(['NotSubmitted', 'Submitted', 'Cancelled', 'Completed']),
        v.description('The state of the request'),
      ),
      SubmittedBy: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the User that submitted the request'),
        ),
      ),
      TranslatorEmail: v.optional(
        v.pipe(v.string(), v.description('The email address for the translator')),
      ),
      TranslatorName: v.optional(v.pipe(v.string(), v.description('The name of the translator'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TranslationRequestsIdStrings = os
  .route({
    method: 'PUT',
    path: '/api/v2/TranslationRequests/{Id}/Strings',
    tags: ['TranslationRequests'],
    summary: 'No Documentation Found.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      Id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TranslationSetAttributesBatch = os
  .route({
    method: 'PUT',
    path: '/api/v2/TranslationSetAttributes/Batch',
    tags: ['TranslationSets'],
    summary: 'No Documentation Found.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(v.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TranslationSetAttributesID = os
  .route({
    method: 'PUT',
    path: '/api/v2/TranslationSetAttributes/{ID}',
    tags: ['TranslationSets'],
    summary: 'Update a TranslationSetAttribute object',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      ID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      Name: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
        v.description('The name of this Attribute.'),
      ),
      TranslationSetID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the translation set to which this attribute belongs.'),
        ),
      ),
      Value: v.optional(v.pipe(v.string(), v.description('The value of this Attribute'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2TranslationSetAttributesID = os
  .route({
    method: 'DELETE',
    path: '/api/v2/TranslationSetAttributes/{ID}',
    tags: ['TranslationSets'],
    summary: 'Delete a set of TranslationSetAttribute object',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      ID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TranslationSets = os
  .route({
    method: 'GET',
    path: '/api/v2/TranslationSets',
    tags: ['TranslationSets'],
    summary:
      'Get a PagedResponse of TranslationSet objects. Related TranslationSetStrings are NOT returned',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      translationRequestID: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      state: v.optional(
        v.picklist([
          'OutForProcessing',
          'Processing',
          'PendingApproval',
          'OutForTranslation',
          'Cancelled',
          'Completed',
        ]),
      ),
      stringId: v.optional(v.string()),
      languageId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      includeAttributes: v.optional(v.string()),
    }),
  )
  .output(APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TranslationSetsID = os
  .route({
    method: 'GET',
    path: '/api/v2/TranslationSets/{ID}',
    tags: ['TranslationSets'],
    summary:
      'Get a TranslationSet object by its id. Related TranslationSetStrings are NOT returned.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      ID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      includeAttributes: v.optional(v.string()),
    }),
  )
  .output(GlobalResourcesSharedModelsTranslationSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TranslationSetsID = os
  .route({
    method: 'PUT',
    path: '/api/v2/TranslationSets/{ID}',
    tags: ['TranslationSets'],
    summary:
      'Update a Translation Set. Accepts a TranslationSet object. Only the state property may be updated.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      ID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      Attributes: v.optional(
        v.pipe(
          v.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
          v.description('Attributes of the Translation Set'),
        ),
      ),
      FileIDs: v.pipe(
        v.array(v.string()),
        v.description(
          'IDs for files related to this translation set. For example, the original and processed files',
        ),
      ),
      Id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The id of the TranslationSet.'),
        ),
      ),
      InDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Read Only. The date the translation set was returned.'),
        ),
      ),
      Notes: v.optional(v.pipe(v.string(), v.description('Notes on the TranslationSet'))),
      OutDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Read Only. The date the translation set was sent out.'),
        ),
      ),
      State: v.pipe(
        v.picklist([
          'OutForProcessing',
          'Processing',
          'PendingApproval',
          'OutForTranslation',
          'Cancelled',
          'Completed',
        ]),
        v.description('An enum indicating the state of the translation set'),
      ),
      TranslationRequestID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Read Only. The Id of the TranslationRequest which generated this translation set.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TranslationSetsIDAttributes = os
  .route({
    method: 'GET',
    path: '/api/v2/TranslationSets/{ID}/Attributes',
    tags: ['TranslationSets'],
    summary: 'Get a PagedResponse of TranslationSetAttribute objects',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      ID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      name: v.optional(v.string()),
    }),
  )
  .output(APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TranslationSetsIDAttributes = os
  .route({
    method: 'POST',
    path: '/api/v2/TranslationSets/{ID}/Attributes',
    tags: ['TranslationSets'],
    summary: 'Create a TranslationSetAttribute object',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      ID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      Name: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/)),
        v.description('The name of this Attribute.'),
      ),
      TranslationSetID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the translation set to which this attribute belongs.'),
        ),
      ),
      Value: v.optional(v.pipe(v.string(), v.description('The value of this Attribute'))),
    }),
  )
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TranslationSetsIDAttributesBatch = os
  .route({
    method: 'POST',
    path: '/api/v2/TranslationSets/{ID}/Attributes/Batch',
    tags: ['TranslationSets'],
    summary: 'No Documentation Found.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      ID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TranslationSetsIDSourceStrings = os
  .route({
    method: 'GET',
    path: '/api/v2/TranslationSets/{ID}/SourceStrings',
    tags: ['TranslationSets'],
    summary: 'Gets the information needed to translate a string in a translation set',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      ID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TranslationSetsIDStatistics = os
  .route({
    method: 'GET',
    path: '/api/v2/TranslationSets/{ID}/Statistics',
    tags: ['TranslationSets'],
    summary:
      'Gets the statistics for translation sets such as the language ids and count of string definitions.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      ID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(GlobalResourcesSharedModelsTranslationSetStatisticsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TranslationSetsIDStrings = os
  .route({
    method: 'GET',
    path: '/api/v2/TranslationSets/{ID}/Strings',
    tags: ['TranslationSets'],
    summary: 'Get a PagedResponse of TranslationSetString objects',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      ID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TranslationSetsIDStrings = os
  .route({
    method: 'PUT',
    path: '/api/v2/TranslationSets/{ID}/Strings',
    tags: ['TranslationSets'],
    summary: 'No Documentation Found.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      ID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UpdateGroupClientRelationships = os
  .route({
    method: 'GET',
    path: '/api/v2/UpdateGroupClientRelationships',
    tags: ['UpdateGroupClientRelationships'],
    summary: 'Get a list of current Client Subscriptions.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      ClientID: v.optional(v.string()),
      UpdateGroupID: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      Active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2UpdateGroupClientRelationships = os
  .route({
    method: 'POST',
    path: '/api/v2/UpdateGroupClientRelationships',
    tags: ['UpdateGroupClientRelationships'],
    summary: 'Add a subscription',
    description: 'No Documentation Found.',
  })
  .input(UpdateSystemModelsUpdateGroupClientRelationshipSchema)
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UpdateGroupClientRelationships = os
  .route({
    method: 'PUT',
    path: '/api/v2/UpdateGroupClientRelationships',
    tags: ['UpdateGroupClientRelationships'],
    summary: 'DEPRECATED. Set client subscription status for an update group.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      ClientID: v.string(),
      UpdateGroupID: v.string(),
      Active: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UpdateGroupClientRelationshipsRelationshipID = os
  .route({
    method: 'GET',
    path: '/api/v2/UpdateGroupClientRelationships/{RelationshipID}',
    tags: ['UpdateGroupClientRelationships'],
    summary: 'Get a subscription by RelationshipID',
    description: 'No Documentation Found.',
  })
  .input(v.object({ RelationshipID: v.string() }))
  .output(UpdateSystemModelsUpdateGroupClientRelationshipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UpdateGroupClientRelationshipsRelationshipID = os
  .route({
    method: 'PUT',
    path: '/api/v2/UpdateGroupClientRelationships/{RelationshipID}',
    tags: ['UpdateGroupClientRelationships'],
    summary: 'Updates a Subscription',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      RelationshipID: v.string(),
      Active: v.optional(
        v.pipe(
          v.boolean(),
          v.description('The subscription status.  The status is active by default.'),
        ),
      ),
      ClientID: v.pipe(
        v.string(),
        v.description('Read Only after creation. The client id of the subscriber.'),
      ),
      LastCheckin: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('ReadOnly. The timestamp of the last checkin.'),
        ),
      ),
      UpdateGroupID: v.pipe(
        v.string(),
        v.description('Read Only after creation. The update group to subscribe to.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UpdateGroupSubscriptions = os
  .route({
    method: 'GET',
    path: '/api/v2/UpdateGroupSubscriptions',
    tags: ['UpdateGroupSubscriptions'],
    summary: 'Get Update Group Subscriptions',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      UpdateGroupID: v.optional(v.string()),
      PackageTypeID: v.optional(v.string()),
      ClientID: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2UpdateGroupSubscriptions = os
  .route({
    method: 'POST',
    path: '/api/v2/UpdateGroupSubscriptions',
    tags: ['UpdateGroupSubscriptions'],
    summary: 'Add an Update Group Subscription',
    description: 'No Documentation Found.',
  })
  .input(UpdateSystemModelsUpdateGroupSubscriptionSchema)
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2UpdateGroupSubscriptionsBatch = os
  .route({
    method: 'POST',
    path: '/api/v2/UpdateGroupSubscriptions/Batch',
    tags: ['UpdateGroupSubscriptions'],
    summary: 'No Documentation Found.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(v.array(UpdateSystemModelsUpdateGroupSubscriptionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UpdateGroupSubscriptionsBatch = os
  .route({
    method: 'PUT',
    path: '/api/v2/UpdateGroupSubscriptions/Batch',
    tags: ['UpdateGroupSubscriptions'],
    summary: 'No Documentation Found.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(v.array(UpdateSystemModelsUpdateGroupSubscriptionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID = os
  .route({
    method: 'GET',
    path: '/api/v2/UpdateGroupSubscriptions/{UpdateGroupSubscriptionID}',
    tags: ['UpdateGroupSubscriptions'],
    summary: 'Get an Update Group Subscription',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      UpdateGroupSubscriptionID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(UpdateSystemModelsUpdateGroupSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID = os
  .route({
    method: 'PUT',
    path: '/api/v2/UpdateGroupSubscriptions/{UpdateGroupSubscriptionID}',
    tags: ['UpdateGroupSubscriptions'],
    summary: 'Update an Update Group Subscription',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      UpdateGroupSubscriptionID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ClientID: v.pipe(v.string(), v.description('The ClientID.')),
      Include: v.pipe(
        v.boolean(),
        v.description('True to receive content of type indicated by PackageTypeID.'),
      ),
      PackageTypeID: v.pipe(
        v.string(),
        v.description('The PackageType to set subscription status for'),
      ),
      UpdateGroupID: v.pipe(
        v.string(),
        v.description('The Update Group this subscription is relevant for.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID = os
  .route({
    method: 'DELETE',
    path: '/api/v2/UpdateGroupSubscriptions/{UpdateGroupSubscriptionID}',
    tags: ['UpdateGroupSubscriptions'],
    summary: 'Delete an Update Group Subscription',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      UpdateGroupSubscriptionID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UpdateGroups = os
  .route({
    method: 'GET',
    path: '/api/v2/UpdateGroups',
    tags: ['UpdateGroups'],
    summary:
      'Get a list of Update Groups.  Update Groups are used by the client to register for a specific type of update.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      userID: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseUpdateSystemModelsUpdateGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2UpdateGroups = os
  .route({
    method: 'POST',
    path: '/api/v2/UpdateGroups',
    tags: ['UpdateGroups'],
    summary:
      'Add a new Update Group.  The report field is a string that has a dot based request for a specific piece of submitted data.',
    description: 'No Documentation Found.',
  })
  .input(UpdateSystemModelsUpdateGroupSchema)
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UpdateGroupsID = os
  .route({
    method: 'GET',
    path: '/api/v2/UpdateGroups/{ID}',
    tags: ['UpdateGroups'],
    summary: 'Get a specific Update Group by ID.',
    description: 'No Documentation Found.',
  })
  .input(v.object({ ID: v.string() }))
  .output(UpdateSystemModelsUpdateGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UpdateGroupsID = os
  .route({
    method: 'PUT',
    path: '/api/v2/UpdateGroups/{ID}',
    tags: ['UpdateGroups'],
    summary: 'Modify an Update Group.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      ID: v.string(),
      Description: v.pipe(v.string(), v.description('The description of the update group')),
      InventoryFrequency: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The time in minutes between inventory checks. Default value is 1440 minutes (one day).',
          ),
        ),
      ),
      InventoryPackage: v.optional(
        v.pipe(v.string(), v.description('The Package ID of the package used for inventory')),
      ),
      LocalizedDescription: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional. The StringID used to localize the description of the update group',
          ),
        ),
      ),
      LocalizedName: v.optional(
        v.pipe(
          v.string(),
          v.description('Optional. The StringID used to localize the name of the update group'),
        ),
      ),
      Priority: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        v.description(
          'The execution priority of the package relative to other packages in the bundle. Range 1 - 100, lower value indication higher priority.',
        ),
      ),
      ReportField: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A field to return in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
          ),
        ),
      ),
      UpdateType: v.pipe(v.string(), v.description('The update type name')),
      ValidatingField: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A field used for validation in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
          ),
        ),
      ),
      ValueToValidate: v.optional(
        v.pipe(v.string(), v.description('The value to validate the ValidationField against.')),
      ),
      Version: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The version of the UpdateGroup, this value is incremented with each modification to a related Bundle or PackageType',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2UpdateGroupsID = os
  .route({
    method: 'DELETE',
    path: '/api/v2/UpdateGroups/{ID}',
    tags: ['UpdateGroups'],
    summary: 'Delete an Update Group.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(v.object({ ID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UpdateGroupsIDBundles = os
  .route({
    method: 'GET',
    path: '/api/v2/UpdateGroups/{ID}/Bundles',
    tags: ['UpdateGroups'],
    summary: 'Get a list of bundles for UpdateGroup.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      ID: v.string(),
      IncludeInactive: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseUpdateSystemModelsBundleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2UpdateGroupsIdUsersUserID = os
  .route({
    method: 'POST',
    path: '/api/v2/UpdateGroups/{id}/Users/{userID}',
    tags: ['UpdateGroups'],
    summary: 'Add an updateGroup that a user can see.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.string(),
      userID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2UpdateGroupsIdUsersUserID = os
  .route({
    method: 'DELETE',
    path: '/api/v2/UpdateGroups/{id}/Users/{userID}',
    tags: ['UpdateGroups'],
    summary: 'Deletes an update group a user could see.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.string(),
      userID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UpdateSystem = os
  .route({
    method: 'GET',
    path: '/api/v2/UpdateSystem',
    tags: ['UpdateSystem'],
    summary: 'Checks the Client ID into the Update System.',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      ClientID: v.string(),
      Preview: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      RunAllInventories: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(UpdateSystemModelsCheckinResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UserContentDefinitions = os
  .route({
    method: 'GET',
    path: '/api/v2/UserContentDefinitions',
    tags: ['UserContentDefinitions'],
    summary: 'Get UserContentDefinitions',
    description:
      'Gets a collection of UserContentDefinitions. When successful, the response is a PagedResponse of UserContentDefinitions.\r\n            If unsuccessful, an appropriate ApiError is returned.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      userID: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      contentDefinitionID: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2UserContentDefinitions = os
  .route({
    method: 'POST',
    path: '/api/v2/UserContentDefinitions',
    tags: ['UserContentDefinitions'],
    summary: 'Create a UserContentDefinition',
    description:
      'Creates a UserContentDefinition.  The body of the POST is the UserContentDefinition to create.\r\n            The UserContentDefinitionID will be assigned on creation of the Job.  When successful, the response\r\n            is the UserContentDefinitionID.  If unsuccessful, an appropriate ApiError is returned.',
  })
  .input(ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema)
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UserContentDefinitionsUserContentDefinitionID = os
  .route({
    method: 'GET',
    path: '/api/v2/UserContentDefinitions/{userContentDefinitionID}',
    tags: ['UserContentDefinitions'],
    summary: 'Get a UserContentDefinition by ID',
    description:
      'Gets a UserContentDefinition by ID. When successful, the response is the requested UserContentDefinition.\r\n            If unsuccessful, an appropriate ApiError is returned.',
  })
  .input(
    v.object({
      userContentDefinitionID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2UserContentDefinitionsUserContentDefinitionID = os
  .route({
    method: 'DELETE',
    path: '/api/v2/UserContentDefinitions/{userContentDefinitionID}',
    tags: ['UserContentDefinitions'],
    summary: 'Delete a UserContentDefinition',
    description:
      'Deletes an UserContentDefinition. When successful, the response is empty.  If unsuccessful, an appropriate\r\n            ApiError is returned.',
    successStatus: 204,
  })
  .input(
    v.object({
      userContentDefinitionID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Users = os
  .route({
    method: 'GET',
    path: '/api/v2/Users',
    tags: ['Users'],
    summary: 'Get users',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      username: v.optional(v.string()),
      email: v.optional(v.string()),
      name: v.optional(v.string()),
      hasRole: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseAPIModelsUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Users = os
  .route({
    method: 'POST',
    path: '/api/v2/Users',
    tags: ['Users'],
    summary: 'Create a user',
    description: 'No Documentation Found.',
  })
  .input(APIModelsUserSchema)
  .output(APIModelsUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersCurrent = os
  .route({
    method: 'GET',
    path: '/api/v2/Users/Current',
    tags: ['Users'],
    summary: 'Gets the current user',
    description: 'No Documentation Found.',
  })
  .output(APIModelsUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UsersCurrent = os
  .route({
    method: 'PUT',
    path: '/api/v2/Users/Current',
    tags: ['Users'],
    summary: 'Update a user',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(APIModelsUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersCurrentPermissions = os
  .route({
    method: 'GET',
    path: '/api/v2/Users/Current/Permissions',
    tags: ['UserPermissions'],
    summary: "Get a user's permissions",
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      Permission: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseAPIModelsUserEffectivePermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersCurrentRoles = os
  .route({
    method: 'GET',
    path: '/api/v2/Users/Current/Roles',
    tags: ['UserPermissions'],
    summary: "Gets the current user's roles",
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      Role: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseAPIModelsRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersId = os
  .route({
    method: 'GET',
    path: '/api/v2/Users/{id}',
    tags: ['Users'],
    summary: 'Get a specific user',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(APIModelsUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UsersId = os
  .route({
    method: 'PUT',
    path: '/api/v2/Users/{id}',
    tags: ['Users'],
    summary: 'Update a user',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ChangePassword: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Never Returned.  When changing a user's password, this field must contain the new password.",
          ),
        ),
      ),
      Email: v.optional(v.pipe(v.string(), v.description("The user's email address"))),
      Name: v.optional(v.pipe(v.string(), v.description("The user's name"))),
      Password: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Never Returned.  Required when creating a new user or updating a user.  When changing a user's password this field must contain the current password.",
          ),
        ),
      ),
      UserID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The user ID'),
        ),
      ),
      Username: v.optional(
        v.pipe(v.string(), v.description('The username used for authentication')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2UsersId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/Users/{id}',
    tags: ['Users'],
    summary: 'Delete a user',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersIdPermissions = os
  .route({
    method: 'GET',
    path: '/api/v2/Users/{id}/Permissions',
    tags: ['UserPermissions'],
    summary: "Get a user's permissions",
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      Permission: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseAPIModelsUserEffectivePermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersIdRoles = os
  .route({
    method: 'GET',
    path: '/api/v2/Users/{id}/Roles',
    tags: ['UserPermissions'],
    summary: "Get a user's roles",
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      Role: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseAPIModelsRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UsersIdRoles = os
  .route({
    method: 'PUT',
    path: '/api/v2/Users/{id}/Roles',
    tags: ['UserPermissions'],
    summary: "Update a user's roles",
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2VoucherHistory = os
  .route({
    method: 'GET',
    path: '/api/v2/VoucherHistory',
    tags: ['VoucherHistory'],
    summary: 'Gets voucher history data',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      VoucherCode: v.optional(v.string()),
      ChangedBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ChangedAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseDealerDBModelsVoucherHistorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Vouchers = os
  .route({
    method: 'GET',
    path: '/api/v2/Vouchers',
    tags: ['Vouchers'],
    summary: 'Gets a list of vouchers',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      Type: v.optional(v.picklist(['Commercial', 'Internal', 'Temporary', 'RightToRepair'])),
      DealerCode: v.optional(v.string()),
      LicenseTo: v.optional(v.string()),
      Purpose: v.optional(v.string()),
      OrderNumber: v.optional(v.string()),
      Email: v.optional(v.string()),
      ModifiedBy: v.optional(v.string()),
      CreatedAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      CreatedBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      PunchedAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      PunchedBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Punched: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ExpirationAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ExpirationBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Deleted: v.optional(v.picklist(['NotDeleted', 'Deleted', 'All'])),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseDealerDBModelsVoucherSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Vouchers = os
  .route({
    method: 'POST',
    path: '/api/v2/Vouchers',
    tags: ['Vouchers'],
    summary: 'Create a voucher',
    description: 'No Documentation Found.',
  })
  .input(DealerDBModelsVoucherSchema)
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2VouchersVoucherCode = os
  .route({
    method: 'GET',
    path: '/api/v2/Vouchers/{VoucherCode}',
    tags: ['Vouchers'],
    summary: 'Get a voucher',
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      VoucherCode: v.string(),
      Deleted: v.optional(v.picklist(['NotDeleted', 'Deleted', 'All'])),
    }),
  )
  .output(DealerDBModelsVoucherSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2VouchersVoucherCode = os
  .route({
    method: 'PUT',
    path: '/api/v2/Vouchers/{VoucherCode}',
    tags: ['Vouchers'],
    summary: 'Update a voucher',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      VoucherCode: v.string(),
      CreatedDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Read-Only. The date the voucher was created.'),
        ),
      ),
      DealerCode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The dealer code the voucher is assigned to.  Required for commercial and right to repair vouchers.',
          ),
        ),
      ),
      Deleted: v.optional(
        v.pipe(v.boolean(), v.description('Read-Only. True if voucher has been deleted.')),
      ),
      Email: v.optional(v.pipe(v.string(), v.description('Required for internal vouchers.'))),
      ExpirationDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The expiration date of the voucher. Required for Temporary and Right to Repair Vouchers.',
          ),
        ),
      ),
      LicenseTo: v.optional(v.pipe(v.string(), v.description('Required for Internal Vouchers'))),
      ModifiedBy: v.optional(
        v.pipe(
          v.string(),
          v.description('Read-Only. The user that made the last modification to the voucher.'),
        ),
      ),
      OrderNumber: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The order number of a license. Required for Commercial and Right To Repair Vouchers. Not supported for other Vouchers.',
          ),
        ),
      ),
      Punched: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'True if voucher has aleady been used.  False if the voucher has not been used.',
          ),
        ),
      ),
      PunchedDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Read-Only. The date the voucher was punched.'),
        ),
      ),
      Purpose: v.optional(
        v.pipe(
          v.string(),
          v.description('Required for Internal Vouchers. Not supported for other Vouchers.'),
        ),
      ),
      Type: v.optional(
        v.pipe(
          v.picklist(['Commercial', 'Internal', 'Temporary', 'RightToRepair']),
          v.description('The type of voucher. Commercial is the default if not specified.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2VouchersVoucherCode = os
  .route({
    method: 'DELETE',
    path: '/api/v2/Vouchers/{VoucherCode}',
    tags: ['Vouchers'],
    summary: 'Delete a voucher',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(v.object({ VoucherCode: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2VouchersVoucherCodeVoucherHistory = os
  .route({
    method: 'GET',
    path: '/api/v2/Vouchers/{VoucherCode}/VoucherHistory',
    tags: ['Vouchers'],
    summary: "Get a voucher's history.",
    description: 'No Documentation Found.',
  })
  .input(
    v.object({
      VoucherCode: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseDealerDBModelsVoucherHistorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Activities = os
  .route({
    method: 'GET',
    path: '/api/v2/activities',
    tags: ['Activities'],
    summary: 'Get Activities',
    description:
      'Gets a collection of Activities. When successful, the response is a PagedResponse of Activities.  \r\n            If unsuccessful, an appropriate ApiError is returned.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      isIncludeDeleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(APIPagedResponseBuildSystemSharedDTOActivitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Activities = os
  .route({
    method: 'POST',
    path: '/api/v2/activities',
    tags: ['Activities'],
    summary: 'Create an Activity',
    description:
      'Creates an Activity.  The body of the POST is the Activity to create.  The ActivityID will be assigned\r\n            on creation of the Activity.  When successful, the response is the ActivityID.  If unsuccessful, an \r\n            appropriate ApiError is returned.',
  })
  .input(BuildSystemSharedDTOActivitySchema)
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ActivitiesActivityID = os
  .route({
    method: 'GET',
    path: '/api/v2/activities/{activityID}',
    tags: ['Activities'],
    summary: 'Get an Activity by ID',
    description:
      'Gets an Activity by ID. When successful, the response is the requested Activity.  If unsuccessful,\r\n            an appropriate ApiError is returned.',
  })
  .input(
    v.object({
      activityID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      isIncludeDeleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(BuildSystemSharedDTOActivitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ActivitiesActivityID = os
  .route({
    method: 'PUT',
    path: '/api/v2/activities/{activityID}',
    tags: ['Activities'],
    summary: 'Update an Activity',
    description:
      'Updates an Activity.  The body of the PUT is the updated Activity.  When successful, the response is empty.\r\n            If unsuccessful, an appropriate ApiError is returned.',
    successStatus: 204,
  })
  .input(
    v.object({
      activityID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ActivityID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the activity'),
        ),
      ),
      Deleted: v.optional(v.pipe(v.boolean(), v.description(''))),
      Name: v.optional(v.pipe(v.string(), v.description('The name of the activity'))),
      Parameters: v.optional(
        v.pipe(
          v.array(BuildSystemSharedDTOParameterSchema),
          v.description('The parameters for this activity'),
          v.metadata({ readOnly: true }),
        ),
      ),
      Steps: v.optional(
        v.pipe(
          v.array(BuildSystemSharedDTOActivityStepSchema),
          v.description('The steps which are performed for this activity'),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ActivitiesActivityID = os
  .route({
    method: 'DELETE',
    path: '/api/v2/activities/{activityID}',
    tags: ['Activities'],
    summary: 'Mark the delete flag for the Activity',
    description:
      'Deletes an Activity. When successful, the response is empty.  If unsuccessful, an appropriate\r\n            ApiError is returned.',
    successStatus: 204,
  })
  .input(
    v.object({
      activityID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ActivityRuns = os
  .route({
    method: 'GET',
    path: '/api/v2/activityRuns',
    tags: ['ActivityRuns'],
    summary: 'Get ActivityRuns',
    description:
      'Gets a collection of ActivityRuns. When successful, the response is a PagedResponse of ActivityRuns.  \r\n            If unsuccessful, an appropriate ApiError is returned.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      status: v.optional(v.picklist(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed'])),
    }),
  )
  .output(APIPagedResponseBuildSystemSharedDTOActivityRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ActivityRunsActivityRunID = os
  .route({
    method: 'GET',
    path: '/api/v2/activityRuns/{activityRunID}',
    tags: ['ActivityRuns'],
    summary: 'Get an ActivityRun by ID',
    description:
      'Gets an ActivityRun by ID. When successful, the response is the requested ActivityRun.  If unsuccessful,\r\n            an appropriate ApiError is returned.',
  })
  .input(
    v.object({
      activityRunID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(BuildSystemSharedDTOActivityRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ActivityRunsActivityRunID = os
  .route({
    method: 'PUT',
    path: '/api/v2/activityRuns/{activityRunID}',
    tags: ['ActivityRuns'],
    summary: 'Update an ActivityRun',
    description:
      'Updates the ActivityRunStatus of an ActivityRun.  The body of the PUT is the updated ActivityRunStatus.\r\n            When successful, the response is empty.  If unsuccessful, an appropriate ApiError is returned.',
    successStatus: 204,
  })
  .input(
    v.object({
      activityRunID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ActivityRunID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The identifier for the ActivityRun'),
        ),
      ),
      EndDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Read Only. The UTC date and time when the activity completed'),
        ),
      ),
      JobActivityID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Read Only. The ID of the Job Activity that defines this activity run'),
        ),
      ),
      JobRunID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Read Only. The ID of the JobRun under which this ActivityRun is executing',
          ),
        ),
      ),
      Parameters: v.optional(
        v.pipe(
          v.array(BuildSystemSharedDTOParameterValueSchema),
          v.description(
            'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      StartDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Read Only. The UTC date and time when the activity started'),
        ),
      ),
      Status: BuildSystemSharedDTOActivityRunStatusSchema,
      Steps: v.optional(
        v.pipe(
          v.array(BuildSystemSharedDTOActivityStepSchema),
          v.description(
            'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ActivityRunsActivityRunIDStatus = os
  .route({
    method: 'GET',
    path: '/api/v2/activityRuns/{activityRunID}/status',
    tags: ['ActivityRuns'],
    summary: 'Get the ActivityRunStatus of an ActivityRun',
    description:
      'Gets the ActivityRunStatus of an ActivityRun.  When successful, the response is the requested ActivityRunStatus.\r\n            If unsuccessful, an appropriate ApiError is returned.',
  })
  .input(
    v.object({
      activityRunID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(BuildSystemSharedDTOActivityRunStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ActivityRunsActivityRunIDStatus = os
  .route({
    method: 'PUT',
    path: '/api/v2/activityRuns/{activityRunID}/status',
    tags: ['ActivityRuns'],
    summary: 'Update the ActivityRunStatus of an ActivityRun',
    description:
      'Updates the ActivityRunStatus of an ActivityRun.  The body of the PUT is the updated ActivityRunStatus.\r\n            When successful, the response is empty.  If unsuccessful, an appropriate ApiError is returned.',
    successStatus: 204,
  })
  .input(
    v.object({
      activityRunID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      CurrentStep: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The activity step currently executing, indicated by numeric order'),
        ),
      ),
      Status: v.optional(
        v.pipe(
          v.picklist(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']),
          v.description('The status of the ActivityRun'),
        ),
      ),
      StepProgress: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The percent progress from the currently executing step.  This value shall be null if progress is not available',
          ),
        ),
      ),
      StepStatus: v.optional(
        v.pipe(v.string(), v.description('The status text from the currently executing step')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Agents = os
  .route({
    method: 'GET',
    path: '/api/v2/agents',
    tags: ['Agents'],
    summary: 'Get Agents',
    description:
      'Gets a collection of Agents. When successful, the response is a PagedResponse of Agents.  \r\n            If unsuccessful, an appropriate ApiError is returned.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(APIPagedResponseBuildSystemSharedDTOAgentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Agents = os
  .route({
    method: 'POST',
    path: '/api/v2/agents',
    tags: ['Agents'],
    summary: 'Create an Agent',
    description:
      'Creates an Agent.  The body of the POST is the Agent to create.  The AgentID will be assigned\r\n            on creation of the Agent.  When successful, the response is the AgentID.  If unsuccessful, an\r\n            appropriate ApiError is returned.',
  })
  .input(BuildSystemSharedDTOAgentSchema)
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AgentsCurrent = os
  .route({
    method: 'GET',
    path: '/api/v2/agents/Current',
    tags: ['Agents'],
    summary: 'Get Agent associated with the current user',
    description:
      'Gets the Agent associated with the current user. When successful, the response is the requested Agent.  If unsuccessful,\r\n            an appropriate ApiError is returned.',
  })
  .output(BuildSystemSharedDTOAgentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AgentsCurrentActivityRun = os
  .route({
    method: 'GET',
    path: '/api/v2/agents/Current/ActivityRun',
    tags: ['Agents'],
    summary: 'Get the ActivityRun of Agent associated with the current user',
    description:
      'Gets the activity run assigned to an agent.  When successful, the response is the ActivityRun\r\n            assigned to the Agent.  If unsuccessful, an appropriate ApiError is returned.',
  })
  .output(BuildSystemSharedDTOActivityRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AgentsAgentID = os
  .route({
    method: 'GET',
    path: '/api/v2/agents/{agentID}',
    tags: ['Agents'],
    summary: 'Get Agent',
    description:
      'Gets an Agent by ID. When successful, the response is the requested Agent.  If unsuccessful,\r\n            an appropriate ApiError is returned.',
  })
  .input(
    v.object({
      agentID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(BuildSystemSharedDTOAgentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2AgentsAgentID = os
  .route({
    method: 'PUT',
    path: '/api/v2/agents/{agentID}',
    tags: ['Agents'],
    summary: 'Update an Agent',
    description:
      'Updates an Agent.  The body of the PUT is the updated Agent.  When successful, the response is empty.\r\n            If unsuccessful, an appropriate ApiError is returned.',
    successStatus: 204,
  })
  .input(
    v.object({
      agentID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      AgentID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The id of the Agent'),
        ),
      ),
      KeepAliveInterval: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description("The 'Heartbeat Interval' used by the Build Agent."),
      ),
      MachineName: v.pipe(
        v.string(),
        v.description('The machine name of the computer the agent is running on'),
      ),
      Status: BuildSystemSharedDTOAgentStatusSchema,
      StepConfigurations: v.optional(
        v.pipe(
          v.array(BuildSystemSharedDTOStepConfigurationSchema),
          v.description("The agent's step configurations"),
          v.metadata({ readOnly: true }),
        ),
      ),
      UserID: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The UserID of the Agent'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2AgentsAgentID = os
  .route({
    method: 'DELETE',
    path: '/api/v2/agents/{agentID}',
    tags: ['Agents'],
    summary: 'Delete an Agent',
    description:
      'Deletes an Agent. When successful, the response is empty.  If unsuccessful, an appropriate\r\n            ApiError is returned.',
    successStatus: 204,
  })
  .input(
    v.object({
      agentID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AgentsAgentIDActivityRun = os
  .route({
    method: 'GET',
    path: '/api/v2/agents/{agentID}/ActivityRun',
    tags: ['Agents'],
    summary: "Get an Agent's ActivityRun",
    description:
      'Gets the activity run assigned to an agent.  When successful, the response is the ActivityRun\r\n            assigned to the Agent.  If unsuccessful, an appropriate ApiError is returned.',
  })
  .input(
    v.object({
      agentID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(BuildSystemSharedDTOActivityRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2AgentsAgentIDActivityRun = os
  .route({
    method: 'PUT',
    path: '/api/v2/agents/{agentID}/ActivityRun',
    tags: ['Agents'],
    summary: 'Update the ActivityRun assigned to the Agent.',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      agentID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ActivityRunID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The identifier for the ActivityRun'),
        ),
      ),
      EndDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Read Only. The UTC date and time when the activity completed'),
        ),
      ),
      JobActivityID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Read Only. The ID of the Job Activity that defines this activity run'),
        ),
      ),
      JobRunID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Read Only. The ID of the JobRun under which this ActivityRun is executing',
          ),
        ),
      ),
      Parameters: v.optional(
        v.pipe(
          v.array(BuildSystemSharedDTOParameterValueSchema),
          v.description(
            'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      StartDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Read Only. The UTC date and time when the activity started'),
        ),
      ),
      Status: BuildSystemSharedDTOActivityRunStatusSchema,
      Steps: v.optional(
        v.pipe(
          v.array(BuildSystemSharedDTOActivityStepSchema),
          v.description(
            'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2AgentsAgentIDStatus = os
  .route({
    method: 'PUT',
    path: '/api/v2/agents/{agentID}/Status',
    tags: ['Agents'],
    summary: 'Update an Agent',
    description:
      'Updates the status of an Agent.The body of the PUT is the updated Agent status.  When successful,\r\n            the response is empty.If unsuccessful, an appropriate ApiError is returned.',
    successStatus: 204,
  })
  .input(
    v.object({
      agentID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      LastStatusUpdate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('ReadOnly. The UTC date and time of the last status update'),
        ),
      ),
      Online: v.pipe(v.boolean(), v.description('Indicates if the agent is online')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2JobRuns = os
  .route({
    method: 'GET',
    path: '/api/v2/jobRuns',
    tags: ['JobRuns'],
    summary: 'Get JobRuns',
    description:
      'Gets a collection of JobRuns. When successful, the response is a PagedResponse of JobRuns.\r\n            If unsuccessful, an appropriate ApiError is returned.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      includeActivityRunDetails: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(APIPagedResponseBuildSystemSharedDTOJobRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2JobRuns = os
  .route({
    method: 'POST',
    path: '/api/v2/jobRuns',
    tags: ['JobRuns'],
    summary: 'Create a JobRun',
    description:
      'Creates a JobRun.  The body of the POST is the JobRun to create.  The JobRunID will be assigned on\r\n            creation of the JobRun.  When successful, the response is the JobRunID.  If unsuccessful, an \r\n            appropriate ApiError is returned.',
  })
  .input(BuildSystemSharedDTOJobRunSchema)
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2JobRunsJobRunID = os
  .route({
    method: 'GET',
    path: '/api/v2/jobRuns/{jobRunID}',
    tags: ['JobRuns'],
    summary: 'Get a JobRun by ID',
    description:
      'Gets a JobRun by ID. When successful, the response is the requested JobRun.\r\n            If unsuccessful, an appropriate ApiError is returned.',
  })
  .input(
    v.object({
      jobRunID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      includeActivityRunDetails: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(BuildSystemSharedDTOJobRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2JobRunsJobRunID = os
  .route({
    method: 'PUT',
    path: '/api/v2/jobRuns/{jobRunID}',
    tags: ['JobRuns'],
    summary: 'Update a JobRun',
    description:
      '/// \r\n            Updates a JobRun.  The body of the PUT is the updated JobRun.\r\n            When successful, the response is empty.  If unsuccessful, an appropriate ApiError is returned.',
    successStatus: 204,
  })
  .input(
    v.object({
      jobRunID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ActivityRuns: v.optional(
        v.pipe(
          v.array(BuildSystemSharedDTOActivityRunSchema),
          v.description('The activity runs belonging to this JobRun'),
          v.metadata({ readOnly: true }),
        ),
      ),
      EndDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The UTC date and time when the job completed'),
        ),
      ),
      JobID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the job that defines the run'),
        ),
      ),
      JobRunID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of this JobRun'),
        ),
      ),
      Parameters: v.optional(
        v.pipe(
          v.array(BuildSystemSharedDTOParameterValueSchema),
          v.description('The parameters used for this run of the job'),
          v.metadata({ readOnly: true }),
        ),
      ),
      StartDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The UTC date and time when the job started'),
        ),
      ),
      Status: v.optional(
        v.pipe(
          v.picklist(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']),
          v.description('The status of this JobRun'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2JobRunsJobRunID = os
  .route({
    method: 'DELETE',
    path: '/api/v2/jobRuns/{jobRunID}',
    tags: ['JobRuns'],
    summary: 'Delete a JobRun',
    description:
      'Deletes a JobRun. When successful, the response is empty.  If unsuccessful, an appropriate\r\n            ApiError is returned.',
    successStatus: 204,
  })
  .input(
    v.object({
      jobRunID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Jobs = os
  .route({
    method: 'GET',
    path: '/api/v2/jobs',
    tags: ['Jobs'],
    summary: 'Get Jobs',
    description:
      'Gets a collection of Jobs. When successful, the response is a PagedResponse of Jobs.\r\n            If unsuccessful, an appropriate ApiError is returned. \r\n            ///',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      isIncludeDeleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(APIPagedResponseBuildSystemSharedDTOJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Jobs = os
  .route({
    method: 'POST',
    path: '/api/v2/jobs',
    tags: ['Jobs'],
    summary: 'Create a Job',
    description:
      'Creates a Job.  The body of the POST is the Job to create.  The JobID will be assigned on\r\n            creation of the Job.  When successful, the response is the JobID.  If unsuccessful, an \r\n            appropriate ApiError is returned.',
  })
  .input(BuildSystemSharedDTOJobSchema)
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2JobsJobID = os
  .route({
    method: 'GET',
    path: '/api/v2/jobs/{jobID}',
    tags: ['Jobs'],
    summary: 'Get a Job by ID',
    description:
      'Gets a Job by ID. When successful, the response is the requested Job.\r\n            If unsuccessful, an appropriate ApiError is returned.',
  })
  .input(
    v.object({
      jobID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      isIncludeDeleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(BuildSystemSharedDTOJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2JobsJobID = os
  .route({
    method: 'PUT',
    path: '/api/v2/jobs/{jobID}',
    tags: ['Jobs'],
    summary: 'Update a Job',
    description:
      'Updates a Job.  The body of the PUT is the updated Job.  When successful, the response is empty.\r\n            If unsuccessful, an appropriate ApiError is returned.',
    successStatus: 204,
  })
  .input(
    v.object({
      jobID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      Activities: v.optional(
        v.pipe(
          v.array(BuildSystemSharedDTOJobActivitySchema),
          v.description('The activities which are performed for the job'),
          v.metadata({ readOnly: true }),
        ),
      ),
      Deleted: v.optional(
        v.pipe(v.boolean(), v.description('Indicates if the job has been deleted.')),
      ),
      JobID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the job'),
        ),
      ),
      Name: v.optional(v.pipe(v.string(), v.description('The name of the job'))),
      Parameters: v.optional(
        v.pipe(
          v.array(BuildSystemSharedDTOParameterSchema),
          v.description('The parameters for the job'),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2JobsJobID = os
  .route({
    method: 'DELETE',
    path: '/api/v2/jobs/{jobID}',
    tags: ['Jobs'],
    summary: 'Mark the delete flag for the Job',
    description:
      'Deletes a Job. When successful, the response is empty.  If unsuccessful, an appropriate\r\n            ApiError is returned.',
    successStatus: 204,
  })
  .input(
    v.object({
      jobID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Steps = os
  .route({
    method: 'GET',
    path: '/api/v2/steps',
    tags: ['Steps'],
    summary: 'Get Steps',
    description:
      'Gets a collection of Steps. When successful, the response is a PagedResponse of Steps.\r\n            If unsuccessful, an appropriate ApiError is returned.  Steps.Read permission is required.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      includeDeleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(APIPagedResponseBuildSystemSharedDTOStepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Steps = os
  .route({
    method: 'POST',
    path: '/api/v2/steps',
    tags: ['Steps'],
    summary: 'Create a Step',
    description: 'No Documentation Found.',
  })
  .input(BuildSystemSharedDTOStepSchema)
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2StepsStepID = os
  .route({
    method: 'GET',
    path: '/api/v2/steps/{stepID}',
    tags: ['Steps'],
    summary: 'Get a Step by ID',
    description:
      'Gets a Step by ID. When successful, the response is the requested Step.\r\n            If unsuccessful, an appropriate ApiError is returned.  Steps.Read permission is required.',
  })
  .input(
    v.object({
      stepID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      isIncludeDeleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(BuildSystemSharedDTOStepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2StepsStepID = os
  .route({
    method: 'PUT',
    path: '/api/v2/steps/{stepID}',
    tags: ['Steps'],
    summary: 'Update a Step',
    description: 'No Documentation Found.',
    successStatus: 204,
  })
  .input(
    v.object({
      stepID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ConfigRequired: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the step requires configuration values to be provided by the build agent',
        ),
      ),
      Deleted: v.optional(
        v.pipe(v.boolean(), v.description('Read Only.  Indicates if the record is deleted.')),
      ),
      Description: v.optional(
        v.pipe(v.string(), v.description('A description of the step to be presented to a user')),
      ),
      ImplementationID: v.pipe(
        v.string(),
        v.description(
          'The implementation ID used to lookup the step implementation when it is executed',
        ),
      ),
      Name: v.pipe(v.string(), v.description('The name of the step')),
      Parameters: v.optional(
        v.pipe(
          v.array(BuildSystemSharedDTOParameterSchema),
          v.description('The parameters for this step'),
          v.metadata({ readOnly: true }),
        ),
      ),
      StepID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ID of the step'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
