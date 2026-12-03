import { initTRPC, TRPCError } from '@trpc/server'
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AftermarketServicesEnginesSerialNumberIQACodes: t.procedure
    .input(z.object({ serialNumber: z.string(), EDTInstanceId: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AftermarketServicesEnginesSerialNumberIQACodes: t.procedure
    .input(
      z.object({ serialNumber: z.string(), EDTInstanceId: z.string(), body: z.array(z.string()) }),
    )
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AftermarketServicesEnginesSerialNumberProductionData: t.procedure
    .input(z.object({ serialNumber: z.string(), EDTInstanceId: z.string() }))
    .output(z.array(AGCOPowerServicesModelsProductionDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AftermarketServicesHello: t.procedure.output(z.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2AftermarketServicesUserStatuses: t.procedure
    .input(z.object({ voucherCode: z.string(), dealerCode: z.string() }))
    .output(AGCOPowerServicesModelsUserStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AftermarketServicesUserStatuses: t.procedure
    .input(AGCOPowerServicesModelsUserStatusSchema)
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AuthenticatedUsersUserIDTokens: t.procedure
    .input(
      z.object({
        UserID: z.int32(),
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
      z.object({
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        userID: z.int32().exactOptional(),
        definitionID: z.string().exactOptional(),
      }),
    )
    .output(APIIPagedResponseAuthorizationCodesSharedModelsCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthorizationCategories: t.procedure
    .input(AuthorizationCodesSharedModelsCategorySchema)
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCategoriesUsers: t.procedure
    .input(
      z.object({
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        userIDs: z.string().exactOptional(),
        categoryIDs: z.string().exactOptional(),
        includeCategories: z.boolean().exactOptional(),
        includeUsers: z.boolean().exactOptional(),
        userSearch: z.string().exactOptional(),
      }),
    )
    .output(APIIPagedResponseAuthorizationCodesSharedModelsCategoryUserReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AuthorizationCategoriesId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AuthorizationCategoriesId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthorizationCategoriesIdUsersUserID: t.procedure
    .input(z.object({ id: z.string(), userID: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AuthorizationCategoriesIdUsersUserID: t.procedure
    .input(z.object({ id: z.string(), userID: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCodeDefinitions: t.procedure
    .input(
      z.object({
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        name: z.string().exactOptional(),
        createdByUserID: z.int32().exactOptional(),
        deletedByUserID: z.int32().exactOptional(),
        includeDeleted: z.boolean().exactOptional(),
        categoryID: z.string().exactOptional(),
      }),
    )
    .output(APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthorizationCodeDefinitions: t.procedure
    .input(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema)
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryID: t.procedure
    .input(z.object({ ID: z.string(), categoryID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryID: t.procedure
    .input(z.object({ ID: z.string(), categoryID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCodeDefinitionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AuthorizationCodesSharedModelsAuthorizationCodeDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AuthorizationCodeDefinitionsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AuthorizationCodeDefinitionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCodes: t.procedure
    .input(
      z.object({
        code: z.string().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        definitionID: z.string().exactOptional(),
        createdByUserID: z.int32().exactOptional(),
        deletedByUserID: z.int32().exactOptional(),
        includeDeleted: z.boolean().exactOptional(),
      }),
    )
    .output(APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthorizationCodes: t.procedure
    .input(AuthorizationCodesSharedModelsAuthorizationCodeSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCodesId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(AuthorizationCodesSharedModelsAuthorizationCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AuthorizationCodesId: t.procedure
    .input(
      z.object({
        id: z.int32(),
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
            description:
              'The id of the definition for this authorization code. May not be updated.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AuthorizationCodesId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2AuthorizationCodesIdContactInformation: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(AuthorizationCodesSharedModelsAuthorizationContactInformationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationCodesIdValidate: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(AuthorizationCodesSharedModelsCodeValidationModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorizationContactInformation: t.procedure
    .input(
      z.object({
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        authorizationCode: z.string().exactOptional(),
        afterDate: z.iso.datetime({ offset: true }).exactOptional(),
        beforeDate: z.iso.datetime({ offset: true }).exactOptional(),
        dealerCode: z.string().exactOptional(),
      }),
    )
    .output(APIIPagedResponseAuthorizationCodesSharedModelsAuthorizationContactInformationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuthorizationContactInformation: t.procedure
    .input(AuthorizationCodesSharedModelsAuthorizationContactInformationSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Brands: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Bundles: t.procedure
    .input(
      z.object({
        UpdateGroupID: z.string().exactOptional(),
        Active: z.boolean().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        BundleNumber: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Bundles: t.procedure
    .input(UpdateSystemModelsBundleSchema)
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BundlesID: t.procedure
    .input(z.object({ ID: z.string() }))
    .output(UpdateSystemModelsBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2BundlesID: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2BundlesID: t.procedure.input(z.object({ ID: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Clients: t.procedure
    .input(
      z.object({
        Tag: z.string().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ClientsClientIDCachedFiles: t.procedure
    .input(z.object({ ClientID: z.string(), Expired: z.boolean() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ClientsClientIDPackageReports: t.procedure
    .input(z.object({ ClientID: z.string() }))
    .output(z.array(UpdateSystemModelsPackageReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ClientsClientIDPackageReports: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ClientsClientIDPackageReportsBatch: t.procedure
    .input(z.object({ ClientID: z.string(), body: z.array(UpdateSystemModelsPackageReportSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ClientsID: t.procedure
    .input(z.object({ ID: z.string() }))
    .output(UpdateSystemModelsClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ClientsID: t.procedure
    .input(
      z.object({
        ID: z.string(),
        ClientID: z
          .string()
          .meta({ description: 'Read Only. The id of the client' })
          .exactOptional(),
        LastCheckin: z.iso
          .datetime({ offset: true })
          .meta({
            description: "Read Only. The time of the client's last checkin with the server.",
          })
          .exactOptional(),
        Tag: z
          .string()
          .meta({ description: 'A description of the client that can be used for easy reference' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ClientsIDAvailableUpdateGroupSubscriptions: t.procedure
    .input(
      z.object({
        ID: z.string(),
        UpdateGroupID: z.string().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsAvailableUpdateGroupSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ClientsIDUpdateGroupSubscriptions: t.procedure
    .input(
      z.object({
        ID: z.string(),
        UpdateGroupID: z.string().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentDefinitionAttributesBatch: t.procedure
    .input(z.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentDefinitionAttributesContentDefinitionAttributeID: t.procedure
    .input(
      z.object({
        contentDefinitionAttributeID: z.int32(),
        ContentDefinitionID: z
          .int32()
          .meta({
            description: 'The ID of the content definition to which this attribute belongs.',
          })
          .exactOptional(),
        ID: z.int32().meta({ description: 'The ID of this attribute.' }).exactOptional(),
        Name: z
          .string()
          .regex(/[a-zA-Z0-9]+/)
          .meta({ description: 'The name of this Attribute.' }),
        Value: z.string().meta({ description: 'The value of this Attribute' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ContentDefinitionAttributesContentDefinitionAttributeID: t.procedure
    .input(z.object({ contentDefinitionAttributeID: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentDefinitions: t.procedure
    .input(
      z.object({
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        userID: z.int32().exactOptional(),
        includeAttributes: z.string().exactOptional(),
        name: z.string().exactOptional(),
        typeID: z.int32().exactOptional(),
        packageTypeID: z.string().exactOptional(),
      }),
    )
    .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentDefinitions: t.procedure
    .input(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentDefinitionsContentDefinitionID: t.procedure
    .input(
      z.object({ contentDefinitionID: z.int32(), includeAttributes: z.string().exactOptional() }),
    )
    .output(ContentSubmissionSharedBusinessEntitiesContentDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentDefinitionsContentDefinitionID: t.procedure
    .input(
      z.object({
        contentDefinitionID: z.int32(),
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
            description:
              'The name of this content. Name must be valid for Attribute on PackageType.',
          })
          .exactOptional(),
        PackageTypeID: z
          .string()
          .meta({ description: 'Read Only. The ID of the package type used for this content.' })
          .exactOptional(),
        TypeID: z.int32().meta({ description: 'The type of content.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ContentDefinitionsContentDefinitionID: t.procedure
    .input(z.object({ contentDefinitionID: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentDefinitionsContentDefinitionIDAttributes: t.procedure
    .input(
      z.object({
        contentDefinitionID: z.int32(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentDefinitionsContentDefinitionIDAttributes: t.procedure
    .input(
      z.object({
        contentDefinitionID: z.int32(),
        ContentDefinitionID: z
          .int32()
          .meta({
            description: 'The ID of the content definition to which this attribute belongs.',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentDefinitionsContentDefinitionIDAttributesBatch: t.procedure
    .input(
      z.object({
        contentDefinitionID: z.int32(),
        body: z.array(ContentSubmissionSharedBusinessEntitiesContentDefinitionAttributeSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentReleases: t.procedure
    .input(
      z.object({
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        deleted: z.boolean().exactOptional(),
        releaseID: z.int32().exactOptional(),
        userId: z.int32().exactOptional(),
        contentDefinitionID: z.int32().exactOptional(),
        version: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentReleases: t.procedure
    .input(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentReleasesContentReleaseId: t.procedure
    .input(z.object({ ContentReleaseId: z.int32() }))
    .output(ContentSubmissionSharedBusinessEntitiesContentReleaseVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentReleasesContentReleaseId: t.procedure
    .input(
      z.object({
        ContentReleaseId: z.int32(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ContentReleasesContentReleaseId: t.procedure
    .input(z.object({ ContentReleaseId: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentSubmissionAttributesBatch: t.procedure
    .input(z.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentSubmissionAttributesContentSubmissionAttributeID: t.procedure
    .input(
      z.object({
        contentSubmissionAttributeID: z.int32(),
        ContentSubmissionID: z
          .int32()
          .meta({
            description: 'The ID of the content submission to which this attribute belongs.',
          })
          .exactOptional(),
        ID: z.int32().meta({ description: 'The ID of this attribute.' }).exactOptional(),
        Name: z
          .string()
          .regex(/[a-zA-Z0-9]+/)
          .meta({ description: 'The name of this Attribute.' }),
        Value: z.string().meta({ description: 'The value of this Attribute' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ContentSubmissionAttributesContentSubmissionAttributeID: t.procedure
    .input(z.object({ contentSubmissionAttributeID: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentSubmissionTypes: t.procedure
    .input(z.object({ enabled: z.boolean().exactOptional() }))
    .output(z.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentSubmissionTypes: t.procedure
    .input(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentSubmissionTypesId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ContentSubmissionSharedBusinessEntitiesContentSubmissionTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentSubmissionTypesId: t.procedure
    .input(
      z.object({
        id: z.int32(),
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
        ID: z
          .int32()
          .meta({ description: 'The ID of the Content Submission Type' })
          .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ContentSubmissionTypesId: t.procedure
    .input(z.object({ id: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentSubmissions: t.procedure
    .input(
      z.object({
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        userID: z.int32().exactOptional(),
        contentDefinitionID: z.int32().exactOptional(),
        includeAttributes: z.string().exactOptional(),
        releaseID: z.int32().exactOptional(),
        typeID: z.int32().exactOptional(),
        version: z.int32().exactOptional(),
        includeDefinition: z.boolean().exactOptional(),
      }),
    )
    .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentSubmissions: t.procedure
    .input(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentSubmissionsContentSubmissionID: t.procedure
    .input(
      z.object({ contentSubmissionID: z.int32(), includeAttributes: z.string().exactOptional() }),
    )
    .output(ContentSubmissionSharedBusinessEntitiesContentSubmissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ContentSubmissionsContentSubmissionID: t.procedure
    .input(
      z.object({
        contentSubmissionID: z.int32(),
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
          .meta({
            description: 'Read Only. The UTC date and time the content submission was made.',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ContentSubmissionsContentSubmissionID: t.procedure
    .input(z.object({ contentSubmissionID: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentSubmissionsContentSubmissionIDAttributes: t.procedure
    .input(
      z.object({
        contentSubmissionID: z.int32(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentSubmissionsContentSubmissionIDAttributes: t.procedure
    .input(
      z.object({
        contentSubmissionID: z.int32(),
        ContentSubmissionID: z
          .int32()
          .meta({
            description: 'The ID of the content submission to which this attribute belongs.',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ContentSubmissionsContentSubmissionIDAttributesBatch: t.procedure
    .input(
      z.object({
        contentSubmissionID: z.int32(),
        body: z.array(ContentSubmissionSharedBusinessEntitiesContentSubmissionAttributeSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContentSubmissionsContentSubmissionIDStatus: t.procedure
    .input(
      z.object({
        contentSubmissionID: z.int32(),
        includeActivityRunDetails: z.boolean().exactOptional(),
      }),
    )
    .output(BuildSystemSharedInterfacesIJobRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DealerByCountry: t.procedure
    .input(z.object({ limit: z.int32().exactOptional(), offset: z.int32().exactOptional() }))
    .output(APIPagedResponseDealerDBModelsDealersPerCountrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Dealers: t.procedure
    .input(
      z.object({
        Brand: z.string().exactOptional(),
        ShippingCountry: z.string().exactOptional(),
        DealerName: z.string().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseDealerDBModelsDealerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DealersDealerCode: t.procedure
    .input(z.object({ DealerCode: z.string() }))
    .output(DealerDBModelsDealerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Files: t.procedure
    .input(
      z.object({
        includeDeleted: z.boolean().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsFileDownloadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Files: t.procedure
    .input(GlobalResourcesSharedModelsFileDownloadSchema)
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FilesID: t.procedure
    .input(z.object({ ID: z.string() }))
    .output(GlobalResourcesSharedModelsFileDownloadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2FilesID: t.procedure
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
          .meta({
            description: "Indicates the state of this file. Must be 'Created' when created.",
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2FilesID: t.procedure.input(z.object({ ID: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2FilesIDFileContents: t.procedure
    .input(z.object({ ID: z.string() }))
    .output(SystemObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2FilesIDFileContents: t.procedure
    .input(z.object({ ID: z.string() }))
    .output(SystemObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GlobalImageCategories: t.procedure
    .input(z.object({ limit: z.int32().exactOptional(), offset: z.int32().exactOptional() }))
    .output(APIIPagedResponseGlobalResourcesSharedModelsGlobalImageCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2GlobalImageCategories: t.procedure
    .input(GlobalResourcesSharedModelsGlobalImageCategorySchema)
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GlobalImageCategoriesID: t.procedure
    .input(z.object({ ID: z.string() }))
    .output(GlobalResourcesSharedModelsGlobalImageCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GlobalImages: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        categoryId: z.string().exactOptional(),
        publisher: z.string().exactOptional(),
        includeDeleted: z.boolean().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsGlobalImageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2GlobalImages: t.procedure
    .input(
      z.object({
        overridePublisherOrDate: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GlobalImagesID: t.procedure
    .input(z.object({ ID: z.string() }))
    .output(GlobalResourcesSharedModelsGlobalImageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2GlobalImagesID: t.procedure
    .input(
      z.object({
        ID: z.string(),
        overridePublisherOrDate: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2GlobalImagesID: t.procedure.input(z.object({ ID: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2GlobalImagesIDImageContents: t.procedure
    .input(z.object({ ID: z.string(), isFullImage: z.boolean().exactOptional() }))
    .output(SystemObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2GlobalImagesIDImageContents: t.procedure
    .input(z.object({ ID: z.string(), isFullImage: z.boolean().exactOptional() }))
    .output(SystemObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Languages: t.procedure
    .input(
      z.object({
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        includeDeleted: z.boolean().exactOptional(),
      }),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsLanguageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Languages: t.procedure
    .input(GlobalResourcesSharedModelsLanguageSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LanguagesLocaleID: t.procedure
    .input(z.object({ LocaleID: z.int32() }))
    .output(GlobalResourcesSharedModelsLanguageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2LanguagesLocaleID: t.procedure
    .input(
      z.object({
        LocaleID: z.int32(),
        Description: z
          .string()
          .meta({
            description: 'The description of the language (e.g. “English – United States”).',
          }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2LanguagesLocaleID: t.procedure
    .input(z.object({ LocaleID: z.int32() }))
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
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2LicenseActivationsID: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2LicenseActivationsIDConfirm: t.procedure
    .input(
      z.object({
        ID: z.string(),
        LicenseVersion: z.string().meta({ description: 'The license version to confirm' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Licenses: t.procedure
    .input(
      z.object({
        VoucherCode: z.string().exactOptional(),
        DealerCode: z.string().exactOptional(),
        Status: z.enum(['Active', 'Inactive', 'All']).exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseDealerDBModelsLicenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LicensesID: t.procedure
    .input(z.object({ ID: z.string() }))
    .output(DealerDBModelsLicenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Logs: t.procedure
    .input(z.object({ limit: z.int32().exactOptional(), offset: z.int32().exactOptional() }))
    .output(APIPagedResponseAPIModelsLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Logs: t.procedure
    .input(z.object({ Message: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LogsID: t.procedure
    .input(z.object({ ID: z.string() }))
    .output(APIModelsLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Notifications: t.procedure.input(APIModelsNotificationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2PackageTypes: t.procedure
    .input(
      z.object({
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        userID: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsPackageTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PackageTypes: t.procedure
    .input(UpdateSystemModelsPackageTypeSchema)
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PackageTypesID: t.procedure
    .input(z.object({ ID: z.string() }))
    .output(UpdateSystemModelsPackageTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2PackageTypesID: t.procedure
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
            description:
              'Optional. The StringID used to localize the description of the PackageType',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PackageTypesID: t.procedure.input(z.object({ ID: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2PackageTypesIdUsersUserID: t.procedure
    .input(z.object({ id: z.string(), userID: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PackageTypesIdUsersUserID: t.procedure
    .input(z.object({ id: z.string(), userID: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PackageTypetoBundles: t.procedure
    .input(
      z.object({
        BundleID: z.string().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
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
    .input(z.object({ BundleID: z.string(), PackageTypeID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Packages: t.procedure
    .input(
      z.object({
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        PackageTypeID: z.string().exactOptional(),
        Version: z.int32().exactOptional(),
        Released: z.boolean().exactOptional(),
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsPackageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Packages: t.procedure
    .input(UpdateSystemModelsPackageSchema)
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PackagesID: t.procedure
    .input(z.object({ ID: z.string() }))
    .output(UpdateSystemModelsPackageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2PackagesID: t.procedure
    .input(
      z.object({
        ID: z.string(),
        Autorun: z
          .boolean()
          .meta({
            description:
              'Value is true if package should run automatically. Default value is false.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PackagesID: t.procedure.input(z.object({ ID: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Permissions: t.procedure
    .input(
      z.object({
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(APIPagedResponseAPIModelsPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Permissions: t.procedure
    .input(APIModelsPermissionSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PermissionsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(APIModelsPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2PermissionsId: t.procedure
    .input(
      z.object({
        id: z.int32(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PermissionsId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2PriorityPackages: t.procedure
    .input(
      z.object({
        ClientID: z.string().exactOptional(),
        Status: z.enum(['Active', 'Completed', 'All']).exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsPriorityPackageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PriorityPackages: t.procedure
    .input(UpdateSystemModelsPriorityPackageSchema)
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PriorityPackagesID: t.procedure
    .input(z.object({ ID: z.string() }))
    .output(UpdateSystemModelsPriorityPackageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PriorityPackagesID: t.procedure.input(z.object({ ID: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Releases: t.procedure
    .input(
      z.object({
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        visible: z.boolean().exactOptional(),
        bundleID: z.string().exactOptional(),
      }),
    )
    .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesReleaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Releases: t.procedure
    .input(ContentSubmissionSharedBusinessEntitiesReleaseSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReleasesReleaseId: t.procedure
    .input(z.object({ ReleaseId: z.int32() }))
    .output(ContentSubmissionSharedBusinessEntitiesReleaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ReleasesReleaseIdBundleBundleId: t.procedure
    .input(z.object({ ReleaseId: z.int32(), BundleId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ReleasesReleaseIdBundleBundleId: t.procedure
    .input(z.object({ ReleaseId: z.int32(), BundleId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ReleasesReleaseId: t.procedure
    .input(
      z.object({
        releaseId: z.int32(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingBundleStatusSummary: t.procedure
    .input(
      z.object({
        BundleID: z.string(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsPackageStatusSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingBundlesInUpdateGroup: t.procedure
    .input(
      z.object({
        ID: z.string(),
        IncludeInactive: z.boolean(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingClientInfo: t.procedure
    .input(z.object({ ClientID: z.string() }))
    .output(UpdateSystemModelsClientInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingCurrentPackagesInUpdateGroup: t.procedure
    .input(
      z.object({
        ID: z.string(),
        SubscriptionTypeFilter: z.enum(['RequiredOnly', 'Default', 'All']).exactOptional(),
      }),
    )
    .output(z.array(UpdateSystemModelsPackageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingGetClient: t.procedure
    .input(z.object({ ID: z.string() }))
    .output(UpdateSystemModelsClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingGetSubscriptions: t.procedure
    .input(
      z.object({
        ClientID: z.string().exactOptional(),
        UpdateGroupID: z.string().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingPackageStatusSummary: t.procedure
    .input(z.object({ PackageID: z.string() }))
    .output(UpdateSystemModelsPackageStatusSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingRegisteredClients: t.procedure
    .input(
      z.object({
        UpdateGroupID: z.string().exactOptional(),
        ClientID: z.string().exactOptional(),
        Tag: z.string().exactOptional(),
        ReportResult: z.string().exactOptional(),
        ReportResultIsValid: z.boolean().exactOptional(),
        ReportValue: z.string().exactOptional(),
        LastCheckInBefore: z.iso.datetime({ offset: true }).exactOptional(),
        LastCheckInAfter: z.iso.datetime({ offset: true }).exactOptional(),
        OrderBy: z.string().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(
      APIPagedResponseUpdateSystemModelsClientStatusUpdateSystemModelsPagedClientStatusMetadataSchema,
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingUpdateGroups: t.procedure
    .input(z.object({ limit: z.int32().exactOptional(), offset: z.int32().exactOptional() }))
    .output(APIPagedResponseUpdateSystemModelsUpdateGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ReportingUpdateMetrics: t.procedure
    .input(z.object({ UpdateGroupID: z.string(), bundleNumber: z.int32().exactOptional() }))
    .output(UpdateSystemModelsUpdateMetricsDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Roles: t.procedure
    .input(
      z.object({
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        name: z.string().exactOptional(),
        permissionID: z.int32().exactOptional(),
        permissionName: z.string().exactOptional(),
      }),
    )
    .output(APIPagedResponseAPIModelsRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Roles: t.procedure
    .input(APIModelsRoleSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RolesId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(APIModelsRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RolesId: t.procedure
    .input(
      z.object({
        id: z.int32(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2RolesId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2RolesIdPermissions: t.procedure
    .input(
      z.object({
        id: z.int32(),
        name: z.string().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseAPIModelsPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RolesIdPermissions: t.procedure
    .input(z.object({ id: z.int32(), body: z.array(APIModelsRolePermissionChangeSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RolesIdUsers: t.procedure
    .input(
      z.object({
        id: z.int32(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseAPIModelsUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RolesIdUsers: t.procedure
    .input(z.object({ id: z.int32(), body: z.array(APIModelsRoleUserChangeSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2StringDefinitions: t.procedure
    .input(
      z.object({
        limit: z.int32().exactOptional(),
        modifiedAfterTimestamp: z.string().exactOptional(),
        includeTranslations: z.boolean().exactOptional(),
        stringText: z.string().exactOptional(),
        descriptionText: z.string().exactOptional(),
        useFullText: z.boolean().exactOptional(),
        includeDeletedLanguages: z.boolean().exactOptional(),
        languageIds: z.string().exactOptional(),
        stringIds: z.string().exactOptional(),
        matchingTranslationsOnly: z.boolean().exactOptional(),
      }),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsStringDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2StringDefinitionsBatch: t.procedure
    .input(z.array(GlobalResourcesSharedModelsStringDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2StringDefinitionsBatch: t.procedure
    .input(z.array(GlobalResourcesSharedModelsStringDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2StringDefinitionsID: t.procedure
    .input(
      z.object({
        ID: z.string(),
        includeTranslations: z.boolean().exactOptional(),
        includeDeletedLanguages: z.boolean().exactOptional(),
        languageIds: z.string().exactOptional(),
      }),
    )
    .output(GlobalResourcesSharedModelsStringDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2StringTranslations: t.procedure
    .input(
      z.object({
        limit: z.int32().exactOptional(),
        modifiedAfterTimestamp: z.string().exactOptional(),
      }),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsStringTranslationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2StringTranslationsBatch: t.procedure
    .input(z.array(GlobalResourcesSharedModelsStringTranslationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2StringTranslationsStringIdLanguageId: t.procedure
    .input(z.object({ stringId: z.string(), languageId: z.int32() }))
    .output(GlobalResourcesSharedModelsStringTranslationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2StringTranslationsStringIdLanguageId: t.procedure
    .input(
      z.object({
        stringId: z.string(),
        languageId: z.int32(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationKeys: t.procedure
    .input(
      z.object({
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        keyNames: z.string().exactOptional(),
      }),
    )
    .output(APIIPagedResponseOASSupportSharedModelsTranslationKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TranslationKeys: t.procedure
    .input(OASSupportSharedModelsTranslationKeySchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationKeysID: t.procedure
    .input(z.object({ ID: z.int32() }))
    .output(OASSupportSharedModelsTranslationKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationKeysID: t.procedure
    .input(
      z.object({
        ID: z.int32(),
        KeyName: z
          .string()
          .meta({ description: 'The key name of the item. One example is tkODX_HWIKM14R01' }),
        StringID: z.string().meta({ description: 'Foreign key to StringDefinitionID' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationRequests: t.procedure
    .input(z.object({ limit: z.int32().exactOptional(), offset: z.int32().exactOptional() }))
    .output(APIIPagedResponseGlobalResourcesSharedModelsTranslationRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TranslationRequests: t.procedure
    .input(GlobalResourcesSharedModelsTranslationRequestSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationRequestsId: t.procedure
    .input(z.object({ Id: z.int32() }))
    .output(GlobalResourcesSharedModelsTranslationRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationRequestsId: t.procedure
    .input(
      z.object({
        Id: z.int32(),
        doResendRequest: z.boolean().exactOptional(),
        ApprovalUserId: z
          .int32()
          .meta({
            description: 'The ID of the user from which approval for the request is required',
          })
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
          .meta({
            description: 'Locale IDs to which these strings are requested to be translated',
          }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationRequestsIdStrings: t.procedure
    .input(z.object({ Id: z.int32(), body: z.array(z.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationSetAttributesBatch: t.procedure
    .input(z.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationSetAttributesID: t.procedure
    .input(
      z.object({
        ID: z.int32(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TranslationSetAttributesID: t.procedure
    .input(z.object({ ID: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationSets: t.procedure
    .input(
      z.object({
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        translationRequestID: z.int32().exactOptional(),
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
        languageId: z.int32().exactOptional(),
        includeAttributes: z.string().exactOptional(),
      }),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationSetsID: t.procedure
    .input(z.object({ ID: z.int32(), includeAttributes: z.string().exactOptional() }))
    .output(GlobalResourcesSharedModelsTranslationSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationSetsID: t.procedure
    .input(
      z.object({
        ID: z.int32(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationSetsIDAttributes: t.procedure
    .input(
      z.object({
        ID: z.int32(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsTranslationSetAttributeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TranslationSetsIDAttributes: t.procedure
    .input(
      z.object({
        ID: z.int32(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TranslationSetsIDAttributesBatch: t.procedure
    .input(
      z.object({
        ID: z.int32(),
        body: z.array(GlobalResourcesSharedModelsTranslationSetAttributeSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationSetsIDSourceStrings: t.procedure
    .input(
      z.object({
        ID: z.int32(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsTranslationSetSourceStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationSetsIDStatistics: t.procedure
    .input(z.object({ ID: z.int32() }))
    .output(GlobalResourcesSharedModelsTranslationSetStatisticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TranslationSetsIDStrings: t.procedure
    .input(
      z.object({
        ID: z.int32(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(APIIPagedResponseGlobalResourcesSharedModelsTranslationSetStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TranslationSetsIDStrings: t.procedure
    .input(
      z.object({
        ID: z.int32(),
        body: z.array(GlobalResourcesSharedModelsTranslationSetStringSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroupClientRelationships: t.procedure
    .input(
      z.object({
        ClientID: z.string().exactOptional(),
        UpdateGroupID: z.string().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        Active: z.boolean().exactOptional(),
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsUpdateGroupClientRelationshipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UpdateGroupClientRelationships: t.procedure
    .input(z.object({ ClientID: z.string(), UpdateGroupID: z.string(), Active: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UpdateGroupClientRelationships: t.procedure
    .input(UpdateSystemModelsUpdateGroupClientRelationshipSchema)
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroupClientRelationshipsRelationshipID: t.procedure
    .input(z.object({ RelationshipID: z.string() }))
    .output(UpdateSystemModelsUpdateGroupClientRelationshipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UpdateGroupClientRelationshipsRelationshipID: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroupSubscriptions: t.procedure
    .input(
      z.object({
        UpdateGroupID: z.string().exactOptional(),
        PackageTypeID: z.string().exactOptional(),
        ClientID: z.string().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsUpdateGroupSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UpdateGroupSubscriptions: t.procedure
    .input(UpdateSystemModelsUpdateGroupSubscriptionSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UpdateGroupSubscriptionsBatch: t.procedure
    .input(z.array(UpdateSystemModelsUpdateGroupSubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UpdateGroupSubscriptionsBatch: t.procedure
    .input(z.array(UpdateSystemModelsUpdateGroupSubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID: t.procedure
    .input(z.object({ UpdateGroupSubscriptionID: z.int32() }))
    .output(UpdateSystemModelsUpdateGroupSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID: t.procedure
    .input(
      z.object({
        UpdateGroupSubscriptionID: z.int32(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID: t.procedure
    .input(z.object({ UpdateGroupSubscriptionID: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroups: t.procedure
    .input(
      z.object({
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        userID: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsUpdateGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UpdateGroups: t.procedure
    .input(UpdateSystemModelsUpdateGroupSchema)
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateGroupsID: t.procedure
    .input(z.object({ ID: z.string() }))
    .output(UpdateSystemModelsUpdateGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UpdateGroupsID: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UpdateGroupsID: t.procedure.input(z.object({ ID: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2UpdateGroupsIDBundles: t.procedure
    .input(
      z.object({
        ID: z.string(),
        IncludeInactive: z.boolean(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseUpdateSystemModelsBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UpdateGroupsIdUsersUserID: t.procedure
    .input(z.object({ id: z.string(), userID: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UpdateGroupsIdUsersUserID: t.procedure
    .input(z.object({ id: z.string(), userID: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UpdateSystem: t.procedure
    .input(
      z.object({
        ClientID: z.string(),
        Preview: z.boolean(),
        RunAllInventories: z.boolean().exactOptional(),
      }),
    )
    .output(UpdateSystemModelsCheckinResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserContentDefinitions: t.procedure
    .input(
      z.object({
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        userID: z.int32().exactOptional(),
        contentDefinitionID: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UserContentDefinitions: t.procedure
    .input(ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserContentDefinitionsUserContentDefinitionID: t.procedure
    .input(z.object({ userContentDefinitionID: z.int32() }))
    .output(ContentSubmissionSharedBusinessEntitiesUserContentDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UserContentDefinitionsUserContentDefinitionID: t.procedure
    .input(z.object({ userContentDefinitionID: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Users: t.procedure
    .input(
      z.object({
        username: z.string().exactOptional(),
        email: z.string().exactOptional(),
        name: z.string().exactOptional(),
        hasRole: z.string().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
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
      z.object({
        Permission: z.string().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseAPIModelsUserEffectivePermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersCurrentRoles: t.procedure
    .input(
      z.object({
        Role: z.string().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseAPIModelsRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(APIModelsUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersId: t.procedure
    .input(
      z.object({
        id: z.int32(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2UsersIdPermissions: t.procedure
    .input(
      z.object({
        id: z.int32(),
        Permission: z.string().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseAPIModelsUserEffectivePermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersIdRoles: t.procedure
    .input(
      z.object({
        id: z.int32(),
        Role: z.string().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseAPIModelsRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersIdRoles: t.procedure
    .input(z.object({ id: z.int32(), body: z.array(APIModelsUserRoleChangeSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2VoucherHistory: t.procedure
    .input(
      z.object({
        VoucherCode: z.string().exactOptional(),
        ChangedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        ChangedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseDealerDBModelsVoucherHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Vouchers: t.procedure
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
        Punched: z.boolean().exactOptional(),
        ExpirationAfter: z.iso.datetime({ offset: true }).exactOptional(),
        ExpirationBefore: z.iso.datetime({ offset: true }).exactOptional(),
        Deleted: z.enum(['NotDeleted', 'Deleted', 'All']).exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseDealerDBModelsVoucherSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Vouchers: t.procedure
    .input(DealerDBModelsVoucherSchema)
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2VouchersVoucherCode: t.procedure
    .input(
      z.object({
        VoucherCode: z.string(),
        Deleted: z.enum(['NotDeleted', 'Deleted', 'All']).exactOptional(),
      }),
    )
    .output(DealerDBModelsVoucherSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2VouchersVoucherCode: t.procedure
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
        LicenseTo: z
          .string()
          .meta({ description: 'Required for Internal Vouchers' })
          .exactOptional(),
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
          .meta({
            description: 'Required for Internal Vouchers. Not supported for other Vouchers.',
          })
          .exactOptional(),
        Type: z
          .enum(['Commercial', 'Internal', 'Temporary', 'RightToRepair'])
          .meta({ description: 'The type of voucher. Commercial is the default if not specified.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2VouchersVoucherCode: t.procedure
    .input(z.object({ VoucherCode: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2VouchersVoucherCodeVoucherHistory: t.procedure
    .input(
      z.object({
        VoucherCode: z.string(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(APIPagedResponseDealerDBModelsVoucherHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Activities: t.procedure
    .input(
      z.object({
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        isIncludeDeleted: z.boolean().exactOptional(),
      }),
    )
    .output(APIPagedResponseBuildSystemSharedDTOActivitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Activities: t.procedure
    .input(BuildSystemSharedDTOActivitySchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ActivitiesActivityID: t.procedure
    .input(z.object({ activityID: z.int32(), isIncludeDeleted: z.boolean().exactOptional() }))
    .output(BuildSystemSharedDTOActivitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ActivitiesActivityID: t.procedure
    .input(
      z.object({
        activityID: z.int32(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ActivitiesActivityID: t.procedure
    .input(z.object({ activityID: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ActivityRuns: t.procedure
    .input(
      z.object({
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        status: z.enum(['Ready', 'InProgress', 'Succeeded', 'Cancelled', 'Failed']).exactOptional(),
      }),
    )
    .output(APIPagedResponseBuildSystemSharedDTOActivityRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ActivityRunsActivityRunID: t.procedure
    .input(z.object({ activityRunID: z.int32() }))
    .output(BuildSystemSharedDTOActivityRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ActivityRunsActivityRunID: t.procedure
    .input(
      z.object({
        activityRunID: z.int32(),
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
            description:
              'Read Only. The ID of the JobRun under which this ActivityRun is executing',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ActivityRunsActivityRunIDStatus: t.procedure
    .input(z.object({ activityRunID: z.int32() }))
    .output(BuildSystemSharedDTOActivityRunStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ActivityRunsActivityRunIDStatus: t.procedure
    .input(
      z.object({
        activityRunID: z.int32(),
        CurrentStep: z
          .int32()
          .meta({
            description: 'The activity step currently executing, indicated by numeric order',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Agents: t.procedure
    .input(z.object({ limit: z.int32().exactOptional(), offset: z.int32().exactOptional() }))
    .output(APIPagedResponseBuildSystemSharedDTOAgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Agents: t.procedure
    .input(BuildSystemSharedDTOAgentSchema)
    .output(z.int32())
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
    .input(z.object({ agentID: z.int32() }))
    .output(BuildSystemSharedDTOAgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AgentsAgentID: t.procedure
    .input(
      z.object({
        agentID: z.int32(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AgentsAgentID: t.procedure.input(z.object({ agentID: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2AgentsAgentIDActivityRun: t.procedure
    .input(z.object({ agentID: z.int32() }))
    .output(BuildSystemSharedDTOActivityRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AgentsAgentIDActivityRun: t.procedure
    .input(
      z.object({
        agentID: z.int32(),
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
            description:
              'Read Only. The ID of the JobRun under which this ActivityRun is executing',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AgentsAgentIDStatus: t.procedure
    .input(
      z.object({
        agentID: z.int32(),
        LastStatusUpdate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'ReadOnly. The UTC date and time of the last status update' })
          .exactOptional(),
        Online: z.boolean().meta({ description: 'Indicates if the agent is online' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2JobRuns: t.procedure
    .input(
      z.object({
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        includeActivityRunDetails: z.boolean().exactOptional(),
      }),
    )
    .output(APIPagedResponseBuildSystemSharedDTOJobRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2JobRuns: t.procedure
    .input(BuildSystemSharedDTOJobRunSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2JobRunsJobRunID: t.procedure
    .input(
      z.object({ jobRunID: z.int32(), includeActivityRunDetails: z.boolean().exactOptional() }),
    )
    .output(BuildSystemSharedDTOJobRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2JobRunsJobRunID: t.procedure
    .input(
      z.object({
        jobRunID: z.int32(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2JobRunsJobRunID: t.procedure.input(z.object({ jobRunID: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Jobs: t.procedure
    .input(
      z.object({
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        isIncludeDeleted: z.boolean().exactOptional(),
      }),
    )
    .output(APIPagedResponseBuildSystemSharedDTOJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Jobs: t.procedure
    .input(BuildSystemSharedDTOJobSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2JobsJobID: t.procedure
    .input(z.object({ jobID: z.int32(), isIncludeDeleted: z.boolean().exactOptional() }))
    .output(BuildSystemSharedDTOJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2JobsJobID: t.procedure
    .input(
      z.object({
        jobID: z.int32(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2JobsJobID: t.procedure.input(z.object({ jobID: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Steps: t.procedure
    .input(
      z.object({
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        includeDeleted: z.boolean().exactOptional(),
      }),
    )
    .output(APIPagedResponseBuildSystemSharedDTOStepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Steps: t.procedure
    .input(BuildSystemSharedDTOStepSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2StepsStepID: t.procedure
    .input(z.object({ stepID: z.int32(), isIncludeDeleted: z.boolean().exactOptional() }))
    .output(BuildSystemSharedDTOStepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2StepsStepID: t.procedure
    .input(
      z.object({
        stepID: z.int32(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
