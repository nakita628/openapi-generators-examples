import { initTRPC, TRPCError } from '@trpc/server'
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
  APIModelsRolePermissionChangeSchema,
  APIModelsRoleSchema,
  APIModelsRoleUserChangeSchema,
  APIModelsUserRoleChangeSchema,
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
  GlobalResourcesSharedModelsTranslationSetStringSchema,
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV2AftermarketServicesCertificates: t.procedure.output(SystemObjectSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV2AftermarketServicesECUsSerialNumber: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AftermarketServicesEnginesSerialNumberIQACodes: t.procedure
    .input(v.object({ serialNumber: v.string(), EDTInstanceId: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AftermarketServicesEnginesSerialNumberIQACodes: t.procedure
    .input(
      v.object({ serialNumber: v.string(), EDTInstanceId: v.string(), body: v.array(v.string()) }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AftermarketServicesEnginesSerialNumberProductionData: t.procedure
    .input(v.object({ serialNumber: v.string(), EDTInstanceId: v.string() }))
    .output(v.array(AGCOPowerServicesModelsProductionDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AftermarketServicesHello: t.procedure.output(v.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2AftermarketServicesUserStatuses: t.procedure
    .input(v.object({ voucherCode: v.string(), dealerCode: v.string() }))
    .output(AGCOPowerServicesModelsUserStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AftermarketServicesUserStatuses: t.procedure
    .input(AGCOPowerServicesModelsUserStatusSchema)
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AuthenticatedUsersUserIDTokens: t.procedure
    .input(
      v.object({
        UserID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        BearerAction: v.optional(
          v.pipe(
            v.picklist(['None', 'Reset', 'Disable']),
            v.description(
              'The action to perform on the bearer token. Optional. Defaults to ‘None’.',
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Authentication: t.procedure
    .input(APIModelsCredentialsSchema)
    .output(APIModelsAuthenticatedUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthenticationIsAlive: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2AuthenticationRequestPasswordReset: t.procedure
    .input(APIModelsPasswordResetRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthenticationResetPasword: t.procedure
    .input(APIModelsPasswordResetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCategories: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          userID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          definitionID: v.string(),
        }),
      ),
    )
    .output(APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthorizationCategories: t.procedure
    .input(AuthorizationCodesSharedModelsCategorySchema)
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCategoriesUsers: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          userIDs: v.string(),
          categoryIDs: v.string(),
          includeCategories: v.boolean(),
          includeUsers: v.boolean(),
          userSearch: v.string(),
        }),
      ),
    )
    .output(APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AuthorizationCategoriesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        Description: v.optional(
          v.pipe(v.string(), v.description('A description of the Category.')),
        ),
        ID: v.optional(v.pipe(v.string(), v.description('The ID of the Category.'))),
        Name: v.optional(v.pipe(v.string(), v.description('The Name of the Category.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AuthorizationCategoriesId: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthorizationCategoriesIdUsersUserID: t.procedure
    .input(
      v.object({
        id: v.string(),
        userID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AuthorizationCategoriesIdUsersUserID: t.procedure
    .input(
      v.object({
        id: v.string(),
        userID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCodeDefinitions: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          name: v.string(),
          createdByUserID: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          deletedByUserID: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          includeDeleted: v.boolean(),
          categoryID: v.string(),
        }),
      ),
    )
    .output(APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthorizationCodeDefinitions: t.procedure
    .input(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema)
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryID: t.procedure
    .input(v.object({ ID: v.string(), categoryID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryID: t.procedure
    .input(v.object({ ID: v.string(), categoryID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCodeDefinitionsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AuthorizationCodeDefinitionsId: t.procedure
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
          v.pipe(
            v.string(),
            v.description('A description of this definition. May not be updated.'),
          ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AuthorizationCodeDefinitionsId: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCodes: t.procedure
    .input(
      v.partial(
        v.object({
          code: v.string(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          definitionID: v.string(),
          createdByUserID: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          deletedByUserID: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          includeDeleted: v.boolean(),
        }),
      ),
    )
    .output(APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthorizationCodes: t.procedure
    .input(AuthorizationCodesSharedModelsAuthorizationCodeSchema)
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCodesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(AuthorizationCodesSharedModelsAuthorizationCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AuthorizationCodesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AuthorizationCodesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCodesIdContactInformation: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(AuthorizationCodesSharedModelsAuthorizationContactInformationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCodesIdValidate: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(AuthorizationCodesSharedModelsCodeValidationModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationContactInformation: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          authorizationCode: v.string(),
          afterDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          beforeDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          dealerCode: v.string(),
        }),
      ),
    )
    .output(APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthorizationContactInformation: t.procedure
    .input(AuthorizationCodesSharedModelsAuthorizationContactInformationSchema)
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Brands: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Bundles: t.procedure
    .input(
      v.partial(
        v.object({
          UpdateGroupID: v.string(),
          Active: v.boolean(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          BundleNumber: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(APIPagedResponseUpdateSystemModelsBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Bundles: t.procedure
    .input(UpdateSystemModelsBundleSchema)
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BundlesID: t.procedure
    .input(v.object({ ID: v.string() }))
    .output(UpdateSystemModelsBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2BundlesID: t.procedure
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
        UpdateGroupID: v.pipe(
          v.string(),
          v.description('The update group this bundle belongs to.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2BundlesID: t.procedure.input(v.object({ ID: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Clients: t.procedure
    .input(
      v.partial(
        v.object({
          Tag: v.string(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(APIPagedResponseUpdateSystemModelsClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ClientsClientIDCachedFiles: t.procedure
    .input(v.object({ ClientID: v.string(), Expired: v.boolean() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ClientsClientIDPackageReports: t.procedure
    .input(v.object({ ClientID: v.string() }))
    .output(v.array(UpdateSystemModelsPackageReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ClientsClientIDPackageReports: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ClientsClientIDPackageReportsBatch: t.procedure
    .input(v.object({ ClientID: v.string(), body: v.array(UpdateSystemModelsPackageReportSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ClientsID: t.procedure
    .input(v.object({ ID: v.string() }))
    .output(UpdateSystemModelsClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ClientsID: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ClientsIDAvailableUpdateGroupSubscriptions: t.procedure
    .input(
      v.object({
        ID: v.string(),
        UpdateGroupID: v.optional(v.string()),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ClientsIDUpdateGroupSubscriptions: t.procedure
    .input(
      v.object({
        ID: v.string(),
        UpdateGroupID: v.optional(v.string()),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentDefinitionAttributesBatch: t.procedure
    .input(v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentDefinitionAttributesContentDefinitionAttributeID: t.procedure
    .input(
      v.object({
        contentDefinitionAttributeID: v.pipe(
          v.number(),
          v.integer(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ContentDefinitionAttributesContentDefinitionAttributeID: t.procedure
    .input(
      v.object({
        contentDefinitionAttributeID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentDefinitions: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          userID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          includeAttributes: v.string(),
          name: v.string(),
          typeID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          packageTypeID: v.string(),
        }),
      ),
    )
    .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentDefinitions: t.procedure
    .input(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema)
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentDefinitionsContentDefinitionID: t.procedure
    .input(
      v.object({
        contentDefinitionID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        includeAttributes: v.optional(v.string()),
      }),
    )
    .output(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentDefinitionsContentDefinitionID: t.procedure
    .input(
      v.object({
        contentDefinitionID: v.pipe(
          v.number(),
          v.integer(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ContentDefinitionsContentDefinitionID: t.procedure
    .input(
      v.object({
        contentDefinitionID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentDefinitionsContentDefinitionIDAttributes: t.procedure
    .input(
      v.object({
        contentDefinitionID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.string()),
      }),
    )
    .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentDefinitionsContentDefinitionIDAttributes: t.procedure
    .input(
      v.object({
        contentDefinitionID: v.pipe(
          v.number(),
          v.integer(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentDefinitionsContentDefinitionIDAttributesBatch: t.procedure
    .input(
      v.object({
        contentDefinitionID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        body: v.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentReleases: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          deleted: v.boolean(),
          releaseID: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          contentDefinitionID: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentReleases: t.procedure
    .input(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema)
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentReleasesContentReleaseId: t.procedure
    .input(
      v.object({
        ContentReleaseId: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentReleasesContentReleaseId: t.procedure
    .input(
      v.object({
        ContentReleaseId: v.pipe(
          v.number(),
          v.integer(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ContentReleasesContentReleaseId: t.procedure
    .input(
      v.object({
        ContentReleaseId: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentSubmissionAttributesBatch: t.procedure
    .input(v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentSubmissionAttributesContentSubmissionAttributeID: t.procedure
    .input(
      v.object({
        contentSubmissionAttributeID: v.pipe(
          v.number(),
          v.integer(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ContentSubmissionAttributesContentSubmissionAttributeID: t.procedure
    .input(
      v.object({
        contentSubmissionAttributeID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentSubmissionTypes: t.procedure
    .input(v.partial(v.object({ enabled: v.boolean() })))
    .output(v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentSubmissionTypes: t.procedure
    .input(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema)
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentSubmissionTypesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentSubmissionTypesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ContentSubmissionTypesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentSubmissions: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          userID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          contentDefinitionID: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          includeAttributes: v.string(),
          releaseID: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          typeID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          includeDefinition: v.boolean(),
        }),
      ),
    )
    .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentSubmissions: t.procedure
    .input(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema)
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentSubmissionsContentSubmissionID: t.procedure
    .input(
      v.object({
        contentSubmissionID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        includeAttributes: v.optional(v.string()),
      }),
    )
    .output(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentSubmissionsContentSubmissionID: t.procedure
    .input(
      v.object({
        contentSubmissionID: v.pipe(
          v.number(),
          v.integer(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ContentSubmissionsContentSubmissionID: t.procedure
    .input(
      v.object({
        contentSubmissionID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentSubmissionsContentSubmissionIDAttributes: t.procedure
    .input(
      v.object({
        contentSubmissionID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.string()),
      }),
    )
    .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentSubmissionsContentSubmissionIDAttributes: t.procedure
    .input(
      v.object({
        contentSubmissionID: v.pipe(
          v.number(),
          v.integer(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentSubmissionsContentSubmissionIDAttributesBatch: t.procedure
    .input(
      v.object({
        contentSubmissionID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        body: v.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentSubmissionsContentSubmissionIDStatus: t.procedure
    .input(
      v.object({
        contentSubmissionID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        includeActivityRunDetails: v.optional(v.boolean()),
      }),
    )
    .output(BuildSystemSharedInterfacesIJobRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DealerByCountry: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(APIPagedResponseDealerDBModelsDealersPerCountrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Dealers: t.procedure
    .input(
      v.partial(
        v.object({
          Brand: v.string(),
          ShippingCountry: v.string(),
          DealerName: v.string(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(APIPagedResponseDealerDBModelsDealerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DealersDealerCode: t.procedure
    .input(v.object({ DealerCode: v.string() }))
    .output(DealerDBModelsDealerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Files: t.procedure
    .input(
      v.partial(
        v.object({
          includeDeleted: v.boolean(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Files: t.procedure
    .input(GlobalResourcesSharedModelsFileDownloadSchema)
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FilesID: t.procedure
    .input(v.object({ ID: v.string() }))
    .output(GlobalResourcesSharedModelsFileDownloadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2FilesID: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2FilesID: t.procedure.input(v.object({ ID: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2FilesIDFileContents: t.procedure
    .input(v.object({ ID: v.string() }))
    .output(SystemObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2FilesIDFileContents: t.procedure
    .input(v.object({ ID: v.string() }))
    .output(SystemObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GlobalImageCategories: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2GlobalImageCategories: t.procedure
    .input(GlobalResourcesSharedModelsGlobalImageCategorySchema)
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GlobalImageCategoriesID: t.procedure
    .input(v.object({ ID: v.string() }))
    .output(GlobalResourcesSharedModelsGlobalImageCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GlobalImages: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          categoryId: v.string(),
          publisher: v.string(),
          includeDeleted: v.boolean(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2GlobalImages: t.procedure
    .input(
      v.object({
        overridePublisherOrDate: v.optional(v.boolean()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GlobalImagesID: t.procedure
    .input(v.object({ ID: v.string() }))
    .output(GlobalResourcesSharedModelsGlobalImageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2GlobalImagesID: t.procedure
    .input(
      v.object({
        ID: v.string(),
        overridePublisherOrDate: v.optional(v.boolean()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2GlobalImagesID: t.procedure.input(v.object({ ID: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2GlobalImagesIDImageContents: t.procedure
    .input(v.object({ ID: v.string(), isFullImage: v.optional(v.boolean()) }))
    .output(SystemObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2GlobalImagesIDImageContents: t.procedure
    .input(v.object({ ID: v.string(), isFullImage: v.optional(v.boolean()) }))
    .output(SystemObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Languages: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          includeDeleted: v.boolean(),
        }),
      ),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Languages: t.procedure
    .input(GlobalResourcesSharedModelsLanguageSchema)
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LanguagesLocaleID: t.procedure
    .input(
      v.object({
        LocaleID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(GlobalResourcesSharedModelsLanguageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2LanguagesLocaleID: t.procedure
    .input(
      v.object({
        LocaleID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2LanguagesLocaleID: t.procedure
    .input(
      v.object({
        LocaleID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2LicenseActivations: t.procedure
    .input(DealerDBModelsLicenseActivationCreateSchema)
    .output(DealerDBModelsLicenseActivationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2LicenseActivationsRegisterEDTLite: t.procedure
    .input(DealerDBModelsEDTLiteRegistrationSchema)
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2LicenseActivationsID: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2LicenseActivationsIDConfirm: t.procedure
    .input(
      v.object({
        ID: v.string(),
        LicenseVersion: v.pipe(v.string(), v.description('The license version to confirm')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Licenses: t.procedure
    .input(
      v.partial(
        v.object({
          VoucherCode: v.string(),
          DealerCode: v.string(),
          Status: v.picklist(['Active', 'Inactive', 'All']),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(APIPagedResponseDealerDBModelsLicenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LicensesID: t.procedure
    .input(v.object({ ID: v.string() }))
    .output(DealerDBModelsLicenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Logs: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(APIPagedResponseAPIModelsLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Logs: t.procedure
    .input(v.object({ Message: v.string() }))
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LogsID: t.procedure
    .input(v.object({ ID: v.string() }))
    .output(APIModelsLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Notifications: t.procedure.input(APIModelsNotificationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2PackageTypes: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          userID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(APIPagedResponseUpdateSystemModelsPackageTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PackageTypes: t.procedure
    .input(UpdateSystemModelsPackageTypeSchema)
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PackageTypesID: t.procedure
    .input(v.object({ ID: v.string() }))
    .output(UpdateSystemModelsPackageTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2PackageTypesID: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PackageTypesID: t.procedure.input(v.object({ ID: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2PackageTypesIdUsersUserID: t.procedure
    .input(
      v.object({
        id: v.string(),
        userID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PackageTypesIdUsersUserID: t.procedure
    .input(
      v.object({
        id: v.string(),
        userID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PackageTypetoBundles: t.procedure
    .input(
      v.partial(
        v.object({
          BundleID: v.string(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(APIPagedResponseUpdateSystemModelsPackageTypeIDtoBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2PackageTypetoBundles: t.procedure
    .input(UpdateSystemModelsPackageTypeIDtoBundleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PackageTypetoBundles: t.procedure
    .input(UpdateSystemModelsPackageTypeIDtoBundleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PackageTypetoBundles: t.procedure
    .input(v.object({ BundleID: v.string(), PackageTypeID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Packages: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          PackageTypeID: v.string(),
          Version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          Released: v.boolean(),
        }),
      ),
    )
    .output(APIPagedResponseUpdateSystemModelsPackageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Packages: t.procedure
    .input(UpdateSystemModelsPackageSchema)
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PackagesID: t.procedure
    .input(v.object({ ID: v.string() }))
    .output(UpdateSystemModelsPackageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2PackagesID: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PackagesID: t.procedure.input(v.object({ ID: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Permissions: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          name: v.string(),
        }),
      ),
    )
    .output(APIPagedResponseAPIModelsPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Permissions: t.procedure
    .input(APIModelsPermissionSchema)
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PermissionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(APIModelsPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2PermissionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PermissionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PriorityPackages: t.procedure
    .input(
      v.partial(
        v.object({
          ClientID: v.string(),
          Status: v.picklist(['Active', 'Completed', 'All']),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(APIPagedResponseUpdateSystemModelsPriorityPackageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PriorityPackages: t.procedure
    .input(UpdateSystemModelsPriorityPackageSchema)
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PriorityPackagesID: t.procedure
    .input(v.object({ ID: v.string() }))
    .output(UpdateSystemModelsPriorityPackageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PriorityPackagesID: t.procedure.input(v.object({ ID: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Releases: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          visible: v.boolean(),
          bundleID: v.string(),
        }),
      ),
    )
    .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Releases: t.procedure
    .input(ContentSubmissionSharedBusinessEntitiesReleaseSchema)
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReleasesReleaseId: t.procedure
    .input(
      v.object({
        ReleaseId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ContentSubmissionSharedBusinessEntitiesReleaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ReleasesReleaseIdBundleBundleId: t.procedure
    .input(
      v.object({
        ReleaseId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        BundleId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ReleasesReleaseIdBundleBundleId: t.procedure
    .input(
      v.object({
        ReleaseId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        BundleId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ReleasesReleaseId: t.procedure
    .input(
      v.object({
        releaseId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingBundleStatusSummary: t.procedure
    .input(
      v.object({
        BundleID: v.string(),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingBundlesInUpdateGroup: t.procedure
    .input(
      v.object({
        ID: v.string(),
        IncludeInactive: v.boolean(),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingClientInfo: t.procedure
    .input(v.object({ ClientID: v.string() }))
    .output(UpdateSystemModelsClientInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingCurrentPackagesInUpdateGroup: t.procedure
    .input(
      v.object({
        ID: v.string(),
        SubscriptionTypeFilter: v.optional(v.picklist(['RequiredOnly', 'Default', 'All'])),
      }),
    )
    .output(v.array(UpdateSystemModelsPackageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingGetClient: t.procedure
    .input(v.object({ ID: v.string() }))
    .output(UpdateSystemModelsClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingGetSubscriptions: t.procedure
    .input(
      v.partial(
        v.object({
          ClientID: v.string(),
          UpdateGroupID: v.string(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingPackageStatusSummary: t.procedure
    .input(v.object({ PackageID: v.string() }))
    .output(UpdateSystemModelsPackageStatusSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingRegisteredClients: t.procedure
    .input(
      v.partial(
        v.object({
          UpdateGroupID: v.string(),
          ClientID: v.string(),
          Tag: v.string(),
          ReportResult: v.string(),
          ReportResultIsValid: v.boolean(),
          ReportValue: v.string(),
          LastCheckInBefore: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          LastCheckInAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          OrderBy: v.string(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(
      APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema,
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingUpdateGroups: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(APIPagedResponseUpdateSystemModelsUpdateGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingUpdateMetrics: t.procedure
    .input(
      v.object({
        UpdateGroupID: v.string(),
        bundleNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(UpdateSystemModelsUpdateMetricsDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Roles: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          name: v.string(),
          permissionID: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          permissionName: v.string(),
        }),
      ),
    )
    .output(APIPagedResponseAPIModelsRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Roles: t.procedure
    .input(APIModelsRoleSchema)
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RolesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(APIModelsRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RolesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2RolesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RolesIdPermissions: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        name: v.optional(v.string()),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(APIPagedResponseAPIModelsPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RolesIdPermissions: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        body: v.array(APIModelsRolePermissionChangeSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RolesIdUsers: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(APIPagedResponseAPIModelsUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RolesIdUsers: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        body: v.array(APIModelsRoleUserChangeSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2StringDefinitions: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          modifiedAfterTimestamp: v.string(),
          includeTranslations: v.boolean(),
          stringText: v.string(),
          descriptionText: v.string(),
          useFullText: v.boolean(),
          includeDeletedLanguages: v.boolean(),
          languageIds: v.string(),
          stringIds: v.string(),
          matchingTranslationsOnly: v.boolean(),
        }),
      ),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2StringDefinitionsBatch: t.procedure
    .input(v.array(GlobalResourcesSharedModelsStringDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2StringDefinitionsBatch: t.procedure
    .input(v.array(GlobalResourcesSharedModelsStringDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2StringDefinitionsID: t.procedure
    .input(
      v.object({
        ID: v.string(),
        includeTranslations: v.optional(v.boolean()),
        includeDeletedLanguages: v.optional(v.boolean()),
        languageIds: v.optional(v.string()),
      }),
    )
    .output(GlobalResourcesSharedModelsStringDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2StringTranslations: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          modifiedAfterTimestamp: v.string(),
        }),
      ),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2StringTranslationsBatch: t.procedure
    .input(v.array(GlobalResourcesSharedModelsStringTranslationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2StringTranslationsStringIdLanguageId: t.procedure
    .input(
      v.object({
        stringId: v.string(),
        languageId: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(GlobalResourcesSharedModelsStringTranslationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2StringTranslationsStringIdLanguageId: t.procedure
    .input(
      v.object({
        stringId: v.string(),
        languageId: v.pipe(
          v.number(),
          v.integer(),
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
            v.description(
              'A value indicating the last modification of this translation. Read Only.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationKeys: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          keyNames: v.string(),
        }),
      ),
    )
    .output(APIIPagedResponseOASSupportSharedModelsTranslationKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TranslationKeys: t.procedure
    .input(OASSupportSharedModelsTranslationKeySchema)
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationKeysID: t.procedure
    .input(
      v.object({
        ID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(OASSupportSharedModelsTranslationKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationKeysID: t.procedure
    .input(
      v.object({
        ID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        KeyName: v.pipe(
          v.string(),
          v.description('The key name of the item. One example is tkODX_HWIKM14R01'),
        ),
        StringID: v.pipe(v.string(), v.description('Foreign key to StringDefinitionID')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationRequests: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TranslationRequests: t.procedure
    .input(GlobalResourcesSharedModelsTranslationRequestSchema)
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationRequestsId: t.procedure
    .input(
      v.object({
        Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(GlobalResourcesSharedModelsTranslationRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationRequestsId: t.procedure
    .input(
      v.object({
        Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        doResendRequest: v.optional(v.boolean()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationRequestsIdStrings: t.procedure
    .input(
      v.object({
        Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        body: v.array(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationSetAttributesBatch: t.procedure
    .input(v.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationSetAttributesID: t.procedure
    .input(
      v.object({
        ID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TranslationSetAttributesID: t.procedure
    .input(
      v.object({
        ID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationSets: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          translationRequestID: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          state: v.picklist([
            'OutForProcessing',
            'Processing',
            'PendingApproval',
            'OutForTranslation',
            'Cancelled',
            'Completed',
          ]),
          stringId: v.string(),
          languageId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          includeAttributes: v.string(),
        }),
      ),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationSetsID: t.procedure
    .input(
      v.object({
        ID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        includeAttributes: v.optional(v.string()),
      }),
    )
    .output(GlobalResourcesSharedModelsTranslationSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationSetsID: t.procedure
    .input(
      v.object({
        ID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationSetsIDAttributes: t.procedure
    .input(
      v.object({
        ID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.string()),
      }),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TranslationSetsIDAttributes: t.procedure
    .input(
      v.object({
        ID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TranslationSetsIDAttributesBatch: t.procedure
    .input(
      v.object({
        ID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        body: v.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationSetsIDSourceStrings: t.procedure
    .input(
      v.object({
        ID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationSetsIDStatistics: t.procedure
    .input(
      v.object({
        ID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(GlobalResourcesSharedModelsTranslationSetStatisticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationSetsIDStrings: t.procedure
    .input(
      v.object({
        ID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationSetsIDStrings: t.procedure
    .input(
      v.object({
        ID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        body: v.array(GlobalResourcesSharedModelsTranslationSetStringSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroupClientRelationships: t.procedure
    .input(
      v.partial(
        v.object({
          ClientID: v.string(),
          UpdateGroupID: v.string(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          Active: v.boolean(),
        }),
      ),
    )
    .output(APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UpdateGroupClientRelationships: t.procedure
    .input(v.object({ ClientID: v.string(), UpdateGroupID: v.string(), Active: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UpdateGroupClientRelationships: t.procedure
    .input(UpdateSystemModelsUpdateGroupClientRelationshipSchema)
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroupClientRelationshipsRelationshipID: t.procedure
    .input(v.object({ RelationshipID: v.string() }))
    .output(UpdateSystemModelsUpdateGroupClientRelationshipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UpdateGroupClientRelationshipsRelationshipID: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroupSubscriptions: t.procedure
    .input(
      v.partial(
        v.object({
          UpdateGroupID: v.string(),
          PackageTypeID: v.string(),
          ClientID: v.string(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UpdateGroupSubscriptions: t.procedure
    .input(UpdateSystemModelsUpdateGroupSubscriptionSchema)
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UpdateGroupSubscriptionsBatch: t.procedure
    .input(v.array(UpdateSystemModelsUpdateGroupSubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UpdateGroupSubscriptionsBatch: t.procedure
    .input(v.array(UpdateSystemModelsUpdateGroupSubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID: t.procedure
    .input(
      v.object({
        UpdateGroupSubscriptionID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(UpdateSystemModelsUpdateGroupSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID: t.procedure
    .input(
      v.object({
        UpdateGroupSubscriptionID: v.pipe(
          v.number(),
          v.integer(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID: t.procedure
    .input(
      v.object({
        UpdateGroupSubscriptionID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroups: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          userID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(APIPagedResponseUpdateSystemModelsUpdateGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UpdateGroups: t.procedure
    .input(UpdateSystemModelsUpdateGroupSchema)
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroupsID: t.procedure
    .input(v.object({ ID: v.string() }))
    .output(UpdateSystemModelsUpdateGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UpdateGroupsID: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UpdateGroupsID: t.procedure.input(v.object({ ID: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2UpdateGroupsIDBundles: t.procedure
    .input(
      v.object({
        ID: v.string(),
        IncludeInactive: v.boolean(),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UpdateGroupsIdUsersUserID: t.procedure
    .input(
      v.object({
        id: v.string(),
        userID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UpdateGroupsIdUsersUserID: t.procedure
    .input(
      v.object({
        id: v.string(),
        userID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateSystem: t.procedure
    .input(
      v.object({
        ClientID: v.string(),
        Preview: v.boolean(),
        RunAllInventories: v.optional(v.boolean()),
      }),
    )
    .output(UpdateSystemModelsCheckinResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserContentDefinitions: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          userID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          contentDefinitionID: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UserContentDefinitions: t.procedure
    .input(ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema)
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserContentDefinitionsUserContentDefinitionID: t.procedure
    .input(
      v.object({
        userContentDefinitionID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UserContentDefinitionsUserContentDefinitionID: t.procedure
    .input(
      v.object({
        userContentDefinitionID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Users: t.procedure
    .input(
      v.partial(
        v.object({
          username: v.string(),
          email: v.string(),
          name: v.string(),
          hasRole: v.string(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(APIPagedResponseAPIModelsUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Users: t.procedure
    .input(APIModelsUserSchema)
    .output(APIModelsUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersCurrent: t.procedure.output(APIModelsUserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV2UsersCurrent: t.procedure.input(APIModelsUserSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2UsersCurrentPermissions: t.procedure
    .input(
      v.partial(
        v.object({
          Permission: v.string(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(APIPagedResponseAPIModelsUserEffectivePermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersCurrentRoles: t.procedure
    .input(
      v.partial(
        v.object({
          Role: v.string(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(APIPagedResponseAPIModelsRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(APIModelsUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersIdPermissions: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        Permission: v.optional(v.string()),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(APIPagedResponseAPIModelsUserEffectivePermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersIdRoles: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        Role: v.optional(v.string()),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(APIPagedResponseAPIModelsRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersIdRoles: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        body: v.array(APIModelsUserRoleChangeSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2VoucherHistory: t.procedure
    .input(
      v.partial(
        v.object({
          VoucherCode: v.string(),
          ChangedBefore: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          ChangedAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(APIPagedResponseDealerDBModelsVoucherHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Vouchers: t.procedure
    .input(
      v.partial(
        v.object({
          Type: v.picklist(['Commercial', 'Internal', 'Temporary', 'RightToRepair']),
          DealerCode: v.string(),
          LicenseTo: v.string(),
          Purpose: v.string(),
          OrderNumber: v.string(),
          Email: v.string(),
          ModifiedBy: v.string(),
          CreatedAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          CreatedBefore: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          PunchedAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          PunchedBefore: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Punched: v.boolean(),
          ExpirationAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          ExpirationBefore: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Deleted: v.picklist(['NotDeleted', 'Deleted', 'All']),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(APIPagedResponseDealerDBModelsVoucherSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Vouchers: t.procedure
    .input(DealerDBModelsVoucherSchema)
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2VouchersVoucherCode: t.procedure
    .input(
      v.object({
        VoucherCode: v.string(),
        Deleted: v.optional(v.picklist(['NotDeleted', 'Deleted', 'All'])),
      }),
    )
    .output(DealerDBModelsVoucherSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2VouchersVoucherCode: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2VouchersVoucherCode: t.procedure
    .input(v.object({ VoucherCode: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2VouchersVoucherCodeVoucherHistory: t.procedure
    .input(
      v.object({
        VoucherCode: v.string(),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(APIPagedResponseDealerDBModelsVoucherHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Activities: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          isIncludeDeleted: v.boolean(),
        }),
      ),
    )
    .output(APIPagedResponseBuildSystemSharedDTOActivitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Activities: t.procedure
    .input(BuildSystemSharedDTOActivitySchema)
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ActivitiesActivityID: t.procedure
    .input(
      v.object({
        activityID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        isIncludeDeleted: v.optional(v.boolean()),
      }),
    )
    .output(BuildSystemSharedDTOActivitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ActivitiesActivityID: t.procedure
    .input(
      v.object({
        activityID: v.pipe(
          v.number(),
          v.integer(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ActivitiesActivityID: t.procedure
    .input(
      v.object({
        activityID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ActivityRuns: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          status: v.picklist(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']),
        }),
      ),
    )
    .output(APIPagedResponseBuildSystemSharedDTOActivityRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ActivityRunsActivityRunID: t.procedure
    .input(
      v.object({
        activityRunID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(BuildSystemSharedDTOActivityRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ActivityRunsActivityRunID: t.procedure
    .input(
      v.object({
        activityRunID: v.pipe(
          v.number(),
          v.integer(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ActivityRunsActivityRunIDStatus: t.procedure
    .input(
      v.object({
        activityRunID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(BuildSystemSharedDTOActivityRunStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ActivityRunsActivityRunIDStatus: t.procedure
    .input(
      v.object({
        activityRunID: v.pipe(
          v.number(),
          v.integer(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Agents: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(APIPagedResponseBuildSystemSharedDTOAgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Agents: t.procedure
    .input(BuildSystemSharedDTOAgentSchema)
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AgentsCurrent: t.procedure.output(BuildSystemSharedDTOAgentSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2AgentsCurrentActivityRun: t.procedure
    .output(BuildSystemSharedDTOActivityRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AgentsAgentID: t.procedure
    .input(
      v.object({
        agentID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(BuildSystemSharedDTOAgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AgentsAgentID: t.procedure
    .input(
      v.object({
        agentID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AgentsAgentID: t.procedure
    .input(
      v.object({
        agentID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AgentsAgentIDActivityRun: t.procedure
    .input(
      v.object({
        agentID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(BuildSystemSharedDTOActivityRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AgentsAgentIDActivityRun: t.procedure
    .input(
      v.object({
        agentID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AgentsAgentIDStatus: t.procedure
    .input(
      v.object({
        agentID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2JobRuns: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          includeActivityRunDetails: v.boolean(),
        }),
      ),
    )
    .output(APIPagedResponseBuildSystemSharedDTOJobRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2JobRuns: t.procedure
    .input(BuildSystemSharedDTOJobRunSchema)
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2JobRunsJobRunID: t.procedure
    .input(
      v.object({
        jobRunID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        includeActivityRunDetails: v.optional(v.boolean()),
      }),
    )
    .output(BuildSystemSharedDTOJobRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2JobRunsJobRunID: t.procedure
    .input(
      v.object({
        jobRunID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2JobRunsJobRunID: t.procedure
    .input(
      v.object({
        jobRunID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Jobs: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          isIncludeDeleted: v.boolean(),
        }),
      ),
    )
    .output(APIPagedResponseBuildSystemSharedDTOJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Jobs: t.procedure
    .input(BuildSystemSharedDTOJobSchema)
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2JobsJobID: t.procedure
    .input(
      v.object({
        jobID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        isIncludeDeleted: v.optional(v.boolean()),
      }),
    )
    .output(BuildSystemSharedDTOJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2JobsJobID: t.procedure
    .input(
      v.object({
        jobID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2JobsJobID: t.procedure
    .input(
      v.object({
        jobID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Steps: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          includeDeleted: v.boolean(),
        }),
      ),
    )
    .output(APIPagedResponseBuildSystemSharedDTOStepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Steps: t.procedure
    .input(BuildSystemSharedDTOStepSchema)
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2StepsStepID: t.procedure
    .input(
      v.object({
        stepID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        isIncludeDeleted: v.optional(v.boolean()),
      }),
    )
    .output(BuildSystemSharedDTOStepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2StepsStepID: t.procedure
    .input(
      v.object({
        stepID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
