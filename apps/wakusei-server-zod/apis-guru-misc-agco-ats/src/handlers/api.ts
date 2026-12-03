import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      serialNumber: z.string(),
      EDTInstanceId: z.string(),
      ActivationCode: z
        .string()
        .meta({
          description:
            'The code used to activate the ECU. May not be modified. Returned only on activation.',
        })
        .exactOptional(),
      DamagedDescription: z
        .string()
        .regex(/^[a-zA-Z0-9]{0,4096}$/)
        .meta({ description: 'A description why the ECU cannot be deactivated.' })
        .exactOptional(),
      EngineSerialNumber: z
        .string()
        .regex(
          /(^[A-Z][0-9]+$)|(^[ABCDEFGHJKLMNPRSTVWX1-9][5CMBL][ED][0-5][0-9][0-7][0-9][0-9][0-9]$)/,
        )
        .meta({ description: 'The serial number of the ECU’s engine' }),
      ReplacesECUSerialNumber: z
        .string()
        .regex(/^0?\d{23}$/)
        .meta({
          description:
            'The serial number of the ECU that this ECU replaces. Required if activating an ECU..',
        })
        .exactOptional(),
      SerialNumber: z
        .string()
        .regex(/^0?\d{23}$/)
        .meta({ description: 'The serial number of the ECU' }),
      State: z
        .enum(['Active', 'Inactive', 'Damaged'])
        .meta({ description: 'The state of the ECU' }),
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
  .input(z.object({ serialNumber: z.string(), EDTInstanceId: z.string() }))
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2AftermarketServicesEnginesSerialNumberIQACodes = os
  .route({
    method: 'PUT',
    path: '/api/v2/AftermarketServices/Engines/{serialNumber}/IQACodes',
    tags: ['AftermarketServices'],
    summary: 'Report the IQA codes used by an engine',
    description: 'No Documentation Found.',
  })
  .input(z.object({ serialNumber: z.string(), EDTInstanceId: z.string() }))
  .output(z.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AftermarketServicesEnginesSerialNumberProductionData = os
  .route({
    method: 'GET',
    path: '/api/v2/AftermarketServices/Engines/{serialNumber}/ProductionData',
    tags: ['AftermarketServices'],
    summary: 'Get production calibration data for given engine.',
    description: 'No Documentation Found.',
  })
  .input(z.object({ serialNumber: z.string(), EDTInstanceId: z.string() }))
  .output(z.array(AGCOPowerServicesModelsProductionDataSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AftermarketServicesHello = os
  .route({
    method: 'GET',
    path: '/api/v2/AftermarketServices/Hello',
    tags: ['AftermarketServices'],
    summary: 'Check whether there is connectivity to AGCO Power Web Services',
    description: 'No Documentation Found.',
  })
  .output(z.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AftermarketServicesUserStatuses = os
  .route({
    method: 'GET',
    path: '/api/v2/AftermarketServices/UserStatuses',
    tags: ['AftermarketServices'],
    summary: 'Retrieve the status of an EDT Kit Registration with AGCO Power Web Services',
    description: 'No Documentation Found.',
  })
  .input(z.object({ voucherCode: z.string(), dealerCode: z.string() }))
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
  .output(z.boolean())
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
    z.object({
      UserID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      BearerAction: z
        .enum(['None', 'Reset', 'Disable'])
        .meta({
          description: 'The action to perform on the bearer token. Optional. Defaults to ‘None’.',
        })
        .exactOptional(),
      MACAction: z
        .enum(['None', 'Reset', 'Disable'])
        .meta({
          description: 'The action to perform on the MAC token. Optional. Defaults to ‘None’.',
        })
        .exactOptional(),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      userID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      definitionID: z.string().exactOptional(),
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
  .output(z.string())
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      userIDs: z.string().exactOptional(),
      categoryIDs: z.string().exactOptional(),
      includeCategories: z.stringbool().exactOptional(),
      includeUsers: z.stringbool().exactOptional(),
      userSearch: z.string().exactOptional(),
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
    z.object({
      id: z.string(),
      Description: z
        .string()
        .meta({ description: 'A description of the Category.' })
        .exactOptional(),
      ID: z.string().meta({ description: 'The ID of the Category.' }).exactOptional(),
      Name: z.string().meta({ description: 'The Name of the Category.' }).exactOptional(),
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.string(),
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
      createdByUserID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      deletedByUserID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      includeDeleted: z.stringbool().exactOptional(),
      categoryID: z.string().exactOptional(),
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
  .output(z.string())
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
  .input(z.object({ ID: z.string(), categoryID: z.string() }))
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
  .input(z.object({ ID: z.string(), categoryID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AuthorizationCodeDefinitionsId = os
  .route({
    method: 'GET',
    path: '/api/v2/AuthorizationCodeDefinitions/{id}',
    tags: ['AuthorizationCodeDefinitions'],
    summary: 'Get an authorization code definition by its ID',
    description: 'No Documentation Found.',
  })
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      AuthorizationID: z
        .string()
        .meta({ description: 'The value used for securing codes generated.' })
        .exactOptional(),
      CreatedByUserID: z
        .int32()
        .meta({ description: 'The ID of the user that created this definition. Read only.' })
        .exactOptional(),
      CreatedDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'A timestamp of when this definition was created. Read only.' })
        .exactOptional(),
      DataFields: z
        .array(AuthorizationCodesSharedModelsDataFieldSchema)
        .meta({
          description:
            'The defined fields to include in authorization codes generated from this definition. May not be updated.',
        })
        .exactOptional(),
      DeletedByUserID: z
        .int32()
        .meta({ description: 'The ID of the user that deleted this definition. Read only.' })
        .exactOptional(),
      DeletedDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'A timestamp of when this definition was deleted. Read only.' })
        .exactOptional(),
      Description: z
        .string()
        .meta({ description: 'A description of this definition. May not be updated.' })
        .exactOptional(),
      DurationAccuracy: z
        .int32()
        .meta({
          description:
            'The number of bits used for timestamp verification. Defaults to 5. May not be updated.',
        })
        .exactOptional(),
      DurationAmount: z
        .int32()
        .meta({
          description:
            'The amount of duration for the specified duration unit used to calculate the Authorization Code. Defaults to 1. May not be updated.',
        })
        .exactOptional(),
      DurationUnits: z
        .enum(['Weeks', 'Days', 'Hours', 'Minutes'])
        .meta({
          description:
            "The units of duration used to calculate the Authorization Code. Defaults to 'Days'. May not be updated.",
        })
        .exactOptional(),
      HashLength: z
        .int32()
        .meta({
          description:
            'The bit length of the hash data which will be used for the authorization code. Defaults to 20. May not be updated.',
        })
        .exactOptional(),
      ID: z
        .string()
        .meta({ description: 'The ID of the authorization code definition. Read only.' })
        .exactOptional(),
      IsDeleted: z
        .boolean()
        .meta({
          description:
            'Indicates whether this definition is enabled. True if generating codes is disabled.',
        })
        .exactOptional(),
      Name: z
        .string()
        .meta({
          description: 'The name of the authorization code definition. May not be updated.',
        }),
      RandomLength: z
        .int32()
        .meta({
          description:
            'The bit length of random data which will be included in the authorization code.  This is necessary to allow creation of "identical" authorization codes containing the same timestamp. Defaults to 5. May not be updated.',
        })
        .exactOptional(),
      ValidationFields: z
        .array(AuthorizationCodesSharedModelsValidationFieldSchema)
        .meta({
          description:
            'The defined fields to verify when reading authorization codes generated from this definition. May not be updated.',
        })
        .exactOptional(),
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      code: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      definitionID: z.string().exactOptional(),
      createdByUserID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      deletedByUserID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      includeDeleted: z.stringbool().exactOptional(),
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
  .output(z.int32())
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      Code: z
        .string()
        .meta({ description: 'The code to enter to unlock a feature. Read only.' })
        .exactOptional(),
      CreatedByUserID: z
        .int32()
        .meta({
          description: 'The ID of the user that created this authorization code. Read only.',
        })
        .exactOptional(),
      CreatedDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'A timestamp of when this code was created. Read only.' })
        .exactOptional(),
      DataParameters: z
        .array(AuthorizationCodesSharedModelsParameterSchema)
        .meta({
          description:
            'The parameters and values contained as data in this authorization code. May not be updated.',
        })
        .exactOptional(),
      DefinitionID: z
        .string()
        .meta({
          description: 'The id of the definition for this authorization code. May not be updated.',
        })
        .exactOptional(),
      DeletedByUserID: z
        .int32()
        .meta({
          description: 'The ID of the user that deleted this authorization code. Read only.',
        })
        .exactOptional(),
      DeletedDate: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'A timestamp of when this authorization code was deleted. Read only.',
        })
        .exactOptional(),
      EffectiveDate: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'A date at which this code should begin being valid. Optional. Set on create only.',
        })
        .exactOptional(),
      ID: z
        .int32()
        .meta({ description: 'The identifier for the authorization code. Read only.' })
        .exactOptional(),
      IsDeleted: z
        .boolean()
        .meta({ description: 'Indicates whether this code is deleted.' })
        .exactOptional(),
      ValidationParameters: z
        .array(AuthorizationCodesSharedModelsParameterSchema)
        .meta({
          description:
            'The parameters and values used to validate this authorization code. May not be updated.',
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      authorizationCode: z.string().exactOptional(),
      afterDate: z.iso.datetime({ offset: true }).exactOptional(),
      beforeDate: z.iso.datetime({ offset: true }).exactOptional(),
      dealerCode: z.string().exactOptional(),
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
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Brands = os
  .route({
    method: 'GET',
    path: '/api/v2/Brands',
    tags: ['Brands'],
    summary: 'Gets a list of Brands.',
    description: 'No Documentation Found.',
  })
  .output(z.array(z.string()))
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
    z.object({
      UpdateGroupID: z.string().exactOptional(),
      Active: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      BundleNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2BundlesID = os
  .route({
    method: 'GET',
    path: '/api/v2/Bundles/{ID}',
    tags: ['Bundles'],
    summary: 'Get a specific Bundle by ID.',
    description: 'No Documentation Found.',
  })
  .input(z.object({ ID: z.string() }))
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
    z.object({
      ID: z.string(),
      Active: z
        .boolean()
        .meta({
          description:
            'Default Value: false. During the creation of the Bundle, this field must be false.',
        })
        .exactOptional(),
      BundleID: z.string().meta({ description: 'Read-Only.' }).exactOptional(),
      BundleNumber: z.int32().meta({ description: 'The bundle number' }),
      Description: z.string().meta({ description: 'The Bundle description.' }),
      UpdateGroupID: z.string().meta({ description: 'The update group this bundle belongs to.' }),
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
  .input(z.object({ ID: z.string() }))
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
    z.object({
      Tag: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .input(z.object({ ClientID: z.string(), Expired: z.stringbool() }))
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ClientsClientIDPackageReports = os
  .route({
    method: 'GET',
    path: '/api/v2/Clients/{ClientID}/PackageReports',
    tags: ['PackageReports'],
    summary: 'Get the package reports for a client.',
    description: 'No Documentation Found.',
  })
  .input(z.object({ ClientID: z.string() }))
  .output(z.array(UpdateSystemModelsPackageReportSchema))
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
    z.object({
      ClientID: z.string(),
      Categories: z
        .array(UpdateSystemModelsCategorySchema)
        .meta({ description: "The package report's categories." })
        .exactOptional(),
      PackageDescription: z
        .string()
        .meta({ description: 'Read Only. The package description' })
        .exactOptional(),
      PackageID: z.string().meta({ description: 'The PackageID.' }).exactOptional(),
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
  .input(z.object({ ClientID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ClientsID = os
  .route({
    method: 'GET',
    path: '/api/v2/Clients/{ID}',
    tags: ['Clients'],
    summary: 'Get a Client in the Update System.',
    description: 'No Documentation Found.',
  })
  .input(z.object({ ID: z.string() }))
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
    z.object({
      ID: z.string(),
      ClientID: z.string().meta({ description: 'Read Only. The id of the client' }).exactOptional(),
      LastCheckin: z.iso
        .datetime({ offset: true })
        .meta({ description: "Read Only. The time of the client's last checkin with the server." })
        .exactOptional(),
      Tag: z
        .string()
        .meta({ description: 'A description of the client that can be used for easy reference' })
        .exactOptional(),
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
    z.object({
      ID: z.string(),
      UpdateGroupID: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      ID: z.string(),
      UpdateGroupID: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .input(z.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema))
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
    z.object({
      contentDefinitionAttributeID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      ContentDefinitionID: z
        .int32()
        .meta({ description: 'The ID of the content definition to which this attribute belongs.' })
        .exactOptional(),
      ID: z.int32().meta({ description: 'The ID of this attribute.' }).exactOptional(),
      Name: z
        .string()
        .regex(/[a-zA-Z0-9]+/)
        .meta({ description: 'The name of this Attribute.' }),
      Value: z.string().meta({ description: 'The value of this Attribute' }).exactOptional(),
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
    z.object({
      contentDefinitionAttributeID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      userID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      includeAttributes: z.string().exactOptional(),
      name: z.string().exactOptional(),
      typeID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      packageTypeID: z.string().exactOptional(),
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
  .output(z.int32())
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
    z.object({
      contentDefinitionID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      includeAttributes: z.string().exactOptional(),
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
    z.object({
      contentDefinitionID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      Attributes: z
        .array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema)
        .meta({ description: 'Attributes of this ContentDefinition' })
        .exactOptional(),
      ContentDefinitionID: z
        .int32()
        .meta({ description: 'The ID of this content definition.' })
        .exactOptional(),
      Description: z
        .string()
        .meta({
          description: 'The description used on the package type in the AGCO Update System',
        }),
      Name: z
        .string()
        .meta({
          description: 'The name of this content. Name must be valid for Attribute on PackageType.',
        })
        .exactOptional(),
      PackageTypeID: z
        .string()
        .meta({ description: 'Read Only. The ID of the package type used for this content.' })
        .exactOptional(),
      TypeID: z.int32().meta({ description: 'The type of content.' }).exactOptional(),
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
    z.object({
      contentDefinitionID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      contentDefinitionID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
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
    z.object({
      contentDefinitionID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      ContentDefinitionID: z
        .int32()
        .meta({ description: 'The ID of the content definition to which this attribute belongs.' })
        .exactOptional(),
      ID: z.int32().meta({ description: 'The ID of this attribute.' }).exactOptional(),
      Name: z
        .string()
        .regex(/[a-zA-Z0-9]+/)
        .meta({ description: 'The name of this Attribute.' }),
      Value: z.string().meta({ description: 'The value of this Attribute' }).exactOptional(),
    }),
  )
  .output(z.int32())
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
    z.object({
      contentDefinitionID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      deleted: z.stringbool().exactOptional(),
      releaseID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      userId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      contentDefinitionID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .output(z.int32())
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
    z.object({
      ContentReleaseId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      ContentReleaseId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      ContentDefinitionID: z.int32().meta({ description: 'ContentDefinitionID' }).exactOptional(),
      ContentReleaseID: z.int32().meta({ description: 'ContentReleaseID' }).exactOptional(),
      Deleted: z.boolean().meta({ description: 'deleted flag' }).exactOptional(),
      PublisherUserID: z.int32().meta({ description: 'PublisherUser ID' }).exactOptional(),
      ReleaseID: z.int32().meta({ description: 'rele4ase Id' }).exactOptional(),
      TestReportUrl: z
        .string()
        .meta({ description: 'The URL at which test reports for this content can be found' })
        .exactOptional(),
      UpdatedDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Updated Date' })
        .exactOptional(),
      Version: z.int32().meta({ description: 'version' }).exactOptional(),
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
    z.object({
      ContentReleaseId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
  .input(z.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema))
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
    z.object({
      contentSubmissionAttributeID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      ContentSubmissionID: z
        .int32()
        .meta({ description: 'The ID of the content submission to which this attribute belongs.' })
        .exactOptional(),
      ID: z.int32().meta({ description: 'The ID of this attribute.' }).exactOptional(),
      Name: z
        .string()
        .regex(/[a-zA-Z0-9]+/)
        .meta({ description: 'The name of this Attribute.' }),
      Value: z.string().meta({ description: 'The value of this Attribute' }).exactOptional(),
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
    z.object({
      contentSubmissionAttributeID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
  .input(z.object({ enabled: z.stringbool().exactOptional() }))
  .output(z.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema))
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
  .output(z.int32())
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      AttributeTemplate: z
        .string()
        .meta({
          description:
            'A template for the Attribute from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
        })
        .exactOptional(),
      BuildDefinitionID: z
        .int32()
        .meta({
          description:
            "The ID of the Azure DevOps Build Definition for which to create a Build. Either 'BuildDefinitionID' or 'JobID' is required.",
        })
        .exactOptional(),
      CategoryTemplate: z
        .string()
        .meta({
          description:
            'A template for the category from which to read the version of the package installed. The following placeholders are valid: {ContentDefinitionType}, {ContentDefinitionID}, {ContentDefinitionName}',
        })
        .exactOptional(),
      Description: z
        .string()
        .meta({ description: 'A description for the Content Submission Type' }),
      Enabled: z
        .boolean()
        .meta({ description: 'Indicates whether this submission type is available to be used' })
        .exactOptional(),
      ID: z.int32().meta({ description: 'The ID of the Content Submission Type' }).exactOptional(),
      InventoryPackageID: z
        .string()
        .meta({
          description:
            'The ID of the Inventory Package from which to read the version of the package installed.',
        })
        .exactOptional(),
      JobID: z
        .int32()
        .meta({
          description:
            "The ID of the JobDefinition for which to initiate a Job. A value of '0' will cause a submission to fail. Either 'BuildDefinitionID' or 'JobID' is required.",
        })
        .exactOptional(),
      Name: z.string().meta({ description: 'The Name of the Content Submission Type' }),
      ReleaseNotesDescription: z
        .string()
        .meta({
          description:
            'A description of how release notes for this Content Submission Type are used',
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      userID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      contentDefinitionID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      includeAttributes: z.string().exactOptional(),
      releaseID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      typeID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      includeDefinition: z.stringbool().exactOptional(),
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
  .output(z.int32())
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
    z.object({
      contentSubmissionID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      includeAttributes: z.string().exactOptional(),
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
    z.object({
      contentSubmissionID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      Attributes: z
        .array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema)
        .meta({ description: 'Attributes of this ContentSubmission' })
        .exactOptional(),
      BuildID: z
        .int32()
        .meta({
          description:
            'ReadOnly. The ID of the Azure DevOps Build which will build the content package.',
        })
        .exactOptional(),
      ContentDefinitionID: z
        .int32()
        .meta({ description: 'The ID of the Content Definition.' })
        .exactOptional(),
      ContentSubmissionID: z
        .int32()
        .meta({ description: 'The ID of this Content Submission.' })
        .exactOptional(),
      Definition: ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema.exactOptional(),
      JobRunID: z
        .int32()
        .meta({
          description: 'ReadOnly. The ID of the JobRun which will build the content package.',
        })
        .exactOptional(),
      PackageID: z
        .string()
        .meta({ description: 'The ID of package generated by this content submission.' })
        .exactOptional(),
      ReleaseNotes: z
        .string()
        .meta({ description: 'Release Notes for this ContentSubmission' })
        .exactOptional(),
      Repository: z
        .string()
        .meta({ description: 'The SVN repository used as the source of this content submission' })
        .exactOptional(),
      Revision: z
        .int32()
        .meta({ description: 'The SVN revision used as the source of this content submission.' })
        .exactOptional(),
      SubmissionDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Read Only. The UTC date and time the content submission was made.' })
        .exactOptional(),
      UserID: z
        .int32()
        .meta({ description: 'Read Only. The ID of the user who submitted the content' })
        .exactOptional(),
      Version: z
        .int32()
        .meta({
          description:
            'Optional.  The version number assigned to this Content Submission and the resulting Package.\r\n            If not provided, version shall be 1 if it is the first content submission for the \r\n            ContentDefinitionID otherwise it shall be the highest content submission version for the\r\n            specified ContentDefinitionID incremented by 1.',
        })
        .exactOptional(),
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
    z.object({
      contentSubmissionID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      contentSubmissionID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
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
    z.object({
      contentSubmissionID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      ContentSubmissionID: z
        .int32()
        .meta({ description: 'The ID of the content submission to which this attribute belongs.' })
        .exactOptional(),
      ID: z.int32().meta({ description: 'The ID of this attribute.' }).exactOptional(),
      Name: z
        .string()
        .regex(/[a-zA-Z0-9]+/)
        .meta({ description: 'The name of this Attribute.' }),
      Value: z.string().meta({ description: 'The value of this Attribute' }).exactOptional(),
    }),
  )
  .output(z.int32())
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
    z.object({
      contentSubmissionID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      contentSubmissionID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      includeActivityRunDetails: z.stringbool().exactOptional(),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      Brand: z.string().exactOptional(),
      ShippingCountry: z.string().exactOptional(),
      DealerName: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .input(z.object({ DealerCode: z.string() }))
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
    z.object({
      includeDeleted: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2FilesID = os
  .route({
    method: 'GET',
    path: '/api/v2/Files/{ID}',
    tags: ['Files'],
    summary: "Gets a file's metadata.",
    description: 'No Documentation Found.',
  })
  .input(z.object({ ID: z.string() }))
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
    z.object({
      ID: z.string(),
      CRC: z
        .string()
        .meta({
          description:
            'The crc of the file (SHA256, HEX-encoded). Must be provided when creating a file.',
        }),
      ContentType: z
        .string()
        .meta({ description: 'The type of file; sent as the content-type header.' }),
      Description: z.string().meta({ description: 'The description of the file.' }),
      Id: z.string().meta({ description: 'The Id of the file.' }).exactOptional(),
      IsPublic: z
        .boolean()
        .meta({
          description: 'Indicates whether this file is available to the public for download.',
        }),
      Name: z.string().meta({ description: 'The name of the file when downloaded.' }),
      Path: z.string().meta({ description: 'The Path of the file.' }),
      Size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
        })
        .exactOptional(),
      State: z
        .enum(['Created', 'Available', 'Removed'])
        .meta({ description: "Indicates the state of this file. Must be 'Created' when created." }),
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
  .input(z.object({ ID: z.string() }))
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
  .input(z.object({ ID: z.string() }))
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
  .input(z.object({ ID: z.string() }))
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GlobalImageCategoriesID = os
  .route({
    method: 'GET',
    path: '/api/v2/GlobalImageCategories/{ID}',
    tags: ['GlobalImageCategories'],
    summary: "Gets a file's metadata.",
    description: 'No Documentation Found.',
  })
  .input(z.object({ ID: z.string() }))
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
    z.object({
      search: z.string().exactOptional(),
      categoryId: z.string().exactOptional(),
      publisher: z.string().exactOptional(),
      includeDeleted: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      overridePublisherOrDate: z.stringbool().exactOptional(),
      CRC: z.string().meta({ description: 'The Hash of the file (SHA256, HEX-encoded).' }),
      Categories: z
        .array(GlobalResourcesSharedModelsGlobalImageCategorySchema)
        .meta({ description: 'The category of the file.' })
        .exactOptional(),
      Date: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date of the file.' })
        .exactOptional(),
      Description: z.string().meta({ description: 'The description of the file.' }),
      Height: z.int32().meta({ description: 'The height of the file.' }),
      Id: z.string().meta({ description: 'The Id of the GlobalImage Metadata.' }).exactOptional(),
      Name: z.string().meta({ description: 'The name of the file when downloaded.' }),
      Publisher: z.string().meta({ description: 'The Publisher of the file.' }).exactOptional(),
      Size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
        })
        .exactOptional(),
      State: z
        .enum(['Created', 'Available', 'Removed'])
        .meta({
          description:
            "Indicates the state of this file. Must be 'Created' when created. Read Only.",
        }),
      ThumbnailCRC: z
        .string()
        .meta({ description: 'The Hash of the thumbnail file (SHA256, HEX-encoded).' }),
      ThumbnailSize: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            "The size of the thumbnail file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
        })
        .exactOptional(),
      Width: z.int32().meta({ description: 'The width of the file.' }),
    }),
  )
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GlobalImagesID = os
  .route({
    method: 'GET',
    path: '/api/v2/GlobalImages/{ID}',
    tags: ['GlobalImages'],
    summary: "Gets a GlobalImage's metadata.",
    description: 'No Documentation Found.',
  })
  .input(z.object({ ID: z.string() }))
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
    z.object({
      ID: z.string(),
      overridePublisherOrDate: z.stringbool().exactOptional(),
      CRC: z.string().meta({ description: 'The Hash of the file (SHA256, HEX-encoded).' }),
      Categories: z
        .array(GlobalResourcesSharedModelsGlobalImageCategorySchema)
        .meta({ description: 'The category of the file.' })
        .exactOptional(),
      Date: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date of the file.' })
        .exactOptional(),
      Description: z.string().meta({ description: 'The description of the file.' }),
      Height: z.int32().meta({ description: 'The height of the file.' }),
      Id: z.string().meta({ description: 'The Id of the GlobalImage Metadata.' }).exactOptional(),
      Name: z.string().meta({ description: 'The name of the file when downloaded.' }),
      Publisher: z.string().meta({ description: 'The Publisher of the file.' }).exactOptional(),
      Size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            "The size of the file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
        })
        .exactOptional(),
      State: z
        .enum(['Created', 'Available', 'Removed'])
        .meta({
          description:
            "Indicates the state of this file. Must be 'Created' when created. Read Only.",
        }),
      ThumbnailCRC: z
        .string()
        .meta({ description: 'The Hash of the thumbnail file (SHA256, HEX-encoded).' }),
      ThumbnailSize: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            "The size of the thumbnail file in bytes. Null until assigned by server when marked as 'Available'. Read Only",
        })
        .exactOptional(),
      Width: z.int32().meta({ description: 'The width of the file.' }),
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
  .input(z.object({ ID: z.string() }))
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
  .input(z.object({ ID: z.string(), isFullImage: z.stringbool().exactOptional() }))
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
  .input(z.object({ ID: z.string(), isFullImage: z.stringbool().exactOptional() }))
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      includeDeleted: z.stringbool().exactOptional(),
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
  .output(z.int32())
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
    z.object({
      LocaleID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      LocaleID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      Description: z
        .string()
        .meta({ description: 'The description of the language (e.g. “English – United States”).' }),
      IsDeleted: z
        .boolean()
        .meta({
          description:
            'Indicates whether the API supports the language. Must be false when created. Read Only.',
        })
        .exactOptional(),
      LocaleId: z.int32().meta({ description: 'The Locale Id of the language.' }),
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
    z.object({
      LocaleID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
  .output(z.boolean())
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
    z.object({
      ID: z.string(),
      LicenseVersion: z.string().meta({ description: 'The license version to update' }),
      SystemInfo: z
        .string()
        .meta({ description: 'Information about  the system being activated' })
        .exactOptional(),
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
    z.object({
      ID: z.string(),
      LicenseVersion: z.string().meta({ description: 'The license version to confirm' }),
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
    z.object({
      VoucherCode: z.string().exactOptional(),
      DealerCode: z.string().exactOptional(),
      Status: z.enum(['Active', 'Inactive', 'All']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .input(z.object({ ID: z.string() }))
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .input(z.object({ Message: z.string() }))
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2LogsID = os
  .route({
    method: 'GET',
    path: '/api/v2/Logs/{ID}',
    tags: ['Logs'],
    summary: 'Get a log by ID',
    description: 'No Documentation Found.',
  })
  .input(z.object({ ID: z.string() }))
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      userID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PackageTypesID = os
  .route({
    method: 'GET',
    path: '/api/v2/PackageTypes/{ID}',
    tags: ['PackageTypes'],
    summary: 'Get a specific Package Type.',
    description: 'No Documentation Found.',
  })
  .input(z.object({ ID: z.string() }))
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
    z.object({
      ID: z.string(),
      Attribute: z
        .string()
        .meta({
          description:
            'The inventory attribute (from the InventoryPackage) used to determine what version of this package type is installed.',
        })
        .exactOptional(),
      Category: z
        .string()
        .meta({
          description:
            'The inventory category (from the InventoryPackage) used to determine what version of this package type is installed.',
        })
        .exactOptional(),
      Description: z.string().meta({ description: 'The description of the package type' }),
      Icon: z
        .string()
        .meta({ description: 'Optional.  The icon to use for the PackageType, in base 64' })
        .exactOptional(),
      InventoryFrequency: z
        .int32()
        .meta({
          description:
            'The number of minutes to wait before requesting another inventory.  The default value is 1440 (24 hours).',
        })
        .exactOptional(),
      InventoryPackage: z
        .string()
        .meta({
          description:
            'The inventory package used to determine what version of this package type is installed.',
        })
        .exactOptional(),
      LocalizedDescription: z
        .string()
        .meta({
          description: 'Optional. The StringID used to localize the description of the PackageType',
        })
        .exactOptional(),
      LocalizedName: z
        .string()
        .meta({
          description: 'Optional. The StringID used to localize the name of the PackageType',
        })
        .exactOptional(),
      MaxDeltaPackages: z
        .int32()
        .meta({
          description:
            'The maximum number of "chained" delta packages to use when updating the client',
        })
        .exactOptional(),
      PackageTypeID: z
        .string()
        .meta({ description: 'Read Only. The package type id.' })
        .exactOptional(),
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
  .input(z.object({ ID: z.string() }))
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
    z.object({
      id: z.string(),
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.string(),
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      BundleID: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .input(z.object({ BundleID: z.string(), PackageTypeID: z.string() }))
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      PackageTypeID: z.string().exactOptional(),
      Version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      Released: z.stringbool().exactOptional(),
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
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PackagesID = os
  .route({
    method: 'GET',
    path: '/api/v2/Packages/{ID}',
    tags: ['Packages'],
    summary: 'Find a Package.',
    description: 'No Documentation Found.',
  })
  .input(z.object({ ID: z.string() }))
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
    z.object({
      ID: z.string(),
      Autorun: z
        .boolean()
        .meta({
          description: 'Value is true if package should run automatically. Default value is false.',
        })
        .exactOptional(),
      CRC: z.string().meta({ description: 'The CRC used to validate the download.' }),
      Description: z.string().meta({ description: 'The package description' }),
      LocalizedName: z
        .string()
        .meta({ description: 'Optional. The StringID used to localize the name of the Package' })
        .exactOptional(),
      Notes: z.string().meta({ description: 'Notes about the package' }).exactOptional(),
      PackageID: z.string().meta({ description: 'Read Only. The package ID' }).exactOptional(),
      PackageTypeID: z
        .string()
        .meta({ description: 'The id of the package type this package belongs to.' }),
      PreviousVersion: z
        .int32()
        .min(0)
        .max(2147483647)
        .meta({
          description:
            'For delta packages, the previous version required.  For non-delta packages, the Previous version is 0.  Default value is 0.',
        })
        .exactOptional(),
      ReleaseDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date the package was released' }),
      Released: z
        .boolean()
        .meta({ description: 'True if the package is released.  Default value is False.' })
        .exactOptional(),
      RemoveOnSuccess: z
        .boolean()
        .meta({
          description:
            'True to remove the package after successful execution.  Default value is False.',
        })
        .exactOptional(),
      Size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The size of the file at the specified URL.  If a size is not supplied at creation time, the size will be determined by the response from the URL.\r\n            If the size provided does not match the size in the response from the URL an error will be returned.',
        })
        .exactOptional(),
      Switches: z
        .string()
        .meta({
          description:
            'The command line arguments for the package.  Default value is an empty string.',
        })
        .exactOptional(),
      Url: z.string().meta({ description: 'The Url to download the package from.' }),
      Version: z.int32().min(1).max(2147483647).meta({ description: 'The version.' }),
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
  .input(z.object({ ID: z.string() }))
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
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
  .output(z.int32())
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      DataDescription: z
        .string()
        .meta({ description: 'Description of data to be provided with Role Authorization' })
        .exactOptional(),
      DataRequired: z
        .enum(['Yes', 'No', 'Optional'])
        .meta({ description: 'Indicates if data is required or optional' }),
      Description: z.string().exactOptional(),
      Id: z.int32().meta({ description: 'The identifier of the permission.' }).exactOptional(),
      Name: z.string().meta({ description: 'The name of the permission.' }),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      ClientID: z.string().exactOptional(),
      Status: z.enum(['Active', 'Completed', 'All']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PriorityPackagesID = os
  .route({
    method: 'GET',
    path: '/api/v2/PriorityPackages/{ID}',
    tags: ['PriorityPackages'],
    summary: 'Get a Priority Packages for a Client.',
    description: 'No Documentation Found.',
  })
  .input(z.object({ ID: z.string() }))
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
  .input(z.object({ ID: z.string() }))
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      visible: z.stringbool().exactOptional(),
      bundleID: z.string().exactOptional(),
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
  .output(z.int32())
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
    z.object({
      ReleaseId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      ReleaseId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      BundleId: z.string(),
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
    z.object({
      ReleaseId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      BundleId: z.string(),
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
    z.object({
      releaseId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      BuildDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Build Date' })
        .exactOptional(),
      BundleIDs: z
        .array(z.string())
        .meta({ description: 'IDs of AUC Bundles associated with this Release.' })
        .exactOptional(),
      ReleaseDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Release Date' })
        .exactOptional(),
      ReleaseID: z.int32().meta({ description: 'Release ID' }).exactOptional(),
      ReleaseNumber: z.string().meta({ description: 'Release Number' }).exactOptional(),
      Visible: z.boolean().meta({ description: 'Visible' }).exactOptional(),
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
    z.object({
      BundleID: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      ID: z.string(),
      IncludeInactive: z.stringbool(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .input(z.object({ ClientID: z.string() }))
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
    z.object({
      ID: z.string(),
      SubscriptionTypeFilter: z.enum(['RequiredOnly', 'Default', 'All']).exactOptional(),
    }),
  )
  .output(z.array(UpdateSystemModelsPackageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ReportingGetClient = os
  .route({
    method: 'GET',
    path: '/api/v2/Reporting/GetClient',
    tags: ['Reporting'],
    summary: 'Get a Client in the Update System.',
    description: 'No Documentation Found.',
  })
  .input(z.object({ ID: z.string() }))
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
    z.object({
      ClientID: z.string().exactOptional(),
      UpdateGroupID: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .input(z.object({ PackageID: z.string() }))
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
    z.object({
      UpdateGroupID: z.string().exactOptional(),
      ClientID: z.string().exactOptional(),
      Tag: z.string().exactOptional(),
      ReportResult: z.string().exactOptional(),
      ReportResultIsValid: z.stringbool().exactOptional(),
      ReportValue: z.string().exactOptional(),
      LastCheckInBefore: z.iso.datetime({ offset: true }).exactOptional(),
      LastCheckInAfter: z.iso.datetime({ offset: true }).exactOptional(),
      OrderBy: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      UpdateGroupID: z.string(),
      bundleNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
      permissionID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      permissionName: z.string().exactOptional(),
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
  .output(z.int32())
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      Description: z.string().meta({ description: 'Role description' }),
      Id: z.int32().meta({ description: "The role's identifier." }).exactOptional(),
      Name: z
        .string()
        .regex(/^[0-9a-zA-Z]*?[a-zA-Z]+[0-9a-zA-Z]*$/)
        .meta({
          description:
            'The name of the role. Must be alpha-numeric strings separated by a period (.).',
        }),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      name: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      modifiedAfterTimestamp: z.string().exactOptional(),
      includeTranslations: z.stringbool().exactOptional(),
      stringText: z.string().exactOptional(),
      descriptionText: z.string().exactOptional(),
      useFullText: z.stringbool().exactOptional(),
      includeDeletedLanguages: z.stringbool().exactOptional(),
      languageIds: z.string().exactOptional(),
      stringIds: z.string().exactOptional(),
      matchingTranslationsOnly: z.stringbool().exactOptional(),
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
  .input(z.array(GlobalResourcesSharedModelsStringDefinitionSchema))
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
  .input(z.array(GlobalResourcesSharedModelsStringDefinitionSchema))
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
    z.object({
      ID: z.string(),
      includeTranslations: z.stringbool().exactOptional(),
      includeDeletedLanguages: z.stringbool().exactOptional(),
      languageIds: z.string().exactOptional(),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      modifiedAfterTimestamp: z.string().exactOptional(),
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
  .input(z.array(GlobalResourcesSharedModelsStringTranslationSchema))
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
    z.object({
      stringId: z.string(),
      languageId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      stringId: z.string(),
      languageId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      AuthorId: z
        .int32()
        .meta({ description: 'The id of the user to last edit thie translation' })
        .exactOptional(),
      LanguageId: z
        .int32()
        .meta({ description: 'The id of the language of the translation' })
        .exactOptional(),
      State: z
        .enum([
          'Original',
          'Requested',
          'Processing',
          'Processed',
          'Validated',
          'Invalidated',
          'RequestPending',
          'CreatePending',
        ])
        .meta({ description: 'The state of the translation' })
        .exactOptional(),
      StringId: z
        .string()
        .meta({ description: 'The id of the string that is translated' })
        .exactOptional(),
      StringValue: z.string().meta({ description: 'The translated string' }),
      Timestamp: z
        .string()
        .meta({
          description: 'A value indicating the last modification of this translation. Read Only.',
        })
        .exactOptional(),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      keyNames: z.string().exactOptional(),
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
  .output(z.int32())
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
    z.object({
      ID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      ID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      KeyName: z
        .string()
        .meta({ description: 'The key name of the item. One example is tkODX_HWIKM14R01' }),
      StringID: z.string().meta({ description: 'Foreign key to StringDefinitionID' }),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .output(z.int32())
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
    z.object({
      Id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      Id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      doResendRequest: z.stringbool().exactOptional(),
      ApprovalUserId: z
        .int32()
        .meta({ description: 'The ID of the user from which approval for the request is required' })
        .exactOptional(),
      CCEmailAddresses: z
        .array(z.string())
        .meta({
          description: 'Additional email addresses to CC on emails pertaining to the request',
        }),
      ChargeToAccount: z.string().meta({ description: 'The account to charge for the request' }),
      Deadline: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The date by which the translations in the request are needed. Defaults to 30 days from the current date',
        }),
      LocaleIds: z
        .array(z.int32())
        .meta({ description: 'Locale IDs to which these strings are requested to be translated' }),
      Notes: z.string().meta({ description: 'Additional notes or comments about the request' }),
      QuestionsUserId: z
        .int32()
        .meta({
          description: 'The ID of the user to which to address questions regarding the request',
        })
        .exactOptional(),
      State: z
        .enum(['NotSubmitted', 'Submitted', 'Cancelled', 'Completed'])
        .meta({ description: 'The state of the request' }),
      SubmittedBy: z
        .int32()
        .meta({ description: 'The ID of the User that submitted the request' })
        .exactOptional(),
      TranslatorEmail: z
        .string()
        .meta({ description: 'The email address for the translator' })
        .exactOptional(),
      TranslatorName: z
        .string()
        .meta({ description: 'The name of the translator' })
        .exactOptional(),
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
    z.object({
      Id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
  .input(z.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema))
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
    z.object({
      ID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      Name: z
        .string()
        .regex(/[a-zA-Z0-9]+/)
        .meta({ description: 'The name of this Attribute.' }),
      TranslationSetID: z
        .int32()
        .meta({ description: 'The ID of the translation set to which this attribute belongs.' })
        .exactOptional(),
      Value: z.string().meta({ description: 'The value of this Attribute' }).exactOptional(),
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
    z.object({
      ID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      translationRequestID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      state: z
        .enum([
          'OutForProcessing',
          'Processing',
          'PendingApproval',
          'OutForTranslation',
          'Cancelled',
          'Completed',
        ])
        .exactOptional(),
      stringId: z.string().exactOptional(),
      languageId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      includeAttributes: z.string().exactOptional(),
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
    z.object({
      ID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      includeAttributes: z.string().exactOptional(),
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
    z.object({
      ID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      Attributes: z
        .array(GlobalResourcesSharedModelsTranslationSetAttributeSchema)
        .meta({ description: 'Attributes of the Translation Set' })
        .exactOptional(),
      FileIDs: z
        .array(z.string())
        .meta({
          description:
            'IDs for files related to this translation set. For example, the original and processed files',
        }),
      Id: z.int32().meta({ description: 'The id of the TranslationSet.' }).exactOptional(),
      InDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Read Only. The date the translation set was returned.' })
        .exactOptional(),
      Notes: z.string().meta({ description: 'Notes on the TranslationSet' }).exactOptional(),
      OutDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Read Only. The date the translation set was sent out.' })
        .exactOptional(),
      State: z
        .enum([
          'OutForProcessing',
          'Processing',
          'PendingApproval',
          'OutForTranslation',
          'Cancelled',
          'Completed',
        ])
        .meta({ description: 'An enum indicating the state of the translation set' }),
      TranslationRequestID: z
        .int32()
        .meta({
          description:
            'Read Only. The Id of the TranslationRequest which generated this translation set.',
        })
        .exactOptional(),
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
    z.object({
      ID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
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
    z.object({
      ID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      Name: z
        .string()
        .regex(/[a-zA-Z0-9]+/)
        .meta({ description: 'The name of this Attribute.' }),
      TranslationSetID: z
        .int32()
        .meta({ description: 'The ID of the translation set to which this attribute belongs.' })
        .exactOptional(),
      Value: z.string().meta({ description: 'The value of this Attribute' }).exactOptional(),
    }),
  )
  .output(z.int32())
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
    z.object({
      ID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      ID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      ID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      ID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      ID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      ClientID: z.string().exactOptional(),
      UpdateGroupID: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      Active: z.stringbool().exactOptional(),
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
  .output(z.string())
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
  .input(z.object({ ClientID: z.string(), UpdateGroupID: z.string(), Active: z.stringbool() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UpdateGroupClientRelationshipsRelationshipID = os
  .route({
    method: 'GET',
    path: '/api/v2/UpdateGroupClientRelationships/{RelationshipID}',
    tags: ['UpdateGroupClientRelationships'],
    summary: 'Get a subscription by RelationshipID',
    description: 'No Documentation Found.',
  })
  .input(z.object({ RelationshipID: z.string() }))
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
    z.object({
      RelationshipID: z.string(),
      Active: z
        .boolean()
        .meta({ description: 'The subscription status.  The status is active by default.' })
        .exactOptional(),
      ClientID: z
        .string()
        .meta({ description: 'Read Only after creation. The client id of the subscriber.' }),
      LastCheckin: z.iso
        .datetime({ offset: true })
        .meta({ description: 'ReadOnly. The timestamp of the last checkin.' })
        .exactOptional(),
      UpdateGroupID: z
        .string()
        .meta({ description: 'Read Only after creation. The update group to subscribe to.' }),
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
    z.object({
      UpdateGroupID: z.string().exactOptional(),
      PackageTypeID: z.string().exactOptional(),
      ClientID: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .output(z.int32())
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
  .input(z.array(UpdateSystemModelsUpdateGroupSubscriptionSchema))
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
  .input(z.array(UpdateSystemModelsUpdateGroupSubscriptionSchema))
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
    z.object({
      UpdateGroupSubscriptionID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      UpdateGroupSubscriptionID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      ClientID: z.string().meta({ description: 'The ClientID.' }),
      Include: z
        .boolean()
        .meta({ description: 'True to receive content of type indicated by PackageTypeID.' }),
      PackageTypeID: z
        .string()
        .meta({ description: 'The PackageType to set subscription status for' }),
      UpdateGroupID: z
        .string()
        .meta({ description: 'The Update Group this subscription is relevant for.' }),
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
    z.object({
      UpdateGroupSubscriptionID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      userID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UpdateGroupsID = os
  .route({
    method: 'GET',
    path: '/api/v2/UpdateGroups/{ID}',
    tags: ['UpdateGroups'],
    summary: 'Get a specific Update Group by ID.',
    description: 'No Documentation Found.',
  })
  .input(z.object({ ID: z.string() }))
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
    z.object({
      ID: z.string(),
      Description: z.string().meta({ description: 'The description of the update group' }),
      InventoryFrequency: z
        .int32()
        .meta({
          description:
            'The time in minutes between inventory checks. Default value is 1440 minutes (one day).',
        })
        .exactOptional(),
      InventoryPackage: z
        .string()
        .meta({ description: 'The Package ID of the package used for inventory' })
        .exactOptional(),
      LocalizedDescription: z
        .string()
        .meta({
          description:
            'Optional. The StringID used to localize the description of the update group',
        })
        .exactOptional(),
      LocalizedName: z
        .string()
        .meta({
          description: 'Optional. The StringID used to localize the name of the update group',
        })
        .exactOptional(),
      Priority: z
        .int32()
        .min(1)
        .max(100)
        .meta({
          description:
            'The execution priority of the package relative to other packages in the bundle. Range 1 - 100, lower value indication higher priority.',
        }),
      ReportField: z
        .string()
        .meta({
          description:
            'A field to return in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
        })
        .exactOptional(),
      UpdateType: z.string().meta({ description: 'The update type name' }),
      ValidatingField: z
        .string()
        .meta({
          description:
            'A field used for validation in the status report for this update group.\r\n            Specify the field with the format [Label]: {[InventoryPackageID].[Category].[Attribute]}.  (i.e. example: {bec778ca-278d-424a-867a-4653a1a19e86.MyCategory.MyAttribute})',
        })
        .exactOptional(),
      ValueToValidate: z
        .string()
        .meta({ description: 'The value to validate the ValidationField against.' })
        .exactOptional(),
      Version: z
        .string()
        .meta({
          description:
            'The version of the UpdateGroup, this value is incremented with each modification to a related Bundle or PackageType',
        })
        .exactOptional(),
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
  .input(z.object({ ID: z.string() }))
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
    z.object({
      ID: z.string(),
      IncludeInactive: z.stringbool(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      id: z.string(),
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.string(),
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      ClientID: z.string(),
      Preview: z.stringbool(),
      RunAllInventories: z.stringbool().exactOptional(),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      userID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      contentDefinitionID: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .output(z.int32())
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
    z.object({
      userContentDefinitionID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      userContentDefinitionID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      username: z.string().exactOptional(),
      email: z.string().exactOptional(),
      name: z.string().exactOptional(),
      hasRole: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      Permission: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      Role: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      ChangePassword: z
        .string()
        .meta({
          description:
            "Never Returned.  When changing a user's password, this field must contain the new password.",
        })
        .exactOptional(),
      Email: z.string().meta({ description: "The user's email address" }).exactOptional(),
      Name: z.string().meta({ description: "The user's name" }).exactOptional(),
      Password: z
        .string()
        .meta({
          description:
            "Never Returned.  Required when creating a new user or updating a user.  When changing a user's password this field must contain the current password.",
        })
        .exactOptional(),
      UserID: z.int32().meta({ description: 'The user ID' }).exactOptional(),
      Username: z
        .string()
        .meta({ description: 'The username used for authentication' })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      Permission: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      Role: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      VoucherCode: z.string().exactOptional(),
      ChangedBefore: z.iso.datetime({ offset: true }).exactOptional(),
      ChangedAfter: z.iso.datetime({ offset: true }).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      Type: z.enum(['Commercial', 'Internal', 'Temporary', 'RightToRepair']).exactOptional(),
      DealerCode: z.string().exactOptional(),
      LicenseTo: z.string().exactOptional(),
      Purpose: z.string().exactOptional(),
      OrderNumber: z.string().exactOptional(),
      Email: z.string().exactOptional(),
      ModifiedBy: z.string().exactOptional(),
      CreatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
      CreatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
      PunchedAfter: z.iso.datetime({ offset: true }).exactOptional(),
      PunchedBefore: z.iso.datetime({ offset: true }).exactOptional(),
      Punched: z.stringbool().exactOptional(),
      ExpirationAfter: z.iso.datetime({ offset: true }).exactOptional(),
      ExpirationBefore: z.iso.datetime({ offset: true }).exactOptional(),
      Deleted: z.enum(['NotDeleted', 'Deleted', 'All']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .output(z.string())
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
    z.object({
      VoucherCode: z.string(),
      Deleted: z.enum(['NotDeleted', 'Deleted', 'All']).exactOptional(),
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
    z.object({
      VoucherCode: z.string(),
      CreatedDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Read-Only. The date the voucher was created.' })
        .exactOptional(),
      DealerCode: z
        .string()
        .meta({
          description:
            'The dealer code the voucher is assigned to.  Required for commercial and right to repair vouchers.',
        })
        .exactOptional(),
      Deleted: z
        .boolean()
        .meta({ description: 'Read-Only. True if voucher has been deleted.' })
        .exactOptional(),
      Email: z.string().meta({ description: 'Required for internal vouchers.' }).exactOptional(),
      ExpirationDate: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The expiration date of the voucher. Required for Temporary and Right to Repair Vouchers.',
        })
        .exactOptional(),
      LicenseTo: z.string().meta({ description: 'Required for Internal Vouchers' }).exactOptional(),
      ModifiedBy: z
        .string()
        .meta({
          description: 'Read-Only. The user that made the last modification to the voucher.',
        })
        .exactOptional(),
      OrderNumber: z
        .string()
        .meta({
          description:
            'The order number of a license. Required for Commercial and Right To Repair Vouchers. Not supported for other Vouchers.',
        })
        .exactOptional(),
      Punched: z
        .boolean()
        .meta({
          description:
            'True if voucher has aleady been used.  False if the voucher has not been used.',
        })
        .exactOptional(),
      PunchedDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Read-Only. The date the voucher was punched.' })
        .exactOptional(),
      Purpose: z
        .string()
        .meta({ description: 'Required for Internal Vouchers. Not supported for other Vouchers.' })
        .exactOptional(),
      Type: z
        .enum(['Commercial', 'Internal', 'Temporary', 'RightToRepair'])
        .meta({ description: 'The type of voucher. Commercial is the default if not specified.' })
        .exactOptional(),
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
  .input(z.object({ VoucherCode: z.string() }))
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
    z.object({
      VoucherCode: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      isIncludeDeleted: z.stringbool().exactOptional(),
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
  .output(z.int32())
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
    z.object({
      activityID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      isIncludeDeleted: z.stringbool().exactOptional(),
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
    z.object({
      activityID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      ActivityID: z.int32().meta({ description: 'The ID of the activity' }).exactOptional(),
      Deleted: z.boolean().meta({ description: '' }).exactOptional(),
      Name: z.string().meta({ description: 'The name of the activity' }).exactOptional(),
      Parameters: z
        .array(BuildSystemSharedDTOParameterSchema)
        .meta({ description: 'The parameters for this activity', readOnly: true })
        .exactOptional(),
      Steps: z
        .array(BuildSystemSharedDTOActivityStepSchema)
        .meta({ description: 'The steps which are performed for this activity', readOnly: true })
        .exactOptional(),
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
    z.object({
      activityID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      status: z.enum(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']).exactOptional(),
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
    z.object({
      activityRunID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      activityRunID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      ActivityRunID: z
        .int32()
        .meta({ description: 'The identifier for the ActivityRun' })
        .exactOptional(),
      EndDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Read Only. The UTC date and time when the activity completed' })
        .exactOptional(),
      JobActivityID: z
        .int32()
        .meta({
          description: 'Read Only. The ID of the Job Activity that defines this activity run',
        })
        .exactOptional(),
      JobRunID: z
        .int32()
        .meta({
          description: 'Read Only. The ID of the JobRun under which this ActivityRun is executing',
        })
        .exactOptional(),
      Parameters: z
        .array(BuildSystemSharedDTOParameterValueSchema)
        .meta({
          description:
            'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
          readOnly: true,
        })
        .exactOptional(),
      StartDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Read Only. The UTC date and time when the activity started' })
        .exactOptional(),
      Status: BuildSystemSharedDTOActivityRunStatusSchema,
      Steps: z
        .array(BuildSystemSharedDTOActivityStepSchema)
        .meta({
          description:
            'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
          readOnly: true,
        })
        .exactOptional(),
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
    z.object({
      activityRunID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      activityRunID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      CurrentStep: z
        .int32()
        .meta({ description: 'The activity step currently executing, indicated by numeric order' })
        .exactOptional(),
      Status: z
        .enum(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed'])
        .meta({ description: 'The status of the ActivityRun' })
        .exactOptional(),
      StepProgress: z
        .int32()
        .meta({
          description:
            'The percent progress from the currently executing step.  This value shall be null if progress is not available',
        })
        .exactOptional(),
      StepStatus: z
        .string()
        .meta({ description: 'The status text from the currently executing step' })
        .exactOptional(),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .output(z.int32())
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
    z.object({
      agentID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      agentID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      AgentID: z.int32().meta({ description: 'The id of the Agent' }).exactOptional(),
      KeepAliveInterval: z
        .int32()
        .meta({ description: "The 'Heartbeat Interval' used by the Build Agent." }),
      MachineName: z
        .string()
        .meta({ description: 'The machine name of the computer the agent is running on' }),
      Status: BuildSystemSharedDTOAgentStatusSchema,
      StepConfigurations: z
        .array(BuildSystemSharedDTOStepConfigurationSchema)
        .meta({ description: "The agent's step configurations", readOnly: true })
        .exactOptional(),
      UserID: z.int32().meta({ description: 'The UserID of the Agent' }),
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
    z.object({
      agentID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      agentID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      agentID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      ActivityRunID: z
        .int32()
        .meta({ description: 'The identifier for the ActivityRun' })
        .exactOptional(),
      EndDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Read Only. The UTC date and time when the activity completed' })
        .exactOptional(),
      JobActivityID: z
        .int32()
        .meta({
          description: 'Read Only. The ID of the Job Activity that defines this activity run',
        })
        .exactOptional(),
      JobRunID: z
        .int32()
        .meta({
          description: 'Read Only. The ID of the JobRun under which this ActivityRun is executing',
        })
        .exactOptional(),
      Parameters: z
        .array(BuildSystemSharedDTOParameterValueSchema)
        .meta({
          description:
            'The parameters used for this run of the activity.  Parameters cannot be added or removed, but output parameter values may be updated.',
          readOnly: true,
        })
        .exactOptional(),
      StartDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Read Only. The UTC date and time when the activity started' })
        .exactOptional(),
      Status: BuildSystemSharedDTOActivityRunStatusSchema,
      Steps: z
        .array(BuildSystemSharedDTOActivityStepSchema)
        .meta({
          description:
            'Read Only. The steps to be executed for the activity.  These steps come from the relationship through JobActivity down to ActivityStep',
          readOnly: true,
        })
        .exactOptional(),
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
    z.object({
      agentID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      LastStatusUpdate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'ReadOnly. The UTC date and time of the last status update' })
        .exactOptional(),
      Online: z.boolean().meta({ description: 'Indicates if the agent is online' }),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      includeActivityRunDetails: z.stringbool().exactOptional(),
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
  .output(z.int32())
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
    z.object({
      jobRunID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      includeActivityRunDetails: z.stringbool().exactOptional(),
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
    z.object({
      jobRunID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      ActivityRuns: z
        .array(BuildSystemSharedDTOActivityRunSchema)
        .meta({ description: 'The activity runs belonging to this JobRun', readOnly: true })
        .exactOptional(),
      EndDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The UTC date and time when the job completed' })
        .exactOptional(),
      JobID: z
        .int32()
        .meta({ description: 'The ID of the job that defines the run' })
        .exactOptional(),
      JobRunID: z.int32().meta({ description: 'The ID of this JobRun' }).exactOptional(),
      Parameters: z
        .array(BuildSystemSharedDTOParameterValueSchema)
        .meta({ description: 'The parameters used for this run of the job', readOnly: true })
        .exactOptional(),
      StartDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The UTC date and time when the job started' })
        .exactOptional(),
      Status: z
        .enum(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed'])
        .meta({ description: 'The status of this JobRun' })
        .exactOptional(),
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
    z.object({
      jobRunID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      isIncludeDeleted: z.stringbool().exactOptional(),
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
  .output(z.int32())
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
    z.object({
      jobID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      isIncludeDeleted: z.stringbool().exactOptional(),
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
    z.object({
      jobID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      Activities: z
        .array(BuildSystemSharedDTOJobActivitySchema)
        .meta({ description: 'The activities which are performed for the job', readOnly: true })
        .exactOptional(),
      Deleted: z
        .boolean()
        .meta({ description: 'Indicates if the job has been deleted.' })
        .exactOptional(),
      JobID: z.int32().meta({ description: 'The ID of the job' }).exactOptional(),
      Name: z.string().meta({ description: 'The name of the job' }).exactOptional(),
      Parameters: z
        .array(BuildSystemSharedDTOParameterSchema)
        .meta({ description: 'The parameters for the job', readOnly: true })
        .exactOptional(),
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
    z.object({
      jobID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      includeDeleted: z.stringbool().exactOptional(),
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
  .output(z.int32())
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
    z.object({
      stepID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      isIncludeDeleted: z.stringbool().exactOptional(),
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
    z.object({
      stepID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      ConfigRequired: z
        .boolean()
        .meta({
          description:
            'Indicates if the step requires configuration values to be provided by the build agent',
        }),
      Deleted: z
        .boolean()
        .meta({ description: 'Read Only.  Indicates if the record is deleted.' })
        .exactOptional(),
      Description: z
        .string()
        .meta({ description: 'A description of the step to be presented to a user' })
        .exactOptional(),
      ImplementationID: z
        .string()
        .meta({
          description:
            'The implementation ID used to lookup the step implementation when it is executed',
        }),
      Name: z.string().meta({ description: 'The name of the step' }),
      Parameters: z
        .array(BuildSystemSharedDTOParameterSchema)
        .meta({ description: 'The parameters for this step', readOnly: true })
        .exactOptional(),
      StepID: z.int32().meta({ description: 'The ID of the step' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
