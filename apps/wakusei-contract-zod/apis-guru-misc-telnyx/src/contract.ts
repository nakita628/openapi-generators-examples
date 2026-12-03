import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ActivationStatusSchema,
  ActiveSchema,
  AddressCreateSchema,
  AddressSchema,
  AnchorsiteOverrideSchema,
  ApplicationNameSchema,
  AuthenticationProviderCreateSchema,
  AuthenticationProviderSchema,
  AvailablePhoneNumberBlockSchema,
  AvailablePhoneNumberSchema,
  AvailablePhoneNumbersMetadataSchema,
  BillingGroupSchema,
  BulkCredentialRequestSchema,
  CallControlApplicationInboundSchema,
  CallControlApplicationOutboundSchema,
  CallControlApplicationSchema,
  CallControlCommandResultSchema,
  CallEventSchema,
  CallForwardingSchema,
  CallRecordingSchema,
  CallRequestSchema,
  CallSchema,
  CdrGetSyncUsageReportResponseSchema,
  CheckContactRequestBodySchema,
  CheckContactSchema,
  CnamListingSchema,
  CommentSchema,
  CompleteOTAUpdateSchema,
  ConferenceCommandResultSchema,
  ConferenceSchema,
  ConnectionActiveSchema,
  ConnectionRtcpSettingsSchema,
  ConnectionSchema,
  CreateCallControlApplicationRequestSchema,
  CreateConferenceRequestSchema,
  CreateCredentialConnectionRequestSchema,
  CreateDocServiceDocumentRequestSchema,
  CreateFaxApplicationRequestSchema,
  CreateFqdnConnectionRequestSchema,
  CreateFqdnRequestSchema,
  CreateIpConnectionRequestSchema,
  CreateIpRequestSchema,
  CreateLongCodeMessageRequestSchema,
  CreateManagedAccountRequestSchema,
  CreateMessageRequestSchema,
  CreateMessagingHostedNumberOrderRequestSchema,
  CreateMessagingProfileRequestSchema,
  CreateNumberBlockOrderRequestSchema,
  CreateNumberOrderDocumentRequestSchema,
  CreateNumberOrderRequestSchema,
  CreateNumberPoolMessageRequestSchema,
  CreateNumberReservationRequestSchema,
  CreateOutboundVoiceProfileRequestSchema,
  CreatePortingOrderSchema,
  CreateRoomRequestSchema,
  CreateShortCodeMessageRequestSchema,
  CreateTexmlApplicationRequestSchema,
  CreateVerificationRequestCallSchema,
  CreateVerificationRequestFlashcallSchema,
  CreateVerificationRequestPSD2Schema,
  CreateVerificationRequestSMSSchema,
  CreateVerificationRequestWhatsappSchema,
  CreateVerificationResponseSchema,
  CreateVerifyProfileCallRequestSchema,
  CreateVerifyProfileFlashcallRequestSchema,
  CreateVerifyProfilePSD2RequestSchema,
  CreateVerifyProfileSMSRequestSchema,
  CreateVerifyProfileWhatsappRequestSchema,
  CreateWhatsAppMessageRequestSchema,
  CredentialConnectionSchema,
  CredentialInboundSchema,
  CredentialOutboundSchema,
  CsvDownloadSchema,
  CustomSipHeaderSchema,
  DetailRecordsSearchResponseSchema,
  DirectionSchema,
  DocReqsRequirementListSchema,
  DocReqsRequirementSchema,
  DocReqsRequirementTypeListSchema,
  DocReqsRequirementTypeSchema,
  DocServiceDocumentLinkSchema,
  DocServiceDocumentSchema,
  DtmfTypeSchema,
  EncryptedMediaSchema,
  ErrorSchema,
  ExternalWdrGetDetailResponseSchema,
  FaxApplicationSchema,
  FaxSchema,
  FirstCommandTimeoutSchema,
  FirstCommandTimeoutSecsSchema,
  FqdnConnectionSchema,
  FqdnConnectionTransportProtocolSchema,
  FqdnSchema,
  HostedNumberSchema,
  InboundFqdnSchema,
  InboundIpSchema,
  InventoryCoverageMetadataSchema,
  InventoryCoverageSchema,
  IpConnectionSchema,
  IpSchema,
  LedgerBillingGroupReportSchema,
  ListVerificationsResponseSchema,
  ListVerifyProfilesResponseSchema,
  LoopcountSchema,
  ManagedAccountSchema,
  MdrDeleteDetailReportResponseSchema,
  MdrDeleteUsageReportsResponseSchema,
  MdrGetDetailReportByIdResponseSchema,
  MdrGetDetailReportResponseSchema,
  MdrGetDetailResponseSchema,
  MdrGetSyncUsageReportResponseSchema,
  MdrGetUsageReportsByIdResponseSchema,
  MdrGetUsageReportsResponseSchema,
  MdrMessageBodyResponseSchema,
  MdrPostDetailReportRequestSchema,
  MdrPostDetailReportResponseSchema,
  MdrPostUsageReportsResponseSchema,
  MediaFeaturesSchema,
  MediaResourceSchema,
  MessageSchema,
  MessageStatusSchema,
  MessageTypeSchema,
  MessagingHostedNumberOrderSchema,
  MessagingProfileDetailedMetricsSchema,
  MessagingProfileHighLevelMetricsSchema,
  MessagingProfileSchema,
  MessagingUrlDomainSchema,
  MetadataSchema,
  MobileOperatorNetworkPreferencesRequestSchema,
  MobileOperatorNetworkSchema,
  MobileOperatorNetworksPreferencesRequestSchema,
  Name2Schema,
  NewBillingGroupSchema,
  NewLedgerBillingGroupReportSchema,
  NotificationChannelSchema,
  NotificationEventConditionSchema,
  NotificationEventSchema,
  NotificationProfileSchema,
  NotificationSettingSchema,
  NumberBlockOrderSchema,
  NumberLookupRecordSchema,
  NumberOrderDocumentSchema,
  NumberOrderPhoneNumberSchema,
  NumberOrderSchema,
  NumberOrderWithPhoneNumbersSchema,
  NumberPoolSettingsSchema,
  NumberReservationSchema,
  OutboundCallRecordingSchema,
  OutboundIpSchema,
  OutboundMessagePayloadSchema,
  OutboundVoiceProfileIdSchema,
  OutboundVoiceProfileSchema,
  PaginationMetaSchema,
  PaginationMetaSimpleSchema,
  ParticipantSchema,
  PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema,
  PhoneNumberBlocksJobSchema,
  PhoneNumberDeletedDetailedSchema,
  PhoneNumberDetailedSchema,
  PhoneNumberSchema,
  PhoneNumberWithMessagingSettingsSchema,
  PhoneNumberWithVoiceSettingsSchema,
  PhoneNumbersJobDeletePhoneNumbersRequestSchema,
  PhoneNumbersJobSchema,
  PhoneNumbersJobUpdateEmergencySettingsRequestSchema,
  PhoneNumbersJobUpdatePhoneNumbersRequestSchema,
  PortabilityCheckDetailsSchema,
  PortabilityStatusSchema,
  PortingEndUserSchema,
  PortingOrderMiscSchema,
  PortingOrderPhoneNumberConfigurationSchema,
  PortingOrderSchema,
  PortingOrderStatusSchema,
  PortingOrderTypeSchema,
  PortingOrderUserFeedbackSchema,
  PortingOrdersActivationJobSchema,
  PortingOrdersCommentSchema,
  PortingOrdersExceptionTypeSchema,
  PortoutCommentSchema,
  PortoutDetailsSchema,
  PrivateWirelessGatewaySchema,
  ProductSchema,
  QueueCallSchema,
  QueueSchema,
  ReadCommentSchema,
  RecordingSchema,
  RetrieveVerificationResponseSchema,
  RoomParticipantSchema,
  RoomSchema,
  RoomSessionSchema,
  SIMCardGroupActionSchema,
  SIMCardGroupCreateSchema,
  SIMCardGroupSchema,
  SIMCardNetworkPreferenceWithOTAUpdatesSchema,
  SIMCardOrderPreviewSchema,
  SIMCardOrderSchema,
  SIMCardPublicIPSchema,
  SIMCardRegistrationCodeValidationsSchema,
  SIMCardRegistrationSchema,
  SIMCardSchema,
  SendFaxRequestSchema,
  ServicePlanSchema,
  SettingsSchema,
  SettingsUrlSchema,
  ShortCodeSchema,
  ShortNameSchema,
  SimCardOrderCreateSchema,
  SimpleSIMCardSchema,
  SimplifiedOTAUpdateSchema,
  SubNumberOrderSchema,
  TelephonyCredentialCreateRequestSchema,
  TelephonyCredentialSchema,
  TexmlApplicationSchema,
  TrafficTypeSchema,
  UpdatePortingOrderRequirementSchema,
  UpdateRegulatoryRequirementSchema,
  UpdateVerifyProfileCallRequestSchema,
  UpdateVerifyProfileFlashcallRequestSchema,
  UpdateVerifyProfilePSD2RequestSchema,
  UpdateVerifyProfileSMSRequestSchema,
  UpdateVerifyProfileWhatsappRequestSchema,
  UploadMediaRequestSchema,
  UploadMediaSchema,
  UrlShortenerSettingsSchema,
  UsagePaymentMethodSchema,
  UserBalanceSchema,
  ValidateAddressRequestSchema,
  ValidateAddressResultSchema,
  VerifyProfileResponseDataWrapperSchema,
  VerifyVerificationCodeResponseSchema,
  WdrReportRequestSchema,
  WdrReportSchema,
  WebhookDeliverySchema,
  WebhookEventFailoverUrlSchema,
  WebhookEventUrlSchema,
  WebhookTimeoutSecsSchema,
  WhatsAppDetailReportResponseSchema,
  WhatsAppGetAllDetailReportResponseSchema,
  WhatsAppReportsReqSchema,
  WhatsAppUsageAggregationsResponseContainerSchema,
  WhatsAppUserSchema,
  WirelessConnectivityLogSchema,
} from './components'

export const contract = {
  postActionsBulkTelephonyCredentials: oc
    .route({
      method: 'POST',
      path: '/actions/bulk/telephony_credentials',
      tags: ['Bulk Credentials'],
      summary: 'Creates several credentials',
      description: 'Creates several credentials in bulk.',
      successStatus: 201,
      successDescription: 'Successful response for Bulk credential requests',
    })
    .input(BulkCredentialRequestSchema)
    .output(
      z.object({
        data: z
          .object({
            credentials: z
              .int()
              .meta({ description: 'Amount of credentials affected', examples: [0] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  deleteActionsBulkTelephonyCredentials: oc
    .route({
      method: 'DELETE',
      path: '/actions/bulk/telephony_credentials',
      tags: ['Bulk Credentials'],
      summary: 'Delete several credentials',
      description: 'Delete several credentials in bulk.',
      successStatus: 201,
      successDescription: 'Successful response for Bulk credential requests',
    })
    .input(z.object({ 'filter[tag]': z.string() }))
    .output(
      z.object({
        data: z
          .object({
            credentials: z
              .int()
              .meta({ description: 'Amount of credentials affected', examples: [0] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  patchActionsBulkTelephonyCredentials: oc
    .route({
      method: 'PATCH',
      path: '/actions/bulk/telephony_credentials',
      tags: ['Bulk Credentials'],
      summary: 'Update several credentials',
      description: 'Update several credentials in bulk.',
      successStatus: 201,
      successDescription: 'Successful response for Bulk credential requests',
    })
    .input(
      z.object({
        'filter[tag]': z.string(),
        amount: z
          .int()
          .meta({
            description:
              'Amount of credentials to be created. A single tag can hold at maximum 1000 credentials',
            examples: [100],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Identifies the connection this credential is associated with.',
            examples: ['1234567890'],
          }),
        name: z
          .string()
          .meta({
            description: 'A default name for all credentials.',
            examples: ['Default Credentials'],
          })
          .exactOptional(),
        tag: z
          .string()
          .meta({
            description:
              'Tags a credential for bulk operations. A single tag can hold at maximum 1000 credentials.',
            examples: ['My Credentials'],
          }),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            credentials: z
              .int()
              .meta({ description: 'Amount of credentials affected', examples: [0] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  putActionsNetworkPreferencesSimCards: oc
    .route({
      method: 'PUT',
      path: '/actions/network_preferences/sim_cards',
      tags: ['SIM Cards'],
      summary: 'Bulk Network Preferences for SIM cards',
      description:
        'This API allows dispatching the same operation described for the PUT sim_cards/:sim_card_id/network_preferences API for multiple SIM cards at once.<br/><br/>\nAlthough, a SIM card network preference may fail individually under any validation triggered as a consequence of its state. For example, a SIM can\'t have an in-progress OTA update for applying a Network Preference, so they\'ll fail when requested in this API. In that scenario, the specific error will be present in the response along with the successful definitions in the "errors" response node.\n',
      successStatus: 202,
    })
    .input(
      z.object({
        mobile_operator_networks_preferences:
          MobileOperatorNetworksPreferencesRequestSchema.exactOptional(),
        sim_card_ids: z
          .array(z.uuid())
          .meta({
            examples: [
              ['6b14e151-8493-4fa1-8664-1cc4e6d14158', '6b14e151-8493-4fa1-8664-1cc4e6d14158'],
            ],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .array(SIMCardNetworkPreferenceWithOTAUpdatesSchema)
          .meta({ description: 'Multi requested SIM cards network preferences.' })
          .exactOptional(),
        errors: z.array(ErrorSchema).exactOptional(),
      }),
    ),
  postActionsRegisterSimCards: oc
    .route({
      method: 'POST',
      path: '/actions/register/sim_cards',
      tags: ['SIM Cards'],
      summary: 'Register SIM cards',
      description:
        "Register the SIM cards associated with the provided registration codes to the current user's account.<br/><br/>\nIf <code>sim_card_group_id</code> is provided, the SIM cards will be associated with that group. Otherwise, the default group for the current user will be used.<br/><br/>\n",
      successStatus: 202,
      successDescription: 'Successful response',
    })
    .input(SIMCardRegistrationSchema)
    .output(
      z.object({
        data: z
          .array(SimpleSIMCardSchema)
          .meta({ description: 'Successfully registered SIM cards.' })
          .exactOptional(),
        errors: z.array(ErrorSchema).exactOptional(),
      }),
    ),
  postActionsActionTelephonyCredentials: oc
    .route({
      method: 'POST',
      path: '/actions/{action}/telephony_credentials',
      tags: ['Bulk Credentials'],
      summary:
        'Perform activate or deactivate action on all credentials filtered by the provided tag.',
      description:
        'Perform activate or deactivate action on all credentials filtered by the provided tag. Activate action will change the status to active, making it possible to connect calls with the credential. Deactivate action will change the status to inactive, making it impossible to connect calls with the credential.',
      successDescription: 'Successful response for Bulk credential requests',
    })
    .input(z.object({ action: z.enum(['activate', 'deactivate']), 'filter[tag]': z.string() }))
    .output(
      z.object({
        data: z
          .object({
            credentials: z
              .int()
              .meta({ description: 'Amount of credentials affected', examples: [0] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  getAddresses: oc
    .route({
      method: 'GET',
      path: '/addresses',
      tags: ['Addresses'],
      summary: 'List all addresses',
      description: 'Returns a list of your addresses.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[customer_reference][eq]': z.string().exactOptional(),
        'filter[customer_reference][contains]': z.string().exactOptional(),
        'filter[used_as_emergency]': z.string().default('null').exactOptional(),
        'filter[street_address][contains]': z.string().default('null').exactOptional(),
        'filter[address_book][eq]': z.string().default('null').exactOptional(),
        sort: z
          .enum(['created_at', 'first_name', 'last_name', 'business_name', 'street_address'])
          .default('created_at')
          .meta({ examples: ['street_address'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(AddressSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postAddresses: oc
    .route({
      method: 'POST',
      path: '/addresses',
      tags: ['Addresses'],
      summary: 'Creates an address',
      description: 'Creates an address.',
      successDescription: 'Successful response',
    })
    .input(AddressCreateSchema)
    .output(z.object({ data: AddressSchema.exactOptional() })),
  postAddressesActionsValidate: oc
    .route({
      method: 'POST',
      path: '/addresses/actions/validate',
      tags: ['Addresses'],
      summary: 'Validate an address',
      description: 'Validates an address for emergency services.',
      successDescription: 'Action response',
    })
    .input(ValidateAddressRequestSchema)
    .output(z.object({ data: ValidateAddressResultSchema.exactOptional() })),
  getAddressesId: oc
    .route({
      method: 'GET',
      path: '/addresses/{id}',
      tags: ['Addresses'],
      summary: 'Retrieve an address',
      description: 'Retrieves the details of an existing address.',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: AddressSchema.exactOptional() })),
  deleteAddressesId: oc
    .route({
      method: 'DELETE',
      path: '/addresses/{id}',
      tags: ['Addresses'],
      summary: 'Deletes an address',
      description: 'Deletes an existing address.',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: AddressSchema.exactOptional() })),
  getAuthenticationProviders: oc
    .route({
      method: 'GET',
      path: '/authentication_providers',
      tags: ['Authentication Providers'],
      summary: 'List all SSO authentication providers',
      description: 'Returns a list of your SSO authentication providers.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        sort: z
          .enum([
            'name',
            '-name',
            'short_name',
            '-short_name',
            'active',
            '-active',
            'created_at',
            '-created_at',
            'updated_at',
            '-updated_at',
          ])
          .default('-created_at')
          .meta({ examples: ['name'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(AuthenticationProviderSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postAuthenticationProviders: oc
    .route({
      method: 'POST',
      path: '/authentication_providers',
      tags: ['Authentication Providers'],
      summary: 'Creates an authentication provider',
      description: 'Creates an authentication provider.',
      successDescription: 'Successful response',
    })
    .input(AuthenticationProviderCreateSchema)
    .output(z.object({ data: AuthenticationProviderSchema.exactOptional() })),
  getAuthenticationProvidersId: oc
    .route({
      method: 'GET',
      path: '/authentication_providers/{id}',
      tags: ['Authentication Providers'],
      summary: 'Retrieve an authentication provider',
      description: 'Retrieves the details of an existing authentication provider.',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: AuthenticationProviderSchema.exactOptional() })),
  deleteAuthenticationProvidersId: oc
    .route({
      method: 'DELETE',
      path: '/authentication_providers/{id}',
      tags: ['Authentication Providers'],
      summary: 'Deletes an authentication provider',
      description: 'Deletes an existing authentication provider.',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: AuthenticationProviderSchema.exactOptional() })),
  patchAuthenticationProvidersId: oc
    .route({
      method: 'PATCH',
      path: '/authentication_providers/{id}',
      tags: ['Authentication Providers'],
      summary: 'Update a authentication provider',
      description: 'Updates settings of an existing authentication provider.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string(),
        active: ActiveSchema.exactOptional(),
        name: Name2Schema.exactOptional(),
        settings: SettingsSchema.exactOptional(),
        settings_url: SettingsUrlSchema.exactOptional(),
        short_name: ShortNameSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: AuthenticationProviderSchema.exactOptional() })),
  getAvailablePhoneNumberBlocks: oc
    .route({
      method: 'GET',
      path: '/available_phone_number_blocks',
      tags: ['Number Search'],
      summary: 'List available phone number blocks',
      successDescription: 'Successful response with a list of available phone numbers blocks.',
    })
    .input(
      z.object({
        'filter[phone_number][starts_with]': z
          .string()
          .meta({ examples: ['201'] })
          .exactOptional(),
        'filter[phone_number][ends_with]': z
          .string()
          .meta({ examples: ['8000'] })
          .exactOptional(),
        'filter[phone_number][contains]': z
          .string()
          .meta({ examples: ['456'] })
          .exactOptional(),
        'filter[locality]': z.string().exactOptional(),
        'filter[administrative_area]': z
          .string()
          .meta({ examples: ['IL'] })
          .exactOptional(),
        'filter[country_code]': z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        'filter[national_destination_code]': z.string().exactOptional(),
        'filter[rate_center]': z
          .string()
          .meta({ examples: ['CHICAGO HEIGHTS'] })
          .exactOptional(),
        'filter[number_type]': z
          .literal('toll-free')
          .meta({ examples: ['toll-free'] })
          .exactOptional(),
        'filter[features]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['sms', 'mms', 'voice', 'fax', 'emergency'])),
          )
          .meta({ examples: ['voice,sms'] })
          .exactOptional(),
        'filter[minimum_block_size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        'filter[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(AvailablePhoneNumberBlockSchema).exactOptional(),
        meta: AvailablePhoneNumbersMetadataSchema.exactOptional(),
      }),
    ),
  getAvailablePhoneNumbers: oc
    .route({
      method: 'GET',
      path: '/available_phone_numbers',
      tags: ['Number Search'],
      summary: 'List available phone numbers',
      successDescription: 'Successful response with a list of available phone numbers.',
    })
    .input(
      z.object({
        'filter[phone_number][starts_with]': z.string().exactOptional(),
        'filter[phone_number][ends_with]': z.string().exactOptional(),
        'filter[phone_number][contains]': z.string().exactOptional(),
        'filter[locality]': z.string().exactOptional(),
        'filter[administrative_area]': z
          .string()
          .meta({ examples: ['IL'] })
          .exactOptional(),
        'filter[country_code]': z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        'filter[national_destination_code]': z.string().exactOptional(),
        'filter[rate_center]': z
          .string()
          .meta({ examples: ['CHICAGO HEIGHTS'] })
          .exactOptional(),
        'filter[number_type]': z
          .enum(['toll-free', 'national', 'mobile', 'local'])
          .meta({ examples: ['local'] })
          .exactOptional(),
        'filter[features]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['sms', 'mms', 'voice', 'fax', 'emergency'])),
          )
          .meta({ examples: ['voice,sms'] })
          .exactOptional(),
        'filter[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        'filter[best_effort]': z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        'filter[quickship]': z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        'filter[reservable]': z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        'filter[exclude_held_numbers]': z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(AvailablePhoneNumberSchema).exactOptional(),
        meta: AvailablePhoneNumbersMetadataSchema.exactOptional(),
      }),
    ),
  getBalance: oc
    .route({
      method: 'GET',
      path: '/balance',
      tags: ['Billing'],
      summary: 'Retrieve user balance details',
      successDescription: 'Retrieve user balance details',
    })
    .output(z.object({ data: UserBalanceSchema.exactOptional() })),
  getBillingGroups: oc
    .route({
      method: 'GET',
      path: '/billing_groups',
      tags: ['Billing Groups'],
      summary: 'List all billing groups',
      successDescription: 'A paginated array of billing groups',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(BillingGroupSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postBillingGroups: oc
    .route({
      method: 'POST',
      path: '/billing_groups',
      tags: ['Billing Groups'],
      summary: 'Create a billing group',
      successDescription: 'Expected billing group response to a valid request',
    })
    .input(NewBillingGroupSchema)
    .output(z.object({ data: BillingGroupSchema.exactOptional() })),
  getBillingGroupsId: oc
    .route({
      method: 'GET',
      path: '/billing_groups/{id}',
      tags: ['Billing Groups'],
      summary: 'Retrieve a billing group',
      successDescription: 'Expected billing group response to a valid request',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: BillingGroupSchema.exactOptional() })),
  deleteBillingGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/billing_groups/{id}',
      tags: ['Billing Groups'],
      summary: 'Delete a billing group',
      successDescription: 'Expected billing group response to a valid request',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: BillingGroupSchema.exactOptional() })),
  patchBillingGroupsId: oc
    .route({
      method: 'PATCH',
      path: '/billing_groups/{id}',
      tags: ['Billing Groups'],
      summary: 'Update a billing group',
      successDescription: 'Expected billing group response to a valid request',
    })
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().meta({ description: 'A name for the billing group' }).exactOptional(),
      }),
    )
    .output(z.object({ data: BillingGroupSchema.exactOptional() })),
  getCallControlApplications: oc
    .route({
      method: 'GET',
      path: '/call_control_applications',
      tags: ['Call Control Applications'],
      summary: 'List call control applications',
      description: 'Return a list of call control applications.',
      successDescription: 'Successful response with a list of call control applications.',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[application_name][contains]': z.string().default('null').exactOptional(),
        'filter[outbound_voice_profile_id]': z
          .string()
          .meta({ examples: ['1293384261075731499'] })
          .exactOptional(),
        sort: z
          .enum(['created_at', 'connection_name', 'active'])
          .default('created_at')
          .meta({ examples: ['connection_name'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CallControlApplicationSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postCallControlApplications: oc
    .route({
      method: 'POST',
      path: '/call_control_applications',
      tags: ['Call Control Applications'],
      summary: 'Create a call control application',
      description: 'Create a call control application.',
      successStatus: 201,
      successDescription: 'Successful response with details about a call control application.',
    })
    .input(CreateCallControlApplicationRequestSchema)
    .output(z.object({ data: CallControlApplicationSchema.exactOptional() })),
  getCallControlApplicationsId: oc
    .route({
      method: 'GET',
      path: '/call_control_applications/{id}',
      tags: ['Call Control Applications'],
      summary: 'Retrieve a call control application',
      description: 'Retrieves the details of an existing call control application.',
      successDescription: 'Successful response with details about a call control application.',
    })
    .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
    .output(z.object({ data: CallControlApplicationSchema.exactOptional() })),
  deleteCallControlApplicationsId: oc
    .route({
      method: 'DELETE',
      path: '/call_control_applications/{id}',
      tags: ['Call Control Applications'],
      summary: 'Delete a call control application',
      description: 'Deletes a call control application.',
      successDescription: 'Successful response with details about a call control application.',
    })
    .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
    .output(z.object({ data: CallControlApplicationSchema.exactOptional() })),
  patchCallControlApplicationsId: oc
    .route({
      method: 'PATCH',
      path: '/call_control_applications/{id}',
      tags: ['Call Control Applications'],
      summary: 'Update a call control application',
      description: 'Updates settings of an existing call control application.',
      successDescription: 'Successful response with details about a call control application.',
    })
    .input(
      z.object({
        id: z.string().meta({ examples: ['1293384261075731499'] }),
        active: z
          .boolean()
          .default(true)
          .meta({ description: 'Specifies whether the connection can be used.' })
          .exactOptional(),
        anchorsite_override: z
          .enum(['"Latency"', '"Chicago, IL"', '"Ashburn, VA"', '"San Jose, CA"'])
          .default('"Latency"')
          .meta({
            description:
              "<code>Latency</code> directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.\n",
            examples: ['"Amsterdam, Netherlands"'],
          })
          .exactOptional(),
        application_name: z
          .string()
          .meta({
            description: 'A user-assigned name to help manage the application.',
            examples: ['call-router'],
          }),
        dtmf_type: z
          .enum(['RFC 2833', 'Inband', 'SIP INFO'])
          .default('RFC 2833')
          .meta({
            description:
              'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
            examples: ['Inband'],
          })
          .exactOptional(),
        first_command_timeout: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
            examples: [true],
          })
          .exactOptional(),
        first_command_timeout_secs: z
          .int()
          .default(30)
          .meta({
            description: 'Specifies how many seconds to wait before timing out a dial command.',
            examples: [10],
          })
          .exactOptional(),
        inbound: CallControlApplicationInboundSchema.exactOptional(),
        outbound: CallControlApplicationOutboundSchema.exactOptional(),
        webhook_api_version: z
          .enum(['1', '2'])
          .default('1')
          .meta({
            description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
            examples: ['1'],
          })
          .exactOptional(),
        webhook_event_failover_url: z
          .url()
          .nullable()
          .default('')
          .meta({
            description:
              "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
            examples: ['https://failover.example.com'],
          })
          .exactOptional(),
        webhook_event_url: z
          .url()
          .meta({
            description:
              "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
            examples: ['https://example.com'],
          }),
        webhook_timeout_secs: z
          .int()
          .min(0)
          .max(30)
          .nullable()
          .default(null)
          .meta({
            description: 'Specifies how many seconds to wait before timing out a webhook.',
            examples: [25],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlApplicationSchema.exactOptional() })),
  getCallEvents: oc
    .route({
      method: 'GET',
      path: '/call_events',
      tags: ['Debugging'],
      summary: 'List call events',
      description:
        'Filters call events by given filter parameters. Events are ordered by `event_timestamp`. If filter for `call_leg_id` or `call_session_id` is not present, it only filters events from the last 24 hours.\n\n**Note**: Only one `filter[event_timestamp]` can be passed.\n',
      successDescription: 'Successful response with a list of call events.',
    })
    .input(
      z.object({
        'filter[call_leg_id]': z.uuid().exactOptional(),
        'filter[call_session_id]': z.uuid().exactOptional(),
        'filter[status]': z
          .enum(['delivered', 'failed'])
          .meta({ examples: ['delivered'] })
          .exactOptional(),
        'filter[type]': z
          .enum(['command', 'webhook'])
          .meta({ examples: ['webhook'] })
          .exactOptional(),
        'filter[event_timestamp][gt]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'filter[event_timestamp][gte]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'filter[event_timestamp][lt]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'filter[event_timestamp][lte]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'filter[event_timestamp][eq]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CallEventSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postCalls: oc
    .route({
      method: 'POST',
      path: '/calls',
      tags: ['Call Commands'],
      summary: 'Dial',
      description:
        'Dial a number or SIP URI from a given connection. A successful response will include a `call_leg_id` which can be used to correlate the command with subsequent webhooks.\n\n**Expected Webhooks:**\n\n- `call.initiated`\n- `call.answered` or `call.hangup`\n- `call.machine.detection.ended` if `answering_machine_detection` was requested\n- `call.machine.greeting.ended` if `answering_machine_detection` was set to `detect_beep`, `greeting_end` or `detect_words`',
      successDescription: 'Successful response with details about a call status.',
    })
    .input(CallRequestSchema)
    .output(z.object({ data: CallSchema.exactOptional() })),
  getCallsCallControlId: oc
    .route({
      method: 'GET',
      path: '/calls/{call_control_id}',
      tags: ['Call Information'],
      summary: 'Retrieve a call status',
      description: 'Returns the status of a call (data is available 10 minutes after call ended).',
      successDescription: 'Successful response with details about a call status.',
    })
    .input(z.object({ call_control_id: z.string() }))
    .output(z.object({ data: CallSchema.exactOptional() })),
  postCallsCallControlIdActionsAnswer: oc
    .route({
      method: 'POST',
      path: '/calls/{call_control_id}/actions/answer',
      tags: ['Call Commands'],
      summary: 'Answer call',
      description:
        'Answer an incoming call. You must issue this command before executing subsequent commands on an incoming call.\n\n**Expected Webhooks:**\n\n- `call.answered`\n',
      successDescription: 'Successful response upon making a call control command.',
    })
    .input(
      z.object({
        call_control_id: z.string(),
        billing_group_id: z
          .uuid()
          .meta({
            description:
              'Use this field to set the Billing Group ID for the call. Must be a valid and existing Billing Group ID.',
            examples: ['f5586561-8ff0-4291-a0ac-84fe544797bd'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        webhook_url: z
          .string()
          .meta({
            description:
              'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
            examples: ['https://www.example.com/server-b/'],
          })
          .exactOptional(),
        webhook_url_method: z
          .enum(['POST', 'GET'])
          .default('POST')
          .meta({ description: 'HTTP request type used for `webhook_url`.', examples: ['GET'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() })),
  postCallsCallControlIdActionsBridge: oc
    .route({
      method: 'POST',
      path: '/calls/{call_control_id}/actions/bridge',
      tags: ['Call Commands'],
      summary: 'Bridge calls',
      description:
        'Bridge two call control calls.\n\n**Expected Webhooks:**\n\n- `call.bridged` for Leg A\n- `call.bridged` for Leg B\n',
      successDescription: 'Successful response upon making a call control command.',
    })
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        park_after_unbridge: z
          .string()
          .meta({
            description:
              'Specifies behavior after the bridge ends (i.e. the opposite leg either hangs up or is transferred). If supplied with the value `self`, the current leg will be parked after unbridge. If not set, the default behavior is to hang up the leg.',
            examples: ['self'],
          })
          .exactOptional(),
        queue: z
          .string()
          .meta({
            description:
              "The name of the queue you want to bridge with, can't be used together with call_control_id parameter. Bridging with a queue means bridging with the first call in the queue. The call will always be removed from the queue regardless of whether bridging succeeds. Returns an error when the queue is empty.",
            examples: ['support'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() })),
  postCallsCallControlIdActionsEnqueue: oc
    .route({
      method: 'POST',
      path: '/calls/{call_control_id}/actions/enqueue',
      tags: ['Call Commands'],
      summary: 'Enqueue call',
      description: 'Put the call in a queue.',
      successDescription: 'Successful response upon making a call control command.',
    })
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        max_size: z
          .int()
          .default(100)
          .meta({
            description:
              "The maximum number of calls allowed in the queue at a given time. Can't be modified for an existing queue.",
            examples: [200],
          })
          .exactOptional(),
        max_wait_time_secs: z
          .int()
          .meta({
            description:
              'The number of seconds after which the call will be removed from the queue.',
            examples: [600],
          })
          .exactOptional(),
        queue_name: z
          .string()
          .meta({
            description:
              "The name of the queue the call should be put in. If a queue with a given name doesn't exist yet it will be created.",
            examples: ['tier_1_support'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() })),
  postCallsCallControlIdActionsForkStart: oc
    .route({
      method: 'POST',
      path: '/calls/{call_control_id}/actions/fork_start',
      tags: ['Call Commands'],
      summary: 'Forking start',
      description:
        'Call forking allows you to stream the media from a call to a specific target in realtime. \nThis stream can be used to enable realtime audio analysis to support a \nvariety of use cases, including fraud detection, or the creation of AI-generated audio responses. \nRequests must specify either the `target` attribute or the `rx` and `tx` attributes.\n\n**Expected Webhooks:**\n\n- `call.fork.started`\n- `call.fork.stopped`\n\n**Simple Telnyx RTP Encapsulation Protocol (STREP)**\n\n*Note: This header/encapsulation is not used when the `rx` and `tx`\nparameters have been specified; it only applies when media is forked\nusing the `target` attribute.*\n\nIf the destination for forked media is specified using the "target"\nattribute, the RTP will be encapsulated in an extra Telnyx protocol,\nwhich adds a 24 byte header to the RTP payload in each packet. The STREP\nheader includes the Call Control `call_leg_id` for stream\nidentification, along with bits that represent the direction (inbound or\noutbound) of the media. This 24-byte header sits between the UDP header\nand the RTP header.\n\nThe STREP header makes it possible to fork RTP for multiple calls (or\ntwo RTP streams for the same call) to the same IP:port, where the\nstreams can be demultiplexed by your application using the information\nin the header. Of course, it\'s still possible to ignore this header\ncompletely, for example, if sending forked media for different calls to\ndifferent ports or IP addresses. In this case, simply strip 24 bytes\n(or use the second byte to find the header length) from the received UDP\npayload to get the RTP (RTP header and payload).\n\n```\nSTREP Specification\n\n  0                   1                   2                   3\n  0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1\n +-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+\n |1 1|Version|L|D|    HeaderLen  |  reserved (2 bytes)           |\n +-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+\n |       reserved (4 bytes, for UDP ports or anything else)      |\n +-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+\n |               The call_leg_id                                 |\n |                   from Call Control                           |\n |                       (128 bits / 16 bytes)                   |\n |                           (this is binary data)               |\n +-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+\n\n 11\n   Static bits 11, always set to 11 to easily distinguish forked media\n   from RTP (10) and T.38 media (usually 00) and SIP (which begins\n   with a capital letter, so begins with bits 01). This is a magic number.\n\n Version\n   Four bits to indicate the version number of the protocol, starting at 0001.\n\n L\n   One bit to represent the leg of the call (A or B).\n   0 represents the A (first) leg of the call.\n   1 represents the B (second) leg of the call.\n\n D\n   One bit to represent the direction of this RTP stream.\n   0 represents media received by Telnyx.\n   1 represents media transmitted by Telnyx.\n\n HeaderLen (1 byte)\n   The length of the header in bytes.\n   Note that this value does not include the length of the payload. The total\n   size of the RTP can be calculated by subtracting the HeaderLen from the UDP\n   length (minus 8 for the UDP header).\n   In version 1, this value will always be 24.\n\n Reserved (6 bytes)\n   Reserved for future use and to make sure that the header is a multiple of 32 bits\n\n Call Leg ID\n   A 128-bit identifier for the call leg.\n   This is the call_leg_id from Call Control.\n```\n',
      successDescription: 'Successful response upon making a call control command.',
    })
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        rx: z
          .string()
          .meta({
            description:
              "The network target, <udp:ip_address:port>, where the call's incoming RTP media packets should be forwarded.",
            examples: ['192.0.2.1:9000'],
          })
          .exactOptional(),
        stream_type: z
          .enum(['raw', 'decrypted'])
          .default('raw')
          .meta({
            description:
              'Optionally specify a media type to stream. If `decrpyted` selected, Telnyx will decrypt incoming SIP media before forking to the target. `rx` and `tx` are required fields if `decrypted` selected.',
            examples: ['decrypted'],
          })
          .exactOptional(),
        target: z
          .string()
          .meta({
            description:
              "The network target, <udp:ip_address:port>, where the call's RTP media packets should be forwarded. Both incoming and outgoing media packets will be delivered to the specified target, and information about the stream will be included in the encapsulation protocol header, including the direction (0 = inbound; 1 = outbound), leg (0 = A-leg; 1 = B-leg), and call_leg_id.",
            examples: ['udp:192.0.2.1:9000'],
          })
          .exactOptional(),
        tx: z
          .string()
          .meta({
            description:
              "The network target, <udp:ip_address:port>, where the call's outgoing RTP media packets should be forwarded.",
            examples: ['192.0.2.1:9001'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() })),
  postCallsCallControlIdActionsForkStop: oc
    .route({
      method: 'POST',
      path: '/calls/{call_control_id}/actions/fork_stop',
      tags: ['Call Commands'],
      summary: 'Forking stop',
      description: 'Stop forking a call.\n\n**Expected Webhooks:**\n\n- `call.fork.stopped`\n',
      successDescription: 'Successful response upon making a call control command.',
    })
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() })),
  postCallsCallControlIdActionsGatherStop: oc
    .route({
      method: 'POST',
      path: '/calls/{call_control_id}/actions/gather_stop',
      tags: ['Call Commands'],
      summary: 'Gather stop',
      description: 'Stop current gather.\n\n**Expected Webhooks:**\n\n- `call.gather.ended`\n',
      successDescription: 'Successful response upon making a call control command.',
    })
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() })),
  postCallsCallControlIdActionsGatherUsingAudio: oc
    .route({
      method: 'POST',
      path: '/calls/{call_control_id}/actions/gather_using_audio',
      tags: ['Call Commands'],
      summary: 'Gather using audio',
      description:
        "Play an audio file on the call until the required DTMF signals are gathered to build interactive menus.\n\nYou can pass a list of valid digits along with an 'invalid_audio_url', which will be played back at the beginning of each prompt. Playback will be interrupted when a DTMF signal is received. The [Answer](/docs/api/v2/call-control/Call-Commands#CallControlAnswer) command must be issued before the `gather_using_audio` command.\n\n**Expected Webhooks:**\n\n- `call.playback.started`\n- `call.playback.ended`\n- `call.dtmf.received` (you may receive many of these webhooks)\n- `call.gather.ended`\n",
      successDescription: 'Successful response upon making a call control command.',
    })
    .input(
      z.object({
        call_control_id: z.string(),
        audio_url: z
          .string()
          .meta({
            description:
              'The URL of a file to be played back at the beginning of each prompt. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
            examples: ['http://example.com/message.wav'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        inter_digit_timeout_millis: z
          .int32()
          .default(5000)
          .meta({
            description: 'The number of milliseconds to wait for input between digits.',
            examples: [10000],
          })
          .exactOptional(),
        invalid_audio_url: z
          .string()
          .meta({
            description:
              "The URL of a file to play when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. The URL can point to either a WAV or MP3 file. invalid_media_name and invalid_audio_url cannot be used together in one request.",
            examples: ['http://example.com/invalid.wav'],
          })
          .exactOptional(),
        invalid_media_name: z
          .string()
          .meta({
            description:
              "The media_name of a file to be played back when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.",
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
        maximum_digits: z
          .int32()
          .default(128)
          .meta({
            description:
              'The maximum number of digits to fetch. This parameter has a maximum value of 128.',
            examples: [10],
          })
          .exactOptional(),
        maximum_tries: z
          .int32()
          .default(3)
          .meta({
            description:
              'The maximum number of times the file should be played if there is no input from the user on the call.',
            examples: [3],
          })
          .exactOptional(),
        media_name: z
          .string()
          .meta({
            description:
              'The media_name of a file to be played back at the beginning of each prompt. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
        minimum_digits: z
          .int32()
          .default(1)
          .meta({
            description:
              'The minimum number of digits to fetch. This parameter has a minimum value of 1.',
            examples: [1],
          })
          .exactOptional(),
        terminating_digit: z
          .string()
          .default('#')
          .meta({
            description:
              'The digit used to terminate input if fewer than `maximum_digits` digits have been gathered.',
            examples: ['#'],
          })
          .exactOptional(),
        timeout_millis: z
          .int32()
          .default(60000)
          .meta({
            description:
              'The number of milliseconds to wait for a DTMF response after file playback ends before a replaying the sound file.',
            examples: [60000],
          })
          .exactOptional(),
        valid_digits: z
          .string()
          .default('0123456789#*')
          .meta({ description: 'A list of all digits accepted as valid.', examples: ['123'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() })),
  postCallsCallControlIdActionsGatherUsingSpeak: oc
    .route({
      method: 'POST',
      path: '/calls/{call_control_id}/actions/gather_using_speak',
      tags: ['Call Commands'],
      summary: 'Gather using speak',
      description:
        "Convert text to speech and play it on the call until the required DTMF signals are gathered to build interactive menus.\n\nYou can pass a list of valid digits along with an 'invalid_payload', which will be played back at the beginning of each prompt. Speech will be interrupted when a DTMF signal is received. The [Answer](/docs/api/v2/call-control/Call-Commands#CallControlAnswer) command must be issued before the `gather_using_speak` command.\n\n**Expected Webhooks:**\n\n- `call.dtmf.received` (you may receive many of these webhooks)\n- `call.gather.ended`\n",
      successDescription: 'Successful response upon making a call control command.',
    })
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        inter_digit_timeout_millis: z
          .int32()
          .default(5000)
          .meta({
            description: 'The number of milliseconds to wait for input between digits.',
            examples: [10000],
          })
          .exactOptional(),
        invalid_payload: z
          .string()
          .meta({
            description:
              "The text or SSML to be converted into speech when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. There is a 5,000 character limit.",
            examples: ['Say this on the call'],
          })
          .exactOptional(),
        language: z
          .enum([
            'arb',
            'cmn-CN',
            'cy-GB',
            'da-DK',
            'de-DE',
            'en-AU',
            'en-GB',
            'en-GB-WLS',
            'en-IN',
            'en-US',
            'es-ES',
            'es-MX',
            'es-US',
            'fr-CA',
            'fr-FR',
            'hi-IN',
            'is-IS',
            'it-IT',
            'ja-JP',
            'ko-KR',
            'nb-NO',
            'nl-NL',
            'pl-PL',
            'pt-BR',
            'pt-PT',
            'ro-RO',
            'ru-RU',
            'sv-SE',
            'tr-TR',
          ])
          .meta({ description: 'The language you want spoken.', examples: ['en-US'] }),
        maximum_digits: z
          .int32()
          .default(128)
          .meta({
            description:
              'The maximum number of digits to fetch. This parameter has a maximum value of 128.',
            examples: [10],
          })
          .exactOptional(),
        maximum_tries: z
          .int32()
          .default(3)
          .meta({
            description:
              'The maximum number of times that a file should be played back if there is no input from the user on the call.',
            examples: [3],
          })
          .exactOptional(),
        minimum_digits: z
          .int32()
          .default(1)
          .meta({
            description:
              'The minimum number of digits to fetch. This parameter has a minimum value of 1.',
            examples: [1],
          })
          .exactOptional(),
        payload: z
          .string()
          .meta({
            description:
              'The text or SSML to be converted into speech. There is a 5,000 character limit.',
            examples: ['Say this on the call'],
          }),
        payload_type: z
          .enum(['text', 'ssml'])
          .default('text')
          .meta({
            description:
              'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
            examples: ['ssml'],
          })
          .exactOptional(),
        service_level: z
          .enum(['basic', 'premium'])
          .default('premium')
          .meta({
            description:
              'This parameter impacts speech quality, language options and payload types. When using `basic`, only the `en-US` language and payload type `text` are allowed.',
            examples: ['premium'],
          })
          .exactOptional(),
        terminating_digit: z
          .string()
          .default('#')
          .meta({
            description:
              'The digit used to terminate input if fewer than `maximum_digits` digits have been gathered.',
            examples: ['#'],
          })
          .exactOptional(),
        timeout_millis: z
          .int32()
          .default(60000)
          .meta({
            description:
              'The number of milliseconds to wait for a DTMF response after speak ends before a replaying the sound file.',
            examples: [60000],
          })
          .exactOptional(),
        valid_digits: z
          .string()
          .default('0123456789#*')
          .meta({ description: 'A list of all digits accepted as valid.', examples: ['123'] })
          .exactOptional(),
        voice: z
          .enum(['male', 'female'])
          .meta({
            description: 'The gender of the voice used to speak back the text.',
            examples: ['female'],
          }),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() })),
  postCallsCallControlIdActionsHangup: oc
    .route({
      method: 'POST',
      path: '/calls/{call_control_id}/actions/hangup',
      tags: ['Call Commands'],
      summary: 'Hangup call',
      description:
        'Hang up the call.\n\n**Expected Webhooks:**\n\n- `call.hangup`\n- `call.recording.saved`\n',
      successDescription: 'Successful response upon making a call control command.',
    })
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() })),
  postCallsCallControlIdActionsLeaveQueue: oc
    .route({
      method: 'POST',
      path: '/calls/{call_control_id}/actions/leave_queue',
      tags: ['Call Commands'],
      summary: 'Remove call from a queue',
      description: 'Removes the call from a queue.',
      successDescription: 'Successful response upon making a call control command.',
    })
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() })),
  postCallsCallControlIdActionsPlaybackStart: oc
    .route({
      method: 'POST',
      path: '/calls/{call_control_id}/actions/playback_start',
      tags: ['Call Commands'],
      summary: 'Play audio URL',
      description:
        'Play an audio file on the call. If multiple play audio commands are issued consecutively,\nthe audio files will be placed in a queue awaiting playback.\n\n*Notes:*\n\n- When `overlay` is enabled, `target_legs` is limited to `self`.\n- A customer cannot Play Audio with `overlay=true` unless there is a Play Audio with `overlay=false` actively playing.\n\n**Expected Webhooks:**\n\n- `call.playback.started`\n- `call.playback.ended`\n',
      successDescription: 'Successful response upon making a call control command.',
    })
    .input(
      z.object({
        call_control_id: z.string(),
        audio_url: z
          .string()
          .meta({
            description:
              'The URL of a file to be played back on the call. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
            examples: ['http://example.com/message.wav'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        loop: LoopcountSchema.exactOptional(),
        media_name: z
          .string()
          .meta({
            description:
              'The media_name of a file to be played back on the call. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
        overlay: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When enabled, audio will be mixed on top of any other audio that is actively being played back. Note that `overlay: true` will only work if there is another audio file already being played on the call.',
            examples: [true],
          })
          .exactOptional(),
        stop: z
          .string()
          .default('all')
          .meta({
            description:
              'When specified, it stops the current audio being played.  Specify `current` to stop the current audio being played, and to play the next file in the queue. Specify `all` to stop the current audio file being played and to also clear all audio files from the queue.',
            examples: ['current'],
          })
          .exactOptional(),
        target_legs: z
          .string()
          .default('self')
          .meta({
            description:
              'Specifies the leg or legs on which audio will be played. If supplied, the value must be either `self`, `opposite` or `both`.',
            examples: ['self'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() })),
  postCallsCallControlIdActionsPlaybackStop: oc
    .route({
      method: 'POST',
      path: '/calls/{call_control_id}/actions/playback_stop',
      tags: ['Call Commands'],
      summary: 'Stop audio playback',
      description:
        'Stop audio being played on the call.\n\n**Expected Webhooks:**\n\n- `call.playback.ended` or `call.speak.ended`\n',
      successDescription: 'Successful response upon making a call control command.',
    })
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        stop: z
          .string()
          .default('all')
          .meta({
            description:
              'Use `current` to stop only the current audio or `all` to stop all audios in the queue.',
            examples: ['current'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() })),
  postCallsCallControlIdActionsRecordPause: oc
    .route({
      method: 'POST',
      path: '/calls/{call_control_id}/actions/record_pause',
      tags: ['Call Commands'],
      summary: 'Record pause',
      description:
        'Pause recording the call. Recording can be resumed via Resume recording command.\n\n**Expected Webhooks:**\n\nThere are no webhooks associated with this command.\n',
      successDescription: 'Successful response upon making a call control command.',
    })
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() })),
  postCallsCallControlIdActionsRecordResume: oc
    .route({
      method: 'POST',
      path: '/calls/{call_control_id}/actions/record_resume',
      tags: ['Call Commands'],
      summary: 'Record resume',
      description:
        'Resume recording the call.\n\n**Expected Webhooks:**\n\nThere are no webhooks associated with this command.\n',
      successDescription: 'Successful response upon making a call control command.',
    })
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() })),
  postCallsCallControlIdActionsRecordStart: oc
    .route({
      method: 'POST',
      path: '/calls/{call_control_id}/actions/record_start',
      tags: ['Call Commands'],
      summary: 'Recording start',
      description:
        'Start recording the call. Recording will stop on call hang-up, or can be initiated via the Stop Recording command.\n\n**Expected Webhooks:**\n\n- `call.recording.saved`\n',
      successDescription: 'Successful response upon making a call control command.',
    })
    .input(
      z.object({
        call_control_id: z.string(),
        channels: z
          .enum(['single', 'dual'])
          .meta({
            description:
              'When `dual`, final audio file will be stereo recorded with the first leg on channel A, and the rest on channel B.',
            examples: ['single'],
          }),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        format: z
          .enum(['wav', 'mp3'])
          .meta({
            description:
              'The audio file format used when storing the call recording. Can be either `mp3` or `wav`.',
            examples: ['mp3'],
          }),
        max_length: z
          .int32()
          .default(0)
          .meta({
            description:
              'Defines the maximum length for the recording in seconds. Minimum value is 0. Maximum value is 14400. Default is 0 (infinite)',
            examples: [100],
          })
          .exactOptional(),
        play_beep: z
          .boolean()
          .meta({
            description: 'If enabled, a beep sound will be played at the start of a recording.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() })),
  postCallsCallControlIdActionsRecordStop: oc
    .route({
      method: 'POST',
      path: '/calls/{call_control_id}/actions/record_stop',
      tags: ['Call Commands'],
      summary: 'Recording stop',
      description:
        'Stop recording the call.\n\n**Expected Webhooks:**\n\n- `call.recording.saved`\n',
      successDescription: 'Successful response upon making a call control command.',
    })
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() })),
  postCallsCallControlIdActionsRefer: oc
    .route({
      method: 'POST',
      path: '/calls/{call_control_id}/actions/refer',
      tags: ['Call Commands'],
      summary: 'SIP Refer a call',
      description:
        'Initiate a SIP Refer on a Call Control call. You can initiate a SIP Refer at any point in the duration of a call.\n\n**Expected Webhooks:**\n\n- `call.refer.started`\n- `call.refer.completed`\n- `call.refer.failed`\n',
      successDescription: 'Successful response upon making a call control command.',
    })
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        custom_headers: z
          .array(CustomSipHeaderSchema)
          .meta({
            description: 'Custom headers to be added to the SIP INVITE.',
            examples: [
              [
                { name: 'head_1', value: 'val_1' },
                { name: 'head_2', value: 'val_2' },
              ],
            ],
          })
          .exactOptional(),
        sip_address: z
          .string()
          .meta({
            description: 'The SIP URI to which the call will be referred to.',
            examples: ['sip:username@sip.non-telnyx-address.com'],
          }),
        sip_auth_password: z
          .string()
          .meta({ description: 'SIP Authentication password used for SIP challenges.' })
          .exactOptional(),
        sip_auth_username: z
          .string()
          .meta({ description: 'SIP Authentication username used for SIP challenges.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() })),
  postCallsCallControlIdActionsReject: oc
    .route({
      method: 'POST',
      path: '/calls/{call_control_id}/actions/reject',
      tags: ['Call Commands'],
      summary: 'Reject a call',
      description: 'Reject an incoming call.\n\n**Expected Webhooks:**\n\n- `call.hangup`\n',
      successDescription: 'Successful response upon making a call control command.',
    })
    .input(
      z.object({
        call_control_id: z.string(),
        cause: z
          .enum(['CALL_REJECTED', 'USER_BUSY'])
          .meta({ description: 'Cause for call rejection.', examples: ['USER_BUSY'] }),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() })),
  postCallsCallControlIdActionsSendDtmf: oc
    .route({
      method: 'POST',
      path: '/calls/{call_control_id}/actions/send_dtmf',
      tags: ['Call Commands'],
      summary: 'Send DTMF',
      description:
        'Sends DTMF tones from this leg. DTMF tones will be heard by the other end of the call.\n\n**Expected Webhooks:**\n\nThere are no webhooks associated with this command.\n',
      successDescription: 'Successful response upon making a call control command.',
    })
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        digits: z
          .string()
          .meta({
            description:
              'DTMF digits to send. Valid digits are 0-9, A-D, *, and #. Pauses can be added using w (0.5s) and W (1s).',
            examples: ['1www2WABCDw9'],
          }),
        duration_millis: z
          .int32()
          .default(250)
          .meta({
            description:
              'Specifies for how many milliseconds each digit will be played in the audio stream. Ranges from 100 to 500ms',
            examples: [500],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() })),
  postCallsCallControlIdActionsSpeak: oc
    .route({
      method: 'POST',
      path: '/calls/{call_control_id}/actions/speak',
      tags: ['Call Commands'],
      summary: 'Speak text',
      description:
        'Convert text to speech and play it back on the call. If multiple speak text commands are issued consecutively, the audio files will be placed in a queue awaiting playback.\n\n**Expected Webhooks:**\n\n- `call.speak.started`\n- `call.speak.ended`\n',
      successDescription: 'Successful response upon making a call control command.',
    })
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        language: z
          .enum([
            'arb',
            'cmn-CN',
            'cy-GB',
            'da-DK',
            'de-DE',
            'en-AU',
            'en-GB',
            'en-GB-WLS',
            'en-IN',
            'en-US',
            'es-ES',
            'es-MX',
            'es-US',
            'fr-CA',
            'fr-FR',
            'hi-IN',
            'is-IS',
            'it-IT',
            'ja-JP',
            'ko-KR',
            'nb-NO',
            'nl-NL',
            'pl-PL',
            'pt-BR',
            'pt-PT',
            'ro-RO',
            'ru-RU',
            'sv-SE',
            'tr-TR',
          ])
          .meta({ description: 'The language you want spoken.', examples: ['en-US'] }),
        payload: z
          .string()
          .meta({
            description:
              'The text or SSML to be converted into speech. There is a 5,000 character limit.',
            examples: ['Say this on the call'],
          }),
        payload_type: z
          .enum(['text', 'ssml'])
          .default('text')
          .meta({
            description:
              'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
            examples: ['ssml'],
          })
          .exactOptional(),
        service_level: z
          .enum(['basic', 'premium'])
          .default('premium')
          .meta({
            description:
              'This parameter impacts speech quality, language options and payload types. When using `basic`, only the `en-US` language and payload type `text` are allowed.',
            examples: ['premium'],
          })
          .exactOptional(),
        stop: z
          .string()
          .meta({
            description:
              'When specified, it stops the current audio being played.  Specify `current` to stop the current audio being played, and to play the next file in the queue. Specify `all` to stop the current audio file being played and to also clear all audio files from the queue.',
            examples: ['current'],
          })
          .exactOptional(),
        voice: z
          .enum(['male', 'female'])
          .meta({
            description: 'The gender of the voice used to speak back the text.',
            examples: ['female'],
          }),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() })),
  postCallsCallControlIdActionsTranscriptionStart: oc
    .route({
      method: 'POST',
      path: '/calls/{call_control_id}/actions/transcription_start',
      tags: ['Call Commands'],
      summary: 'Transcription start',
      description:
        'Start real-time transcription. Transcription will stop on call hang-up, or can be initiated via the Transcription stop command.',
      successDescription: 'Successful response upon making a call control command.',
    })
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        language: z
          .enum(['de', 'en', 'es', 'fr', 'it', 'pl'])
          .default('en')
          .meta({ description: 'Language to use for speech recognition', examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() })),
  postCallsCallControlIdActionsTranscriptionStop: oc
    .route({
      method: 'POST',
      path: '/calls/{call_control_id}/actions/transcription_stop',
      tags: ['Call Commands'],
      summary: 'Transcription stop',
      description: 'Stop real-time transcription.',
      successDescription: 'Successful response upon making a call control command.',
    })
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() })),
  postCallsCallControlIdActionsTransfer: oc
    .route({
      method: 'POST',
      path: '/calls/{call_control_id}/actions/transfer',
      tags: ['Call Commands'],
      summary: 'Transfer call',
      description:
        'Transfer a call to a new destination. If the transfer is unsuccessful, a `call.hangup` webhook for the other call (Leg B) will be sent indicating that the transfer could not be completed. The original call will remain active and may be issued additional commands, potentially transfering the call to an alternate destination.\n\n**Expected Webhooks:**\n\n- `call.initiated`\n- `call.bridged` to Leg B\n- `call.answered` or `call.hangup`\n- `call.machine.detection.ended` if `answering_machine_detection` was requested\n- `call.machine.greeting.ended` if `answering_machine_detection` was set to `detect_beep`, `greeting_end` or `detect_words`',
      successDescription: 'Successful response upon making a call control command.',
    })
    .input(
      z.object({
        call_control_id: z.string(),
        answering_machine_detection: z
          .enum(['detect', 'detect_beep', 'detect_words', 'greeting_end', 'disabled'])
          .default('disabled')
          .meta({
            description:
              "Enables Answering Machine Detection. When a call is answered, Telnyx runs real-time detection to determine if it was picked up by a human or a machine and sends an `call.machine.detection.ended` webhook with the analysis result. If 'greeting_end' or 'detect_words' is used and a 'machine' is detected, you will receive another 'call.machine.greeting.ended' webhook when the answering machine greeting ends with a beep or silence. If `detect_beep` is used, you will only receive 'call.machine.greeting.ended' if a beep is detected.",
          })
          .exactOptional(),
        answering_machine_detection_config: z
          .object({
            after_greeting_silence_millis: z
              .int32()
              .default(800)
              .meta({
                description:
                  'Silence duration threshold after a greeting message or voice for it be considered human.',
                examples: [1000],
              })
              .exactOptional(),
            between_words_silence_millis: z
              .int32()
              .default(50)
              .meta({
                description: 'Maximum threshold for silence between words.',
                examples: [100],
              })
              .exactOptional(),
            greeting_duration_millis: z
              .int32()
              .default(3500)
              .meta({
                description:
                  'Maximum threshold of a human greeting. If greeting longer than this value, considered machine.',
                examples: [1500],
              })
              .exactOptional(),
            greeting_silence_duration_millis: z
              .int32()
              .default(1500)
              .meta({
                description:
                  'If machine already detected, maximum threshold for silence between words. If exceeded, the greeting is considered ended.',
                examples: [2000],
              })
              .exactOptional(),
            greeting_total_analysis_time_millis: z
              .int32()
              .default(5000)
              .meta({
                description:
                  'If machine already detected, maximum timeout threshold to determine the end of the machine greeting.',
                examples: [7500],
              })
              .exactOptional(),
            initial_silence_millis: z
              .int32()
              .default(3500)
              .meta({
                description:
                  'If initial silence duration is greater than this value, consider it a machine.',
                examples: [1800],
              })
              .exactOptional(),
            maximum_number_of_words: z
              .int32()
              .default(5)
              .meta({
                description:
                  'If number of detected words is greater than this value, consder it a machine.',
                examples: [3],
              })
              .exactOptional(),
            maximum_word_length_millis: z
              .int32()
              .default(3500)
              .meta({
                description:
                  'If a single word lasts longer than this threshold, consider it a machine.',
                examples: [2000],
              })
              .exactOptional(),
            silence_threshold: z
              .int32()
              .default(256)
              .meta({ description: 'Minimum noise threshold for any analysis.', examples: [512] })
              .exactOptional(),
            total_analysis_time_millis: z
              .int32()
              .default(3500)
              .meta({
                description: 'Maximum timeout threshold for overall detection.',
                examples: [5000],
              })
              .exactOptional(),
          })
          .meta({
            description:
              "Optional configuration parameters to modify 'answering_machine_detection' performance.",
          })
          .exactOptional(),
        audio_url: z
          .string()
          .meta({
            description:
              'The URL of a file to be played back when the transfer destination answers before bridging the call. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
            examples: ['http://example.com/message.wav'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        custom_headers: z
          .array(CustomSipHeaderSchema)
          .meta({
            description: 'Custom headers to be added to the SIP INVITE.',
            examples: [
              [
                { name: 'head_1', value: 'val_1' },
                { name: 'head_2', value: 'val_2' },
              ],
            ],
          })
          .exactOptional(),
        from: z
          .string()
          .meta({
            description:
              'The `from` number to be used as the caller id presented to the destination (`to` number). The number should be in +E164 format. This attribute will default to the `from` number of the original call if omitted.',
            examples: ['+18005550101'],
          })
          .exactOptional(),
        from_display_name: z
          .string()
          .meta({
            description:
              'The `from_display_name` string to be used as the caller id name (SIP From Display Name) presented to the destination (`to` number). The string should have a maximum of 128 characters, containing only letters, numbers, spaces, and -_~!.+ special characters. If ommited, the display name will be the same as the number in the `from` field.',
            examples: ['Company Name'],
          })
          .exactOptional(),
        media_name: z
          .string()
          .meta({
            description:
              'The media_name of a file to be played back when the transfer destination answers before bridging the call. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
        sip_auth_password: z
          .string()
          .meta({
            description: 'SIP Authentication password used for SIP challenges.',
            examples: ['password'],
          })
          .exactOptional(),
        sip_auth_username: z
          .string()
          .meta({
            description: 'SIP Authentication username used for SIP challenges.',
            examples: ['username'],
          })
          .exactOptional(),
        target_leg_client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook for the new leg. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        time_limit_secs: z
          .int32()
          .default(14400)
          .meta({
            description:
              'Sets the maximum duration of a Call Control Leg in seconds. If the time limit is reached, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `time_limit` will be sent. For example, by setting a time limit of 120 seconds, a Call Leg will be automatically terminated two minutes after being answered. The default time limit is 14400 seconds or 4 hours and this is also the maximum allowed call length.',
            examples: [600],
          })
          .exactOptional(),
        timeout_secs: z
          .int32()
          .default(30)
          .meta({
            description:
              'The number of seconds that Telnyx will wait for the call to be answered by the destination to which it is being transferred. If the timeout is reached before an answer is received, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `timeout` will be sent. Minimum value is 5 seconds. Maximum value is 120 seconds.',
            examples: [60],
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'The DID or SIP URI to dial out and bridge to the given call.',
            examples: ['+18005550100 or sip:username@sip.telnyx.com'],
          }),
        webhook_url: z
          .string()
          .meta({
            description:
              'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
            examples: ['https://www.example.com/server-b/'],
          })
          .exactOptional(),
        webhook_url_method: z
          .enum(['POST', 'GET'])
          .default('POST')
          .meta({ description: 'HTTP request type used for `webhook_url`.', examples: ['GET'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() })),
  getComments: oc
    .route({
      method: 'GET',
      path: '/comments',
      tags: ['Number Orders'],
      summary: 'Retrieve all comments',
      successDescription: 'An array of Comment Responses',
    })
    .input(
      z.object({
        'filter[comment_record_type]': z.string().meta({ examples: ['sub_number_order'] }),
        'filter[comment_record_id]': z
          .string()
          .meta({ examples: ['8ffb3622-7c6b-4ccc-b65f-7a3dc0099576'] }),
      }),
    )
    .output(
      z.object({
        data: z.array(CommentSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postComments: oc
    .route({
      method: 'POST',
      path: '/comments',
      tags: ['Number Orders'],
      summary: 'Create a comment',
      successDescription: 'A Comment Response',
    })
    .input(CommentSchema)
    .output(z.object({ data: z.intersection(CommentSchema, z.object({})).exactOptional() })),
  getCommentsId: oc
    .route({
      method: 'GET',
      path: '/comments/{id}',
      tags: ['Number Orders'],
      summary: 'Retrieve a comment',
      successDescription: 'A Comment Response',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: z.intersection(CommentSchema, z.object({})).exactOptional() })),
  patchCommentsIdRead: oc
    .route({
      method: 'PATCH',
      path: '/comments/{id}/read',
      tags: ['Number Orders'],
      summary: 'Mark a comment as read',
      successDescription: 'A Comment Response',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: z.intersection(ReadCommentSchema, z.object({})).exactOptional() })),
  getConferences: oc
    .route({
      method: 'GET',
      path: '/conferences',
      tags: ['Conference Commands'],
      summary: 'List conferences',
      description:
        'Lists conferences. Conferences are created on demand, and will expire after all participants have left the conference or after 4 hours regardless of the number of active participants. Conferences are listed in descending order by `expires_at`.',
      successDescription: 'Successful response with a list of conferences.',
    })
    .input(
      z.object({
        'filter[name]': z.string().exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ConferenceSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postConferences: oc
    .route({
      method: 'POST',
      path: '/conferences',
      tags: ['Conference Commands'],
      summary: 'Create conference',
      description:
        'Create a conference from an existing call leg using a `call_control_id` and a conference name. Upon creating the conference, the call will be automatically bridged to the conference. Conferences will expire after all participants have left the conference or after 4 hours regardless of the number of active participants.\n\n**Expected Webhooks:**\n\n- `conference.created`\n- `conference.participant.joined`\n- `conference.participant.left`\n- `conference.ended`\n- `conference.recording.saved`\n- `conference.floor.changed`\n',
      successDescription: 'Successful response with details about a conference.',
    })
    .input(CreateConferenceRequestSchema)
    .output(z.object({ data: ConferenceSchema.exactOptional() })),
  getConferencesConferenceIdParticipants: oc
    .route({
      method: 'GET',
      path: '/conferences/{conference_id}/participants',
      tags: ['Conference Commands'],
      summary: 'List conference participants',
      description: 'Lists conference participants',
      successDescription: 'Successful response with a list of conference participants.',
    })
    .input(
      z.object({
        conference_id: z.string(),
        'filter[muted]': z.stringbool().exactOptional(),
        'filter[on_hold]': z.stringbool().exactOptional(),
        'filter[whispering]': z.stringbool().exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ParticipantSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getConferencesId: oc
    .route({
      method: 'GET',
      path: '/conferences/{id}',
      tags: ['Conference Commands'],
      summary: 'Retrieve a conference',
      description: 'Retrieve an existing conference',
      successDescription: 'Successful response with details about a conference.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: ConferenceSchema.exactOptional() })),
  postConferencesIdActionsDialParticipant: oc
    .route({
      method: 'POST',
      path: '/conferences/{id}/actions/dial_participant',
      tags: ['Conference Commands'],
      summary: 'Dial a new participant into a conference',
      description:
        'Dials a phone number and, when the call is answered, automatically joins them into the specified conference.\n\n**Expected Webhooks:**\n\n- `call.hangup`\n- `call.answered`\n- `conference.participant.joined`\n- `conference.participant.left`\n',
      successDescription: 'Successful response upon making a conference command.',
    })
    .input(
      z.object({
        id: z.string(),
        call_control_id: z
          .string()
          .meta({
            description: 'Unique identifier and token for controlling the call',
            examples: [
              'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
            ],
          }),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        from: z
          .string()
          .meta({
            description:
              'The `from` number to be used as the caller id presented to the destination (`to` number).',
            examples: ['+18005550101'],
          }),
        hold: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the participant should be put on hold immediately after joining the conference.',
            examples: [true],
          })
          .exactOptional(),
        hold_audio_url: z
          .string()
          .meta({
            description:
              'The URL of a file to be played to the participant when they are put on hold after joining the conference. If media_name is also supplied, this is currently ignored. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
            examples: ['http://example.com/message.wav'],
          })
          .exactOptional(),
        hold_media_name: z
          .string()
          .meta({
            description:
              'The media_name of a file to be played to the participant when they are put on hold after joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
        mute: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the participant should be muted immediately after joining the conference.',
            examples: [false],
          })
          .exactOptional(),
        start_conference_on_enter: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the conference should be started after the participant joins the conference.',
            examples: [true],
          })
          .exactOptional(),
        supervisor_role: z
          .enum(['barge', 'monitor', 'none', 'whisper'])
          .meta({
            description:
              'Sets the joining participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
            examples: ['whisper'],
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'The DID or SIP URI to dial out and bridge to the given call.',
            examples: ['+18005550100 or sip:username@sip.telnyx.com'],
          }),
        whisper_call_control_ids: z
          .array(z.string())
          .meta({
            description:
              'Array of unique call_control_ids the joining supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
            examples: [
              [
                'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
                'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
              ],
            ],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() })),
  postConferencesIdActionsHold: oc
    .route({
      method: 'POST',
      path: '/conferences/{id}/actions/hold',
      tags: ['Conference Commands'],
      summary: 'Hold conference participants',
      description: 'Hold a list of participants in a conference call',
      successDescription: 'Successful response upon making a conference command.',
    })
    .input(
      z.object({
        id: z.string(),
        audio_url: z
          .string()
          .meta({
            description:
              'The URL of a file to be played to the participants when they are put on hold. media_name and audio_url cannot be used together in one request.',
            examples: ['http://example.com/message.wav'],
          })
          .exactOptional(),
        call_control_ids: z
          .array(z.string())
          .meta({
            description:
              'List of unique identifiers and tokens for controlling the call. When empty all participants will be placed on hold.',
          })
          .exactOptional(),
        media_name: z
          .string()
          .meta({
            description:
              'The media_name of a file to be played to the participants when they are put on hold. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() })),
  postConferencesIdActionsJoin: oc
    .route({
      method: 'POST',
      path: '/conferences/{id}/actions/join',
      tags: ['Conference Commands'],
      summary: 'Join a conference',
      description:
        'Join an existing call leg to a conference. Issue the Join Conference command with the conference ID in the path and the `call_control_id` of the leg you wish to join to the conference as an attribute.\n\n**Expected Webhooks:**\n\n- `conference.participant.joined`\n- `conference.participant.left`\n',
      successDescription: 'Successful response upon making a conference command.',
    })
    .input(
      z.object({
        id: z.string(),
        beep_enabled: z
          .enum(['always', 'never', 'on_enter', 'on_exit'])
          .meta({
            description:
              'Whether a beep sound should be played when the participant joins and/or leaves the conference. Can be used to override the conference-level setting.',
            examples: ['on_exit'],
          })
          .exactOptional(),
        call_control_id: z
          .string()
          .meta({
            description: 'Unique identifier and token for controlling the call',
            examples: [
              'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
            ],
          }),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        end_conference_on_exit: z
          .boolean()
          .meta({
            description:
              'Whether the conference should end and all remaining participants be hung up after the participant leaves the conference. Defaults to "false".',
            examples: [true],
          })
          .exactOptional(),
        hold: z
          .boolean()
          .meta({
            description:
              'Whether the participant should be put on hold immediately after joining the conference. Defaults to "false".',
            examples: [true],
          })
          .exactOptional(),
        hold_audio_url: z
          .string()
          .meta({
            description:
              'The URL of a file to be played to the participant when they are put on hold after joining the conference. hold_media_name and hold_audio_url cannot be used together in one request. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
            examples: ['http://example.com/message.wav'],
          })
          .exactOptional(),
        hold_media_name: z
          .string()
          .meta({
            description:
              'The media_name of a file to be played to the participant when they are put on hold after joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
        mute: z
          .boolean()
          .meta({
            description:
              'Whether the participant should be muted immediately after joining the conference. Defaults to "false".',
            examples: [true],
          })
          .exactOptional(),
        soft_end_conference_on_exit: z
          .boolean()
          .meta({
            description:
              'Whether the conference should end after the participant leaves the conference. NOTE this doesn\'t hang up the other participants. Defaults to "false".',
            examples: [true],
          })
          .exactOptional(),
        start_conference_on_enter: z
          .boolean()
          .meta({
            description:
              'Whether the conference should be started after the participant joins the conference. Defaults to "false".',
            examples: [true],
          })
          .exactOptional(),
        supervisor_role: z
          .enum(['barge', 'monitor', 'none', 'whisper'])
          .meta({
            description:
              'Sets the joining participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
            examples: ['whisper'],
          })
          .exactOptional(),
        whisper_call_control_ids: z
          .array(z.string())
          .meta({
            description:
              'Array of unique call_control_ids the joining supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
            examples: [
              [
                'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
                'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
              ],
            ],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() })),
  postConferencesIdActionsLeave: oc
    .route({
      method: 'POST',
      path: '/conferences/{id}/actions/leave',
      tags: ['Conference Commands'],
      summary: 'Leave a conference',
      description:
        'Removes a call leg from a conference and moves it back to parked state. **Expected Webhooks:**\n\n- `conference.participant.left`\n',
      successDescription: 'Successful response upon making a conference command.',
    })
    .input(
      z.object({
        id: z.string(),
        beep_enabled: z
          .enum(['always', 'never', 'on_enter', 'on_exit'])
          .meta({
            description:
              'Whether a beep sound should be played when the participant leaves the conference. Can be used to override the conference-level setting.',
            examples: ['on_exit'],
          })
          .exactOptional(),
        call_control_id: z
          .string()
          .meta({
            description: 'Unique identifier and token for controlling the call',
            examples: ['f91269aa-61d1-417f-97b3-10e020e8bc47'],
          }),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() })),
  postConferencesIdActionsMute: oc
    .route({
      method: 'POST',
      path: '/conferences/{id}/actions/mute',
      tags: ['Conference Commands'],
      summary: 'Mute conference participants',
      description: 'Mute a list of participants in a conference call',
      successDescription: 'Successful response upon making a conference command.',
    })
    .input(
      z.object({
        id: z.string(),
        call_control_ids: z
          .array(z.string())
          .meta({
            description:
              'Array of unique identifiers and tokens for controlling the call. When empty all participants will be muted.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() })),
  postConferencesIdActionsPlay: oc
    .route({
      method: 'POST',
      path: '/conferences/{id}/actions/play',
      tags: ['Conference Commands'],
      summary: 'Play audio to conference participants',
      description: 'Play audio to all or some participants on a conference call.',
      successDescription: 'Successful response upon making a conference command.',
    })
    .input(
      z.object({
        id: z.string(),
        audio_url: z
          .string()
          .meta({
            description:
              'The URL of a file to be played back in the conference. media_name and audio_url cannot be used together in one request.',
            examples: ['http://example.com/message.wav'],
          })
          .exactOptional(),
        call_control_ids: z
          .array(z.string())
          .meta({
            description:
              'List of call control ids identifying participants the audio file should be played to. If not given, the audio file will be played to the entire conference.',
          })
          .exactOptional(),
        loop: LoopcountSchema.exactOptional(),
        media_name: z
          .string()
          .meta({
            description:
              'The media_name of a file to be played back in the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() })),
  postConferencesIdActionsRecordStart: oc
    .route({
      method: 'POST',
      path: '/conferences/{id}/actions/record_start',
      tags: ['Conference Commands'],
      summary: 'Conference recording start',
      description:
        'Start recording the conference. Recording will stop on conference end, or via the Stop Recording command.\n\n**Expected Webhooks:**\n\n- `conference.recording.saved`',
      successDescription: 'Successful response upon making a conference command.',
    })
    .input(
      z.object({
        id: z.string(),
        channels: z
          .enum(['single', 'dual'])
          .meta({
            description:
              'When `dual`, final audio file will be stereo recorded with the first leg on channel A, and the rest on channel B.',
            examples: ['single'],
          }),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        format: z
          .enum(['wav', 'mp3'])
          .meta({
            description:
              'The audio file format used when storing the call recording. Can be either `mp3` or `wav`.',
            examples: ['mp3'],
          }),
        max_length: z
          .int32()
          .default(0)
          .meta({
            description:
              'Defines the maximum length for the recording in seconds. Minimum value is 0. Maximum value is 14400. Default is 0 (infinite)',
            examples: [100],
          })
          .exactOptional(),
        play_beep: z
          .boolean()
          .meta({
            description: 'If enabled, a beep sound will be played at the start of a recording.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() })),
  postConferencesIdActionsRecordStop: oc
    .route({
      method: 'POST',
      path: '/conferences/{id}/actions/record_stop',
      tags: ['Conference Commands'],
      summary: 'Conference recording stop',
      description:
        'Stop recording the conference.\n\n**Expected Webhooks:**\n\n- `conference.recording.saved`\n',
      successDescription: 'Successful response upon making a conference command.',
    })
    .input(
      z.object({
        id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() })),
  postConferencesIdActionsSpeak: oc
    .route({
      method: 'POST',
      path: '/conferences/{id}/actions/speak',
      tags: ['Conference Commands'],
      summary: 'Speak text to conference participants',
      description: 'Convert text to speech and play it to all or some participants.',
      successDescription: 'Successful response upon making a conference command.',
    })
    .input(
      z.object({
        id: z.string(),
        call_control_ids: z
          .array(z.string())
          .meta({
            description:
              'Call Control IDs of participants who will hear the spoken text. When empty all participants will hear the spoken text.',
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        language: z
          .enum([
            'arb',
            'cmn-CN',
            'cy-GB',
            'da-DK',
            'de-DE',
            'en-AU',
            'en-GB',
            'en-GB-WLS',
            'en-IN',
            'en-US',
            'es-ES',
            'es-MX',
            'es-US',
            'fr-CA',
            'fr-FR',
            'hi-IN',
            'is-IS',
            'it-IT',
            'ja-JP',
            'ko-KR',
            'nb-NO',
            'nl-NL',
            'pl-PL',
            'pt-BR',
            'pt-PT',
            'ro-RO',
            'ru-RU',
            'sv-SE',
            'tr-TR',
          ])
          .meta({ description: 'The language used to speak the text.', examples: ['en-US'] }),
        payload: z
          .string()
          .meta({
            description:
              'The text or SSML to be converted into speech. There is a 5,000 character limit.',
            examples: ['Say this to participants'],
          }),
        payload_type: z
          .enum(['text', 'ssml'])
          .default('text')
          .meta({
            description:
              'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
            examples: ['ssml'],
          })
          .exactOptional(),
        voice: z
          .enum(['male', 'female'])
          .meta({
            description: 'The gender of the voice used to speak the text.',
            examples: ['female'],
          }),
      }),
    )
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() })),
  postConferencesIdActionsStop: oc
    .route({
      method: 'POST',
      path: '/conferences/{id}/actions/stop',
      tags: ['Conference Commands'],
      summary: 'Stop audio being played on the conference',
      description: 'Stop audio being played to all or some participants on a conference call.',
      successDescription: 'Successful response upon making a conference command.',
    })
    .input(
      z.object({
        id: z.string(),
        call_control_ids: z
          .array(z.string())
          .meta({
            description:
              'List of call control ids identifying participants the audio file should stop be played to. If not given, the audio will be stoped to the entire conference.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() })),
  postConferencesIdActionsUnhold: oc
    .route({
      method: 'POST',
      path: '/conferences/{id}/actions/unhold',
      tags: ['Conference Commands'],
      summary: 'Unhold conference participants',
      description: 'Unhold a list of participants in a conference call',
      successDescription: 'Successful response upon making a conference command.',
    })
    .input(
      z.object({
        id: z.string(),
        call_control_ids: z
          .array(z.string())
          .meta({
            description:
              'List of unique identifiers and tokens for controlling the call. Enter each call control ID to be unheld.',
          }),
      }),
    )
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() })),
  postConferencesIdActionsUnmute: oc
    .route({
      method: 'POST',
      path: '/conferences/{id}/actions/unmute',
      tags: ['Conference Commands'],
      summary: 'Unmute conference participants',
      description: 'Unmute a list of participants in a conference call',
      successDescription: 'Successful response upon making a conference command.',
    })
    .input(
      z.object({
        id: z.string(),
        call_control_ids: z
          .array(z.string())
          .meta({
            description:
              'List of unique identifiers and tokens for controlling the call. Enter each call control ID to be unmuted. When empty all participants will be unmuted.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() })),
  postConferencesIdActionsUpdate: oc
    .route({
      method: 'POST',
      path: '/conferences/{id}/actions/update',
      tags: ['Conference Commands'],
      summary: 'Update conference participant',
      description: 'Update conference participant supervisor_role',
      successDescription: 'Successful response upon making a conference command.',
    })
    .input(
      z.object({
        id: z.string(),
        call_control_id: z
          .string()
          .meta({
            description: 'Unique identifier and token for controlling the call',
            examples: [
              'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
            ],
          }),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        supervisor_role: z
          .enum(['barge', 'monitor', 'none', 'whisper'])
          .meta({
            description:
              'Sets the participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
            examples: ['whisper'],
          }),
        whisper_call_control_ids: z
          .array(z.string())
          .meta({
            description:
              'Array of unique call_control_ids the supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
            examples: [
              [
                'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
                'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
              ],
            ],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() })),
  getConnections: oc
    .route({
      method: 'GET',
      path: '/connections',
      tags: ['Connections'],
      summary: 'List connections',
      description: 'Returns a list of your connections irrespective of type.',
      successDescription: 'Successful response with a list of connections.',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[connection_name][contains]': z.string().exactOptional(),
        'filter[outbound_voice_profile_id]': z
          .string()
          .meta({ examples: ['1293384261075731499'] })
          .exactOptional(),
        sort: z
          .enum(['created_at', 'connection_name', 'active'])
          .default('created_at')
          .meta({ examples: ['connection_name'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ConnectionSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getConnectionsId: oc
    .route({
      method: 'GET',
      path: '/connections/{id}',
      tags: ['Connections'],
      summary: 'Retrieve a connection',
      description:
        'Retrieves the high-level details of an existing connection. To retrieve specific authentication information, use the endpoint for the specific connection type.',
      successDescription: 'Successful response with details about a connection.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: ConnectionSchema.exactOptional() })),
  getCredentialConnections: oc
    .route({
      method: 'GET',
      path: '/credential_connections',
      tags: ['Credential Connections'],
      summary: 'List credential connections',
      description: 'Returns a list of your credential connections.',
      successDescription: 'Successful response with a list of credential connections.',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[connection_name][contains]': z.string().exactOptional(),
        'filter[outbound.outbound_voice_profile_id]': z
          .string()
          .meta({ examples: ['1293384261075731499'] })
          .exactOptional(),
        sort: z
          .enum(['created_at', 'connection_name', 'active'])
          .default('created_at')
          .meta({ examples: ['connection_name'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CredentialConnectionSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postCredentialConnections: oc
    .route({
      method: 'POST',
      path: '/credential_connections',
      tags: ['Credential Connections'],
      summary: 'Create a credential connection',
      description: 'Creates a credential connection.',
      successStatus: 201,
      successDescription: 'Successful response with details about a credential connection.',
    })
    .input(CreateCredentialConnectionRequestSchema)
    .output(z.object({ data: CredentialConnectionSchema.exactOptional() })),
  getCredentialConnectionsId: oc
    .route({
      method: 'GET',
      path: '/credential_connections/{id}',
      tags: ['Credential Connections'],
      summary: 'Retrieve a credential connection',
      description: 'Retrieves the details of an existing credential connection.',
      successDescription: 'Successful response with details about a credential connection.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: CredentialConnectionSchema.exactOptional() })),
  deleteCredentialConnectionsId: oc
    .route({
      method: 'DELETE',
      path: '/credential_connections/{id}',
      tags: ['Credential Connections'],
      summary: 'Delete a credential connection',
      description: 'Deletes an existing credential connection.',
      successDescription: 'Successful response with details about a credential connection.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: CredentialConnectionSchema.exactOptional() })),
  patchCredentialConnectionsId: oc
    .route({
      method: 'PATCH',
      path: '/credential_connections/{id}',
      tags: ['Credential Connections'],
      summary: 'Update a credential connection',
      description: 'Updates settings of an existing credential connection.',
      successDescription: 'Successful response with details about a credential connection.',
    })
    .input(
      z.object({
        id: z.string(),
        active: z.boolean().meta({ description: 'Defaults to true' }).exactOptional(),
        anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
        connection_name: z.string().exactOptional(),
        default_on_hold_comfort_noise_enabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
          })
          .exactOptional(),
        dtmf_type: DtmfTypeSchema.exactOptional(),
        encode_contact_header_enabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
          })
          .exactOptional(),
        encrypted_media: EncryptedMediaSchema.exactOptional(),
        inbound: CredentialInboundSchema.exactOptional(),
        onnet_t38_passthrough_enabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
          })
          .exactOptional(),
        outbound: CredentialOutboundSchema.exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'The password to be used as part of the credentials. Must be 8 to 128 characters long.',
            examples: ['my123secure456password789'],
          })
          .exactOptional(),
        rtcp_settings: ConnectionRtcpSettingsSchema.exactOptional(),
        sip_uri_calling_preference: z
          .enum(['disabled', 'unrestricted', 'internal'])
          .default('disabled')
          .meta({
            description:
              'This feature enables inbound SIP URI calls to your Credential Auth Connection. If enabled for all (unrestricted) then anyone who calls the SIP URI <your-username>@telnyx.com will be connected to your Connection. You can also choose to allow only calls that are originated on any Connections under your account (internal).',
          })
          .exactOptional(),
        user_name: z
          .string()
          .meta({
            description:
              'The user name to be used as part of the credentials. Must be 4-32 characters long and alphanumeric values only (no spaces or special characters).',
            examples: ['myusername123'],
          })
          .exactOptional(),
        webhook_api_version: z
          .enum(['1', '2'])
          .default('1')
          .meta({
            description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
            examples: ['1'],
          })
          .exactOptional(),
        webhook_event_failover_url: z
          .url()
          .nullable()
          .default('')
          .meta({
            description:
              "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
            examples: ['https://failover.example.com'],
          })
          .exactOptional(),
        webhook_event_url: z
          .url()
          .meta({
            description:
              "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
            examples: ['https://example.com'],
          })
          .exactOptional(),
        webhook_timeout_secs: z
          .int()
          .min(0)
          .max(30)
          .nullable()
          .default(null)
          .meta({
            description: 'Specifies how many seconds to wait before timing out a webhook.',
            examples: [25],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CredentialConnectionSchema.exactOptional() })),
  getDetailRecords: oc
    .route({
      method: 'GET',
      path: '/detail_records',
      tags: ['Detail Records'],
      summary: 'Search detail records',
      description: 'Search for any detail record across the Telnyx Platform',
      successDescription: 'Successful',
    })
    .input(
      z.object({
        'filter[record_type]': z.string(),
        'filter[date_range]': z.string().exactOptional(),
        filter: z.any().exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(50),
          )
          .default(20)
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(DetailRecordsSearchResponseSchema),
  getDocumentLinks: oc
    .route({
      method: 'GET',
      path: '/document_links',
      tags: ['Documents'],
      summary: 'List all document links',
      description: 'List all documents links ordered by created_at descending.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[document_id]': z
          .uuid()
          .meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] })
          .exactOptional(),
        'filter[linked_record_type]': z
          .string()
          .meta({ examples: ['porting_order'] })
          .exactOptional(),
        'filter[linked_resource_id]': z
          .uuid()
          .meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(DocServiceDocumentLinkSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getDocuments: oc
    .route({
      method: 'GET',
      path: '/documents',
      tags: ['Documents'],
      summary: 'List all documents',
      description: 'List all documents ordered by created_at descending.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(DocServiceDocumentSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postDocuments: oc
    .route({
      method: 'POST',
      path: '/documents',
      tags: ['Documents'],
      summary: 'Upload a document',
      description:
        'Upload a document.<br /><br />Uploaded files must be linked to a service within 30 minutes or they will be automatically deleted.',
      successDescription: 'Successful response',
    })
    .input(CreateDocServiceDocumentRequestSchema)
    .output(z.object({ data: DocServiceDocumentSchema.exactOptional() })),
  getDocumentsId: oc
    .route({
      method: 'GET',
      path: '/documents/{id}',
      tags: ['Documents'],
      summary: 'Retrieve a document',
      description: 'Retrieve a document.',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: DocServiceDocumentSchema.exactOptional() })),
  deleteDocumentsId: oc
    .route({
      method: 'DELETE',
      path: '/documents/{id}',
      tags: ['Documents'],
      summary: 'Delete a document',
      description:
        "Delete a document.<br /><br />A document can only be deleted if it's not linked to a service. If it is linked to a service, it must be unlinked prior to deleting.",
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: DocServiceDocumentSchema.exactOptional() })),
  patchDocumentsId: oc
    .route({
      method: 'PATCH',
      path: '/documents/{id}',
      tags: ['Documents'],
      summary: 'Update a document',
      description: 'Update a document.',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: DocServiceDocumentSchema.exactOptional() })),
  getDocumentsIdDownload: oc
    .route({
      method: 'GET',
      path: '/documents/{id}/download',
      tags: ['Documents'],
      summary: 'Download a document',
      description: 'Download a document.',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid() })),
  getFaxApplications: oc
    .route({
      method: 'GET',
      path: '/fax_applications',
      tags: ['Programmable Fax Applications'],
      summary: 'List all Fax Applications',
      description:
        "This endpoint returns a list of your Fax Applications inside the 'data' attribute of the response. You can adjust which applications are listed by using filters. Fax Applications are used to configure how you send and receive faxes using the Programmable Fax API with Telnyx.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[application_name][contains]': z.string().default('null').exactOptional(),
        'filter[outbound_voice_profile_id]': z
          .string()
          .meta({ examples: ['1293384261075731499'] })
          .exactOptional(),
        sort: z
          .enum(['created_at', 'connection_name', 'active'])
          .default('created_at')
          .meta({ examples: ['connection_name'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(FaxApplicationSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postFaxApplications: oc
    .route({
      method: 'POST',
      path: '/fax_applications',
      tags: ['Programmable Fax Applications'],
      summary: 'Creates a Fax Application',
      description:
        'Creates a new Fax Application based on the parameters sent in the request. The application name and webhook URL are required. Once created, you can assign phone numbers to your application using the `/phone_numbers` endpoint.',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(CreateFaxApplicationRequestSchema)
    .output(z.object({ data: FaxApplicationSchema.exactOptional() })),
  getFaxApplicationsId: oc
    .route({
      method: 'GET',
      path: '/fax_applications/{id}',
      tags: ['Programmable Fax Applications'],
      summary: 'Retrieve a Fax Application',
      description:
        "Return the details of an existing Fax Application inside the 'data' attribute of the response.",
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
    .output(z.object({ data: FaxApplicationSchema.exactOptional() })),
  deleteFaxApplicationsId: oc
    .route({
      method: 'DELETE',
      path: '/fax_applications/{id}',
      tags: ['Programmable Fax Applications'],
      summary: 'Deletes a Fax Application',
      description:
        'Permanently deletes a Fax Application. Deletion may be prevented if the application is in use by phone numbers.',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
    .output(z.object({ data: FaxApplicationSchema.exactOptional() })),
  patchFaxApplicationsId: oc
    .route({
      method: 'PATCH',
      path: '/fax_applications/{id}',
      tags: ['Programmable Fax Applications'],
      summary: 'Update a Fax Application',
      description:
        'Updates settings of an existing Fax Application based on the parameters of the request.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string().meta({ examples: ['1293384261075731499'] }),
        active: ConnectionActiveSchema.exactOptional(),
        anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
        application_name: ApplicationNameSchema,
        inbound: z
          .object({
            channel_limit: z
              .int()
              .meta({
                description:
                  'When set, this will limit the number of concurrent inbound calls to phone numbers associated with this connection.',
                examples: [10],
              })
              .exactOptional(),
            sip_subdomain: z
              .string()
              .meta({
                description:
                  'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
                examples: ['example'],
              })
              .exactOptional(),
            sip_subdomain_receive_settings: z
              .enum(['only_my_connections', 'from_anyone'])
              .default('from_anyone')
              .meta({
                description:
                  'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
                examples: ['only_my_connections'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        outbound: z
          .object({
            channel_limit: z
              .int()
              .meta({
                description:
                  'When set, this will limit the number of concurrent outbound calls to phone numbers associated with this connection.',
                examples: [10],
              })
              .exactOptional(),
            outbound_voice_profile_id: OutboundVoiceProfileIdSchema.exactOptional(),
          })
          .exactOptional(),
        webhook_event_failover_url: WebhookEventFailoverUrlSchema.exactOptional(),
        webhook_event_url: WebhookEventUrlSchema,
        webhook_timeout_secs: WebhookTimeoutSecsSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: FaxApplicationSchema.exactOptional() })),
  getFaxes: oc
    .route({
      method: 'GET',
      path: '/faxes',
      tags: ['Programmable Fax Commands'],
      summary: 'View a list of faxes',
      successDescription: 'List faxes response',
    })
    .input(
      z.object({
        'filter[created_at][gte]': z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-02-02T22:25:27.521992Z'] })
          .exactOptional(),
        'filter[created_at][gt]': z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-02-02T22:25:27.521992Z'] })
          .exactOptional(),
        'filter[created_at][lte]': z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-02-02T22:25:27.521992Z'] })
          .exactOptional(),
        'filter[created_at][lt]': z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-02-02T22:25:27.521992Z'] })
          .exactOptional(),
        'filter[direction][eq]': z
          .string()
          .meta({ examples: ['inbound'] })
          .exactOptional(),
        'filter[from][eq]': z
          .string()
          .meta({ examples: ['+13127367276'] })
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [2] })
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [2] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(FaxSchema).exactOptional(),
        meta: z
          .object({})
          .meta({ examples: [{ page_number: 2, page_size: 1, total_pages: 3, total_results: 3 }] })
          .exactOptional(),
      }),
    ),
  postFaxes: oc
    .route({
      method: 'POST',
      path: '/faxes',
      tags: ['Programmable Fax Commands'],
      summary: 'Send a fax',
      successStatus: 202,
      successDescription: 'Send fax response',
    })
    .input(SendFaxRequestSchema)
    .output(z.object({ data: FaxSchema.exactOptional() })),
  getFaxesId: oc
    .route({
      method: 'GET',
      path: '/faxes/{id}',
      tags: ['Programmable Fax Commands'],
      summary: 'View a fax',
      successDescription: 'Get fax response',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: FaxSchema.exactOptional() })),
  deleteFaxesId: oc
    .route({
      method: 'DELETE',
      path: '/faxes/{id}',
      tags: ['Programmable Fax Commands'],
      summary: 'Delete a fax',
      successStatus: 204,
      successDescription: 'The resource was deleted successfully.',
    })
    .input(z.object({ id: z.uuid() })),
  postFaxesIdActionsRefresh: oc
    .route({
      method: 'POST',
      path: '/faxes/{id}/actions/refresh',
      tags: ['Programmable Fax Commands'],
      summary: 'Refresh a fax',
      description: "Refreshes the inbound fax's media_url when it has expired",
      successDescription: 'Refresh fax response',
    })
    .input(z.object({ id: z.uuid() }))
    .output(
      z
        .object({
          result: z
            .string()
            .meta({ examples: ['ok'] })
            .exactOptional(),
        })
        .meta({ examples: [{ data: { result: 'ok' } }] }),
    ),
  getFqdnConnections: oc
    .route({
      method: 'GET',
      path: '/fqdn_connections',
      tags: ['FQDN Connections'],
      summary: 'List FQDN connections',
      description: 'Returns a list of your FQDN connections.',
      successDescription: 'Successful response with a list of FQDN connections.',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[connection_name][contains]': z.string().exactOptional(),
        sort: z
          .enum(['created_at', 'connection_name', 'active'])
          .default('created_at')
          .meta({ examples: ['connection_name'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(FqdnConnectionSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postFqdnConnections: oc
    .route({
      method: 'POST',
      path: '/fqdn_connections',
      tags: ['FQDN Connections'],
      summary: 'Create an FQDN connection',
      description: 'Creates a FQDN connection.',
      successStatus: 201,
      successDescription: 'Successful response with details about an FQDN connection.',
    })
    .input(CreateFqdnConnectionRequestSchema)
    .output(z.object({ data: FqdnConnectionSchema.exactOptional() })),
  getFqdnConnectionsId: oc
    .route({
      method: 'GET',
      path: '/fqdn_connections/{id}',
      tags: ['FQDN Connections'],
      summary: 'Retrieve an FQDN connection',
      description: 'Retrieves the details of an existing FQDN connection.',
      successDescription: 'Successful response with details about an FQDN connection.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: FqdnConnectionSchema.exactOptional() })),
  deleteFqdnConnectionsId: oc
    .route({
      method: 'DELETE',
      path: '/fqdn_connections/{id}',
      tags: ['FQDN Connections'],
      summary: 'Delete an FQDN connection',
      description: 'Deletes an FQDN connection.',
      successDescription: 'Successful response with details about an FQDN connection.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: FqdnConnectionSchema.exactOptional() })),
  patchFqdnConnectionsId: oc
    .route({
      method: 'PATCH',
      path: '/fqdn_connections/{id}',
      tags: ['FQDN Connections'],
      summary: 'Update an FQDN connection',
      description: 'Updates settings of an existing FQDN connection.',
      successDescription: 'Successful response with details about an FQDN connection.',
    })
    .input(
      z.object({
        id: z.string(),
        active: z.boolean().meta({ description: 'Defaults to true' }).exactOptional(),
        anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
        connection_name: z.string().exactOptional(),
        default_on_hold_comfort_noise_enabled: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
          })
          .exactOptional(),
        dtmf_type: DtmfTypeSchema.exactOptional(),
        encode_contact_header_enabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
          })
          .exactOptional(),
        encrypted_media: EncryptedMediaSchema.exactOptional(),
        inbound: InboundFqdnSchema.exactOptional(),
        onnet_t38_passthrough_enabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Enable on-net T38 if you prefer that the sender and receiver negotiate T38 directly when both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call according to each leg's settings.",
          })
          .exactOptional(),
        rtcp_settings: ConnectionRtcpSettingsSchema.exactOptional(),
        transport_protocol: FqdnConnectionTransportProtocolSchema.exactOptional(),
        webhook_api_version: z
          .enum(['1', '2'])
          .default('1')
          .meta({
            description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
            examples: ['1'],
          })
          .exactOptional(),
        webhook_event_failover_url: z
          .url()
          .nullable()
          .default('')
          .meta({
            description:
              "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
            examples: ['https://failover.example.com'],
          })
          .exactOptional(),
        webhook_event_url: z
          .url()
          .meta({
            description:
              "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
            examples: ['https://example.com'],
          })
          .exactOptional(),
        webhook_timeout_secs: z
          .int()
          .min(0)
          .max(30)
          .nullable()
          .default(null)
          .meta({
            description: 'Specifies how many seconds to wait before timing out a webhook.',
            examples: [25],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: FqdnConnectionSchema.exactOptional() })),
  getFqdns: oc
    .route({
      method: 'GET',
      path: '/fqdns',
      tags: ['FQDNs'],
      summary: 'List FQDNs',
      description: 'Get all FQDNs belonging to the user that match the given filters.',
      successDescription: 'Successful response with a list of FQDN connections.',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[connection_id]': z.string().exactOptional(),
        'filter[fqdn]': z
          .string()
          .meta({ examples: ['example.com'] })
          .exactOptional(),
        'filter[port]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [5060] })
          .exactOptional(),
        'filter[dns_record_type]': z
          .string()
          .meta({ examples: ['a'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(FqdnSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postFqdns: oc
    .route({
      method: 'POST',
      path: '/fqdns',
      tags: ['FQDNs'],
      summary: 'Create an FQDN',
      description: 'Create a new FQDN object.',
      successStatus: 201,
      successDescription: 'Successful response with details about an FQDN connection.',
    })
    .input(CreateFqdnRequestSchema)
    .output(z.object({ data: FqdnSchema.exactOptional() })),
  getFqdnsId: oc
    .route({
      method: 'GET',
      path: '/fqdns/{id}',
      tags: ['FQDNs'],
      summary: 'Retrieve an FQDN',
      description: 'Return the details regarding a specific FQDN.',
      successDescription: 'Successful response with details about an FQDN connection.',
    })
    .input(z.object({ id: z.string().meta({ examples: ['1517907029795014409'] }) }))
    .output(z.object({ data: FqdnSchema.exactOptional() })),
  deleteFqdnsId: oc
    .route({
      method: 'DELETE',
      path: '/fqdns/{id}',
      tags: ['FQDNs'],
      summary: 'Delete an FQDN',
      description: 'Delete an FQDN.',
      successDescription: 'Successful response with details about an FQDN connection.',
    })
    .input(z.object({ id: z.string().meta({ examples: ['1517907029795014409'] }) }))
    .output(z.object({ data: FqdnSchema.exactOptional() })),
  patchFqdnsId: oc
    .route({
      method: 'PATCH',
      path: '/fqdns/{id}',
      tags: ['FQDNs'],
      summary: 'Update an FQDN',
      description: 'Update the details of a specific FQDN.',
      successDescription: 'Successful response with details about an FQDN connection.',
    })
    .input(
      z.object({
        id: z.string().meta({ examples: ['1517907029795014409'] }),
        connection_id: z
          .string()
          .meta({ description: 'ID of the FQDN connection to which this IP should be attached.' })
          .exactOptional(),
        dns_record_type: z
          .string()
          .meta({
            description:
              "The DNS record type for the FQDN. For cases where a port is not set, the DNS record type must be 'srv'. For cases where a port is set, the DNS record type must be 'a'. If the DNS record type is 'a' and a port is not specified, 5060 will be used.",
            examples: ['a'],
          })
          .exactOptional(),
        fqdn: z
          .string()
          .meta({ description: 'FQDN represented by this resource.', examples: ['example.com'] })
          .exactOptional(),
        port: z
          .int()
          .nullable()
          .default(5060)
          .meta({ description: 'Port to use when connecting to this FQDN.', examples: [5060] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: FqdnSchema.exactOptional() })),
  getInventoryCoverage: oc
    .route({
      method: 'GET',
      path: '/inventory_coverage',
      tags: ['Inventory Level'],
      summary: 'Create an inventory coverage request',
      description:
        'Creates an inventory coverage request. If locality, npa or national_destination_code is used in groupBy, and no region or locality filters are used, the whole paginated set is returned.',
      successDescription: 'Successful response with a list of inventory coverage levels',
    })
    .input(
      z.object({
        'filter[npa]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Filter by npa' })
          .exactOptional(),
        'filter[nxx]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Filter by nxx' })
          .exactOptional(),
        'filter[administrative_area]': z
          .string()
          .meta({ description: 'Filter by administrative area' })
          .exactOptional(),
        'filter[number_type]': z
          .enum(['did', 'toll-free'])
          .meta({ description: 'Filter by number type' })
          .exactOptional(),
        'filter[phone_number_type]': z
          .enum(['local', 'toll_free', 'national', 'mobile', 'landline', 'shared_cost'])
          .meta({ description: 'Filter by phone number type' })
          .exactOptional(),
        'filter[country_code]': z
          .enum(['US', 'CA', 'GB'])
          .meta({ description: 'Filter by country. Defaults to US' })
          .exactOptional(),
        'filter[count]': z
          .stringbool()
          .meta({ description: 'Include count in the result' })
          .exactOptional(),
        'filter[groupBy]': z
          .enum(['rate_center', 'locality', 'npa', 'national_destination_code', 'nxx'])
          .meta({ description: 'Filter to group results' }),
      }),
    )
    .output(
      z.object({
        data: z.array(InventoryCoverageSchema).exactOptional(),
        meta: InventoryCoverageMetadataSchema.exactOptional(),
      }),
    ),
  getIpConnections: oc
    .route({
      method: 'GET',
      path: '/ip_connections',
      tags: ['IP Connections'],
      summary: 'List Ip connections',
      description: 'Returns a list of your IP connections.',
      successDescription: 'Successful response with a list of IP connections.',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[connection_name][contains]': z.string().exactOptional(),
        'filter[outbound.outbound_voice_profile_id]': z
          .string()
          .meta({ examples: ['1293384261075731499'] })
          .exactOptional(),
        sort: z
          .enum(['created_at', 'connection_name', 'active'])
          .default('created_at')
          .meta({ examples: ['connection_name'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(IpConnectionSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postIpConnections: oc
    .route({
      method: 'POST',
      path: '/ip_connections',
      tags: ['IP Connections'],
      summary: 'Create an Ip connection',
      description: 'Creates an IP connection.',
      successStatus: 201,
      successDescription: 'Successful response with details about an IP connection.',
    })
    .input(CreateIpConnectionRequestSchema)
    .output(z.object({ data: IpConnectionSchema.exactOptional() })),
  getIpConnectionsId: oc
    .route({
      method: 'GET',
      path: '/ip_connections/{id}',
      tags: ['IP Connections'],
      summary: 'Retrieve an Ip connection',
      description: 'Retrieves the details of an existing ip connection.',
      successDescription: 'Successful response with details about an IP connection.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: IpConnectionSchema.exactOptional() })),
  deleteIpConnectionsId: oc
    .route({
      method: 'DELETE',
      path: '/ip_connections/{id}',
      tags: ['IP Connections'],
      summary: 'Delete an Ip connection',
      description: 'Deletes an existing IP connection.',
      successDescription: 'Successful response with details about an IP connection.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: IpConnectionSchema.exactOptional() })),
  patchIpConnectionsId: oc
    .route({
      method: 'PATCH',
      path: '/ip_connections/{id}',
      tags: ['IP Connections'],
      summary: 'Update an Ip connection',
      description: 'Updates settings of an existing IP connection.',
      successDescription: 'Successful response with details about an IP connection.',
    })
    .input(
      z.object({
        id: z.string(),
        active: z.boolean().meta({ description: 'Defaults to true' }).exactOptional(),
        anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
        connection_name: z.string().exactOptional(),
        default_on_hold_comfort_noise_enabled: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
          })
          .exactOptional(),
        dtmf_type: DtmfTypeSchema.exactOptional(),
        encode_contact_header_enabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
          })
          .exactOptional(),
        encrypted_media: EncryptedMediaSchema.exactOptional(),
        inbound: InboundIpSchema.exactOptional(),
        onnet_t38_passthrough_enabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
          })
          .exactOptional(),
        outbound: OutboundIpSchema.exactOptional(),
        rtcp_settings: ConnectionRtcpSettingsSchema.exactOptional(),
        transport_protocol: z
          .enum(['UDP', 'TCP', 'TLS'])
          .default('UDP')
          .meta({
            description:
              'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
          })
          .exactOptional(),
        webhook_api_version: z
          .enum(['1', '2'])
          .default('1')
          .meta({
            description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
            examples: ['1'],
          })
          .exactOptional(),
        webhook_event_failover_url: z
          .url()
          .nullable()
          .default('')
          .meta({
            description:
              "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
            examples: ['https://failover.example.com'],
          })
          .exactOptional(),
        webhook_event_url: z
          .url()
          .meta({
            description:
              "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
            examples: ['https://example.com'],
          })
          .exactOptional(),
        webhook_timeout_secs: z
          .int()
          .min(0)
          .max(30)
          .nullable()
          .default(null)
          .meta({
            description: 'Specifies how many seconds to wait before timing out a webhook.',
            examples: [25],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: IpConnectionSchema.exactOptional() })),
  getIps: oc
    .route({
      method: 'GET',
      path: '/ips',
      tags: ['IPs'],
      summary: 'List Ips',
      description: 'Get all IPs belonging to the user that match the given filters.',
      successDescription: 'Successful response with a list of IPs.',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[connection_id]': z.string().exactOptional(),
        'filter[ip_address]': z
          .string()
          .meta({ examples: ['192.168.0.0'] })
          .exactOptional(),
        'filter[port]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [5060] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(IpSchema).exactOptional() })),
  postIps: oc
    .route({
      method: 'POST',
      path: '/ips',
      tags: ['IPs'],
      summary: 'Create an Ip',
      description: 'Create a new IP object.',
      successStatus: 201,
      successDescription: 'Successful response with details about an IP.',
    })
    .input(CreateIpRequestSchema)
    .output(z.object({ data: IpSchema.exactOptional() })),
  getIpsId: oc
    .route({
      method: 'GET',
      path: '/ips/{id}',
      tags: ['IPs'],
      summary: 'Retrieve an Ip',
      description: 'Return the details regarding a specific IP.',
      successDescription: 'Successful response with details about an IP.',
    })
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: IpSchema.exactOptional() })),
  deleteIpsId: oc
    .route({
      method: 'DELETE',
      path: '/ips/{id}',
      tags: ['IPs'],
      summary: 'Delete an Ip',
      description: 'Delete an IP.',
      successDescription: 'Successful response with details about an IP.',
    })
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: IpSchema.exactOptional() })),
  patchIpsId: oc
    .route({
      method: 'PATCH',
      path: '/ips/{id}',
      tags: ['IPs'],
      summary: 'Update an Ip',
      description: 'Update the details of a specific IP.',
      successDescription: 'Successful response with details about an IP.',
    })
    .input(
      z.object({
        id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        connection_id: z
          .string()
          .meta({ description: 'ID of the IP Connection to which this IP should be attached.' })
          .exactOptional(),
        ip_address: z
          .string()
          .meta({
            description: 'IP adddress represented by this resource.',
            examples: ['192.168.0.0'],
          }),
        port: z
          .int()
          .default(5060)
          .meta({ description: 'Port to use when connecting to this IP.', examples: [5060] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: IpSchema.exactOptional() })),
  postLedgerBillingGroupReports: oc
    .route({
      method: 'POST',
      path: '/ledger_billing_group_reports',
      tags: ['Reports'],
      summary: 'Create a ledger billing group report',
      successDescription: 'Expected ledger billing group report response to a valid request',
    })
    .input(NewLedgerBillingGroupReportSchema)
    .output(z.object({ data: LedgerBillingGroupReportSchema.exactOptional() })),
  getLedgerBillingGroupReportsId: oc
    .route({
      method: 'GET',
      path: '/ledger_billing_group_reports/{id}',
      tags: ['Reports'],
      summary: 'Retrieve a ledger billing group report',
      successDescription: 'Expected ledger billing group report response to a valid request',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: LedgerBillingGroupReportSchema.exactOptional() })),
  getManagedAccounts: oc
    .route({
      method: 'GET',
      path: '/managed_accounts',
      tags: ['Managed Accounts'],
      summary: 'Lists accounts managed by the current user.',
      description:
        'Lists the accounts managed by the current user. Users need to be explictly approved by Telnyx in order to become manager accounts.',
      successDescription: 'Successful response with a list of managed accounts.',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[email][contains]': z.string().default('null').exactOptional(),
        'filter[email][eq]': z.string().default('null').exactOptional(),
        sort: z
          .enum(['created_at', 'email'])
          .default('created_at')
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ManagedAccountSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postManagedAccounts: oc
    .route({
      method: 'POST',
      path: '/managed_accounts',
      tags: ['Managed Accounts'],
      summary: 'Create a new managed account.',
      description:
        'Create a new managed account owned by the authenticated user. You need to be explictly approved by Telnyx in order to become a manager account.',
      successDescription: 'Successful response with information about a single managed account.',
    })
    .input(CreateManagedAccountRequestSchema)
    .output(z.object({ data: ManagedAccountSchema.exactOptional() })),
  getManagedAccountsId: oc
    .route({
      method: 'GET',
      path: '/managed_accounts/{id}',
      tags: ['Managed Accounts'],
      summary: 'Retrieve a managed account',
      description: 'Retrieves the details of a single managed account.',
      successDescription: 'Successful response with information about a single managed account.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: ManagedAccountSchema.exactOptional() })),
  postManagedAccountsIdActionsDisable: oc
    .route({
      method: 'POST',
      path: '/managed_accounts/{id}/actions/disable',
      tags: ['Managed Accounts'],
      summary: 'Disables a managed account',
      description:
        'Disables a managed account, forbidding it to use Telnyx services, including sending or receiving phone calls and SMS messages. Ongoing phone calls will not be affected. The managed account and its sub-users will still be able to log in via the mission control portal.',
      successDescription: 'Successful response with information about a single managed account.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: ManagedAccountSchema.exactOptional() })),
  postManagedAccountsIdActionsEnable: oc
    .route({
      method: 'POST',
      path: '/managed_accounts/{id}/actions/enable',
      tags: ['Managed Accounts'],
      summary: 'Enables a managed account',
      description: 'Enables a managed account and its sub-users to use Telnyx services.',
      successDescription: 'Successful response with information about a single managed account.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: ManagedAccountSchema.exactOptional() })),
  getMedia: oc
    .route({
      method: 'GET',
      path: '/media',
      tags: ['Media Storage API'],
      summary: 'List uploaded media',
      description: 'Returns a list of stored media files.',
      successDescription: 'A response with a list of media resources',
    })
    .output(
      z.object({
        data: z.array(MediaResourceSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postMedia: oc
    .route({
      method: 'POST',
      path: '/media',
      tags: ['Media Storage API'],
      summary: 'Upload media',
      description: 'Upload media file to Telnyx so it can be used with other Telnyx services',
      successStatus: 201,
      successDescription: 'A response describing a media resource',
    })
    .input(UploadMediaRequestSchema)
    .output(z.object({ data: MediaResourceSchema.exactOptional() })),
  getMediaMediaName: oc
    .route({
      method: 'GET',
      path: '/media/{media_name}',
      tags: ['Media Storage API'],
      summary: 'Retrieve stored media',
      description: 'Returns the information about a stored media file.',
      successDescription: 'A response describing a media resource',
    })
    .input(z.object({ media_name: z.string() }))
    .output(z.object({ data: MediaResourceSchema.exactOptional() })),
  putMediaMediaName: oc
    .route({
      method: 'PUT',
      path: '/media/{media_name}',
      tags: ['Media Storage API'],
      summary: 'Update stored media',
      description: 'Updates a stored media file.',
      successDescription: 'A response describing a media resource',
    })
    .input(
      z.object({
        media_name: z.string(),
        media_url: z
          .string()
          .meta({
            description:
              'The URL where the media to be stored in Telnyx network is currently hosted. The maximum allowed size is 20 MB.',
            examples: ['http://www.example.com/audio.mp3'],
          })
          .exactOptional(),
        ttl_secs: z
          .int()
          .meta({
            description:
              'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
            examples: [86400],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: MediaResourceSchema.exactOptional() })),
  deleteMediaMediaName: oc
    .route({
      method: 'DELETE',
      path: '/media/{media_name}',
      tags: ['Media Storage API'],
      summary: 'Deletes stored media',
      description: 'Deletes a stored media file.',
      successStatus: 204,
      successDescription: 'The media was deleted successfully.',
    })
    .input(z.object({ media_name: z.string() })),
  getMediaMediaNameDownload: oc
    .route({
      method: 'GET',
      path: '/media/{media_name}/download',
      tags: ['Media Storage API'],
      summary: 'Download stored media',
      description: 'Downloads a stored media file.',
      successDescription: 'A response describing a media resource',
    })
    .input(z.object({ media_name: z.string() })),
  getMessageDetailRecords: oc
    .route({
      method: 'GET',
      path: '/message_detail_records',
      tags: ['MDR Search (Beta)'],
      summary: 'Fetch messaging detail records.',
      description: 'Fetch all Mdr records ',
      successDescription: 'Successful',
    })
    .input(
      z.object({
        start_date: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-07-01T00:00:00-06:00'] }),
        end_date: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-07-01T00:00:00-06:00'] }),
        id: z
          .string()
          .meta({ description: 'Message uuid', examples: ['e093fbe0-5bde-11eb-ae93-0242ac130002'] })
          .exactOptional(),
        direction: DirectionSchema.exactOptional(),
        outbound_profile_id: z
          .string()
          .meta({
            description:
              'Configured profile id. New profiles can be created and configured on Telnyx portal',
            examples: ['30ef55db-c4a2-4c4a-9804-a68077973d07'],
          })
          .exactOptional(),
        cld: z
          .string()
          .meta({ description: 'Destination number', examples: ['+15551237654'] })
          .exactOptional(),
        cli: z
          .string()
          .meta({ description: 'Origination number', examples: ['+15551237654'] })
          .exactOptional(),
        status: MessageStatusSchema.exactOptional(),
        message_type: MessageTypeSchema.exactOptional(),
        country_iso: z
          .string()
          .meta({ description: 'Destination number ISO country code', examples: ['US'] })
          .exactOptional(),
        error: z
          .string()
          .meta({ description: 'Reported error code', examples: ['40001'] })
          .exactOptional(),
        normalized_carrier: z
          .string()
          .meta({ description: 'Carrier', examples: ['Verizon'] })
          .exactOptional(),
        tag: z
          .string()
          .meta({ description: 'Specified tag', examples: ['Tag1'] })
          .exactOptional(),
        mcc: z
          .string()
          .meta({ description: 'Mobile country code', examples: ['204'] })
          .exactOptional(),
        mnc: z
          .string()
          .meta({ description: 'Mobile network code', examples: ['01'] })
          .exactOptional(),
        product: ProductSchema.exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(50),
          )
          .default(20)
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              "Field used to order the data. If no field is specified, default value is 'created_at'",
            examples: ['created_at'],
          })
          .exactOptional(),
      }),
    )
    .output(MdrGetDetailResponseSchema),
  getMessageDetailRecordsIdMessageBody: oc
    .route({
      method: 'GET',
      path: '/message_detail_records/{id}/message_body',
      tags: ['MDR Search (Beta)'],
      summary: 'Fetch message body by id.',
      description: 'Fetch Mdr message body ',
      successDescription: 'Successful',
    })
    .input(
      z.object({ id: z.string().meta({ examples: ['ee5d9b20-15db-4b86-a5d7-9c32bfa7b47e'] }) }),
    )
    .output(MdrMessageBodyResponseSchema),
  postMessages: oc
    .route({
      method: 'POST',
      path: '/messages',
      tags: ['Messages'],
      summary: 'Send a message',
      description:
        'Send a message with a Phone Number, Alphanumeric Sender ID, Short Code or Number Pool.\n\nThis endpoint allows you to send a message with any messaging resource.\nCurrent messaging resources include: long-code, short-code, number-pool, and\nalphanumeric-sender-id.\n',
      successDescription: 'Successful response with details about a message.',
    })
    .input(CreateMessageRequestSchema)
    .output(z.object({ data: OutboundMessagePayloadSchema.exactOptional() })),
  postMessagesLongCode: oc
    .route({
      method: 'POST',
      path: '/messages/long_code',
      tags: ['Messages'],
      summary: 'Send a long code message',
      successDescription: 'Successful response with details about a message.',
    })
    .input(CreateLongCodeMessageRequestSchema)
    .output(z.object({ data: OutboundMessagePayloadSchema.exactOptional() })),
  postMessagesNumberPool: oc
    .route({
      method: 'POST',
      path: '/messages/number_pool',
      tags: ['Messages'],
      summary: 'Send a message using number pool',
      successDescription: 'Successful response with details about a message.',
    })
    .input(CreateNumberPoolMessageRequestSchema)
    .output(z.object({ data: OutboundMessagePayloadSchema.exactOptional() })),
  postMessagesShortCode: oc
    .route({
      method: 'POST',
      path: '/messages/short_code',
      tags: ['Messages'],
      summary: 'Send a short code message',
      successDescription: 'Successful response with details about a message.',
    })
    .input(CreateShortCodeMessageRequestSchema)
    .output(z.object({ data: OutboundMessagePayloadSchema.exactOptional() })),
  getMessagesId: oc
    .route({
      method: 'GET',
      path: '/messages/{id}',
      tags: ['Messages'],
      summary: 'Retrieve a message',
      description:
        'Note: This API endpoint can only retrieve messages that are no older than 10 days since their creation. If you require messages older than this, please generate an [MDR report.](https://developers.telnyx.com/docs/api/v1/reports/MDR-Reports)',
      successDescription: 'Successful response with details about a message.',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: OutboundMessagePayloadSchema.exactOptional() })),
  getMessagingHostedNumberOrders: oc
    .route({
      method: 'GET',
      path: '/messaging_hosted_number_orders',
      tags: ['Messaging Hosted Number'],
      summary: 'List messaging hosted number orders',
      successDescription: 'Successful response with a list of messaging hosted number orders.',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(MessagingHostedNumberOrderSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postMessagingHostedNumberOrders: oc
    .route({
      method: 'POST',
      path: '/messaging_hosted_number_orders',
      tags: ['Messaging Hosted Number'],
      summary: 'Create a messaging hosted number order',
      successDescription: 'Successful response with details about a messaging hosted number order.',
    })
    .input(CreateMessagingHostedNumberOrderRequestSchema)
    .output(z.object({ data: MessagingHostedNumberOrderSchema.exactOptional() })),
  getMessagingHostedNumberOrdersId: oc
    .route({
      method: 'GET',
      path: '/messaging_hosted_number_orders/{id}',
      tags: ['Messaging Hosted Number'],
      summary: 'Retrieve a messaging hosted number order',
      successDescription: 'Successful response with details about a messaging hosted number order.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: MessagingHostedNumberOrderSchema.exactOptional() })),
  postMessagingHostedNumberOrdersIdActionsFileUpload: oc
    .route({
      method: 'POST',
      path: '/messaging_hosted_number_orders/{id}/actions/file_upload',
      tags: ['Messaging Hosted Number'],
      summary: 'Upload file required for a messaging hosted number order',
      successDescription: 'Successful response with details about a messaging hosted number order.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: MessagingHostedNumberOrderSchema.exactOptional() })),
  deleteMessagingHostedNumbersId: oc
    .route({
      method: 'DELETE',
      path: '/messaging_hosted_numbers/{id}',
      tags: ['Messaging Hosted Number'],
      summary: 'Delete a messaging hosted number',
      successDescription: 'Successful response with details about a messaging hosted number.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: HostedNumberSchema.exactOptional() })),
  getMessagingProfileMetrics: oc
    .route({
      method: 'GET',
      path: '/messaging_profile_metrics',
      tags: ['Messaging Profiles'],
      summary: 'List messaging profile metrics',
      successDescription: 'Successful response with a list of messaging profile metrics.',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        id: z.uuid().exactOptional(),
        time_frame: z.enum(['1h', '3h', '24h', '3d', '7d', '30d']).default('24h').exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(MessagingProfileHighLevelMetricsSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getMessagingProfiles: oc
    .route({
      method: 'GET',
      path: '/messaging_profiles',
      tags: ['Messaging Profiles'],
      summary: 'List messaging profiles',
      successDescription: 'Successful response with a list of messaging profiles.',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(MessagingProfileSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postMessagingProfiles: oc
    .route({
      method: 'POST',
      path: '/messaging_profiles',
      tags: ['Messaging Profiles'],
      summary: 'Create a messaging profile',
      successDescription: 'Successful response with details about a messaging profile.',
    })
    .input(CreateMessagingProfileRequestSchema)
    .output(z.object({ data: MessagingProfileSchema.exactOptional() })),
  getMessagingProfilesId: oc
    .route({
      method: 'GET',
      path: '/messaging_profiles/{id}',
      tags: ['Messaging Profiles'],
      summary: 'Retrieve a messaging profile',
      successDescription: 'Successful response with details about a messaging profile.',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: MessagingProfileSchema.exactOptional() })),
  deleteMessagingProfilesId: oc
    .route({
      method: 'DELETE',
      path: '/messaging_profiles/{id}',
      tags: ['Messaging Profiles'],
      summary: 'Delete a messaging profile',
      successDescription: 'Successful response with details about a messaging profile.',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: MessagingProfileSchema.exactOptional() })),
  patchMessagingProfilesId: oc
    .route({
      method: 'PATCH',
      path: '/messaging_profiles/{id}',
      tags: ['Messaging Profiles'],
      summary: 'Update a messaging profile',
      successDescription: 'Successful response with details about a messaging profile.',
    })
    .input(
      z.object({
        id: z.uuid(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 formatted date indicating when the resource was created.',
            readOnly: true,
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'Specifies whether the messaging profile is enabled or not.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'A user friendly name for the messaging profile.' })
          .exactOptional(),
        number_pool_settings: NumberPoolSettingsSchema.exactOptional(),
        record_type: z
          .literal('messaging_profile')
          .meta({ description: 'Identifies the type of the resource.', readOnly: true })
          .exactOptional(),
        updated_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 formatted date indicating when the resource was updated.',
            readOnly: true,
          })
          .exactOptional(),
        url_shortener_settings: UrlShortenerSettingsSchema.exactOptional(),
        v1_secret: z
          .string()
          .meta({ description: 'Secret used to authenticate with v1 endpoints.' })
          .exactOptional(),
        webhook_api_version: z
          .enum(['1', '2', '2010-04-01'])
          .meta({
            description:
              'Determines which webhook format will be used, Telnyx API v1, v2, or a legacy 2010-04-01 format.',
          })
          .exactOptional(),
        webhook_failover_url: z
          .url()
          .nullable()
          .meta({
            description:
              'The failover URL where webhooks related to this messaging profile will be sent if sending to the primary URL fails.',
          })
          .exactOptional(),
        webhook_url: z
          .url()
          .nullable()
          .meta({
            description: 'The URL where webhooks related to this messaging profile will be sent.',
          })
          .exactOptional(),
        whitelisted_destinations: z
          .array(
            z
              .string()
              .regex(/^[A-Z]{2}$/)
              .meta({ description: 'ISO 3166-1 alpha-2 country code.' }),
          )
          .nullable()
          .meta({
            description:
              'Destinations to which the messaging profile is allowed to send. If set to `null`, all destinations will be allowed. Setting a value of `["*"]` has the equivalent effect. The elements in the list must be valid ISO 3166-1 alpha-2 country codes.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: MessagingProfileSchema.exactOptional() })),
  getMessagingProfilesIdMetrics: oc
    .route({
      method: 'GET',
      path: '/messaging_profiles/{id}/metrics',
      tags: ['Messaging Profiles'],
      summary: 'Retrieve messaging profile metrics',
      successDescription: "Successful response with details about a messaging profile's metrics.",
    })
    .input(
      z.object({
        id: z.uuid(),
        time_frame: z.enum(['1h', '3h', '24h', '3d', '7d', '30d']).default('24h').exactOptional(),
      }),
    )
    .output(z.object({ data: MessagingProfileDetailedMetricsSchema.exactOptional() })),
  getMessagingProfilesIdPhoneNumbers: oc
    .route({
      method: 'GET',
      path: '/messaging_profiles/{id}/phone_numbers',
      tags: ['Messaging Profiles'],
      summary: 'List phone numbers associated with a messaging profile',
      successDescription: 'Successful response with a list of messaging profile phone numbers.',
    })
    .input(
      z.object({
        id: z.uuid(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(PhoneNumberWithMessagingSettingsSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getMessagingProfilesIdShortCodes: oc
    .route({
      method: 'GET',
      path: '/messaging_profiles/{id}/short_codes',
      tags: ['Messaging Profiles'],
      summary: 'List short codes associated with a messaging profile',
      successDescription: 'Successful response with a list of messaging profile short codes.',
    })
    .input(
      z.object({
        id: z.uuid(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ShortCodeSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getMessagingUrlDomains: oc
    .route({
      method: 'GET',
      path: '/messaging_url_domains',
      tags: ['Messaging URL Domains'],
      summary: 'List messaging URL domains',
      successDescription: 'Successful response with details about a messaging URL domain.',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(MessagingUrlDomainSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getMobileOperatorNetworks: oc
    .route({
      method: 'GET',
      path: '/mobile_operator_networks',
      tags: ['Mobile Operator Networks'],
      summary: 'List mobile operator networks',
      description:
        "Telnyx has a set of GSM mobile operators partners that are available through our mobile network roaming. This resource is entirely managed by Telnyx and may change over time. That means that this resource won't allow any write operations for it. Still, it's available so it can be used as a support resource that can be related to other resources or become a configuration option.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[name][starts_with]': z
          .string()
          .meta({ examples: ['AT'] })
          .exactOptional(),
        'filter[name][contains]': z
          .string()
          .meta({ examples: ['T&T'] })
          .exactOptional(),
        'filter[name][ends_with]': z
          .string()
          .meta({ examples: ['T'] })
          .exactOptional(),
        'filter[country_code]': z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        'filter[mcc]': z
          .string()
          .meta({ examples: ['310'] })
          .exactOptional(),
        'filter[mnc]': z
          .string()
          .meta({ examples: ['410'] })
          .exactOptional(),
        'filter[tadig]': z
          .string()
          .meta({ examples: ['USACG'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(MobileOperatorNetworkSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getNotificationChannels: oc
    .route({
      method: 'GET',
      path: '/notification_channels',
      tags: ['Notifications'],
      summary: 'List notification channels',
      description: 'List notification channels.',
      successDescription: 'Returns a list of notification channels.',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[channel_type_id][eq]': z
          .enum(['webhook', 'sms', 'email', 'voice'])
          .meta({ examples: ['webhook'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(NotificationChannelSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postNotificationChannels: oc
    .route({
      method: 'POST',
      path: '/notification_channels',
      tags: ['Notifications'],
      summary: 'Create a notification channel',
      description: 'Create a notification channel.',
      successDescription: 'A Notification Channel response',
    })
    .input(NotificationChannelSchema)
    .output(z.object({ data: NotificationChannelSchema.exactOptional() })),
  getNotificationChannelsId: oc
    .route({
      method: 'GET',
      path: '/notification_channels/{id}',
      tags: ['Notifications'],
      summary: 'Retrieve a notification channel',
      description: 'Retrieve a notification channel.',
      successDescription: 'A Notification Channel response',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: NotificationChannelSchema.exactOptional() })),
  deleteNotificationChannelsId: oc
    .route({
      method: 'DELETE',
      path: '/notification_channels/{id}',
      tags: ['Notifications'],
      summary: 'Delete a notification channel',
      description: 'Delete a notification channel.',
      successDescription: 'A Notification Channel response',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: NotificationChannelSchema.exactOptional() })),
  patchNotificationChannelsId: oc
    .route({
      method: 'PATCH',
      path: '/notification_channels/{id}',
      tags: ['Notifications'],
      summary: 'Update a notification channel',
      description: 'Update a notification channel.',
      successDescription: 'A Notification Channel response',
    })
    .input(
      z.object({
        id: z.uuid(),
        channel_destination: z
          .string()
          .meta({
            description: 'The destination associated with the channel type.',
            examples: ['+13125550000'],
          })
          .exactOptional(),
        channel_type_id: z
          .enum(['sms', 'voice', 'email', 'webhook'])
          .meta({ description: 'A Channel Type ID' })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 formatted date indicating when the resource was created.',
            examples: ['2019-10-15T10:07:15.527Z'],
            readOnly: true,
          })
          .exactOptional(),
        notification_profile_id: z
          .string()
          .meta({
            description: 'A UUID reference to the associated Notification Profile.',
            examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'],
          })
          .exactOptional(),
        updated_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 formatted date indicating when the resource was updated.',
            examples: ['2019-10-15T10:07:15.527Z'],
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: NotificationChannelSchema.exactOptional() })),
  getNotificationEventConditions: oc
    .route({
      method: 'GET',
      path: '/notification_event_conditions',
      tags: ['Notifications'],
      summary: 'List all Notifications Events Conditions',
      description: 'Returns a list of your notifications events conditions.',
      successDescription: 'Returns a list of notification event conditions available.',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[associated_record_type][eq]': z
          .enum(['account', 'phone_number'])
          .meta({ examples: ['phone_number'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(NotificationEventConditionSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getNotificationEvents: oc
    .route({
      method: 'GET',
      path: '/notification_events',
      tags: ['Notifications'],
      summary: 'List all Notifications Events',
      description: 'Returns a list of your notifications events.',
      successDescription: 'Returns a list of notification events available.',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(NotificationEventSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getNotificationProfiles: oc
    .route({
      method: 'GET',
      path: '/notification_profiles',
      tags: ['Notifications'],
      summary: 'List all Notifications Profiles',
      description: 'Returns a list of your notifications profiles.',
      successDescription: 'Returns a list of notification profiles.',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(NotificationProfileSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postNotificationProfiles: oc
    .route({
      method: 'POST',
      path: '/notification_profiles',
      tags: ['Notifications'],
      summary: 'Create a notification profile',
      description: 'Create a notification profile.',
      successDescription: 'A Notification Profile response',
    })
    .input(NotificationProfileSchema)
    .output(z.object({ data: NotificationProfileSchema.exactOptional() })),
  getNotificationProfilesId: oc
    .route({
      method: 'GET',
      path: '/notification_profiles/{id}',
      tags: ['Notifications'],
      summary: 'Retrieve a notification profile',
      description: 'Retrieve a notification profile.',
      successDescription: 'A Notification Profile response',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: NotificationProfileSchema.exactOptional() })),
  deleteNotificationProfilesId: oc
    .route({
      method: 'DELETE',
      path: '/notification_profiles/{id}',
      tags: ['Notifications'],
      summary: 'Delete a notification profile',
      description: 'Delete a notification profile.',
      successDescription: 'A Notification Profile response',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: NotificationProfileSchema.exactOptional() })),
  patchNotificationProfilesId: oc
    .route({
      method: 'PATCH',
      path: '/notification_profiles/{id}',
      tags: ['Notifications'],
      summary: 'Update a notification profile',
      description: 'Update a notification profile.',
      successDescription: 'A Notification Profile response',
    })
    .input(
      z.object({
        id: z.uuid(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 formatted date indicating when the resource was created.',
            examples: ['2019-10-15T10:07:15.527Z'],
            readOnly: true,
          })
          .exactOptional(),
        name: z.string().meta({ description: 'A human readable name.' }).exactOptional(),
        updated_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 formatted date indicating when the resource was updated.',
            examples: ['2019-10-15T10:07:15.527Z'],
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: NotificationProfileSchema.exactOptional() })),
  getNotificationSettings: oc
    .route({
      method: 'GET',
      path: '/notification_settings',
      tags: ['Notifications'],
      summary: 'List notification settings',
      description: 'List notification settings.',
      successDescription: 'Returns a list of notification settings.',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[notification_profile_id][eq]': z
          .string()
          .meta({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })
          .exactOptional(),
        'filter[notification_channel][eq]': z
          .string()
          .meta({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })
          .exactOptional(),
        'filter[notification_event_condition_id][eq]': z
          .string()
          .meta({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })
          .exactOptional(),
        'filter[associated_record_type][eq]': z
          .enum(['account', 'phone_number'])
          .meta({ examples: ['phone_number'] })
          .exactOptional(),
        'filter[status][eq]': z
          .enum([
            'enabled',
            'enable-received',
            'enable-pending',
            'enable-submtited',
            'delete-received',
            'delete-pending',
            'delete-submitted',
            'deleted',
          ])
          .meta({ examples: ['enable-received'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(NotificationSettingSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postNotificationSettings: oc
    .route({
      method: 'POST',
      path: '/notification_settings',
      tags: ['Notifications'],
      summary: 'Add a Notification Setting',
      description: 'Add a notification setting.',
      successDescription: 'A Notification Setting response',
    })
    .input(NotificationSettingSchema)
    .output(z.object({ data: NotificationSettingSchema.exactOptional() })),
  getNotificationSettingsId: oc
    .route({
      method: 'GET',
      path: '/notification_settings/{id}',
      tags: ['Notifications'],
      summary: 'Retrieve a notification setting',
      description: 'Retrieve a notification setting.',
      successDescription: 'A Notification Setting response',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: NotificationSettingSchema.exactOptional() })),
  deleteNotificationSettingsId: oc
    .route({
      method: 'DELETE',
      path: '/notification_settings/{id}',
      tags: ['Notifications'],
      summary: 'Delete a notification setting',
      description: 'Delete a notification setting.',
      successDescription: 'A Notification Setting response',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: NotificationSettingSchema.exactOptional() })),
  getNumberBlockOrders: oc
    .route({
      method: 'GET',
      path: '/number_block_orders',
      tags: ['Number Block Orders'],
      summary: 'List number block orders',
      description: 'Get a paginated list of number block orders.',
      successDescription: 'Successful response with a list of number block orders.',
    })
    .input(
      z.object({
        'filter[status]': z
          .string()
          .meta({ examples: ['pending'] })
          .exactOptional(),
        'filter[created_at][gt]': z
          .string()
          .meta({ examples: ['2018-01-01T00:00:00.000000Z'] })
          .exactOptional(),
        'filter[created_at][lt]': z
          .string()
          .meta({ examples: ['2018-01-01T00:00:00.000000Z'] })
          .exactOptional(),
        'filter[phone_numbers.starting_number]': z
          .string()
          .meta({ examples: ['+19705555000'] })
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(NumberBlockOrderSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postNumberBlockOrders: oc
    .route({
      method: 'POST',
      path: '/number_block_orders',
      tags: ['Number Block Orders'],
      summary: 'Create a number block order',
      description: 'Creates a phone number block order.',
      successDescription: 'Successful response with details about a number block order.',
    })
    .input(CreateNumberBlockOrderRequestSchema)
    .output(z.object({ data: NumberBlockOrderSchema.exactOptional() })),
  getNumberBlockOrdersNumberBlockOrderId: oc
    .route({
      method: 'GET',
      path: '/number_block_orders/{number_block_order_id}',
      tags: ['Number Block Orders'],
      summary: 'Retrieve a number block order',
      description: 'Get an existing phone number block order.',
      successDescription: 'Successful response with details about a number block order.',
    })
    .input(z.object({ number_block_order_id: z.string() }))
    .output(z.object({ data: NumberBlockOrderSchema.exactOptional() })),
  getNumberLookupPhoneNumber: oc
    .route({
      method: 'GET',
      path: '/number_lookup/{phone_number}',
      tags: ['Number Lookup'],
      summary: 'Lookup phone number data',
      description: 'Returns information about the provided phone number.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        phone_number: z.string().meta({ examples: ['+18665552368'] }),
        type: z.enum(['carrier', 'caller-name']).exactOptional(),
      }),
    )
    .output(z.object({ data: NumberLookupRecordSchema.exactOptional() })),
  getNumberOrderDocuments: oc
    .route({
      method: 'GET',
      path: '/number_order_documents',
      tags: ['Number Order Documents'],
      summary: 'List number order documents',
      description: 'Gets a paginated list of number order documents.',
      successDescription: 'Successful response with a list of number order documents.',
    })
    .input(
      z.object({
        'filter[requirement_id]': z.string().exactOptional(),
        'filter[created_at][gt]': z.string().exactOptional(),
        'filter[created_at][lt]': z.string().exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(NumberOrderDocumentSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postNumberOrderDocuments: oc
    .route({
      method: 'POST',
      path: '/number_order_documents',
      tags: ['Number Order Documents'],
      summary: 'Create a number order document',
      description: 'Upload a phone number order document.',
      successDescription: 'Successful response with details about a number order document.',
    })
    .input(CreateNumberOrderDocumentRequestSchema)
    .output(z.object({ data: NumberOrderDocumentSchema.exactOptional() })),
  getNumberOrderDocumentsNumberOrderDocumentId: oc
    .route({
      method: 'GET',
      path: '/number_order_documents/{number_order_document_id}',
      tags: ['Number Order Documents'],
      summary: 'Retrieve a number order document',
      description: 'Gets a single number order document.',
      successDescription: 'Successful response with details about a number order document.',
    })
    .input(z.object({ number_order_document_id: z.string() }))
    .output(z.object({ data: NumberOrderDocumentSchema.exactOptional() })),
  patchNumberOrderDocumentsNumberOrderDocumentId: oc
    .route({
      method: 'PATCH',
      path: '/number_order_documents/{number_order_document_id}',
      tags: ['Number Order Documents'],
      summary: 'Update a number order document',
      description: 'Updates a number order document.',
      successDescription: 'Successful response with details about a number order document.',
    })
    .input(
      z.object({
        number_order_document_id: z.string(),
        created_at: z
          .string()
          .meta({
            description:
              'An ISO 8901 datetime string denoting when the number order document was uploaded.',
            examples: ['2018-01-01T00:00:00.000000Z'],
            readOnly: true,
          })
          .exactOptional(),
        customer_reference: z
          .string()
          .meta({
            description: 'A customer reference string for customer look ups.',
            examples: ['MY REF 001'],
          })
          .exactOptional(),
        file_id: z
          .string()
          .meta({
            description: 'The id of the file to associate as a number order document.',
            examples: ['1e3c5822-0362-4702-8e46-5a129f0d3976'],
          })
          .exactOptional(),
        id: z
          .uuid()
          .meta({ examples: ['387d1e31-a218-4375-8151-103f2d5e2d2c'], readOnly: true })
          .exactOptional(),
        record_type: z
          .string()
          .meta({ examples: ['number_order_document'], readOnly: true })
          .exactOptional(),
        requirement_type: z
          .enum(['address_proof', 'identification', 'reg_form'])
          .meta({ readOnly: true })
          .exactOptional(),
        requirements_id: z
          .string()
          .meta({
            description: 'Unique id for a requirement.',
            examples: ['36aaf27d-986b-493c-bd1b-de16af2e4292'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: NumberOrderDocumentSchema.exactOptional() })),
  getNumberOrderPhoneNumbers: oc
    .route({
      method: 'GET',
      path: '/number_order_phone_numbers',
      tags: ['Number Orders'],
      summary: 'Retrieve a list of phone numbers associated to orders',
      description: 'Get a list of phone numbers associated to orders.',
      successDescription: 'Successful response with a list of number order phone numbers.',
    })
    .output(
      z.object({
        data: z.array(NumberOrderPhoneNumberSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getNumberOrderPhoneNumbersNumberOrderPhoneNumberId: oc
    .route({
      method: 'GET',
      path: '/number_order_phone_numbers/{number_order_phone_number_id}',
      tags: ['Number Orders'],
      summary: 'Retrieve a number order phone number.',
      description: 'Get an existing number order phone number.',
      successDescription: 'Successful response with details about a number order phone number.',
    })
    .input(z.object({ number_order_phone_number_id: z.string() }))
    .output(z.object({ data: NumberOrderPhoneNumberSchema.exactOptional() })),
  patchNumberOrderPhoneNumbersNumberOrderPhoneNumberId: oc
    .route({
      method: 'PATCH',
      path: '/number_order_phone_numbers/{number_order_phone_number_id}',
      tags: ['Number Orders'],
      summary: 'Update a number order phone number.',
      description: 'Updates a number order phone number.',
      successDescription: 'Successful response with details about a number order phone number.',
    })
    .input(
      z.object({
        number_order_phone_number_id: z.string(),
        regulatory_requirements: z.array(UpdateRegulatoryRequirementSchema).exactOptional(),
      }),
    )
    .output(z.object({ data: NumberOrderPhoneNumberSchema.exactOptional() })),
  getNumberOrders: oc
    .route({
      method: 'GET',
      path: '/number_orders',
      tags: ['Number Orders'],
      summary: 'List number orders',
      description: 'Get a paginated list of number orders.',
      successDescription: 'Successful response with a list of number orders.',
    })
    .input(
      z.object({
        'filter[status]': z.string().exactOptional(),
        'filter[created_at][gt]': z.string().exactOptional(),
        'filter[created_at][lt]': z.string().exactOptional(),
        'filter[phone_numbers_count]': z.string().exactOptional(),
        'filter[customer_reference]': z.string().exactOptional(),
        'filter[requirements_met]': z.stringbool().exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(NumberOrderSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postNumberOrders: oc
    .route({
      method: 'POST',
      path: '/number_orders',
      tags: ['Number Orders'],
      summary: 'Create a number order',
      description: 'Creates a phone number order.',
      successDescription: 'Successful response with details about a number order.',
    })
    .input(CreateNumberOrderRequestSchema)
    .output(z.object({ data: NumberOrderWithPhoneNumbersSchema.exactOptional() })),
  getNumberOrdersNumberOrderId: oc
    .route({
      method: 'GET',
      path: '/number_orders/{number_order_id}',
      tags: ['Number Orders'],
      summary: 'Retrieve a number order',
      description: 'Get an existing phone number order.',
      successDescription: 'Successful response with details about a number order.',
    })
    .input(z.object({ number_order_id: z.string() }))
    .output(z.object({ data: NumberOrderWithPhoneNumbersSchema.exactOptional() })),
  patchNumberOrdersNumberOrderId: oc
    .route({
      method: 'PATCH',
      path: '/number_orders/{number_order_id}',
      tags: ['Number Orders'],
      summary: 'Update a number order',
      description: 'Updates a phone number order.',
      successDescription: 'Successful response with details about a number order.',
    })
    .input(
      z.object({
        number_order_id: z.string(),
        created_at: z
          .string()
          .meta({
            description: 'An ISO 8901 datetime string denoting when the number order was created.',
            examples: ['2018-01-01T00:00:00.000000Z'],
            readOnly: true,
          })
          .exactOptional(),
        customer_reference: z
          .string()
          .meta({
            description: 'A customer reference string for customer look ups.',
            examples: ['MY REF 001'],
          })
          .exactOptional(),
        id: z
          .uuid()
          .meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'], readOnly: true })
          .exactOptional(),
        phone_numbers: z.array(PhoneNumberSchema).meta({ writeOnly: true }).exactOptional(),
        phone_numbers_count: z
          .int()
          .meta({
            description: 'The count of phone numbers in the number order.',
            examples: [1],
            readOnly: true,
          })
          .exactOptional(),
        record_type: z
          .string()
          .meta({ examples: ['number_order'], readOnly: true })
          .exactOptional(),
        requirements_met: z
          .boolean()
          .meta({
            description:
              'True if all requirements are met for every phone number, false otherwise.',
            examples: [true],
            readOnly: true,
          })
          .exactOptional(),
        status: z
          .enum(['pending', 'success', 'failure'])
          .meta({ description: 'The status of the order.', readOnly: true })
          .exactOptional(),
        updated_at: z
          .string()
          .meta({
            description: 'An ISO 8901 datetime string for when the number order was updated.',
            examples: ['2018-01-01T00:00:00.000000Z'],
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: NumberOrderWithPhoneNumbersSchema.exactOptional() })),
  getNumberReservations: oc
    .route({
      method: 'GET',
      path: '/number_reservations',
      tags: ['Number Reservations'],
      summary: 'List number reservations',
      description: 'Gets a paginated list of phone number reservations.',
      successDescription: 'Successful response with a list of number reservations.',
    })
    .input(
      z.object({
        'filter[status]': z.string().exactOptional(),
        'filter[created_at][gt]': z.string().exactOptional(),
        'filter[created_at][lt]': z.string().exactOptional(),
        'filter[phone_numbers.phone_number]': z.string().exactOptional(),
        'filter[customer_reference]': z.string().exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(NumberReservationSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postNumberReservations: oc
    .route({
      method: 'POST',
      path: '/number_reservations',
      tags: ['Number Reservations'],
      summary: 'Create a number reservation',
      description: 'Creates a Phone Number Reservation for multiple numbers.',
      successDescription: 'Successful response with details about a number reservation.',
    })
    .input(CreateNumberReservationRequestSchema)
    .output(z.object({ data: NumberReservationSchema.exactOptional() })),
  getNumberReservationsNumberReservationId: oc
    .route({
      method: 'GET',
      path: '/number_reservations/{number_reservation_id}',
      tags: ['Number Reservations'],
      summary: 'Retrieve a number reservation',
      description: 'Gets a single phone number reservation.',
      successDescription: 'Successful response with details about a number reservation.',
    })
    .input(z.object({ number_reservation_id: z.string() }))
    .output(z.object({ data: NumberReservationSchema.exactOptional() })),
  postNumberReservationsNumberReservationIdActionsExtend: oc
    .route({
      method: 'POST',
      path: '/number_reservations/{number_reservation_id}/actions/extend',
      tags: ['Number Reservations'],
      summary: 'Extend a number reservation',
      description: 'Extends reservation expiry time on all phone numbers.',
      successDescription: 'Successful response with details about a number reservation.',
    })
    .input(z.object({ number_reservation_id: z.string() }))
    .output(z.object({ data: NumberReservationSchema.exactOptional() })),
  getOtaUpdates: oc
    .route({
      method: 'GET',
      path: '/ota_updates',
      tags: ['OTA updates'],
      summary: 'List OTA updates',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[status]': z
          .enum(['in-progress', 'completed', 'failed'])
          .meta({ examples: ['in-progress'] })
          .exactOptional(),
        'filter[sim_card_id]': z.string().exactOptional(),
        'filter[type]': z
          .literal('sim_card_network_preferences')
          .meta({ examples: ['sim_card_network_preferences'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(SimplifiedOTAUpdateSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getOtaUpdatesId: oc
    .route({
      method: 'GET',
      path: '/ota_updates/{id}',
      tags: ['OTA updates'],
      summary: 'Get OTA update',
      description: 'This API returns the details of an Over the Air (OTA) update.',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: CompleteOTAUpdateSchema.exactOptional() })),
  getOutboundVoiceProfiles: oc
    .route({
      method: 'GET',
      path: '/outbound_voice_profiles',
      tags: ['Outbound Voice Profiles'],
      summary: 'Get all outbound voice profiles',
      description:
        'Get all outbound voice profiles belonging to the user that match the given filters.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[name][contains]': z
          .string()
          .meta({ examples: ['office-profile'] })
          .exactOptional(),
        sort: z
          .enum([
            'enabled',
            '-enabled',
            'created_at',
            '-created_at',
            'name',
            '-name',
            'service_plan',
            '-service_plan',
            'traffic_type',
            '-traffic_type',
            'usage_payment_method',
            '-usage_payment_method',
          ])
          .default('-created_at')
          .meta({ examples: ['name'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(OutboundVoiceProfileSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postOutboundVoiceProfiles: oc
    .route({
      method: 'POST',
      path: '/outbound_voice_profiles',
      tags: ['Outbound Voice Profiles'],
      summary: 'Create an outbound voice profile',
      description: 'Create an outbound voice profile.',
      successDescription: 'Successful response',
    })
    .input(CreateOutboundVoiceProfileRequestSchema)
    .output(z.object({ data: OutboundVoiceProfileSchema.exactOptional() })),
  getOutboundVoiceProfilesId: oc
    .route({
      method: 'GET',
      path: '/outbound_voice_profiles/{id}',
      tags: ['Outbound Voice Profiles'],
      summary: 'Retrieve an outbound voice profile',
      description: 'Retrieves the details of an existing outbound voice profile.',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
    .output(z.object({ data: OutboundVoiceProfileSchema.exactOptional() })),
  deleteOutboundVoiceProfilesId: oc
    .route({
      method: 'DELETE',
      path: '/outbound_voice_profiles/{id}',
      tags: ['Outbound Voice Profiles'],
      summary: 'Delete an outbound voice profile',
      description: 'Deletes an existing outbound voice profile.',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
    .output(z.object({ data: OutboundVoiceProfileSchema.exactOptional() })),
  patchOutboundVoiceProfilesId: oc
    .route({
      method: 'PATCH',
      path: '/outbound_voice_profiles/{id}',
      tags: ['Outbound Voice Profiles'],
      summary: 'Updates an existing outbound voice profile.',
      description: 'Updates an existing outbound voice profile.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string().meta({ examples: ['1293384261075731499'] }),
        billing_group_id: z
          .uuid()
          .nullable()
          .default(null)
          .meta({
            description:
              'The ID of the billing group associated with the outbound proflile. Defaults to null (for no group assigned).',
            examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
          })
          .exactOptional(),
        call_recording: OutboundCallRecordingSchema.exactOptional(),
        concurrent_call_limit: z
          .int()
          .nullable()
          .meta({
            description:
              'Must be no more than your global concurrent call limit. Null means no limit.',
            examples: [10],
          })
          .exactOptional(),
        daily_spend_limit: z
          .string()
          .meta({
            description:
              'The maximum amount of usage charges, in USD, you want Telnyx to allow on this outbound voice profile in a day before disallowing new calls.',
            examples: ['100.00'],
          })
          .exactOptional(),
        daily_spend_limit_enabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Specifies whether to enforce the daily_spend_limit on this outbound voice profile.',
            examples: [true],
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Specifies whether the outbound voice profile can be used. Disabled profiles will result in outbound calls being blocked for the associated Connections.',
            examples: [true],
          })
          .exactOptional(),
        max_destination_rate: z
          .number()
          .meta({
            description:
              'Maximum rate (price per minute) for a Destination to be allowed when making outbound calls.',
          })
          .exactOptional(),
        name: z
          .string()
          .min(3)
          .meta({
            description: 'A user-supplied name to help with organization.',
            examples: ['office'],
          }),
        service_plan: ServicePlanSchema.exactOptional(),
        tags: z
          .array(z.string())
          .meta({ examples: [['office-profile']] })
          .exactOptional(),
        traffic_type: TrafficTypeSchema.exactOptional(),
        usage_payment_method: UsagePaymentMethodSchema.exactOptional(),
        whitelisted_destinations: z
          .array(z.string())
          .default(['US', 'CA'])
          .meta({
            description:
              'The list of destinations you want to be able to call using this outbound voice profile formatted in alpha2.',
            examples: [['US', 'BR', 'AU']],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: OutboundVoiceProfileSchema.exactOptional() })),
  getPhoneNumberBlocksJobs: oc
    .route({
      method: 'GET',
      path: '/phone_number_blocks/jobs',
      tags: ['Number Blocks Background Jobs'],
      summary: 'Lists the phone number blocks jobs',
      successDescription: 'Successful response with a list of phone number blocks background jobs.',
    })
    .input(
      z.object({
        'filter[type]': z
          .literal('delete_phone_number_block')
          .meta({
            description: 'Identifies the type of the background job.',
            examples: ['delete_phone_number_block'],
          })
          .exactOptional(),
        'filter[status]': z
          .enum(['pending', 'in_progress', 'completed', 'failed'])
          .meta({
            description: 'Identifies the status of the background job.',
            examples: ['in_progress'],
          })
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        sort: z
          .literal('created_at')
          .meta({ examples: ['created_at'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(PhoneNumberBlocksJobSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postPhoneNumberBlocksJobsDeletePhoneNumberBlock: oc
    .route({
      method: 'POST',
      path: '/phone_number_blocks/jobs/delete_phone_number_block',
      tags: ['Number Blocks Background Jobs'],
      summary: 'Deletes all numbers associated with a phone number block',
      description:
        'Creates a new background job to delete all the phone numbers associated with the given block. We will only consider the phone number block as deleted after all phone numbers associated with it are removed, so multiple executions of this job may be necessary in case some of the phone numbers present errors during the deletion process.',
      successStatus: 202,
      successDescription: 'Phone number blocks job delete phone numbers requested.',
    })
    .input(PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema)
    .output(z.object({ data: PhoneNumberBlocksJobSchema.exactOptional() })),
  getPhoneNumberBlocksJobsId: oc
    .route({
      method: 'GET',
      path: '/phone_number_blocks/jobs/{id}',
      tags: ['Number Blocks Background Jobs'],
      summary: 'Retrieves a phone number blocks job',
      successDescription: 'Phone number blocks job details.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: PhoneNumberBlocksJobSchema.exactOptional() })),
  getPhoneNumbers: oc
    .route({
      method: 'GET',
      path: '/phone_numbers',
      tags: ['Number Configurations'],
      summary: 'List phone numbers',
      successDescription: 'Successful response with a list of phone numbers.',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[tag]': z.string().exactOptional(),
        'filter[phone_number]': z.string().exactOptional(),
        'filter[status]': z
          .enum([
            'purchase_pending',
            'purchase_failed',
            'port_pending',
            'active',
            'deleted',
            'port_failed',
            'emergency_only',
            'ported_out',
            'port_out_pending',
          ])
          .meta({ examples: ['active'] })
          .exactOptional(),
        'filter[voice.connection_name][contains]': z
          .string()
          .meta({ examples: ['test'] })
          .exactOptional(),
        'filter[voice.connection_name][starts_with]': z
          .string()
          .meta({ examples: ['test'] })
          .exactOptional(),
        'filter[voice.connection_name][ends_with]': z
          .string()
          .meta({ examples: ['test'] })
          .exactOptional(),
        'filter[voice.connection_name][eq]': z
          .string()
          .meta({ examples: ['test'] })
          .exactOptional(),
        'filter[usage_payment_method]': z
          .enum(['pay-per-minute', 'channel'])
          .meta({ examples: ['channel'] })
          .exactOptional(),
        'filter[billing_group_id]': z
          .string()
          .meta({ examples: ['62e4bf2e-c278-4282-b524-488d9c9c43b2'] })
          .exactOptional(),
        'filter[emergency_address_id]': z
          .string()
          .meta({ examples: ['9102160989215728032'] })
          .exactOptional(),
        'filter[customer_reference]': z.string().exactOptional(),
        sort: z
          .enum(['purchased_at', 'phone_number', 'connection_name', 'usage_payment_method'])
          .meta({ examples: ['connection_name'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(PhoneNumberDetailedSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getPhoneNumbersCsvDownloads: oc
    .route({
      method: 'GET',
      path: '/phone_numbers/csv_downloads',
      tags: ['CSV Downloads'],
      summary: 'List CSV downloads',
      successDescription: 'Successful response with a list of CSV downloads.',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CsvDownloadSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postPhoneNumbersCsvDownloads: oc
    .route({
      method: 'POST',
      path: '/phone_numbers/csv_downloads',
      tags: ['CSV Downloads'],
      summary: 'Create a CSV download',
      successDescription: 'Successful response with details about a CSV download.',
    })
    .output(z.object({ data: z.array(CsvDownloadSchema).exactOptional() })),
  getPhoneNumbersCsvDownloadsId: oc
    .route({
      method: 'GET',
      path: '/phone_numbers/csv_downloads/{id}',
      tags: ['CSV Downloads'],
      summary: 'Retrieve a CSV download',
      successDescription: 'Successful response with details about a CSV download.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: z.array(CsvDownloadSchema).exactOptional() })),
  getPhoneNumbersInboundChannels: oc
    .route({
      method: 'GET',
      path: '/phone_numbers/inbound_channels',
      tags: ['Inbound Channels'],
      summary: 'Retrieve your inbound channels',
      description:
        'Returns the inbound channels for your account. Inbound channels allows you to use Channel Billing for calls to your Telnyx phone numbers. Please check the Telnyx Support Articles section for full information and examples of how to utilize Channel Billing.',
      successDescription: 'Inbound Channels Response',
    })
    .output(
      z.object({
        data: z
          .object({
            channels: z
              .int()
              .meta({
                description: 'The current number of concurrent channels set for the account',
                examples: [7],
              })
              .exactOptional(),
            record_type: z
              .string()
              .meta({
                description: 'Identifies the type of the response',
                examples: ['inbound_channels'],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  patchPhoneNumbersInboundChannels: oc
    .route({
      method: 'PATCH',
      path: '/phone_numbers/inbound_channels',
      tags: ['Inbound Channels'],
      summary: 'Update inbound channels',
      description: 'Update the inbound channels for the account',
      successDescription: 'Expected Update response',
    })
    .input(
      z.object({
        channels: z
          .int()
          .meta({
            description: 'The new number of concurrent channels for the account',
            examples: [7],
          }),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            channels: z
              .int()
              .meta({ description: 'The number of channels set for the account', examples: [7] })
              .exactOptional(),
            record_type: z
              .string()
              .meta({
                description: 'Identifies the type of the response',
                examples: ['inbound_channels'],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  getPhoneNumbersJobs: oc
    .route({
      method: 'GET',
      path: '/phone_numbers/jobs',
      tags: ['Number Background Jobs'],
      summary: 'Lists the phone numbers jobs',
      successDescription: 'Successful response with a list of phone numbers background jobs.',
    })
    .input(
      z.object({
        'filter[type]': z
          .enum(['update_emergency_settings', 'delete_phone_numbers', 'update_phone_numbers'])
          .meta({
            description: 'Identifies the type of the background job.',
            examples: ['update_emergency_settings'],
          })
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        sort: z
          .literal('created_at')
          .meta({ examples: ['created_at'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(PhoneNumbersJobSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postPhoneNumbersJobsDeletePhoneNumbers: oc
    .route({
      method: 'POST',
      path: '/phone_numbers/jobs/delete_phone_numbers',
      tags: ['Number Background Jobs'],
      summary: 'Delete a batch of numbers',
      description:
        'Creates a new background job to delete a batch of numbers. At most one thousand numbers can be updated per API call.',
      successStatus: 202,
      successDescription: 'Phone numbers job delete phone numbers requested.',
    })
    .input(PhoneNumbersJobDeletePhoneNumbersRequestSchema)
    .output(z.object({ data: PhoneNumbersJobSchema.exactOptional() })),
  postPhoneNumbersJobsUpdateEmergencySettings: oc
    .route({
      method: 'POST',
      path: '/phone_numbers/jobs/update_emergency_settings',
      tags: ['Number Background Jobs'],
      summary: 'Update the emergency settings from a batch of numbers',
      description:
        'Creates a background job to update the emergency settings of a collection of phone numbers. At most one thousand numbers can be updated per API call.',
      successStatus: 202,
      successDescription: 'Phone numbers enable emergency requested.',
    })
    .input(PhoneNumbersJobUpdateEmergencySettingsRequestSchema)
    .output(z.object({ data: PhoneNumbersJobSchema.exactOptional() })),
  postPhoneNumbersJobsUpdatePhoneNumbers: oc
    .route({
      method: 'POST',
      path: '/phone_numbers/jobs/update_phone_numbers',
      tags: ['Number Background Jobs'],
      summary: 'Update a batch of numbers',
      description:
        'Creates a new background job to update a batch of numbers. At most one thousand numbers can be updated per API call. At least one of the updateable fields must be submitted.',
      successStatus: 202,
      successDescription: 'Phone numbers job update phone numbers requested.',
    })
    .input(PhoneNumbersJobUpdatePhoneNumbersRequestSchema)
    .output(z.object({ data: PhoneNumbersJobSchema.exactOptional() })),
  getPhoneNumbersJobsId: oc
    .route({
      method: 'GET',
      path: '/phone_numbers/jobs/{id}',
      tags: ['Number Background Jobs'],
      summary: 'Retrieve a phone numbers job',
      successDescription: 'Phone numbers job details.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: PhoneNumbersJobSchema.exactOptional() })),
  getPhoneNumbersMessaging: oc
    .route({
      method: 'GET',
      path: '/phone_numbers/messaging',
      tags: ['Number Configurations'],
      summary: 'List phone numbers with messaging settings',
      successDescription:
        'Successful response with a list of phone numbers with messaging settings.',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(PhoneNumberWithMessagingSettingsSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getPhoneNumbersVoice: oc
    .route({
      method: 'GET',
      path: '/phone_numbers/voice',
      tags: ['Number Configurations'],
      summary: 'List phone numbers with voice settings',
      successDescription: 'Successful response with a list of phone numbers with voice settings.',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[phone_number]': z.string().exactOptional(),
        'filter[connection_name][contains]': z
          .string()
          .meta({ examples: ['test'] })
          .exactOptional(),
        'filter[customer_reference]': z.string().exactOptional(),
        'filter[usage_payment_method]': z
          .enum(['pay-per-minute', 'channel'])
          .meta({ examples: ['channel'] })
          .exactOptional(),
        sort: z
          .enum(['purchased_at', 'phone_number', 'connection_name', 'usage_payment_method'])
          .meta({ examples: ['connection_name'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(PhoneNumberWithVoiceSettingsSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getPhoneNumbersId: oc
    .route({
      method: 'GET',
      path: '/phone_numbers/{id}',
      tags: ['Number Configurations'],
      summary: 'Retrieve a phone number',
      successDescription: 'Successful response with details about a phone number.',
    })
    .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
    .output(z.object({ data: PhoneNumberDetailedSchema.exactOptional() })),
  deletePhoneNumbersId: oc
    .route({
      method: 'DELETE',
      path: '/phone_numbers/{id}',
      tags: ['Number Configurations'],
      summary: 'Delete a phone number',
      successDescription: 'Successful response with details about a phone number.',
    })
    .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
    .output(z.object({ data: PhoneNumberDeletedDetailedSchema.exactOptional() })),
  patchPhoneNumbersId: oc
    .route({
      method: 'PATCH',
      path: '/phone_numbers/{id}',
      tags: ['Number Configurations'],
      summary: 'Update a phone number',
      successDescription: 'Successful response with details about a phone number.',
    })
    .input(
      z.object({
        id: z.string().meta({ examples: ['1293384261075731499'] }),
        billing_group_id: z
          .string()
          .meta({ description: 'Identifies the billing group associated with the phone number.' })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({ description: 'Identifies the connection associated with the phone number.' })
          .exactOptional(),
        customer_reference: z
          .string()
          .meta({
            description: 'A customer reference string for customer look ups.',
            examples: ['MY REF 001'],
          })
          .exactOptional(),
        external_pin: z
          .string()
          .meta({
            description:
              'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, we will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
          })
          .exactOptional(),
        number_level_routing: z
          .enum(['enabled', 'disabled'])
          .default('enabled')
          .meta({
            description:
              'Specifies whether the number can have overrides to the routing settings on itself (enabled) or if it uses the associated connection for all routing settings (disabled). Defaults to enabled but will be changed to disabled in the future. There are performance advantages to using disabled and setting all routing information at the connection level.',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({ description: 'A list of user-assigned tags to help organize phone numbers.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: PhoneNumberDetailedSchema.exactOptional() })),
  postPhoneNumbersIdActionsEnableEmergency: oc
    .route({
      method: 'POST',
      path: '/phone_numbers/{id}/actions/enable_emergency',
      tags: ['Number Configurations'],
      summary: 'Enable emergency for a phone number',
      successDescription: 'Phone number emergency enabled.',
    })
    .input(
      z.object({
        id: z.string().meta({ examples: ['1293384261075731499'] }),
        emergency_address_id: z
          .string()
          .meta({ description: 'Identifies the address to be used with emergency services.' }),
        emergency_enabled: z
          .boolean()
          .meta({ description: 'Indicates whether to enable emergency services on this number.' }),
      }),
    )
    .output(z.object({ data: PhoneNumberWithVoiceSettingsSchema.exactOptional() })),
  getPhoneNumbersIdMessaging: oc
    .route({
      method: 'GET',
      path: '/phone_numbers/{id}/messaging',
      tags: ['Number Configurations'],
      summary: 'Retrieve a phone number with messaging settings',
      successDescription:
        'Successful response with details about a phone number including voice settings.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: PhoneNumberWithMessagingSettingsSchema.exactOptional() })),
  patchPhoneNumbersIdMessaging: oc
    .route({
      method: 'PATCH',
      path: '/phone_numbers/{id}/messaging',
      tags: ['Number Configurations'],
      summary: 'Update a phone number with messaging settings',
      successDescription:
        'Successful response with details about a phone number including voice settings.',
    })
    .input(
      z.object({
        id: z.string(),
        messaging_product: z
          .string()
          .meta({
            description: 'The requested messaging product the number should be on',
            examples: ['P2P'],
          })
          .exactOptional(),
        messaging_profile_id: z
          .string()
          .meta({ description: 'Unique identifier for a messaging profile.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: PhoneNumberWithMessagingSettingsSchema.exactOptional() })),
  getPhoneNumbersIdVoice: oc
    .route({
      method: 'GET',
      path: '/phone_numbers/{id}/voice',
      tags: ['Number Configurations'],
      summary: 'Retrieve a phone number with voice settings',
      successDescription:
        'Successful response with details about a phone number including voice settings.',
    })
    .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
    .output(z.object({ data: PhoneNumberWithVoiceSettingsSchema.exactOptional() })),
  patchPhoneNumbersIdVoice: oc
    .route({
      method: 'PATCH',
      path: '/phone_numbers/{id}/voice',
      tags: ['Number Configurations'],
      summary: 'Update a phone number with voice settings',
      successDescription:
        'Successful response with details about a phone number including voice settings.',
    })
    .input(
      z.object({
        id: z.string().meta({ examples: ['1293384261075731499'] }),
        call_forwarding: CallForwardingSchema.exactOptional(),
        call_recording: CallRecordingSchema.exactOptional(),
        cnam_listing: CnamListingSchema.exactOptional(),
        media_features: MediaFeaturesSchema.exactOptional(),
        tech_prefix_enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'Controls whether a tech prefix is enabled for this phone number.' })
          .exactOptional(),
        translated_number: z
          .string()
          .meta({
            description:
              'This field allows you to rewrite the destination number of an inbound call before the call is routed to you. The value of this field may be any alphanumeric value, and the value will replace the number originally dialed.',
          })
          .exactOptional(),
        usage_payment_method: z
          .enum(['pay-per-minute', 'channel'])
          .default('pay-per-minute')
          .meta({
            description:
              'Controls whether a number is billed per minute or uses your concurrent channels.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: PhoneNumberWithVoiceSettingsSchema.exactOptional() })),
  postPortabilityChecks: oc
    .route({
      method: 'POST',
      path: '/portability_checks',
      tags: ['Phone Number Porting'],
      summary: 'Run a portability check',
      description: 'Runs a portability check, returning the results immediately.',
      successStatus: 201,
      successDescription: 'PortabilityCheck Response',
    })
    .input(
      z.object({
        phone_numbers: z
          .array(z.string())
          .meta({
            description: 'The list of +E.164 formatted phone numbers to check for portability',
            examples: [['+13035550000', '+13035550001', '+13035550002']],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(PortabilityCheckDetailsSchema).exactOptional() })),
  getPortingOrders: oc
    .route({
      method: 'GET',
      path: '/porting_orders',
      tags: ['Porting Order'],
      summary: 'List all porting orders',
      description: 'Returns a list of your porting order.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        include_phone_numbers: z.stringbool().default(true).exactOptional(),
        'filter[status]': PortingOrderStatusSchema.exactOptional(),
        'filter[customer_reference]': z.string().exactOptional(),
        'filter[phone_numbers][country_code]': z.string().exactOptional(),
        'filter[phone_numbers][carrier_name]': z.string().exactOptional(),
        'filter[misc][type]': PortingOrderTypeSchema.exactOptional(),
        'filter[end_user][admin][entity_name]': z.string().exactOptional(),
        'filter[end_user][admin][auth_person_name]': z.string().exactOptional(),
        'filter[activation_settings][fast_port_eligible]': z.stringbool().exactOptional(),
        'filter[activation_settings][foc_datetime_requested][gt]': z.string().exactOptional(),
        'filter[activation_settings][foc_datetime_requested][lt]': z.string().exactOptional(),
        sort: z
          .enum([
            'created_at',
            '-created_at',
            'activation_settings.foc_datetime_requested',
            '-activation_settings.foc_datetime_requested',
          ])
          .meta({ examples: ['created_at'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(PortingOrderSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postPortingOrders: oc
    .route({
      method: 'POST',
      path: '/porting_orders',
      tags: ['Porting Order'],
      summary: 'Create a porting order',
      description: 'Creates a new porting order object.',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(CreatePortingOrderSchema)
    .output(z.object({ data: z.array(PortingOrderSchema).exactOptional() })),
  getPortingOrdersExceptionTypes: oc
    .route({
      method: 'GET',
      path: '/porting_orders/exception_types',
      tags: ['Porting Order'],
      summary: 'List all exception types',
      description: 'Returns a list of all possible exception types for a porting order.',
      successDescription: 'Successful response',
    })
    .output(z.object({ data: z.array(PortingOrdersExceptionTypeSchema).exactOptional() })),
  getPortingOrdersId: oc
    .route({
      method: 'GET',
      path: '/porting_orders/{id}',
      tags: ['Porting Order'],
      summary: 'Retrieve a porting order',
      description: 'Retrieves the details of an existing porting order.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.uuid(),
        include_phone_numbers: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: PortingOrderSchema.exactOptional(),
        meta: z
          .object({
            phone_numbers_url: z
              .string()
              .meta({
                description: 'Link to list all phone numbers',
                examples: [
                  '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  deletePortingOrdersId: oc
    .route({
      method: 'DELETE',
      path: '/porting_orders/{id}',
      tags: ['Porting Order'],
      summary: 'Request cancellation',
      description: 'Request the cancellation of a porting order.',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({
        data: PortingOrderSchema.exactOptional(),
        meta: z
          .object({
            phone_numbers_url: z
              .string()
              .meta({
                description: 'Link to list all phone numbers',
                examples: [
                  '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  patchPortingOrdersId: oc
    .route({
      method: 'PATCH',
      path: '/porting_orders/{id}',
      tags: ['Porting Order'],
      summary: 'Edit a porting order',
      description:
        'Edits the details of an existing porting order.\n\nAny or all of a porting order’s attributes may be included in the resource object included in a PATCH request.\n\nIf a request does not include all of the attributes for a resource, the system will interpret the missing attributes as if they were included with their current values. To explicitly set something to null, it must be included in the request with a null value.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.uuid(),
        activation_settings: z
          .object({
            foc_datetime_requested: z.iso
              .datetime({ offset: true })
              .meta({
                description: 'ISO 8601 formatted Date/Time requested for the FOC date',
                examples: ['2021-03-19T10:07:15.527Z'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        customer_reference: z.string().exactOptional(),
        end_user: PortingEndUserSchema.exactOptional(),
        misc: PortingOrderMiscSchema.exactOptional(),
        phone_number_configuration: PortingOrderPhoneNumberConfigurationSchema.exactOptional(),
        requirements: z
          .array(UpdatePortingOrderRequirementSchema)
          .meta({ description: 'List of requirements for porting numbers.' })
          .exactOptional(),
        user_feedback: PortingOrderUserFeedbackSchema.exactOptional(),
        webhook_url: z.url().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: PortingOrderSchema.exactOptional(),
        meta: z
          .object({
            phone_numbers_url: z
              .string()
              .meta({
                description: 'Link to list all phone numbers',
                examples: [
                  '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  postPortingOrdersIdActionsActivate: oc
    .route({
      method: 'POST',
      path: '/porting_orders/{id}/actions/activate',
      tags: ['Porting Order'],
      summary: 'Activates every number on a porting order.',
      description: 'Activate every numbers of a porting order asynchronously.',
      successStatus: 202,
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: PortingOrdersActivationJobSchema.exactOptional() })),
  postPortingOrdersIdActionsCancel: oc
    .route({
      method: 'POST',
      path: '/porting_orders/{id}/actions/cancel',
      tags: ['Porting Order'],
      summary: 'Cancel this porting order',
      description: 'Cancel this porting order',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({
        data: PortingOrderSchema.exactOptional(),
        meta: z
          .object({
            phone_numbers_url: z
              .string()
              .meta({
                description: 'Link to list all phone numbers',
                examples: [
                  '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  postPortingOrdersIdActionsConfirm: oc
    .route({
      method: 'POST',
      path: '/porting_orders/{id}/actions/confirm',
      tags: ['Porting Order'],
      summary: 'Confirms the porting order is ready to be actioned.',
      description: 'Confirm your porting order.',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({
        data: PortingOrderSchema.exactOptional(),
        meta: z
          .object({
            phone_numbers_url: z
              .string()
              .meta({
                description: 'Link to list all phone numbers',
                examples: [
                  '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  getPortingOrdersIdActivationJobs: oc
    .route({
      method: 'GET',
      path: '/porting_orders/{id}/activation_jobs',
      tags: ['Porting Order'],
      summary: 'List all porting activation jobs',
      description: 'Returns a list of your porting activation jobs.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.uuid(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(PortingOrdersActivationJobSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getPortingOrdersIdActivationJobsActivationJobId: oc
    .route({
      method: 'GET',
      path: '/porting_orders/{id}/activation_jobs/{activationJobId}',
      tags: ['Porting Order'],
      summary: 'Retrieve a porting activation job',
      description: 'Returns a porting activation job.',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid(), activationJobId: z.uuid() }))
    .output(z.object({ data: PortingOrdersActivationJobSchema.exactOptional() })),
  getPortingOrdersIdComments: oc
    .route({
      method: 'GET',
      path: '/porting_orders/{id}/comments',
      tags: ['Porting Order'],
      summary: 'List all comments of a porting order',
      description: 'Returns a list of all comments of a porting order.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.uuid(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(PortingOrdersCommentSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postPortingOrdersIdComments: oc
    .route({
      method: 'POST',
      path: '/porting_orders/{id}/comments',
      tags: ['Porting Order'],
      summary: 'Create a comment for a porting order',
      description: 'Creates a new comment for a porting order.',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.uuid(),
        body: z
          .string()
          .meta({ examples: ['Please, let me know when the port completes'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: PortingOrdersCommentSchema.exactOptional() })),
  getPortingOrdersIdLoaTemplate: oc
    .route({
      method: 'GET',
      path: '/porting_orders/{id}/loa_template',
      tags: ['Porting Order'],
      summary: 'Download a porting order loa template',
      description: 'Download a porting order loa template',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid() })),
  getPortingPhoneNumbers: oc
    .route({
      method: 'GET',
      path: '/porting_phone_numbers',
      tags: ['Porting Order'],
      summary: 'List all porting phone numbers',
      description: 'Returns a list of your porting phone numbers.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[porting_order_id]': z.uuid().exactOptional(),
        'filter[phone_number]': z.string().exactOptional(),
        'filter[activation_status]': ActivationStatusSchema.exactOptional(),
        'filter[portability_status]': PortabilityStatusSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(PhoneNumberSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getPortouts: oc
    .route({
      method: 'GET',
      path: '/portouts',
      tags: ['Number Portout'],
      summary: 'Retrieve a list of portout requests',
      description: 'Returns the portout requests according to filters',
      successDescription: 'Portout Response',
    })
    .input(
      z.object({
        'filter[carrier_name]': z.string().exactOptional(),
        'filter[spid]': z.string().exactOptional(),
        'filter[status]': z
          .enum(['pending', 'authorized', 'ported', 'rejected', 'rejected-pending', 'canceled'])
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(PortoutDetailsSchema).exactOptional(),
        meta: MetadataSchema.exactOptional(),
      }),
    ),
  getPortoutsId: oc
    .route({
      method: 'GET',
      path: '/portouts/{id}',
      tags: ['Number Portout'],
      summary: 'Retrieve a portout request',
      description: 'Returns the portout request based on the ID provided',
      successDescription: 'Portout Response',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: PortoutDetailsSchema.exactOptional() })),
  getPortoutsIdComments: oc
    .route({
      method: 'GET',
      path: '/portouts/{id}/comments',
      tags: ['Number Portout'],
      summary: 'List all comments for a portout request',
      description: 'Returns a list of comments for a portout request.',
      successDescription: 'Portout Comments',
    })
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({
        data: z.array(PortoutCommentSchema).exactOptional(),
        meta: MetadataSchema.exactOptional(),
      }),
    ),
  postPortoutsIdComments: oc
    .route({
      method: 'POST',
      path: '/portouts/{id}/comments',
      tags: ['Number Portout'],
      summary: 'Create a comment on a portout request',
      description: 'Creates a comment on a portout request.',
      successStatus: 201,
      successDescription: 'Portout Comment Response',
    })
    .input(
      z.object({
        id: z.uuid(),
        body: z
          .string()
          .meta({ description: 'Comment to post on this portout request' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: PortoutCommentSchema.exactOptional() })),
  patchPortoutsIdStatus: oc
    .route({
      method: 'PATCH',
      path: '/portouts/{id}/{status}',
      tags: ['Number Portout'],
      summary: 'Update Status',
      description: 'Authorize or reject portout request',
      successDescription: 'Portout Response',
    })
    .input(z.object({ id: z.uuid(), status: z.enum(['authorized', 'rejected']) }))
    .output(z.object({ data: PortoutDetailsSchema.exactOptional() })),
  getPrivateWirelessGateways: oc
    .route({
      method: 'GET',
      path: '/private_wireless_gateways',
      tags: ['Private Wireless Gateways'],
      summary: 'Get all Private Wireless Gateways',
      description: 'Get all Private Wireless Gateways belonging to the user.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[name]': z.string().exactOptional(),
        'filter[ip_range]': z.string().exactOptional(),
        'filter[region_code]': z.string().exactOptional(),
        'filter[created_at]': z.string().exactOptional(),
        'filter[updated_at]': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(PrivateWirelessGatewaySchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postPrivateWirelessGateways: oc
    .route({
      method: 'POST',
      path: '/private_wireless_gateways',
      tags: ['Private Wireless Gateways'],
      summary: 'Create a Private Wireless Gateway',
      description:
        'Asynchronously create a Private Wireless Gateway for SIM cards for a previously created network.',
      successStatus: 202,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z
          .string()
          .meta({
            description: 'The private wireless gateway name.',
            examples: ['My private wireless gateway'],
          }),
        network_id: z
          .uuid()
          .meta({
            description: 'The identification of the related network resource.',
            examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
          }),
      }),
    )
    .output(z.object({ data: PrivateWirelessGatewaySchema.exactOptional() })),
  getPrivateWirelessGatewaysId: oc
    .route({
      method: 'GET',
      path: '/private_wireless_gateways/{id}',
      tags: ['Private Wireless Gateways'],
      summary: 'Get a Private Wireless Gateway',
      description: 'Retrieve information about a Private Wireless Gateway.',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: PrivateWirelessGatewaySchema.exactOptional() })),
  deletePrivateWirelessGatewaysId: oc
    .route({
      method: 'DELETE',
      path: '/private_wireless_gateways/{id}',
      tags: ['Private Wireless Gateways'],
      summary: 'Delete a Private Wireless Gateway',
      description: 'Deletes the Private Wireless Gateway.',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: PrivateWirelessGatewaySchema.exactOptional() })),
  getQueuesQueueName: oc
    .route({
      method: 'GET',
      path: '/queues/{queue_name}',
      tags: ['Queue Commands'],
      summary: 'Retrieve a call queue',
      description: 'Retrieve an existing call queue',
      successDescription: 'Successful response with details about a queue.',
    })
    .input(z.object({ queue_name: z.string() }))
    .output(z.object({ data: QueueSchema.exactOptional() })),
  getQueuesQueueNameCalls: oc
    .route({
      method: 'GET',
      path: '/queues/{queue_name}/calls',
      tags: ['Queue Commands'],
      summary: 'Retrieve calls from a queue',
      description: 'Retrieve the list of calls in an existing queue',
      successDescription: 'Successful response with a list of calls in a queue.',
    })
    .input(
      z.object({
        queue_name: z.string(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(QueueCallSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getQueuesQueueNameCallsCallControlId: oc
    .route({
      method: 'GET',
      path: '/queues/{queue_name}/calls/{call_control_id}',
      tags: ['Queue Commands'],
      summary: 'Retrieve a call from a queue',
      description: 'Retrieve an existing call from an existing queue',
      successDescription: 'Successful response with details about a call in a queue.',
    })
    .input(z.object({ queue_name: z.string(), call_control_id: z.string() }))
    .output(z.object({ data: QueueCallSchema.exactOptional() })),
  getRecordings: oc
    .route({
      method: 'GET',
      path: '/recordings',
      tags: ['Recordings Commands'],
      summary: 'List recordings',
      description: 'Lists recordings for the authenticated user',
      successDescription: 'Successful response with a list of recordings.',
    })
    .input(
      z.object({
        'filter[conference_id]': z
          .string()
          .meta({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] })
          .exactOptional(),
        'filter[created_at][gte]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'filter[created_at][lte]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(RecordingSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getRecordingsId: oc
    .route({
      method: 'GET',
      path: '/recordings/{id}',
      tags: ['Recordings Commands'],
      summary: 'Retrieve a recording',
      description: "Retrieve a recording from the authenticated user's recordings",
      successDescription: 'Successful response with details about a recording.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: RecordingSchema.exactOptional() })),
  getReportsBatchMdrReports: oc
    .route({
      method: 'GET',
      path: '/reports/batch_mdr_reports',
      tags: ['MDR Detail Reports'],
      description:
        'Fetch all previous requests for messaging detail reports. Messaging detail reports are reports for pulling all messaging records. ',
      successDescription: 'Successful',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(MdrGetDetailReportResponseSchema),
  postReportsBatchMdrReports: oc
    .route({
      method: 'POST',
      path: '/reports/batch_mdr_reports',
      tags: ['MDR Detail Reports'],
      description:
        'Submit a request for new messaging detail report. Messaging detail report pulls all raw messaging data according to defined filters.',
      successDescription: 'Successful',
    })
    .input(MdrPostDetailReportRequestSchema)
    .output(MdrPostDetailReportResponseSchema),
  getReportsBatchMdrReportsId: oc
    .route({
      method: 'GET',
      path: '/reports/batch_mdr_reports/{id}',
      tags: ['MDR Detail Reports'],
      description: 'Fetch single messaging detail report by id.',
      successDescription: 'Successful',
    })
    .input(z.object({ id: z.any() }))
    .output(MdrGetDetailReportByIdResponseSchema),
  deleteReportsBatchMdrReportsId: oc
    .route({
      method: 'DELETE',
      path: '/reports/batch_mdr_reports/{id}',
      tags: ['MDR Detail Reports'],
      description: 'Delete generated messaging detail report by id',
      successDescription: 'Successful',
    })
    .input(z.object({ id: z.any() }))
    .output(MdrDeleteDetailReportResponseSchema),
  getReportsCdrUsageReportsSync: oc
    .route({
      method: 'GET',
      path: '/reports/cdr_usage_reports/sync',
      tags: ['CDR Usage Reports'],
      description:
        'Generate and fetch voice usage report synchronously. This endpoint will both generate and fetch the voice report over a specified time period. No polling is necessary but the response may take up to a couple of minutes. ',
      successDescription: 'Successful',
    })
    .input(
      z.object({
        start_date: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
          .exactOptional(),
        end_date: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
          .exactOptional(),
        aggregation_type: z
          .enum(['NO_AGGREGATION', 'CONNECTION', 'TAG', 'BILLING_GROUP'])
          .meta({ examples: ['no_aggregation'] }),
        product_breakdown: z
          .enum(['NO_BREAKDOWN', 'DID_VS_TOLL_FREE', 'COUNTRY', 'DID_VS_TOLL_FREE_PER_COUNTRY'])
          .meta({ examples: ['no_breakdown'] }),
        connections: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                )
                .meta({ examples: [1234567890123] }),
            ),
          )
          .meta({ examples: [1234567890123] })
          .exactOptional(),
      }),
    )
    .output(CdrGetSyncUsageReportResponseSchema),
  getReportsMdrUsageReports: oc
    .route({
      method: 'GET',
      path: '/reports/mdr_usage_reports',
      tags: ['MDR Usage Reports'],
      description:
        'Fetch all messaging usage reports. Usage reports are aggregated messaging data for specified time period and breakdown',
      successDescription: 'Successful',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(MdrGetUsageReportsResponseSchema),
  postReportsMdrUsageReports: oc
    .route({
      method: 'POST',
      path: '/reports/mdr_usage_reports',
      tags: ['MDR Usage Reports'],
      description:
        'Submit request for new new messaging usage report. This endpoint will pull and aggregate messaging data in specified time period. ',
      successDescription: 'Successful',
    })
    .output(MdrPostUsageReportsResponseSchema),
  getReportsMdrUsageReportsSync: oc
    .route({
      method: 'GET',
      path: '/reports/mdr_usage_reports/sync',
      tags: ['MDR Usage Reports'],
      description:
        'Generate and fetch messaging usage report synchronously. This endpoint will both generate and fetch the messaging report over a specified time period. No polling is necessary but the response may take up to a couple of minutes. ',
      successDescription: 'Successful',
    })
    .input(
      z.object({
        start_date: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
          .exactOptional(),
        end_date: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
          .exactOptional(),
        aggregation_type: z
          .enum(['NO_AGGREGATION', 'PROFILE', 'TAGS'])
          .meta({ examples: ['profile'] }),
        profiles: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: ['My profile'] })),
          )
          .meta({ examples: ['My profile'] })
          .exactOptional(),
      }),
    )
    .output(MdrGetSyncUsageReportResponseSchema),
  getReportsMdrUsageReportsId: oc
    .route({
      method: 'GET',
      path: '/reports/mdr_usage_reports/{id}',
      tags: ['MDR Usage Reports'],
      description: 'Fetch a single messaging usage report by id',
      successDescription: 'Successful',
    })
    .input(z.object({ id: z.any() }))
    .output(MdrGetUsageReportsByIdResponseSchema),
  deleteReportsMdrUsageReportsId: oc
    .route({
      method: 'DELETE',
      path: '/reports/mdr_usage_reports/{id}',
      tags: ['MDR Usage Reports'],
      description: 'Delete messaging usage report by id',
      successDescription: 'Successful',
    })
    .input(z.object({ id: z.any() }))
    .output(MdrDeleteUsageReportsResponseSchema),
  getReportsMdrs: oc
    .route({
      method: 'GET',
      path: '/reports/mdrs',
      tags: ['MDR Detail Reports'],
      description: 'Fetch all Mdr records ',
      successDescription: 'Successful',
    })
    .input(
      z.object({
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        id: z
          .string()
          .meta({ description: 'Message uuid', examples: ['e093fbe0-5bde-11eb-ae93-0242ac130002'] })
          .exactOptional(),
        direction: z
          .enum(['INBOUND', 'OUTBOUND'])
          .meta({ description: 'Direction (inbound or outbound)', examples: ['INBOUND'] })
          .exactOptional(),
        profile: z
          .string()
          .meta({ description: 'Name of the profile', examples: ['My profile'] })
          .exactOptional(),
        cld: z
          .string()
          .meta({ description: 'Destination number', examples: ['+15551237654'] })
          .exactOptional(),
        cli: z
          .string()
          .meta({ description: 'Origination number', examples: ['+15551237654'] })
          .exactOptional(),
        status: z
          .enum([
            'GW_TIMEOUT',
            'DELIVERED',
            'DLR_UNCONFIRMED',
            'DLR_TIMEOUT',
            'RECEIVED',
            'GW_REJECT',
            'FAILED',
          ])
          .meta({ description: 'Message status', examples: ['DELIVERED'] })
          .exactOptional(),
        message_type: z
          .enum(['SMS', 'MMS'])
          .meta({ description: 'Type of message', examples: ['SMS'] })
          .exactOptional(),
      }),
    )
    .output(MdrGetDetailResponseSchema),
  getReportsWdrs: oc
    .route({
      method: 'GET',
      path: '/reports/wdrs',
      tags: ['WDR Detail Reports'],
      description: 'Fetch all Wdr records ',
      successDescription: 'Successful',
    })
    .input(
      z.object({
        start_date: z
          .string()
          .meta({ examples: ['2021-05-01T00:00:00Z'] })
          .exactOptional(),
        end_date: z
          .string()
          .meta({ examples: ['2021-06-01T00:00:00Z'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'WDR uuid', examples: ['e093fbe0-5bde-11eb-ae93-0242ac130002'] })
          .exactOptional(),
        mcc: z
          .string()
          .meta({ description: 'Mobile country code', examples: ['204'] })
          .exactOptional(),
        mnc: z
          .string()
          .meta({ description: 'Mobile network code', examples: ['01'] })
          .exactOptional(),
        imsi: z
          .string()
          .meta({ description: 'International mobile subscriber identity', examples: ['123456'] })
          .exactOptional(),
        sim_group_name: z
          .string()
          .meta({ description: 'Sim group name', examples: ['sim name'] })
          .exactOptional(),
        sim_group_id: z
          .string()
          .meta({
            description: 'Sim group unique identifier',
            examples: ['f05a189f-7c46-4531-ac56-1460dc465a42'],
          })
          .exactOptional(),
        sim_card_id: z
          .string()
          .meta({
            description: 'Sim card unique identifier',
            examples: ['877f80a6-e5b2-4687-9a04-88076265720f'],
          })
          .exactOptional(),
        phone_number: z
          .string()
          .meta({ description: 'Phone number', examples: ['+12345678910'] })
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              "Field used to order the data. If no field is specified, default value is 'created_at'",
            examples: ['created_at'],
          })
          .exactOptional(),
      }),
    )
    .output(ExternalWdrGetDetailResponseSchema),
  getRequirementTypes: oc
    .route({
      method: 'GET',
      path: '/requirement_types',
      tags: ['Requirement Types'],
      summary: 'List all requirement types',
      description: 'List all requirement types ordered by created_at descending',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        'filter[name][contains]': z
          .string()
          .meta({ examples: ['utility bill'] })
          .exactOptional(),
        'sort[]': z
          .enum(['created_at', 'name', 'updated_at'])
          .meta({ examples: ['country_code'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: DocReqsRequirementTypeListSchema.exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getRequirementTypesId: oc
    .route({
      method: 'GET',
      path: '/requirement_types/{id}',
      tags: ['Requirement Types'],
      summary: 'Retrieve a requirement types',
      description: 'Retrieve a requirement type by id',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: DocReqsRequirementTypeSchema.exactOptional() })),
  getRequirements: oc
    .route({
      method: 'GET',
      path: '/requirements',
      tags: ['Requirements'],
      summary: 'List all requirements',
      description: 'List all requirements with filtering, sorting, and pagination',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        'filter[country_code]': z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        'filter[phone_number_type]': z
          .enum(['local', 'national', 'toll-free'])
          .meta({ examples: ['local'] })
          .exactOptional(),
        'filter[action]': z
          .enum(['ordering', 'porting'])
          .meta({ examples: ['porting'] })
          .exactOptional(),
        'sort[]': z
          .enum(['action', 'country_code', 'locality', 'phone_number_type'])
          .meta({ examples: ['country_code'] })
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: DocReqsRequirementListSchema.exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getRequirementsId: oc
    .route({
      method: 'GET',
      path: '/requirements/{id}',
      tags: ['Requirements'],
      summary: 'Retrieve a document requirement',
      description: 'Retrieve a document requirement record',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: DocReqsRequirementSchema.exactOptional() })),
  getRoomParticipants: oc
    .route({
      method: 'GET',
      path: '/room_participants',
      tags: ['Room Participants'],
      summary: 'View a list of room participants.',
      successDescription: 'List room participants response.',
    })
    .input(
      z.object({
        'filter[date_joined_at][eq]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_joined_at][gte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_joined_at][lte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_updated_at][eq]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_updated_at][gte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_updated_at][lte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_left_at][eq]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_left_at][gte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_left_at][lte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[context]': z
          .string()
          .meta({ examples: ['Alice'] })
          .exactOptional(),
        'filter[session_id]': z
          .string()
          .meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] })
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(RoomParticipantSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getRoomParticipantsRoomParticipantId: oc
    .route({
      method: 'GET',
      path: '/room_participants/{room_participant_id}',
      tags: ['Room Participants'],
      summary: 'View a room participant.',
      successDescription: 'Get room participant response.',
    })
    .input(
      z.object({
        room_participant_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      }),
    )
    .output(z.object({ data: RoomParticipantSchema.exactOptional() })),
  getRoomSessions: oc
    .route({
      method: 'GET',
      path: '/room_sessions',
      tags: ['Room Sessions'],
      summary: 'View a list of room sessions.',
      successDescription: 'List room sessions response.',
    })
    .input(
      z.object({
        'filter[date_created_at][eq]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_created_at][gte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_created_at][lte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_updated_at][eq]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_updated_at][gte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_updated_at][lte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_ended_at][eq]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_ended_at][gte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_ended_at][lte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[room_id]': z
          .string()
          .meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] })
          .exactOptional(),
        'filter[active]': z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        include_participants: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(RoomSessionSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getRoomSessionsRoomSessionId: oc
    .route({
      method: 'GET',
      path: '/room_sessions/{room_session_id}',
      tags: ['Room Sessions'],
      summary: 'View a room session.',
      successDescription: 'Get room session response.',
    })
    .input(
      z.object({
        room_session_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
        include_participants: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: RoomSessionSchema.exactOptional() })),
  getRoomSessionsRoomSessionIdParticipants: oc
    .route({
      method: 'GET',
      path: '/room_sessions/{room_session_id}/participants',
      tags: ['Room Sessions'],
      summary: 'View a list of room participants.',
      successDescription: 'List room participants response.',
    })
    .input(
      z.object({
        room_session_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
        'filter[date_joined_at][eq]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_joined_at][gte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_joined_at][lte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_updated_at][eq]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_updated_at][gte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_updated_at][lte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_left_at][eq]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_left_at][gte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_left_at][lte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[context]': z
          .string()
          .meta({ examples: ['Alice'] })
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(RoomParticipantSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getRooms: oc
    .route({
      method: 'GET',
      path: '/rooms',
      tags: ['Rooms'],
      summary: 'View a list of rooms.',
      successDescription: 'List rooms response.',
    })
    .input(
      z.object({
        'filter[date_created_at][eq]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_created_at][gte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_created_at][lte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_updated_at][eq]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_updated_at][gte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_updated_at][lte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[unique_name]': z
          .string()
          .meta({ examples: ['my_video_room'] })
          .exactOptional(),
        include_sessions: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(RoomSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postRooms: oc
    .route({
      method: 'POST',
      path: '/rooms',
      tags: ['Rooms'],
      summary: 'Create a room.',
      description: 'Synchronously create a Room.',
      successStatus: 201,
      successDescription: 'Create room response.',
    })
    .input(CreateRoomRequestSchema)
    .output(z.object({ data: RoomSchema.exactOptional() })),
  getRoomsRoomId: oc
    .route({
      method: 'GET',
      path: '/rooms/{room_id}',
      tags: ['Rooms'],
      summary: 'View a room.',
      successDescription: 'Get room response.',
    })
    .input(
      z.object({
        room_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
        include_sessions: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: RoomSchema.exactOptional() })),
  deleteRoomsRoomId: oc
    .route({
      method: 'DELETE',
      path: '/rooms/{room_id}',
      tags: ['Rooms'],
      summary: 'Delete a room.',
      description:
        "Synchronously delete a Room. Participants from that room will be kicked out, they won't be able to join that room anymore, and you won't be charged anymore for that room.",
      successStatus: 204,
      successDescription: 'The resource was deleted successfully.',
    })
    .input(
      z.object({ room_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }) }),
    ),
  postRoomsRoomIdActionsGenerateJoinClientToken: oc
    .route({
      method: 'POST',
      path: '/rooms/{room_id}/actions/generate_join_client_token',
      tags: ['Rooms Client Tokens'],
      summary: 'Create Client Token to join a room.',
      description:
        'Synchronously create an Client Token to join a Room. Client Token is necessary to join a Telnyx Room. Client Token will expire after `token_ttl_secs`, a Refresh Token is also provided to refresh a Client Token, the Refresh Token expires after `refresh_token_ttl_secs`.',
      successStatus: 201,
      successDescription: 'Create room client token response.',
    })
    .input(
      z.object({
        room_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
        refresh_token_ttl_secs: z
          .int()
          .min(60)
          .max(86400)
          .default(3600)
          .meta({
            description:
              "The time to live in seconds of the Refresh Token, after that time the Refresh Token is invalid and can't be used to refresh Client Token.",
            examples: [3600],
          })
          .exactOptional(),
        token_ttl_secs: z
          .int()
          .min(10)
          .max(3600)
          .default(600)
          .meta({
            description:
              "The time to live in seconds of the Client Token, after that time the Client Token is invalid and can't be used to join a Room.",
            examples: [600],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            refresh_token: z
              .jwt()
              .meta({
                examples: [
                  'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
                ],
              })
              .exactOptional(),
            refresh_token_expires_at: z
              .string()
              .meta({
                description: 'ISO 8601 timestamp when the refresh token expires.',
                examples: ['2021-03-26T17:51:59Z'],
              })
              .exactOptional(),
            token: z
              .jwt()
              .meta({
                examples: [
                  'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
                ],
              })
              .exactOptional(),
            token_expires_at: z
              .string()
              .meta({
                description: 'ISO 8601 timestamp when the token expires.',
                examples: ['2021-03-26T17:51:59Z'],
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                refresh_token:
                  'eyJhbGciOiJFZDI1NTE5IiwidHlwIjoiSldUIn0.eyJhdWQiOiJ0ZWxueXhfYWNjZXNzX3Rva2VuIiwiZXhwIjoxNjE5MDkzNzA1LCJncmFudHMiOlt7ImFjdGlvbnMiOlsiam9pbiJdLCJyZXNvdXJjZXMiOlsidGVsbnl4OnZpZGVvOnJvb21zOjllMmEwY2JlLWNlNjYtNDExZS1hMWFjLTQ2OGYwYjEwM2M5YSJdLCJzdWJqZWN0cyI6WyJ0ZWxueXg6dXNlcnM6NzgyYjJjYmUtODQ2Ni00ZTNmLWE0ZDMtOTc4MWViNTc3ZTUwIl19XSwiZ3JhbnRzX3ZlcnNpb24iOiIxLjAuMCIsImlhdCI6MTYxOTA5MzY5NSwiaXNzIjoidGVsbnl4X2FjY2Vzc190b2tlbiIsImp0aSI6ImQ3OWJlMzhjLWFkNTQtNGQ5ZC1hODc4LWExNjVjNTk0MGQwNyIsIm5iZiI6MTYxOTA5MzY5NCwic3ViIjoibnVsbCIsInR5cCI6InJlZnJlc2gifQ.FHsp7KlVXn1E5tTUiKZzmQ4of39gi57AakeQeqI0oAa8hzjFMVb0RGj-mxWTvHVen4GpgsUW_epqqaxK16viCA',
                refresh_token_expires_at: '2021-04-22T12:15:05Z',
                token:
                  'eyJhbGciOiJFZDI1NTE5IiwidHlwIjoiSldUIn0.eyJhdWQiOiJ0ZWxueXhfYWNjZXNzX3Rva2VuIiwiZXhwIjoxNjE5MDk0Mjk1LCJncmFudHMiOlt7ImFjdGlvbnMiOlsiam9pbiJdLCJyZXNvdXJjZXMiOlsidGVsbnl4OnZpZGVvOnJvb21zOjllMmEwY2JlLWNlNjYtNDExZS1hMWFjLTQ2OGYwYjEwM2M5YSJdLCJzdWJqZWN0cyI6WyJ0ZWxueXg6dXNlcnM6NzgyYjJjYmUtODQ2Ni00ZTNmLWE0ZDMtOTc4MWViNTc3ZTUwIl19XSwiZ3JhbnRzX3ZlcnNpb24iOiIxLjAuMCIsImlhdCI6MTYxOTA5MzY5NSwiaXNzIjoidGVsbnl4X2FjY2Vzc190b2tlbiIsImp0aSI6IjllNjIyOTA2LTc1ZTctNDBiNi1iOTAwLTc1NGIxZjNlZDMyZiIsIm5iZiI6MTYxOTA5MzY5NCwic3ViIjoibnVsbCIsInR5cCI6ImFjY2VzcyJ9.1JGK9PyHkTtoP_iMu-8TzXH_fhmnsDtZZOAJLDzLW6DDtAb80wZ93l1VH5yNx5tFqwIFG0t48dRiBKWlW-nzDA',
                token_expires_at: '2021-04-22T12:24:55Z',
              },
            ],
          })
          .exactOptional(),
      }),
    ),
  postRoomsRoomIdActionsRefreshClientToken: oc
    .route({
      method: 'POST',
      path: '/rooms/{room_id}/actions/refresh_client_token',
      tags: ['Rooms Client Tokens'],
      summary: 'Refresh Client Token to join a room.',
      description:
        'Synchronously refresh an Client Token to join a Room. Client Token is necessary to join a Telnyx Room. Client Token will expire after `token_ttl_secs`.',
      successStatus: 201,
      successDescription: 'Refresh room client token response.',
    })
    .input(
      z.object({
        room_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
        refresh_token: z
          .jwt()
          .meta({
            examples: [
              'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
            ],
          }),
        token_ttl_secs: z
          .int()
          .min(10)
          .max(3600)
          .default(600)
          .meta({
            description:
              "The time to live in seconds of the Client Token, after that time the Client Token is invalid and can't be used to join a Room.",
            examples: [600],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            token: z
              .jwt()
              .meta({
                examples: [
                  'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
                ],
              })
              .exactOptional(),
            token_expires_at: z
              .string()
              .meta({
                description: 'ISO 8601 timestamp when the token expires.',
                examples: ['2021-03-26T17:51:59Z'],
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                token:
                  'eyJhbGciOiJFZDI1NTE5IiwidHlwIjoiSldUIn0.eyJhdWQiOiJ0ZWxueXhfYWNjZXNzX3Rva2VuIiwiZXhwIjoxNjE5MDk0Mjk1LCJncmFudHMiOlt7ImFjdGlvbnMiOlsiam9pbiJdLCJyZXNvdXJjZXMiOlsidGVsbnl4OnZpZGVvOnJvb21zOjllMmEwY2JlLWNlNjYtNDExZS1hMWFjLTQ2OGYwYjEwM2M5YSJdLCJzdWJqZWN0cyI6WyJ0ZWxueXg6dXNlcnM6NzgyYjJjYmUtODQ2Ni00ZTNmLWE0ZDMtOTc4MWViNTc3ZTUwIl19XSwiZ3JhbnRzX3ZlcnNpb24iOiIxLjAuMCIsImlhdCI6MTYxOTA5MzY5NSwiaXNzIjoidGVsbnl4X2FjY2Vzc190b2tlbiIsImp0aSI6IjllNjIyOTA2LTc1ZTctNDBiNi1iOTAwLTc1NGIxZjNlZDMyZiIsIm5iZiI6MTYxOTA5MzY5NCwic3ViIjoibnVsbCIsInR5cCI6ImFjY2VzcyJ9.1JGK9PyHkTtoP_iMu-8TzXH_fhmnsDtZZOAJLDzLW6DDtAb80wZ93l1VH5yNx5tFqwIFG0t48dRiBKWlW-nzDA',
                token_expires_at: '2021-04-22T12:24:55Z',
              },
            ],
          })
          .exactOptional(),
      }),
    ),
  getRoomsRoomIdSessions: oc
    .route({
      method: 'GET',
      path: '/rooms/{room_id}/sessions',
      tags: ['Rooms'],
      summary: 'View a list of room sessions.',
      successDescription: 'List room sessions response.',
    })
    .input(
      z.object({
        room_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
        'filter[date_created_at][eq]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_created_at][gte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_created_at][lte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_updated_at][eq]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_updated_at][gte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_updated_at][lte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_ended_at][eq]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_ended_at][gte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[date_ended_at][lte]': z.iso
          .date()
          .meta({ examples: ['2021-04-25'] })
          .exactOptional(),
        'filter[active]': z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        include_participants: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(RoomSessionSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getShortCodes: oc
    .route({
      method: 'GET',
      path: '/short_codes',
      tags: ['Short Codes'],
      summary: 'List short codes',
      successDescription: 'Successful response with a list of short codes.',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[messaging_profile_id]': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ShortCodeSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getShortCodesId: oc
    .route({
      method: 'GET',
      path: '/short_codes/{id}',
      tags: ['Short Codes'],
      summary: 'Retrieve a short code',
      successDescription: 'Successful response with details about a short code.',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: ShortCodeSchema.exactOptional() })),
  patchShortCodesId: oc
    .route({
      method: 'PATCH',
      path: '/short_codes/{id}',
      tags: ['Short Codes'],
      summary: 'Update short code',
      description:
        'Update the settings for a specific short code. To unbind a short code from a profile, set the `messaging_profile_id` to `null` or an empty string.',
      successDescription: 'Successful response with details about a short code.',
    })
    .input(
      z.object({
        id: z.uuid(),
        messaging_profile_id: z
          .string()
          .meta({ description: 'Unique identifier for a messaging profile.' }),
      }),
    )
    .output(z.object({ data: ShortCodeSchema.exactOptional() })),
  getSimCardGroupActions: oc
    .route({
      method: 'GET',
      path: '/sim_card_group_actions',
      tags: ['SIM Card Group Actions'],
      summary: 'List SIM card group actions',
      description:
        'This API allows listing a paginated collection a SIM card group actions. It allows to explore a collection of existing asynchronous operation using specific filters.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[sim_card_group_id]': z
          .uuid()
          .meta({ examples: ['47a1c2b0-cc7b-4ab1-bb98-b33fb0fc61b9'] })
          .exactOptional(),
        'filter[status]': z
          .enum(['in-progress', 'completed', 'failed'])
          .meta({ examples: ['in-progress'] })
          .exactOptional(),
        'filter[type]': z
          .enum(['set_private_wireless_gateway', 'remove_private_wireless_gateway'])
          .meta({ examples: ['set_private_wireless_gateway'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(SIMCardGroupActionSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getSimCardGroupActionsId: oc
    .route({
      method: 'GET',
      path: '/sim_card_group_actions/{id}',
      tags: ['SIM Card Group Actions'],
      summary: 'Get SIM card group action details',
      description:
        'This API allows fetching detailed information about a SIM card group action resource to make follow-ups in an existing asynchronous operation.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: SIMCardGroupActionSchema.exactOptional() })),
  getSimCardGroups: oc
    .route({
      method: 'GET',
      path: '/sim_card_groups',
      tags: ['SIM Card Groups'],
      summary: 'Get all SIM card groups',
      description: 'Get all SIM card groups belonging to the user that match the given filters.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[name]': z
          .uuid()
          .meta({ examples: ['My Test Group'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(SIMCardGroupSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postSimCardGroups: oc
    .route({
      method: 'POST',
      path: '/sim_card_groups',
      tags: ['SIM Card Groups'],
      summary: 'Create a SIM card group',
      description: 'Creates a new SIM card group object',
      successDescription: 'Successful Response',
    })
    .input(SIMCardGroupCreateSchema)
    .output(z.object({ data: SIMCardGroupSchema.exactOptional() })),
  getSimCardGroupsId: oc
    .route({
      method: 'GET',
      path: '/sim_card_groups/{id}',
      tags: ['SIM Card Groups'],
      summary: 'Get SIM card group',
      description: 'Returns the details regarding a specific SIM card group',
      successDescription: 'Successful Response',
    })
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: SIMCardGroupSchema.exactOptional() })),
  deleteSimCardGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/sim_card_groups/{id}',
      tags: ['SIM Card Groups'],
      summary: 'Delete a SIM card group',
      description: 'Permanently deletes a SIM card group',
      successDescription: 'Successful Response',
    })
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: SIMCardGroupSchema.exactOptional() })),
  patchSimCardGroupsId: oc
    .route({
      method: 'PATCH',
      path: '/sim_card_groups/{id}',
      tags: ['SIM Card Groups'],
      summary: 'Update a SIM card group',
      description: 'Updates a SIM card group',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        data_limit: z
          .int()
          .meta({
            description:
              'Upper limit on the amount of data the SIM cards, within the group, can use.',
            examples: [2048],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'A user friendly name for the SIM card group.',
            examples: ['My Test Group'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: SIMCardGroupSchema.exactOptional() })),
  postSimCardGroupsIdActionsRemovePrivateWirelessGateway: oc
    .route({
      method: 'POST',
      path: '/sim_card_groups/{id}/actions/remove_private_wireless_gateway',
      tags: ['SIM Card Groups'],
      summary: 'Request Private Wireless Gateway removal from SIM card group',
      description:
        "This action will asynchronously remove an existing Private Wireless Gateway definition from a SIM card group. Completing this operation defines that all SIM cards in the SIM card group will get their traffic handled by Telnyx's default mobile network configuration.",
      successStatus: 202,
      successDescription: 'Successful Response',
    })
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: SIMCardGroupActionSchema.exactOptional() })),
  postSimCardGroupsIdActionsSetPrivateWirelessGateway: oc
    .route({
      method: 'POST',
      path: '/sim_card_groups/{id}/actions/set_private_wireless_gateway',
      tags: ['SIM Card Groups'],
      summary: 'Request Private Wireless Gateway assignment for SIM card group',
      description:
        "This action will asynchronously assign a provisioned Private Wireless Gateway to the SIM card group. Completing this operation defines that all SIM cards in the SIM card group will get their traffic controlled by the associated Private Wireless Gateway. This operation will also imply that new SIM cards assigned to a group will inherit its network definitions. If it's moved to a different group that doesn't have a Private Wireless Gateway, it'll use Telnyx's default mobile network configuration.",
      successStatus: 202,
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        private_wireless_gateway_id: z
          .uuid()
          .meta({
            description: 'The identification of the related Private Wireless Gateway resource.',
            examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
          }),
      }),
    )
    .output(z.object({ data: SIMCardGroupActionSchema.exactOptional() })),
  postSimCardOrderPreview: oc
    .route({
      method: 'POST',
      path: '/sim_card_order_preview',
      tags: ['SIM Card Orders'],
      summary: 'Preview SIM card orders',
      description: 'Preview SIM card order purchases.',
      successStatus: 202,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        address_id: z
          .string()
          .meta({
            description: 'Uniquely identifies the address for the order.',
            examples: ['1293384261075731499'],
          }),
        quantity: z
          .int()
          .min(1)
          .meta({
            description:
              'The amount of SIM cards that the user would like to purchase in the SIM card order.',
            examples: [21],
          }),
      }),
    )
    .output(z.object({ data: SIMCardOrderPreviewSchema.exactOptional() })),
  getSimCardOrders: oc
    .route({
      method: 'GET',
      path: '/sim_card_orders',
      tags: ['SIM Card Orders'],
      summary: 'Get all SIM card orders',
      description: 'Get all SIM card orders according to filters.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        'filter[created_at]': z
          .string()
          .meta({ examples: ['2018-02-02T22:25:27.521Z'] })
          .exactOptional(),
        'filter[updated_at]': z
          .string()
          .meta({ examples: ['2018-02-02T22:25:27.521Z'] })
          .exactOptional(),
        'filter[quantity]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [21] })
          .exactOptional(),
        'filter[cost.amount]': z
          .string()
          .meta({ examples: ['2.53'] })
          .exactOptional(),
        'filter[cost.currency]': z
          .string()
          .meta({ examples: ['USD'] })
          .exactOptional(),
        'filter[address.id]': z
          .string()
          .meta({ examples: ['1293384261075731499'] })
          .exactOptional(),
        'filter[address.street_address]': z
          .string()
          .meta({ examples: ['311 W Superior St'] })
          .exactOptional(),
        'filter[address.extended_address]': z
          .string()
          .meta({ examples: ['Suite 504'] })
          .exactOptional(),
        'filter[address.locality]': z
          .string()
          .meta({ examples: ['Chicago'] })
          .exactOptional(),
        'filter[address.administrative_area]': z
          .string()
          .meta({ examples: ['IL'] })
          .exactOptional(),
        'filter[address.country_code]': z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        'filter[address.postal_code]': z
          .string()
          .meta({ examples: ['60654'] })
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(SIMCardOrderSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postSimCardOrders: oc
    .route({
      method: 'POST',
      path: '/sim_card_orders',
      tags: ['SIM Card Orders'],
      summary: 'Create a SIM card order',
      description: 'Creates a new order for SIM cards.',
      successDescription: 'Successful Response',
    })
    .input(SimCardOrderCreateSchema)
    .output(z.object({ data: SIMCardOrderSchema.exactOptional() })),
  getSimCardOrdersId: oc
    .route({
      method: 'GET',
      path: '/sim_card_orders/{id}',
      tags: ['SIM Card Orders'],
      summary: 'Get a single SIM card order',
      description: 'Get a single SIM card order by its ID.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: SIMCardOrderSchema.exactOptional() })),
  getSimCards: oc
    .route({
      method: 'GET',
      path: '/sim_cards',
      tags: ['SIM Cards'],
      summary: 'Get all SIM cards',
      description: 'Get all SIM cards belonging to the user that match the given filters.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        include_sim_card_group: z
          .stringbool()
          .default(false)
          .meta({ examples: [true] })
          .exactOptional(),
        'filter[sim_card_group_id]': z
          .uuid()
          .meta({ examples: ['47a1c2b0-cc7b-4ab1-bb98-b33fb0fc61b9'] })
          .exactOptional(),
        'filter[tags]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['personal', 'customers', 'active-customers']] })
          .exactOptional(),
        'filter[iccid]': z
          .string()
          .meta({ examples: ['89310410106543789301'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(SimpleSIMCardSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postSimCardsActionsValidateRegistrationCodes: oc
    .route({
      method: 'POST',
      path: '/sim_cards/actions/validate_registration_codes',
      tags: ['SIM Cards'],
      summary: 'Validate SIM cards registration codes',
      description: 'It validates whether SIM card registration codes are valid or not.',
      successDescription: 'Successful',
    })
    .input(
      z
        .object({ registration_codes: z.array(z.string()).exactOptional() })
        .meta({
          description: 'The object containing the Array of SIM card registration codes.',
          examples: [{ registration_codes: ['123456780', '1231231230'] }],
        }),
    )
    .output(SIMCardRegistrationCodeValidationsSchema),
  getSimCardsId: oc
    .route({
      method: 'GET',
      path: '/sim_cards/{id}',
      tags: ['SIM Cards'],
      summary: 'Get SIM card',
      description: 'Returns the details regarding a specific SIM card.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        include_sim_card_group: z
          .stringbool()
          .default(false)
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: SIMCardSchema.exactOptional() })),
  deleteSimCardsId: oc
    .route({
      method: 'DELETE',
      path: '/sim_cards/{id}',
      tags: ['SIM Cards'],
      summary: 'Deletes a SIM card',
      description:
        "The SIM card will be decommissioned, removed from your account and you will stop being charged.<br />The SIM card won't be able to connect to the network after the deletion is completed, thus making it impossible to consume data.<br/>\nTransitioning to the disabled state may take a period of time.</br>\nUntil the transition is completed, the SIM card status will be disabling <code>disabling</code>.<br />In order to re-enable the SIM card, you will need to re-register it.",
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: SIMCardSchema.exactOptional() })),
  patchSimCardsId: oc
    .route({
      method: 'PATCH',
      path: '/sim_cards/{id}',
      tags: ['SIM Cards'],
      summary: 'Update a SIM card',
      description: "Updates a SIM card's group and tags",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        created_at: z
          .string()
          .meta({
            description: 'ISO 8601 formatted date-time indicating when the resource was created.',
            examples: ['2018-02-02T22:25:27.521Z'],
            readOnly: true,
          })
          .exactOptional(),
        iccid: z
          .string()
          .meta({
            description:
              "The ICCID is the identifier of the specific SIM card/chip. Each SIM is internationally identified by its integrated circuit card identifier (ICCID). ICCIDs are stored in the SIM card's memory and are also engraved or printed on the SIM card body during a process called personalization.\n",
            examples: ['89310410106543789301'],
            readOnly: true,
          })
          .exactOptional(),
        imsi: z
          .string()
          .meta({
            description:
              'SIM cards are identified on their individual operator networks by a unique International Mobile Subscriber Identity (IMSI). <br/>\nMobile network operators connect mobile phone calls and communicate with their market SIM cards using their IMSIs. The IMSI is stored in the Subscriber  Identity Module (SIM) inside the device and is sent by the device to the appropriate network. It is used to acquire the details of the device in the Home  Location Register (HLR) or the Visitor Location Register (VLR).\n',
            examples: [81932214823362980],
            readOnly: true,
          })
          .exactOptional(),
        ipv4: z
          .string()
          .meta({
            description:
              "The SIM's address in the currently connected network. This IPv4 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
            examples: ['192.168.0.0'],
            readOnly: true,
          })
          .exactOptional(),
        ipv6: z
          .string()
          .meta({
            description:
              "The SIM's address in the currently connected network. This IPv6 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
            examples: ['2001:cdba:0000:0000:0000:0000:3257:9652'],
            readOnly: true,
          })
          .exactOptional(),
        msisdn: z
          .string()
          .meta({
            description:
              "Mobile Station International Subscriber Directory Number (MSISDN) is a number used to identify a mobile phone number internationally. <br/>\nMSISDN is defined by the E.164 numbering plan. It includes a country code and a National Destination Code which identifies the subscriber's operator.\n",
            examples: ['+13109976224'],
            readOnly: true,
          })
          .exactOptional(),
        record_type: z
          .string()
          .meta({ examples: ['sim_card'], readOnly: true })
          .exactOptional(),
        sim_card_group_id: z
          .uuid()
          .meta({
            description:
              "The group SIMCardGroup identification. This attribute can be <code>null</code> when it's present in an associated resource.",
            examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
          })
          .exactOptional(),
        status: z
          .enum([
            'registering',
            'enabling',
            'enabled',
            'disabling',
            'disabled',
            'data_limit_exceeded',
          ])
          .meta({
            description:
              'The current status of the SIM card. It will be one of the following: <br/>\n<ul>\n <li><code>registering</code> - the card is being registered</li>\n <li><code>enabling</code> - the card is being enabled</li>\n <li><code>enabled</code> - the card is enabled and ready for use</li>\n <li><code>disabling</code> - the card is being disabled</li>\n <li><code>disabled</code> - the card has been disabled and cannot be used</li>\n <li><code>data_limit_exceeded</code> - the card has exceeded its data consumption limit</li>\n</ul>\nTransitioning between the enabled and disabled states may take a period of time.\n',
            examples: ['enabled'],
            readOnly: true,
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description: 'Searchable tags associated with the SIM card',
            examples: [['personal', 'customers', 'active-customers']],
          })
          .exactOptional(),
        updated_at: z
          .string()
          .meta({
            description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
            examples: ['2018-02-02T22:25:27.521Z'],
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: SIMCardSchema.exactOptional() })),
  postSimCardsIdActionsDisable: oc
    .route({
      method: 'POST',
      path: '/sim_cards/{id}/actions/disable',
      tags: ['SIM Cards'],
      summary: 'Request a SIM card disable',
      description:
        "The SIM card won't be able to connect to the network after the disabling is completed, thus making it impossible to consume data.<br/>\nTransitioning to the disabled state may take a period of time.</br>\nUntil the transition is completed, the SIM card status will be <code>disabling</code>.\n",
      successStatus: 202,
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: SimpleSIMCardSchema.exactOptional() })),
  postSimCardsIdActionsEnable: oc
    .route({
      method: 'POST',
      path: '/sim_cards/{id}/actions/enable',
      tags: ['SIM Cards'],
      summary: 'Request a SIM card enable',
      description:
        'The SIM card will be able to connect to the network once the enabling is complete, thus making it possible to consume data.<br/>\nTo enable a SIM card, it must be associated with SIM card group.<br/>\nTransitioning to the enabled state may take a period of time. Until the transition is completed, the SIM card status will be <code>enabling</code>.\n',
      successStatus: 202,
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: SimpleSIMCardSchema.exactOptional() })),
  postSimCardsIdActionsSetStandby: oc
    .route({
      method: 'POST',
      path: '/sim_cards/{id}/actions/set_standby',
      tags: ['SIM Cards'],
      summary: 'Request setting a SIM card to standby',
      description:
        'The SIM card will be able to connect to the network once the process to set it to standby has been completed, thus making it possible to consume data.<br/>\nTo set a SIM card to standby, it must be associated with SIM card group.<br/>\nTransitioning to the standby state may take a period of time. Until the transition is completed, the SIM card status will be <code>setting_standby</code>.\n',
      successStatus: 202,
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: SimpleSIMCardSchema.exactOptional() })),
  getSimCardsSimCardIdNetworkPreferences: oc
    .route({
      method: 'GET',
      path: '/sim_cards/{sim_card_id}/network_preferences',
      tags: ['SIM Cards'],
      summary: 'Get network preferences',
      description: 'It returns the network preferences currently applied in the SIM card.\n',
      successDescription: 'A successful network preferences definition response.',
    })
    .input(
      z.object({
        sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        include_ota_updates: z
          .stringbool()
          .default(false)
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: SIMCardNetworkPreferenceWithOTAUpdatesSchema.exactOptional() })),
  putSimCardsSimCardIdNetworkPreferences: oc
    .route({
      method: 'PUT',
      path: '/sim_cards/{sim_card_id}/network_preferences',
      tags: ['SIM Cards'],
      summary: 'Set network preferences',
      description:
        'This API allows setting or updating a SIM card network preference. <br/><br/>\nEvery SIM card has default network preferences defined on Telnyx. These preferences will determine how a SIMCard will connect to the network by considering a list of preferable operators.<br/><br/>\nThere can be multiple scenarios where an operator can be preferred over another, for example, when a specific mobile operator can provide better network latency or better pricing.\n',
      successStatus: 202,
      successDescription:
        "A successful network preferences definition response. <br/><br/>\nThe sent mobile_operator_networks_preferences parameter won't be applied to the main resource right away - this is an asynchronous operation. While interacting with this API, you will face the following scenarios:\n\n  * The first request for this API will return an empty mobile_operator_networks_preferences with an in-progress OTA update resource in the ota_updates node containing the exact sent parameters to indicate the operation progress. The value will be applied to the principal object when the OTA update finishes its processing, thus indicating the SIM card network preference current state. \n  * The subsequent requests will contain the current state, that is what's applied to the SIM card settings, and return the related OTA update in the ota_updates node.\n  \nThe returned OTA updated (present in the ota_updates node) will, by default, be the resource related to the operation, not all of them.",
    })
    .input(
      z.object({
        sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        mobile_operator_networks_preferences: z
          .array(MobileOperatorNetworkPreferencesRequestSchema)
          .meta({
            description:
              'A list of mobile operator networks and the priority that should be applied when the SIM is connecting to the network.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: SIMCardNetworkPreferenceWithOTAUpdatesSchema.exactOptional() })),
  deleteSimCardsSimCardIdNetworkPreferences: oc
    .route({
      method: 'DELETE',
      path: '/sim_cards/{sim_card_id}/network_preferences',
      tags: ['SIM Cards'],
      summary: 'DELETE network preferences',
      description:
        'This API asynchronously removes the custom-defined network preferences settings. After this operation is done the Telnyx default settings, the same applied for an unaltered SIM card, will be in place.\n',
      successStatus: 202,
      successDescription:
        "A successful network preferences deletion response. <br/><br/>\nThe delete won't be done right away - this is an asynchronous operation. The request will return the resource with an in-progress OTA update resource (in the ota_updates node) representing the delete operation. Similarly to the PUT API, the resource will only be deleted when the OTA updated is successfully completed.",
    })
    .input(
      z.object({
        sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    )
    .output(z.object({ data: SIMCardNetworkPreferenceWithOTAUpdatesSchema.exactOptional() })),
  getSimCardsSimCardIdPublicIp: oc
    .route({
      method: 'GET',
      path: '/sim_cards/{sim_card_id}/public_ip',
      tags: ['SIM Cards'],
      summary: 'Get SIM card public IP definition',
      description: 'It returns the public IP requested for a SIM card.\n',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    )
    .output(z.object({ data: SIMCardPublicIPSchema.exactOptional() })),
  postSimCardsSimCardIdPublicIp: oc
    .route({
      method: 'POST',
      path: '/sim_cards/{sim_card_id}/public_ip',
      tags: ['SIM Cards'],
      summary: 'Set SIM card public IP',
      description:
        'This API will asynchronously map a random public IP to a SIM card, making it reachable on the public internet. <br/><br/>\n The request will return the resource as "provisioning" right away, and it\'ll eventually get "provisioned", meaning it completed the setup. <br/><br/>\n Setting up a public IP will generate charges, and we won\'t be able to provide the IP if the account doesn\'t have a balance. In that case, this operation will succeed, but its status will change to failed eventually, and the resource will be updated with the associated status. The IP resource will need to be deleted and re-created with our DELETE and POST APIs in this scenario.',
      successStatus: 202,
      successDescription:
        "A successful response on an asynchronous operation. The content in this response represents the current status of the public IP. But, it'll change during the operation processing.",
    })
    .input(
      z.object({
        sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    )
    .output(z.object({ data: SIMCardPublicIPSchema.exactOptional() })),
  deleteSimCardsSimCardIdPublicIp: oc
    .route({
      method: 'DELETE',
      path: '/sim_cards/{sim_card_id}/public_ip',
      tags: ['SIM Cards'],
      summary: 'Delete SIM card public IP',
      description: 'This API asynchronously removes an existing public IP from a SIM card.\n',
      successDescription:
        'A successful and synchronous decommission of a public IP. This response happens when no further processing is required. Therefore, a new public IP can be requested right away.',
    })
    .input(
      z.object({
        sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    )
    .output(z.object({ data: SIMCardPublicIPSchema.exactOptional() })),
  getSimCardsSimCardIdWirelessConnectivityLogs: oc
    .route({
      method: 'GET',
      path: '/sim_cards/{sim_card_id}/wireless_connectivity_logs',
      tags: ['SIM Cards'],
      summary: 'List wireless connectivity logs',
      description:
        'This API allows listing a paginated collection of Wireless Connectivity Logs associated with a SIM Card, for troubleshooting purposes.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(WirelessConnectivityLogSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getSubNumberOrders: oc
    .route({
      method: 'GET',
      path: '/sub_number_orders',
      tags: ['Number Orders'],
      summary: 'List sub number orders',
      description: 'Get a paginated list of sub number orders.',
      successDescription: 'Successful response with a list of sub number orders.',
    })
    .input(
      z.object({
        'filter[user_id]': z
          .uuid()
          .meta({ examples: ['d70873cd-7c98-401a-81b6-b1ae08246995'] })
          .exactOptional(),
        'filter[order_request_id]': z
          .uuid()
          .meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c293'] })
          .exactOptional(),
        'filter[country_code]': z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        'filter[phone_number_type]': z
          .string()
          .meta({ examples: ['local'] })
          .exactOptional(),
        'filter[phone_numbers_count]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(SubNumberOrderSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getSubNumberOrdersSubNumberOrderId: oc
    .route({
      method: 'GET',
      path: '/sub_number_orders/{sub_number_order_id}',
      tags: ['Number Orders'],
      summary: 'Retrieve a sub number order',
      description: 'Get an existing sub number order.',
      successDescription: 'Successful response with details about a sub number order.',
    })
    .input(
      z.object({
        sub_number_order_id: z.string(),
        'filter[include_phone_numbers]': z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.object({ data: SubNumberOrderSchema.exactOptional() })),
  patchSubNumberOrdersSubNumberOrderId: oc
    .route({
      method: 'PATCH',
      path: '/sub_number_orders/{sub_number_order_id}',
      tags: ['Number Orders'],
      summary: 'Update a sub number order',
      description: 'Updates a sub number order.',
      successDescription: 'Successful response with details about a sub number order.',
    })
    .input(
      z.object({
        sub_number_order_id: z.string(),
        regulatory_requirements: z.array(UpdateRegulatoryRequirementSchema).exactOptional(),
      }),
    )
    .output(z.object({ data: SubNumberOrderSchema.exactOptional() })),
  getTelephonyCredentials: oc
    .route({
      method: 'GET',
      path: '/telephony_credentials',
      tags: ['Credentials'],
      summary: 'List all credentials',
      description: 'List all On-demand Credentials.',
      successDescription: 'Successful response with multiple credentials',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[tag]': z.string().exactOptional(),
        'filter[name]': z.string().exactOptional(),
        'filter[status]': z.string().exactOptional(),
        'filter[resource_id]': z.string().exactOptional(),
        'filter[sip_username]': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TelephonyCredentialSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postTelephonyCredentials: oc
    .route({
      method: 'POST',
      path: '/telephony_credentials',
      tags: ['Credentials'],
      summary: 'Create a credential',
      description: 'Create a credential.',
      successStatus: 201,
      successDescription: 'Successful response with details about a credential',
    })
    .input(TelephonyCredentialCreateRequestSchema)
    .output(z.object({ data: TelephonyCredentialSchema.exactOptional() })),
  getTelephonyCredentialsTags: oc
    .route({
      method: 'GET',
      path: '/telephony_credentials/tags',
      tags: ['Credentials'],
      summary: 'List all tags',
      description: 'Returns a list of tags used on Credentials',
      successDescription: 'Successful response with multiple tags',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .array(
            z.object({
              amount: z
                .int()
                .meta({ examples: [1] })
                .exactOptional(),
              tag: z
                .string()
                .meta({ examples: ['a_tag'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  getTelephonyCredentialsId: oc
    .route({
      method: 'GET',
      path: '/telephony_credentials/{id}',
      tags: ['Credentials'],
      summary: 'Get a credential',
      description: 'Get the details of an existing On-demand Credential.',
      successDescription: 'Successful response with details about a credential',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: TelephonyCredentialSchema.exactOptional() })),
  deleteTelephonyCredentialsId: oc
    .route({
      method: 'DELETE',
      path: '/telephony_credentials/{id}',
      tags: ['Credentials'],
      summary: 'Delete a credential',
      description: 'Delete an existing credential.',
      successDescription: 'Successful response with details about a credential',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: TelephonyCredentialSchema.exactOptional() })),
  patchTelephonyCredentialsId: oc
    .route({
      method: 'PATCH',
      path: '/telephony_credentials/{id}',
      tags: ['Credentials'],
      summary: 'Update a credential',
      description: 'Update an existing credential.',
      successDescription: 'Successful response with details about a credential',
    })
    .input(
      z.object({
        id: z.string(),
        connection_id: z
          .string()
          .meta({
            description: 'Identifies the Credential Connection this credential is associated with.',
            examples: ['987654321'],
          })
          .exactOptional(),
        expires_at: z
          .string()
          .meta({
            description: 'ISO-8601 formatted date indicating when the credential will expire.',
            examples: ['2018-02-02T22:25:27.521Z'],
          })
          .exactOptional(),
        name: z.string().exactOptional(),
        tag: z
          .string()
          .meta({
            description:
              'Tags a credential to filter for bulk operations. A single tag can hold at maximum 1000 credentials.',
            examples: ['some_tag'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TelephonyCredentialSchema.exactOptional() })),
  postTelephonyCredentialsIdActionsAction: oc
    .route({
      method: 'POST',
      path: '/telephony_credentials/{id}/actions/{action}',
      tags: ['Credentials'],
      summary: 'Perform activate or deactivate action on provided Credential',
      description:
        'Perform activate or deactivate action on provided Credential. Activate action will change the status to active, making it possible to connect calls with the credential. Deactivate action will change the status to inactive, making it impossible to connect calls with the credential.',
      successDescription: 'Successful response with details about a credential',
    })
    .input(z.object({ id: z.string(), action: z.enum(['activate', 'deactivate']) }))
    .output(z.object({ data: TelephonyCredentialSchema.exactOptional() })),
  postTelephonyCredentialsIdToken: oc
    .route({
      method: 'POST',
      path: '/telephony_credentials/{id}/token',
      tags: ['Access Tokens'],
      summary: 'Create an Access Token.',
      description: 'Create an Access Token (JWT) for the credential.',
      successStatus: 201,
      successDescription: 'JWT',
    })
    .input(z.object({ id: z.string() })),
  getTexmlApplications: oc
    .route({
      method: 'GET',
      path: '/texml_applications',
      tags: ['TeXML Applications'],
      summary: 'List all TeXML Applications',
      description: 'Returns a list of your TeXML Applications.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[friendly_name][contains]': z.string().default('null').exactOptional(),
        'filter[outbound_voice_profile_id]': z
          .string()
          .meta({ examples: ['1293384261075731499'] })
          .exactOptional(),
        sort: z
          .enum(['created_at', 'connection_name', 'active'])
          .default('created_at')
          .meta({ examples: ['connection_name'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TexmlApplicationSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    ),
  postTexmlApplications: oc
    .route({
      method: 'POST',
      path: '/texml_applications',
      tags: ['TeXML Applications'],
      summary: 'Creates a TeXML Application',
      description: 'Creates a TeXML Application.',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(CreateTexmlApplicationRequestSchema)
    .output(z.object({ data: TexmlApplicationSchema.exactOptional() })),
  getTexmlApplicationsId: oc
    .route({
      method: 'GET',
      path: '/texml_applications/{id}',
      tags: ['TeXML Applications'],
      summary: 'Retrieve a TeXML Application',
      description: 'Retrieves the details of an existing TeXML Application.',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
    .output(z.object({ data: TexmlApplicationSchema.exactOptional() })),
  deleteTexmlApplicationsId: oc
    .route({
      method: 'DELETE',
      path: '/texml_applications/{id}',
      tags: ['TeXML Applications'],
      summary: 'Deletes a TeXML Application',
      description: 'Deletes a TeXML Application.',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
    .output(z.object({ data: TexmlApplicationSchema.exactOptional() })),
  patchTexmlApplicationsId: oc
    .route({
      method: 'PATCH',
      path: '/texml_applications/{id}',
      tags: ['TeXML Applications'],
      summary: 'Update a TeXML Application',
      description: 'Updates settings of an existing TeXML Application.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string().meta({ examples: ['1293384261075731499'] }),
        active: ConnectionActiveSchema.exactOptional(),
        anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
        dtmf_type: DtmfTypeSchema.exactOptional(),
        first_command_timeout: FirstCommandTimeoutSchema.exactOptional(),
        first_command_timeout_secs: FirstCommandTimeoutSecsSchema.exactOptional(),
        friendly_name: ApplicationNameSchema,
        inbound: z
          .object({
            channel_limit: z
              .int()
              .meta({
                description:
                  'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
                examples: [10],
              })
              .exactOptional(),
            sip_subdomain: z
              .string()
              .meta({
                description:
                  'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
                examples: ['example'],
              })
              .exactOptional(),
            sip_subdomain_receive_settings: z
              .enum(['only_my_connections', 'from_anyone'])
              .default('from_anyone')
              .meta({
                description:
                  'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
                examples: ['only_my_connections'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        outbound: z
          .object({
            channel_limit: z
              .int()
              .meta({
                description:
                  'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
                examples: [10],
              })
              .exactOptional(),
            outbound_voice_profile_id: OutboundVoiceProfileIdSchema.exactOptional(),
          })
          .exactOptional(),
        status_callback: z
          .url()
          .meta({
            description:
              'URL for Telnyx to send requests to containing information about call progress events.',
            examples: ['https://example.com'],
          })
          .exactOptional(),
        status_callback_method: z
          .enum(['get', 'post'])
          .default('post')
          .meta({
            description:
              'HTTP request method Telnyx should use when requesting the status_callback URL.',
            examples: ['get'],
          })
          .exactOptional(),
        voice_fallback_url: z
          .url()
          .meta({
            description:
              'URL to which Telnyx will deliver your XML Translator webhooks if we get an error response from your voice_url.',
            examples: ['https://fallback.example.com'],
          })
          .exactOptional(),
        voice_method: z
          .enum(['get', 'post'])
          .default('post')
          .meta({
            description:
              "HTTP request method Telnyx will use to interact with your XML Translator webhooks. Either 'get' or 'post'.",
            examples: ['get'],
          })
          .exactOptional(),
        voice_url: z
          .url()
          .meta({
            description: 'URL to which Telnyx will deliver your XML Translator webhooks.',
            examples: ['https://example.com'],
          }),
      }),
    )
    .output(z.object({ data: TexmlApplicationSchema.exactOptional() })),
  getVerificationsByPhoneNumberPhoneNumber: oc
    .route({
      method: 'GET',
      path: '/verifications/by_phone_number/{phone_number}',
      tags: ['Verify'],
      summary: 'List verifications by phone number',
      successDescription: 'Expected verifications response to a valid request.',
    })
    .input(
      z.object({
        phone_number: z
          .string()
          .meta({ description: '+E164 formatted phone number.', examples: ['+13035551234'] }),
      }),
    )
    .output(ListVerificationsResponseSchema),
  postVerificationsByPhoneNumberPhoneNumberActionsVerify: oc
    .route({
      method: 'POST',
      path: '/verifications/by_phone_number/{phone_number}/actions/verify',
      tags: ['Verify'],
      summary: 'Submit a verification code',
      successDescription: 'Expected verify response to a valid request.',
    })
    .input(
      z.object({
        phone_number: z
          .string()
          .meta({ description: '+E164 formatted phone number.', examples: ['+13035551234'] }),
        code: z
          .string()
          .meta({
            description: 'This is the code the user submits for verification.',
            examples: ['17686'],
          }),
      }),
    )
    .output(VerifyVerificationCodeResponseSchema),
  postVerificationsCall: oc
    .route({
      method: 'POST',
      path: '/verifications/call',
      tags: ['Verify'],
      summary: 'Trigger a Call verification',
      successDescription: 'Expected verifications response to a valid request.',
    })
    .input(CreateVerificationRequestCallSchema)
    .output(CreateVerificationResponseSchema),
  postVerificationsFlashcall: oc
    .route({
      method: 'POST',
      path: '/verifications/flashcall',
      tags: ['Verify'],
      summary: 'Trigger a Flash call verification',
      successDescription: 'Expected verifications response to a valid request.',
    })
    .input(CreateVerificationRequestFlashcallSchema)
    .output(CreateVerificationResponseSchema),
  postVerificationsPsd2: oc
    .route({
      method: 'POST',
      path: '/verifications/psd2',
      tags: ['Verify'],
      summary: 'Trigger a PSD2 verification',
      successDescription: 'Expected verifications response to a valid request.',
    })
    .input(CreateVerificationRequestPSD2Schema)
    .output(CreateVerificationResponseSchema),
  postVerificationsSms: oc
    .route({
      method: 'POST',
      path: '/verifications/sms',
      tags: ['Verify'],
      summary: 'Trigger a SMS verification',
      successDescription: 'Expected verifications response to a valid request.',
    })
    .input(CreateVerificationRequestSMSSchema)
    .output(CreateVerificationResponseSchema),
  postVerificationsWhatsapp: oc
    .route({
      method: 'POST',
      path: '/verifications/whatsapp',
      tags: ['Verify'],
      summary: 'Trigger a Whatsapp verification',
      successDescription: 'Expected verifications response to a valid request.',
    })
    .input(CreateVerificationRequestWhatsappSchema)
    .output(CreateVerificationResponseSchema),
  getVerificationsVerificationId: oc
    .route({
      method: 'GET',
      path: '/verifications/{verification_id}',
      tags: ['Verify'],
      summary: 'Retrieve a verification',
      successDescription: 'Expected verifications response to a valid request.',
    })
    .input(
      z.object({
        verification_id: z.uuid().meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
      }),
    )
    .output(RetrieveVerificationResponseSchema),
  getVerifyProfiles: oc
    .route({
      method: 'GET',
      path: '/verify_profiles',
      tags: ['Verify'],
      summary: 'List all Verify profiles',
      description: 'Gets a paginated list of Verify profiles.',
      successDescription: 'Expected Verify profile response to a valid request.',
    })
    .input(
      z.object({
        'filter[name]': z
          .string()
          .meta({ description: 'Optional filter for profile names.' })
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(25)
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(ListVerifyProfilesResponseSchema),
  postVerifyProfiles: oc
    .route({
      method: 'POST',
      path: '/verify_profiles',
      tags: ['Verify'],
      summary: 'Create a Verify profile',
      description: 'Creates a new Verify profile to associate verifications with.',
      successDescription: 'Expected Verify profile response to a valid request.',
    })
    .input(
      z.object({
        call: CreateVerifyProfileCallRequestSchema.exactOptional(),
        flashcall: CreateVerifyProfileFlashcallRequestSchema.exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en-US'] })
          .exactOptional(),
        name: z.string().meta({ examples: ['Test Profile'] }),
        psd2: CreateVerifyProfilePSD2RequestSchema.exactOptional(),
        sms: CreateVerifyProfileSMSRequestSchema.exactOptional(),
        webhook_failover_url: z
          .string()
          .meta({ examples: ['http://example.com/webhook/failover'] })
          .exactOptional(),
        webhook_url: z
          .string()
          .meta({ examples: ['http://example.com/webhook'] })
          .exactOptional(),
        whatsapp: CreateVerifyProfileWhatsappRequestSchema.exactOptional(),
      }),
    )
    .output(VerifyProfileResponseDataWrapperSchema),
  getVerifyProfilesVerifyProfileId: oc
    .route({
      method: 'GET',
      path: '/verify_profiles/{verify_profile_id}',
      tags: ['Verify'],
      summary: 'Retrieve a Verify profile',
      description: 'Gets a single Verify profile.',
      successDescription: 'Expected Verify profile response to a valid request.',
    })
    .input(
      z.object({
        verify_profile_id: z.uuid().meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
      }),
    )
    .output(VerifyProfileResponseDataWrapperSchema),
  deleteVerifyProfilesVerifyProfileId: oc
    .route({
      method: 'DELETE',
      path: '/verify_profiles/{verify_profile_id}',
      tags: ['Verify'],
      summary: 'Delete a Verify profile',
      successDescription: 'Expected Verify profile response to a valid request.',
    })
    .input(
      z.object({
        verify_profile_id: z.uuid().meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
      }),
    )
    .output(VerifyProfileResponseDataWrapperSchema),
  patchVerifyProfilesVerifyProfileId: oc
    .route({
      method: 'PATCH',
      path: '/verify_profiles/{verify_profile_id}',
      tags: ['Verify'],
      summary: 'Update a Verify profile',
      successDescription: 'Expected Verify profile response to a valid request.',
    })
    .input(
      z.object({
        verify_profile_id: z.uuid().meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
        call: UpdateVerifyProfileCallRequestSchema.exactOptional(),
        flashcall: UpdateVerifyProfileFlashcallRequestSchema.exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en-US'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Test Profile'] })
          .exactOptional(),
        psd2: UpdateVerifyProfilePSD2RequestSchema.exactOptional(),
        sms: UpdateVerifyProfileSMSRequestSchema.exactOptional(),
        webhook_failover_url: z
          .string()
          .meta({ examples: ['http://example.com/webhook/failover'] })
          .exactOptional(),
        webhook_url: z
          .string()
          .meta({ examples: ['http://example.com/webhook'] })
          .exactOptional(),
        whatsapp: UpdateVerifyProfileWhatsappRequestSchema.exactOptional(),
      }),
    )
    .output(VerifyProfileResponseDataWrapperSchema),
  getWebhookDeliveries: oc
    .route({
      method: 'GET',
      path: '/webhook_deliveries',
      tags: ['Webhooks'],
      summary: 'List webhook deliveries',
      description: 'Lists webhook_deliveries for the authenticated user',
      successDescription: 'A paginated array of webhook_delivery attempts',
    })
    .input(
      z.object({
        'filter[status][eq]': z
          .enum(['delivered', 'failed'])
          .meta({ examples: ['delivered'] })
          .exactOptional(),
        'filter[webhook][contains]': z
          .string()
          .meta({ examples: ['call.initiated'] })
          .exactOptional(),
        'filter[attempts][contains]': z
          .string()
          .meta({ examples: ['https://fallback.example.com/webhooks'] })
          .exactOptional(),
        'filter[started_at][gte]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'filter[started_at][lte]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'filter[finished_at][gte]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'filter[finished_at][lte]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(WebhookDeliverySchema).exactOptional(),
        meta: PaginationMetaSimpleSchema.exactOptional(),
      }),
    ),
  getWebhookDeliveriesId: oc
    .route({
      method: 'GET',
      path: '/webhook_deliveries/{id}',
      tags: ['Webhooks'],
      summary: 'Find webhook_delivery details by ID',
      description:
        'Provides webhook_delivery debug data, such as timestamps, delivery status and attempts.',
      successDescription: 'Webhook delivery record.',
    })
    .input(z.object({ id: z.uuid().meta({ examples: ['C9C0797E-901D-4349-A33C-C2C8F31A92C2'] }) }))
    .output(z.object({ data: WebhookDeliverySchema.exactOptional() })),
  postWhatsappContacts: oc
    .route({
      method: 'POST',
      path: '/whatsapp_contacts',
      tags: ['WhatsApp Contacts'],
      summary: 'Check Contact',
      description:
        "Verify that a phone number belongs to a valid WhatsApp account. You must ensure that the status is valid before you can message a user, and you'll get their WhatsApp ID to use for messaging.",
      successDescription: 'Successful response with details about WhatsApp contact(s).',
    })
    .input(CheckContactRequestBodySchema)
    .output(z.object({ data: z.array(CheckContactSchema).exactOptional() })),
  getWhatsappDetailRecordReports: oc
    .route({
      method: 'GET',
      path: '/whatsapp_detail_record_reports',
      tags: ['WhatsApp Detail Reports'],
      description:
        'Fetch all previous requests for WhatsApp detail reports. WhatsApp detail reports are reports for pulling all WhatsApp records. ',
      successDescription: 'Successful',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(WhatsAppGetAllDetailReportResponseSchema),
  postWhatsappDetailRecordReports: oc
    .route({
      method: 'POST',
      path: '/whatsapp_detail_record_reports',
      tags: ['WhatsApp Detail Reports'],
      description:
        'Submit a request for new WhatsApp detail report. WhatsApp detail report pulls all raw WhatsApp data according to defined filters.',
      successDescription: 'Successful',
    })
    .input(WhatsAppReportsReqSchema)
    .output(WhatsAppDetailReportResponseSchema),
  getWhatsappDetailRecordReportsId: oc
    .route({
      method: 'GET',
      path: '/whatsapp_detail_record_reports/{id}',
      tags: ['WhatsApp Detail Reports'],
      description: 'Fetch single whatsapp detail report by id.',
      successDescription: 'Successful',
    })
    .input(z.object({ id: z.any() }))
    .output(WhatsAppDetailReportResponseSchema),
  deleteWhatsappDetailRecordReportsId: oc
    .route({
      method: 'DELETE',
      path: '/whatsapp_detail_record_reports/{id}',
      tags: ['WhatsApp Detail Reports'],
      description: 'Delete generated WhatsApp detail report by id',
      successDescription: 'Successful',
    })
    .input(z.object({ id: z.any() }))
    .output(WhatsAppDetailReportResponseSchema),
  postWhatsappMedia: oc
    .route({
      method: 'POST',
      path: '/whatsapp_media',
      tags: ['WhatsApp Media'],
      summary: 'Upload Media',
      description:
        'Upload media. Accepted media types include image/jpeg, image/png, video/mp4, video/3gpp, audio/aac, audio/ogg.',
      successDescription: 'Successful response',
    })
    .output(z.object({ data: z.array(UploadMediaSchema).exactOptional() })),
  getWhatsappMediaWhatsappUserIdMediaId: oc
    .route({
      method: 'GET',
      path: '/whatsapp_media/{whatsapp_user_id}/{media_id}',
      tags: ['WhatsApp Media'],
      summary: 'Download Media',
      description:
        'Retrieve uploaded media. Media is typically available for 30 days after uploading.',
      successDescription: 'Successful response',
    })
    .input(z.object({ whatsapp_user_id: z.string(), media_id: z.string() })),
  deleteWhatsappMediaWhatsappUserIdMediaId: oc
    .route({
      method: 'DELETE',
      path: '/whatsapp_media/{whatsapp_user_id}/{media_id}',
      tags: ['WhatsApp Media'],
      summary: 'Delete Media',
      description: 'Delete uploaded media.',
      successStatus: 204,
      successDescription: 'Request successful, empty response body.',
    })
    .input(z.object({ whatsapp_user_id: z.string(), media_id: z.string() })),
  postWhatsappMessages: oc
    .route({
      method: 'POST',
      path: '/whatsapp_messages',
      tags: ['WhatsApp Messages'],
      summary: 'Send Message',
      description: 'Send text messages, media/documents, and message templates to your customers.',
      successDescription: 'Successful response',
    })
    .input(CreateWhatsAppMessageRequestSchema)
    .output(z.object({ data: MessageSchema.exactOptional() })),
  patchWhatsappMessagesMessageId: oc
    .route({
      method: 'PATCH',
      path: '/whatsapp_messages/{message_id}',
      tags: ['WhatsApp Messages'],
      summary: 'Mark Message As Read',
      description: 'Mark a message as read.',
      successStatus: 204,
      successDescription: 'Request successful, empty response body.',
    })
    .input(
      z.object({
        message_id: z.string(),
        status: z.string().default('read'),
        whatsapp_user_id: z
          .string()
          .meta({ description: "The user's WhatsApp ID.", examples: ['15125551212'] }),
      }),
    ),
  getWhatsappUsageAggregations: oc
    .route({
      method: 'GET',
      path: '/whatsapp_usage_aggregations',
      tags: ['WhatsApp Usage Aggregations'],
      description:
        'Generate and fetch WhatsApp usage aggregations synchronously. This endpoint will both generate and fetch the WhatsApp aggregations over a specified time period. ',
      successDescription: 'Successful',
    })
    .input(
      z.object({
        start_date: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
          .exactOptional(),
        end_date: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
          .exactOptional(),
      }),
    )
    .output(WhatsAppUsageAggregationsResponseContainerSchema),
  getWhatsappUsersWhatsappUserId: oc
    .route({
      method: 'GET',
      path: '/whatsapp_users/{whatsapp_user_id}',
      tags: ['WhatsApp Users'],
      summary: 'Get User',
      description: 'Retrieve WhatsApp user information.',
      successDescription: 'Successful response',
    })
    .input(z.object({ whatsapp_user_id: z.string() }))
    .output(z.object({ data: WhatsAppUserSchema.exactOptional() })),
  patchWhatsappUsersWhatsappUserId: oc
    .route({
      method: 'PATCH',
      path: '/whatsapp_users/{whatsapp_user_id}',
      tags: ['WhatsApp Users'],
      summary: 'Update WhatsApp User',
      description: 'Update webhook URL used for a given WhatsApp user.',
      successStatus: 204,
      successDescription: 'Request successful, empty response body.',
    })
    .input(
      z.object({
        whatsapp_user_id: z.string(),
        webhook_url: z
          .string()
          .meta({
            description: 'The desired URL to set for your WhatsApp webhook endpoint.',
            examples: ['https://mywebhook.com/example/endpoint'],
          }),
      }),
    ),
  getWirelessDetailRecordsReports: oc
    .route({
      method: 'GET',
      path: '/wireless/detail_records_reports',
      tags: ['Reporting'],
      summary: 'Get all Wireless Detail Records (WDRs) Reports',
      description: 'Returns the WDR Reports that match the given parameters.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(WdrReportSchema).exactOptional() })),
  postWirelessDetailRecordsReports: oc
    .route({
      method: 'POST',
      path: '/wireless/detail_records_reports',
      tags: ['Reporting'],
      summary: 'Create a Wireless Detail Records (WDRs) Report',
      description:
        'Asynchronously create a report containing Wireless Detail Records (WDRs) for the SIM cards that consumed wireless data in the given time period.\n',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(WdrReportRequestSchema)
    .output(z.object({ data: WdrReportSchema.exactOptional() })),
  getWirelessDetailRecordsReportsId: oc
    .route({
      method: 'GET',
      path: '/wireless/detail_records_reports/{id}',
      tags: ['Reporting'],
      summary: 'Get a Wireless Detail Record (WDR) Report',
      description: 'Returns one specific WDR report',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: WdrReportSchema.exactOptional() })),
  deleteWirelessDetailRecordsReportsId: oc
    .route({
      method: 'DELETE',
      path: '/wireless/detail_records_reports/{id}',
      tags: ['Reporting'],
      summary: 'Delete a Wireless Detail Record (WDR) Report',
      description: 'Deletes one specific WDR report',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: WdrReportSchema.exactOptional() })),
}
