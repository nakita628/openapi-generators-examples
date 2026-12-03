import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'data?': type({
          'credentials?': type('number.integer').describe('Amount of credentials affected'),
        }),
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
    .input(type({ 'filter[tag]': type('string') }))
    .output(
      type({
        'data?': type({
          'credentials?': type('number.integer').describe('Amount of credentials affected'),
        }),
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
      type({
        'filter[tag]': type('string'),
        'amount?': type('number.integer').describe(
          'Amount of credentials to be created. A single tag can hold at maximum 1000 credentials',
        ),
        connection_id: type('string').describe(
          'Identifies the connection this credential is associated with.',
        ),
        'name?': type('string').describe('A default name for all credentials.'),
        tag: type('string').describe(
          'Tags a credential for bulk operations. A single tag can hold at maximum 1000 credentials.',
        ),
      }),
    )
    .output(
      type({
        'data?': type({
          'credentials?': type('number.integer').describe('Amount of credentials affected'),
        }),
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
      type({
        'mobile_operator_networks_preferences?': MobileOperatorNetworksPreferencesRequestSchema,
        'sim_card_ids?': 'string.uuid[]',
      }),
    )
    .output(
      type({
        'data?': type(SIMCardNetworkPreferenceWithOTAUpdatesSchema)
          .array()
          .describe('Multi requested SIM cards network preferences.'),
        'errors?': type(ErrorSchema).array(),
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
      type({
        'data?': type(SimpleSIMCardSchema).array().describe('Successfully registered SIM cards.'),
        'errors?': type(ErrorSchema).array(),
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
    .input(type({ action: type("'activate' | 'deactivate'"), 'filter[tag]': type('string') }))
    .output(
      type({
        'data?': type({
          'credentials?': type('number.integer').describe('Amount of credentials affected'),
        }),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[customer_reference][eq]?': type('string'),
        'filter[customer_reference][contains]?': type('string'),
        'filter[used_as_emergency]?': type('string'),
        'filter[street_address][contains]?': type('string'),
        'filter[address_book][eq]?': type('string'),
        'sort?': type(
          "'created_at' | 'first_name' | 'last_name' | 'business_name' | 'street_address'",
        ),
      }),
    )
    .output(type({ 'data?': type(AddressSchema).array(), 'meta?': PaginationMetaSchema })),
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
    .output(type({ 'data?': AddressSchema })),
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
    .output(type({ 'data?': ValidateAddressResultSchema })),
  getAddressesId: oc
    .route({
      method: 'GET',
      path: '/addresses/{id}',
      tags: ['Addresses'],
      summary: 'Retrieve an address',
      description: 'Retrieves the details of an existing address.',
      successDescription: 'Successful response',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': AddressSchema })),
  deleteAddressesId: oc
    .route({
      method: 'DELETE',
      path: '/addresses/{id}',
      tags: ['Addresses'],
      summary: 'Deletes an address',
      description: 'Deletes an existing address.',
      successDescription: 'Successful response',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': AddressSchema })),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'sort?': type(
          "'name' | '-name' | 'short_name' | '-short_name' | 'active' | '-active' | 'created_at' | '-created_at' | 'updated_at' | '-updated_at'",
        ),
      }),
    )
    .output(
      type({ 'data?': type(AuthenticationProviderSchema).array(), 'meta?': PaginationMetaSchema }),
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
    .output(type({ 'data?': AuthenticationProviderSchema })),
  getAuthenticationProvidersId: oc
    .route({
      method: 'GET',
      path: '/authentication_providers/{id}',
      tags: ['Authentication Providers'],
      summary: 'Retrieve an authentication provider',
      description: 'Retrieves the details of an existing authentication provider.',
      successDescription: 'Successful response',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': AuthenticationProviderSchema })),
  deleteAuthenticationProvidersId: oc
    .route({
      method: 'DELETE',
      path: '/authentication_providers/{id}',
      tags: ['Authentication Providers'],
      summary: 'Deletes an authentication provider',
      description: 'Deletes an existing authentication provider.',
      successDescription: 'Successful response',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': AuthenticationProviderSchema })),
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
      type({
        id: type('string'),
        'active?': ActiveSchema,
        'name?': Name2Schema,
        'settings?': SettingsSchema,
        'settings_url?': SettingsUrlSchema,
        'short_name?': ShortNameSchema,
      }),
    )
    .output(type({ 'data?': AuthenticationProviderSchema })),
  getAvailablePhoneNumberBlocks: oc
    .route({
      method: 'GET',
      path: '/available_phone_number_blocks',
      tags: ['Number Search'],
      summary: 'List available phone number blocks',
      successDescription: 'Successful response with a list of available phone numbers blocks.',
    })
    .input(
      type({
        'filter[phone_number][starts_with]?': type('string'),
        'filter[phone_number][ends_with]?': type('string'),
        'filter[phone_number][contains]?': type('string'),
        'filter[locality]?': type('string'),
        'filter[administrative_area]?': type('string'),
        'filter[country_code]?': type('string'),
        'filter[national_destination_code]?': type('string'),
        'filter[rate_center]?': type('string'),
        'filter[number_type]?': type("'toll-free'"),
        'filter[features]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'sms' | 'mms' | 'voice' | 'fax' | 'emergency'").array(),
        ),
        'filter[minimum_block_size]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter[limit]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'data?': type(AvailablePhoneNumberBlockSchema).array(),
        'meta?': AvailablePhoneNumbersMetadataSchema,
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
      type({
        'filter[phone_number][starts_with]?': type('string'),
        'filter[phone_number][ends_with]?': type('string'),
        'filter[phone_number][contains]?': type('string'),
        'filter[locality]?': type('string'),
        'filter[administrative_area]?': type('string'),
        'filter[country_code]?': type('string'),
        'filter[national_destination_code]?': type('string'),
        'filter[rate_center]?': type('string'),
        'filter[number_type]?': type("'toll-free' | 'national' | 'mobile' | 'local'"),
        'filter[features]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'sms' | 'mms' | 'voice' | 'fax' | 'emergency'").array(),
        ),
        'filter[limit]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter[best_effort]?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'filter[quickship]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter[reservable]?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'filter[exclude_held_numbers]?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(
      type({
        'data?': type(AvailablePhoneNumberSchema).array(),
        'meta?': AvailablePhoneNumbersMetadataSchema,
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
    .output(type({ 'data?': UserBalanceSchema })),
  getBillingGroups: oc
    .route({
      method: 'GET',
      path: '/billing_groups',
      tags: ['Billing Groups'],
      summary: 'List all billing groups',
      successDescription: 'A paginated array of billing groups',
    })
    .input(
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'data?': type(BillingGroupSchema).array(), 'meta?': PaginationMetaSchema })),
  postBillingGroups: oc
    .route({
      method: 'POST',
      path: '/billing_groups',
      tags: ['Billing Groups'],
      summary: 'Create a billing group',
      successDescription: 'Expected billing group response to a valid request',
    })
    .input(NewBillingGroupSchema)
    .output(type({ 'data?': BillingGroupSchema })),
  getBillingGroupsId: oc
    .route({
      method: 'GET',
      path: '/billing_groups/{id}',
      tags: ['Billing Groups'],
      summary: 'Retrieve a billing group',
      successDescription: 'Expected billing group response to a valid request',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': BillingGroupSchema })),
  deleteBillingGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/billing_groups/{id}',
      tags: ['Billing Groups'],
      summary: 'Delete a billing group',
      successDescription: 'Expected billing group response to a valid request',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': BillingGroupSchema })),
  patchBillingGroupsId: oc
    .route({
      method: 'PATCH',
      path: '/billing_groups/{id}',
      tags: ['Billing Groups'],
      summary: 'Update a billing group',
      successDescription: 'Expected billing group response to a valid request',
    })
    .input(
      type({
        id: type('string.uuid'),
        'name?': type('string').describe('A name for the billing group'),
      }),
    )
    .output(type({ 'data?': BillingGroupSchema })),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[application_name][contains]?': type('string'),
        'filter[outbound_voice_profile_id]?': type('string'),
        'sort?': type("'created_at' | 'connection_name' | 'active'"),
      }),
    )
    .output(
      type({ 'data?': type(CallControlApplicationSchema).array(), 'meta?': PaginationMetaSchema }),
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
    .output(type({ 'data?': CallControlApplicationSchema })),
  getCallControlApplicationsId: oc
    .route({
      method: 'GET',
      path: '/call_control_applications/{id}',
      tags: ['Call Control Applications'],
      summary: 'Retrieve a call control application',
      description: 'Retrieves the details of an existing call control application.',
      successDescription: 'Successful response with details about a call control application.',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': CallControlApplicationSchema })),
  deleteCallControlApplicationsId: oc
    .route({
      method: 'DELETE',
      path: '/call_control_applications/{id}',
      tags: ['Call Control Applications'],
      summary: 'Delete a call control application',
      description: 'Deletes a call control application.',
      successDescription: 'Successful response with details about a call control application.',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': CallControlApplicationSchema })),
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
      type({
        id: type('string'),
        'active?': type('boolean').describe('Specifies whether the connection can be used.'),
        'anchorsite_override?': type
          .enumerated('"Latency"', '"Chicago, IL"', '"Ashburn, VA"', '"San Jose, CA"')
          .describe(
            "<code>Latency</code> directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.\n",
          ),
        application_name: type('string').describe(
          'A user-assigned name to help manage the application.',
        ),
        'dtmf_type?': type("'RFC 2833' | 'Inband' | 'SIP INFO'").describe(
          'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
        ),
        'first_command_timeout?': type('boolean').describe(
          'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
        ),
        'first_command_timeout_secs?': type('number.integer').describe(
          'Specifies how many seconds to wait before timing out a dial command.',
        ),
        'inbound?': CallControlApplicationInboundSchema,
        'outbound?': CallControlApplicationOutboundSchema,
        'webhook_api_version?': type("'1' | '2'").describe(
          'Determines which webhook format will be used, Telnyx API v1 or v2.',
        ),
        'webhook_event_failover_url?': type('string.url | null').describe(
          "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
        ),
        webhook_event_url: type('string.url').describe(
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        ),
        'webhook_timeout_secs?': type('number.integer >= 0 & number.integer <= 30 | null').describe(
          'Specifies how many seconds to wait before timing out a webhook.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlApplicationSchema })),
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
      type({
        'filter[call_leg_id]?': type('string.uuid'),
        'filter[call_session_id]?': type('string.uuid'),
        'filter[status]?': type("'delivered' | 'failed'"),
        'filter[type]?': type("'command' | 'webhook'"),
        'filter[event_timestamp][gt]?': type('string'),
        'filter[event_timestamp][gte]?': type('string'),
        'filter[event_timestamp][lt]?': type('string'),
        'filter[event_timestamp][lte]?': type('string'),
        'filter[event_timestamp][eq]?': type('string'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'data?': type(CallEventSchema).array(), 'meta?': PaginationMetaSchema })),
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
    .output(type({ 'data?': CallSchema })),
  getCallsCallControlId: oc
    .route({
      method: 'GET',
      path: '/calls/{call_control_id}',
      tags: ['Call Information'],
      summary: 'Retrieve a call status',
      description: 'Returns the status of a call (data is available 10 minutes after call ended).',
      successDescription: 'Successful response with details about a call status.',
    })
    .input(type({ call_control_id: type('string') }))
    .output(type({ 'data?': CallSchema })),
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
      type({
        call_control_id: type('string'),
        'billing_group_id?': type('string.uuid').describe(
          'Use this field to set the Billing Group ID for the call. Must be a valid and existing Billing Group ID.',
        ),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        'webhook_url?': type('string').describe(
          'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
        ),
        'webhook_url_method?': type("'POST' | 'GET'").describe(
          'HTTP request type used for `webhook_url`.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema })),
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
      type({
        call_control_id: type('string'),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        'park_after_unbridge?': type('string').describe(
          'Specifies behavior after the bridge ends (i.e. the opposite leg either hangs up or is transferred). If supplied with the value `self`, the current leg will be parked after unbridge. If not set, the default behavior is to hang up the leg.',
        ),
        'queue?': type('string').describe(
          "The name of the queue you want to bridge with, can't be used together with call_control_id parameter. Bridging with a queue means bridging with the first call in the queue. The call will always be removed from the queue regardless of whether bridging succeeds. Returns an error when the queue is empty.",
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema })),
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
      type({
        call_control_id: type('string'),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        'max_size?': type('number.integer').describe(
          "The maximum number of calls allowed in the queue at a given time. Can't be modified for an existing queue.",
        ),
        'max_wait_time_secs?': type('number.integer').describe(
          'The number of seconds after which the call will be removed from the queue.',
        ),
        'queue_name?': type('string').describe(
          "The name of the queue the call should be put in. If a queue with a given name doesn't exist yet it will be created.",
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema })),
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
      type({
        call_control_id: type('string'),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        'rx?': type('string').describe(
          "The network target, <udp:ip_address:port>, where the call's incoming RTP media packets should be forwarded.",
        ),
        'stream_type?': type("'raw' | 'decrypted'").describe(
          'Optionally specify a media type to stream. If `decrpyted` selected, Telnyx will decrypt incoming SIP media before forking to the target. `rx` and `tx` are required fields if `decrypted` selected.',
        ),
        'target?': type('string').describe(
          "The network target, <udp:ip_address:port>, where the call's RTP media packets should be forwarded. Both incoming and outgoing media packets will be delivered to the specified target, and information about the stream will be included in the encapsulation protocol header, including the direction (0 = inbound; 1 = outbound), leg (0 = A-leg; 1 = B-leg), and call_leg_id.",
        ),
        'tx?': type('string').describe(
          "The network target, <udp:ip_address:port>, where the call's outgoing RTP media packets should be forwarded.",
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema })),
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
      type({
        call_control_id: type('string'),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema })),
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
      type({
        call_control_id: type('string'),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema })),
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
      type({
        call_control_id: type('string'),
        'audio_url?': type('string').describe(
          'The URL of a file to be played back at the beginning of each prompt. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
        ),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        'inter_digit_timeout_millis?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The number of milliseconds to wait for input between digits.'),
        'invalid_audio_url?': type('string').describe(
          "The URL of a file to play when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. The URL can point to either a WAV or MP3 file. invalid_media_name and invalid_audio_url cannot be used together in one request.",
        ),
        'invalid_media_name?': type('string').describe(
          "The media_name of a file to be played back when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.",
        ),
        'maximum_digits?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The maximum number of digits to fetch. This parameter has a maximum value of 128.',
        ),
        'maximum_tries?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The maximum number of times the file should be played if there is no input from the user on the call.',
        ),
        'media_name?': type('string').describe(
          'The media_name of a file to be played back at the beginning of each prompt. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        ),
        'minimum_digits?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The minimum number of digits to fetch. This parameter has a minimum value of 1.',
        ),
        'terminating_digit?': type('string').describe(
          'The digit used to terminate input if fewer than `maximum_digits` digits have been gathered.',
        ),
        'timeout_millis?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The number of milliseconds to wait for a DTMF response after file playback ends before a replaying the sound file.',
        ),
        'valid_digits?': type('string').describe('A list of all digits accepted as valid.'),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema })),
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
      type({
        call_control_id: type('string'),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        'inter_digit_timeout_millis?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The number of milliseconds to wait for input between digits.'),
        'invalid_payload?': type('string').describe(
          "The text or SSML to be converted into speech when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. There is a 5,000 character limit.",
        ),
        language: type
          .enumerated(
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
          )
          .describe('The language you want spoken.'),
        'maximum_digits?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The maximum number of digits to fetch. This parameter has a maximum value of 128.',
        ),
        'maximum_tries?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The maximum number of times that a file should be played back if there is no input from the user on the call.',
        ),
        'minimum_digits?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The minimum number of digits to fetch. This parameter has a minimum value of 1.',
        ),
        payload: type('string').describe(
          'The text or SSML to be converted into speech. There is a 5,000 character limit.',
        ),
        'payload_type?': type("'text' | 'ssml'").describe(
          'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
        ),
        'service_level?': type("'basic' | 'premium'").describe(
          'This parameter impacts speech quality, language options and payload types. When using `basic`, only the `en-US` language and payload type `text` are allowed.',
        ),
        'terminating_digit?': type('string').describe(
          'The digit used to terminate input if fewer than `maximum_digits` digits have been gathered.',
        ),
        'timeout_millis?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The number of milliseconds to wait for a DTMF response after speak ends before a replaying the sound file.',
        ),
        'valid_digits?': type('string').describe('A list of all digits accepted as valid.'),
        voice: type("'male' | 'female'").describe(
          'The gender of the voice used to speak back the text.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema })),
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
      type({
        call_control_id: type('string'),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema })),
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
      type({
        call_control_id: type('string'),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema })),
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
      type({
        call_control_id: type('string'),
        'audio_url?': type('string').describe(
          'The URL of a file to be played back on the call. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
        ),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        'loop?': LoopcountSchema,
        'media_name?': type('string').describe(
          'The media_name of a file to be played back on the call. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        ),
        'overlay?': type('boolean').describe(
          'When enabled, audio will be mixed on top of any other audio that is actively being played back. Note that `overlay: true` will only work if there is another audio file already being played on the call.',
        ),
        'stop?': type('string').describe(
          'When specified, it stops the current audio being played.  Specify `current` to stop the current audio being played, and to play the next file in the queue. Specify `all` to stop the current audio file being played and to also clear all audio files from the queue.',
        ),
        'target_legs?': type('string').describe(
          'Specifies the leg or legs on which audio will be played. If supplied, the value must be either `self`, `opposite` or `both`.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema })),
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
      type({
        call_control_id: type('string'),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        'stop?': type('string').describe(
          'Use `current` to stop only the current audio or `all` to stop all audios in the queue.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema })),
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
      type({
        call_control_id: type('string'),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema })),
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
      type({
        call_control_id: type('string'),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema })),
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
      type({
        call_control_id: type('string'),
        channels: type("'single' | 'dual'").describe(
          'When `dual`, final audio file will be stereo recorded with the first leg on channel A, and the rest on channel B.',
        ),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        format: type("'wav' | 'mp3'").describe(
          'The audio file format used when storing the call recording. Can be either `mp3` or `wav`.',
        ),
        'max_length?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Defines the maximum length for the recording in seconds. Minimum value is 0. Maximum value is 14400. Default is 0 (infinite)',
        ),
        'play_beep?': type('boolean').describe(
          'If enabled, a beep sound will be played at the start of a recording.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema })),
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
      type({
        call_control_id: type('string'),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema })),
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
      type({
        call_control_id: type('string'),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        ),
        'custom_headers?': type(CustomSipHeaderSchema)
          .array()
          .describe('Custom headers to be added to the SIP INVITE.'),
        sip_address: type('string').describe('The SIP URI to which the call will be referred to.'),
        'sip_auth_password?': type('string').describe(
          'SIP Authentication password used for SIP challenges.',
        ),
        'sip_auth_username?': type('string').describe(
          'SIP Authentication username used for SIP challenges.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema })),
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
      type({
        call_control_id: type('string'),
        cause: type("'CALL_REJECTED' | 'USER_BUSY'").describe('Cause for call rejection.'),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema })),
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
      type({
        call_control_id: type('string'),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        digits: type('string').describe(
          'DTMF digits to send. Valid digits are 0-9, A-D, *, and #. Pauses can be added using w (0.5s) and W (1s).',
        ),
        'duration_millis?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Specifies for how many milliseconds each digit will be played in the audio stream. Ranges from 100 to 500ms',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema })),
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
      type({
        call_control_id: type('string'),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        language: type
          .enumerated(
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
          )
          .describe('The language you want spoken.'),
        payload: type('string').describe(
          'The text or SSML to be converted into speech. There is a 5,000 character limit.',
        ),
        'payload_type?': type("'text' | 'ssml'").describe(
          'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
        ),
        'service_level?': type("'basic' | 'premium'").describe(
          'This parameter impacts speech quality, language options and payload types. When using `basic`, only the `en-US` language and payload type `text` are allowed.',
        ),
        'stop?': type('string').describe(
          'When specified, it stops the current audio being played.  Specify `current` to stop the current audio being played, and to play the next file in the queue. Specify `all` to stop the current audio file being played and to also clear all audio files from the queue.',
        ),
        voice: type("'male' | 'female'").describe(
          'The gender of the voice used to speak back the text.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema })),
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
      type({
        call_control_id: type('string'),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        'language?': type("'de' | 'en' | 'es' | 'fr' | 'it' | 'pl'").describe(
          'Language to use for speech recognition',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema })),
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
      type({
        call_control_id: type('string'),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema })),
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
      type({
        call_control_id: type('string'),
        'answering_machine_detection?': type(
          "'detect' | 'detect_beep' | 'detect_words' | 'greeting_end' | 'disabled'",
        ).describe(
          "Enables Answering Machine Detection. When a call is answered, Telnyx runs real-time detection to determine if it was picked up by a human or a machine and sends an `call.machine.detection.ended` webhook with the analysis result. If 'greeting_end' or 'detect_words' is used and a 'machine' is detected, you will receive another 'call.machine.greeting.ended' webhook when the answering machine greeting ends with a beep or silence. If `detect_beep` is used, you will only receive 'call.machine.greeting.ended' if a beep is detected.",
        ),
        'answering_machine_detection_config?': type({
          'after_greeting_silence_millis?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'Silence duration threshold after a greeting message or voice for it be considered human.',
          ),
          'between_words_silence_millis?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Maximum threshold for silence between words.'),
          'greeting_duration_millis?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'Maximum threshold of a human greeting. If greeting longer than this value, considered machine.',
          ),
          'greeting_silence_duration_millis?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'If machine already detected, maximum threshold for silence between words. If exceeded, the greeting is considered ended.',
          ),
          'greeting_total_analysis_time_millis?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'If machine already detected, maximum timeout threshold to determine the end of the machine greeting.',
          ),
          'initial_silence_millis?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'If initial silence duration is greater than this value, consider it a machine.',
          ),
          'maximum_number_of_words?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'If number of detected words is greater than this value, consder it a machine.',
          ),
          'maximum_word_length_millis?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('If a single word lasts longer than this threshold, consider it a machine.'),
          'silence_threshold?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Minimum noise threshold for any analysis.'),
          'total_analysis_time_millis?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Maximum timeout threshold for overall detection.'),
        }).describe(
          "Optional configuration parameters to modify 'answering_machine_detection' performance.",
        ),
        'audio_url?': type('string').describe(
          'The URL of a file to be played back when the transfer destination answers before bridging the call. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
        ),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        'custom_headers?': type(CustomSipHeaderSchema)
          .array()
          .describe('Custom headers to be added to the SIP INVITE.'),
        'from?': type('string').describe(
          'The `from` number to be used as the caller id presented to the destination (`to` number). The number should be in +E164 format. This attribute will default to the `from` number of the original call if omitted.',
        ),
        'from_display_name?': type('string').describe(
          'The `from_display_name` string to be used as the caller id name (SIP From Display Name) presented to the destination (`to` number). The string should have a maximum of 128 characters, containing only letters, numbers, spaces, and -_~!.+ special characters. If ommited, the display name will be the same as the number in the `from` field.',
        ),
        'media_name?': type('string').describe(
          'The media_name of a file to be played back when the transfer destination answers before bridging the call. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        ),
        'sip_auth_password?': type('string').describe(
          'SIP Authentication password used for SIP challenges.',
        ),
        'sip_auth_username?': type('string').describe(
          'SIP Authentication username used for SIP challenges.',
        ),
        'target_leg_client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook for the new leg. It must be a valid Base-64 encoded string.',
        ),
        'time_limit_secs?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Sets the maximum duration of a Call Control Leg in seconds. If the time limit is reached, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `time_limit` will be sent. For example, by setting a time limit of 120 seconds, a Call Leg will be automatically terminated two minutes after being answered. The default time limit is 14400 seconds or 4 hours and this is also the maximum allowed call length.',
        ),
        'timeout_secs?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The number of seconds that Telnyx will wait for the call to be answered by the destination to which it is being transferred. If the timeout is reached before an answer is received, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `timeout` will be sent. Minimum value is 5 seconds. Maximum value is 120 seconds.',
        ),
        to: type('string').describe('The DID or SIP URI to dial out and bridge to the given call.'),
        'webhook_url?': type('string').describe(
          'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
        ),
        'webhook_url_method?': type("'POST' | 'GET'").describe(
          'HTTP request type used for `webhook_url`.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema })),
  getComments: oc
    .route({
      method: 'GET',
      path: '/comments',
      tags: ['Number Orders'],
      summary: 'Retrieve all comments',
      successDescription: 'An array of Comment Responses',
    })
    .input(
      type({
        'filter[comment_record_type]': type('string'),
        'filter[comment_record_id]': type('string'),
      }),
    )
    .output(type({ 'data?': type(CommentSchema).array(), 'meta?': PaginationMetaSchema })),
  postComments: oc
    .route({
      method: 'POST',
      path: '/comments',
      tags: ['Number Orders'],
      summary: 'Create a comment',
      successDescription: 'A Comment Response',
    })
    .input(CommentSchema)
    .output(type({ 'data?': type(CommentSchema).and(type({})) })),
  getCommentsId: oc
    .route({
      method: 'GET',
      path: '/comments/{id}',
      tags: ['Number Orders'],
      summary: 'Retrieve a comment',
      successDescription: 'A Comment Response',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': type(CommentSchema).and(type({})) })),
  patchCommentsIdRead: oc
    .route({
      method: 'PATCH',
      path: '/comments/{id}/read',
      tags: ['Number Orders'],
      summary: 'Mark a comment as read',
      successDescription: 'A Comment Response',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': type(ReadCommentSchema).and(type({})) })),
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
      type({
        'filter[name]?': type('string'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'data?': type(ConferenceSchema).array(), 'meta?': PaginationMetaSchema })),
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
    .output(type({ 'data?': ConferenceSchema })),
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
      type({
        conference_id: type('string'),
        'filter[muted]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter[on_hold]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter[whispering]?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'data?': type(ParticipantSchema).array(), 'meta?': PaginationMetaSchema })),
  getConferencesId: oc
    .route({
      method: 'GET',
      path: '/conferences/{id}',
      tags: ['Conference Commands'],
      summary: 'Retrieve a conference',
      description: 'Retrieve an existing conference',
      successDescription: 'Successful response with details about a conference.',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': ConferenceSchema })),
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
      type({
        id: type('string'),
        call_control_id: type('string').describe(
          'Unique identifier and token for controlling the call',
        ),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        ),
        from: type('string').describe(
          'The `from` number to be used as the caller id presented to the destination (`to` number).',
        ),
        'hold?': type('boolean').describe(
          'Whether the participant should be put on hold immediately after joining the conference.',
        ),
        'hold_audio_url?': type('string').describe(
          'The URL of a file to be played to the participant when they are put on hold after joining the conference. If media_name is also supplied, this is currently ignored. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
        ),
        'hold_media_name?': type('string').describe(
          'The media_name of a file to be played to the participant when they are put on hold after joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
        ),
        'mute?': type('boolean').describe(
          'Whether the participant should be muted immediately after joining the conference.',
        ),
        'start_conference_on_enter?': type('boolean').describe(
          'Whether the conference should be started after the participant joins the conference.',
        ),
        'supervisor_role?': type("'barge' | 'monitor' | 'none' | 'whisper'").describe(
          'Sets the joining participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
        ),
        to: type('string').describe('The DID or SIP URI to dial out and bridge to the given call.'),
        'whisper_call_control_ids?': type('string[]').describe(
          'Array of unique call_control_ids the joining supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema })),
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
      type({
        id: type('string'),
        'audio_url?': type('string').describe(
          'The URL of a file to be played to the participants when they are put on hold. media_name and audio_url cannot be used together in one request.',
        ),
        'call_control_ids?': type('string[]').describe(
          'List of unique identifiers and tokens for controlling the call. When empty all participants will be placed on hold.',
        ),
        'media_name?': type('string').describe(
          'The media_name of a file to be played to the participants when they are put on hold. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema })),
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
      type({
        id: type('string'),
        'beep_enabled?': type("'always' | 'never' | 'on_enter' | 'on_exit'").describe(
          'Whether a beep sound should be played when the participant joins and/or leaves the conference. Can be used to override the conference-level setting.',
        ),
        call_control_id: type('string').describe(
          'Unique identifier and token for controlling the call',
        ),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        ),
        'end_conference_on_exit?': type('boolean').describe(
          'Whether the conference should end and all remaining participants be hung up after the participant leaves the conference. Defaults to "false".',
        ),
        'hold?': type('boolean').describe(
          'Whether the participant should be put on hold immediately after joining the conference. Defaults to "false".',
        ),
        'hold_audio_url?': type('string').describe(
          'The URL of a file to be played to the participant when they are put on hold after joining the conference. hold_media_name and hold_audio_url cannot be used together in one request. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
        ),
        'hold_media_name?': type('string').describe(
          'The media_name of a file to be played to the participant when they are put on hold after joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
        ),
        'mute?': type('boolean').describe(
          'Whether the participant should be muted immediately after joining the conference. Defaults to "false".',
        ),
        'soft_end_conference_on_exit?': type('boolean').describe(
          'Whether the conference should end after the participant leaves the conference. NOTE this doesn\'t hang up the other participants. Defaults to "false".',
        ),
        'start_conference_on_enter?': type('boolean').describe(
          'Whether the conference should be started after the participant joins the conference. Defaults to "false".',
        ),
        'supervisor_role?': type("'barge' | 'monitor' | 'none' | 'whisper'").describe(
          'Sets the joining participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
        ),
        'whisper_call_control_ids?': type('string[]').describe(
          'Array of unique call_control_ids the joining supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema })),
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
      type({
        id: type('string'),
        'beep_enabled?': type("'always' | 'never' | 'on_enter' | 'on_exit'").describe(
          'Whether a beep sound should be played when the participant leaves the conference. Can be used to override the conference-level setting.',
        ),
        call_control_id: type('string').describe(
          'Unique identifier and token for controlling the call',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema })),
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
      type({
        id: type('string'),
        'call_control_ids?': type('string[]').describe(
          'Array of unique identifiers and tokens for controlling the call. When empty all participants will be muted.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema })),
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
      type({
        id: type('string'),
        'audio_url?': type('string').describe(
          'The URL of a file to be played back in the conference. media_name and audio_url cannot be used together in one request.',
        ),
        'call_control_ids?': type('string[]').describe(
          'List of call control ids identifying participants the audio file should be played to. If not given, the audio file will be played to the entire conference.',
        ),
        'loop?': LoopcountSchema,
        'media_name?': type('string').describe(
          'The media_name of a file to be played back in the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema })),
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
      type({
        id: type('string'),
        channels: type("'single' | 'dual'").describe(
          'When `dual`, final audio file will be stereo recorded with the first leg on channel A, and the rest on channel B.',
        ),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        format: type("'wav' | 'mp3'").describe(
          'The audio file format used when storing the call recording. Can be either `mp3` or `wav`.',
        ),
        'max_length?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Defines the maximum length for the recording in seconds. Minimum value is 0. Maximum value is 14400. Default is 0 (infinite)',
        ),
        'play_beep?': type('boolean').describe(
          'If enabled, a beep sound will be played at the start of a recording.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema })),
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
      type({
        id: type('string'),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema })),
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
      type({
        id: type('string'),
        'call_control_ids?': type('string[]').describe(
          'Call Control IDs of participants who will hear the spoken text. When empty all participants will hear the spoken text.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        ),
        language: type
          .enumerated(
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
          )
          .describe('The language used to speak the text.'),
        payload: type('string').describe(
          'The text or SSML to be converted into speech. There is a 5,000 character limit.',
        ),
        'payload_type?': type("'text' | 'ssml'").describe(
          'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
        ),
        voice: type("'male' | 'female'").describe(
          'The gender of the voice used to speak the text.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema })),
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
      type({
        id: type('string'),
        'call_control_ids?': type('string[]').describe(
          'List of call control ids identifying participants the audio file should stop be played to. If not given, the audio will be stoped to the entire conference.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema })),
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
      type({
        id: type('string'),
        call_control_ids: type('string[]').describe(
          'List of unique identifiers and tokens for controlling the call. Enter each call control ID to be unheld.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema })),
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
      type({
        id: type('string'),
        'call_control_ids?': type('string[]').describe(
          'List of unique identifiers and tokens for controlling the call. Enter each call control ID to be unmuted. When empty all participants will be unmuted.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema })),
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
      type({
        id: type('string'),
        call_control_id: type('string').describe(
          'Unique identifier and token for controlling the call',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        ),
        supervisor_role: type("'barge' | 'monitor' | 'none' | 'whisper'").describe(
          'Sets the participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
        ),
        'whisper_call_control_ids?': type('string[]').describe(
          'Array of unique call_control_ids the supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema })),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[connection_name][contains]?': type('string'),
        'filter[outbound_voice_profile_id]?': type('string'),
        'sort?': type("'created_at' | 'connection_name' | 'active'"),
      }),
    )
    .output(type({ 'data?': type(ConnectionSchema).array(), 'meta?': PaginationMetaSchema })),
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
    .input(type({ id: type('string') }))
    .output(type({ 'data?': ConnectionSchema })),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[connection_name][contains]?': type('string'),
        'filter[outbound.outbound_voice_profile_id]?': type('string'),
        'sort?': type("'created_at' | 'connection_name' | 'active'"),
      }),
    )
    .output(
      type({ 'data?': type(CredentialConnectionSchema).array(), 'meta?': PaginationMetaSchema }),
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
    .output(type({ 'data?': CredentialConnectionSchema })),
  getCredentialConnectionsId: oc
    .route({
      method: 'GET',
      path: '/credential_connections/{id}',
      tags: ['Credential Connections'],
      summary: 'Retrieve a credential connection',
      description: 'Retrieves the details of an existing credential connection.',
      successDescription: 'Successful response with details about a credential connection.',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': CredentialConnectionSchema })),
  deleteCredentialConnectionsId: oc
    .route({
      method: 'DELETE',
      path: '/credential_connections/{id}',
      tags: ['Credential Connections'],
      summary: 'Delete a credential connection',
      description: 'Deletes an existing credential connection.',
      successDescription: 'Successful response with details about a credential connection.',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': CredentialConnectionSchema })),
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
      type({
        id: type('string'),
        'active?': type('boolean').describe('Defaults to true'),
        'anchorsite_override?': AnchorsiteOverrideSchema,
        'connection_name?': type('string'),
        'default_on_hold_comfort_noise_enabled?': type('boolean').describe(
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        ),
        'dtmf_type?': DtmfTypeSchema,
        'encode_contact_header_enabled?': type('boolean').describe(
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        ),
        'encrypted_media?': EncryptedMediaSchema,
        'inbound?': CredentialInboundSchema,
        'onnet_t38_passthrough_enabled?': type('boolean').describe(
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
        ),
        'outbound?': CredentialOutboundSchema,
        'password?': type('string').describe(
          'The password to be used as part of the credentials. Must be 8 to 128 characters long.',
        ),
        'rtcp_settings?': ConnectionRtcpSettingsSchema,
        'sip_uri_calling_preference?': type("'disabled' | 'unrestricted' | 'internal'").describe(
          'This feature enables inbound SIP URI calls to your Credential Auth Connection. If enabled for all (unrestricted) then anyone who calls the SIP URI <your-username>@telnyx.com will be connected to your Connection. You can also choose to allow only calls that are originated on any Connections under your account (internal).',
        ),
        'user_name?': type('string').describe(
          'The user name to be used as part of the credentials. Must be 4-32 characters long and alphanumeric values only (no spaces or special characters).',
        ),
        'webhook_api_version?': type("'1' | '2'").describe(
          'Determines which webhook format will be used, Telnyx API v1 or v2.',
        ),
        'webhook_event_failover_url?': type('string.url | null').describe(
          "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
        ),
        'webhook_event_url?': type('string.url').describe(
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        ),
        'webhook_timeout_secs?': type('number.integer >= 0 & number.integer <= 30 | null').describe(
          'Specifies how many seconds to wait before timing out a webhook.',
        ),
      }),
    )
    .output(type({ 'data?': CredentialConnectionSchema })),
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
      type({
        'filter[record_type]': type('string'),
        'filter[date_range]?': type('string'),
        'filter?': type('unknown'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
          ),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[document_id]?': type('string.uuid'),
        'filter[linked_record_type]?': type('string'),
        'filter[linked_resource_id]?': type('string.uuid'),
      }),
    )
    .output(
      type({ 'data?': type(DocServiceDocumentLinkSchema).array(), 'meta?': PaginationMetaSchema }),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(
      type({ 'data?': type(DocServiceDocumentSchema).array(), 'meta?': PaginationMetaSchema }),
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
    .output(type({ 'data?': DocServiceDocumentSchema })),
  getDocumentsId: oc
    .route({
      method: 'GET',
      path: '/documents/{id}',
      tags: ['Documents'],
      summary: 'Retrieve a document',
      description: 'Retrieve a document.',
      successDescription: 'Successful response',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': DocServiceDocumentSchema })),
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
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': DocServiceDocumentSchema })),
  patchDocumentsId: oc
    .route({
      method: 'PATCH',
      path: '/documents/{id}',
      tags: ['Documents'],
      summary: 'Update a document',
      description: 'Update a document.',
      successDescription: 'Successful response',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': DocServiceDocumentSchema })),
  getDocumentsIdDownload: oc
    .route({
      method: 'GET',
      path: '/documents/{id}/download',
      tags: ['Documents'],
      summary: 'Download a document',
      description: 'Download a document.',
      successDescription: 'Successful response',
    })
    .input(type({ id: type('string.uuid') })),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[application_name][contains]?': type('string'),
        'filter[outbound_voice_profile_id]?': type('string'),
        'sort?': type("'created_at' | 'connection_name' | 'active'"),
      }),
    )
    .output(type({ 'data?': type(FaxApplicationSchema).array(), 'meta?': PaginationMetaSchema })),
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
    .output(type({ 'data?': FaxApplicationSchema })),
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
    .input(type({ id: type('string') }))
    .output(type({ 'data?': FaxApplicationSchema })),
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
    .input(type({ id: type('string') }))
    .output(type({ 'data?': FaxApplicationSchema })),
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
      type({
        id: type('string'),
        'active?': ConnectionActiveSchema,
        'anchorsite_override?': AnchorsiteOverrideSchema,
        application_name: ApplicationNameSchema,
        'inbound?': type({
          'channel_limit?': type('number.integer').describe(
            'When set, this will limit the number of concurrent inbound calls to phone numbers associated with this connection.',
          ),
          'sip_subdomain?': type('string').describe(
            'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
          ),
          'sip_subdomain_receive_settings?': type("'only_my_connections' | 'from_anyone'").describe(
            'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
          ),
        }),
        'outbound?': type({
          'channel_limit?': type('number.integer').describe(
            'When set, this will limit the number of concurrent outbound calls to phone numbers associated with this connection.',
          ),
          'outbound_voice_profile_id?': OutboundVoiceProfileIdSchema,
        }),
        'webhook_event_failover_url?': WebhookEventFailoverUrlSchema,
        webhook_event_url: WebhookEventUrlSchema,
        'webhook_timeout_secs?': WebhookTimeoutSecsSchema,
      }),
    )
    .output(type({ 'data?': FaxApplicationSchema })),
  getFaxes: oc
    .route({
      method: 'GET',
      path: '/faxes',
      tags: ['Programmable Fax Commands'],
      summary: 'View a list of faxes',
      successDescription: 'List faxes response',
    })
    .input(
      type({
        'filter[created_at][gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'filter[created_at][gt]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'filter[created_at][lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'filter[created_at][lt]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'filter[direction][eq]?': type('string'),
        'filter[from][eq]?': type('string'),
        'page[size]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page[number]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': type(FaxSchema).array(), 'meta?': type({}) })),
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
    .output(type({ 'data?': FaxSchema })),
  getFaxesId: oc
    .route({
      method: 'GET',
      path: '/faxes/{id}',
      tags: ['Programmable Fax Commands'],
      summary: 'View a fax',
      successDescription: 'Get fax response',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': FaxSchema })),
  deleteFaxesId: oc
    .route({
      method: 'DELETE',
      path: '/faxes/{id}',
      tags: ['Programmable Fax Commands'],
      summary: 'Delete a fax',
      successStatus: 204,
      successDescription: 'The resource was deleted successfully.',
    })
    .input(type({ id: type('string.uuid') })),
  postFaxesIdActionsRefresh: oc
    .route({
      method: 'POST',
      path: '/faxes/{id}/actions/refresh',
      tags: ['Programmable Fax Commands'],
      summary: 'Refresh a fax',
      description: "Refreshes the inbound fax's media_url when it has expired",
      successDescription: 'Refresh fax response',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'result?': 'string' })),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[connection_name][contains]?': type('string'),
        'sort?': type("'created_at' | 'connection_name' | 'active'"),
      }),
    )
    .output(type({ 'data?': type(FqdnConnectionSchema).array(), 'meta?': PaginationMetaSchema })),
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
    .output(type({ 'data?': FqdnConnectionSchema })),
  getFqdnConnectionsId: oc
    .route({
      method: 'GET',
      path: '/fqdn_connections/{id}',
      tags: ['FQDN Connections'],
      summary: 'Retrieve an FQDN connection',
      description: 'Retrieves the details of an existing FQDN connection.',
      successDescription: 'Successful response with details about an FQDN connection.',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': FqdnConnectionSchema })),
  deleteFqdnConnectionsId: oc
    .route({
      method: 'DELETE',
      path: '/fqdn_connections/{id}',
      tags: ['FQDN Connections'],
      summary: 'Delete an FQDN connection',
      description: 'Deletes an FQDN connection.',
      successDescription: 'Successful response with details about an FQDN connection.',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': FqdnConnectionSchema })),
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
      type({
        id: type('string'),
        'active?': type('boolean').describe('Defaults to true'),
        'anchorsite_override?': AnchorsiteOverrideSchema,
        'connection_name?': type('string'),
        'default_on_hold_comfort_noise_enabled?': type('boolean').describe(
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        ),
        'dtmf_type?': DtmfTypeSchema,
        'encode_contact_header_enabled?': type('boolean').describe(
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        ),
        'encrypted_media?': EncryptedMediaSchema,
        'inbound?': InboundFqdnSchema,
        'onnet_t38_passthrough_enabled?': type('boolean').describe(
          "Enable on-net T38 if you prefer that the sender and receiver negotiate T38 directly when both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call according to each leg's settings.",
        ),
        'rtcp_settings?': ConnectionRtcpSettingsSchema,
        'transport_protocol?': FqdnConnectionTransportProtocolSchema,
        'webhook_api_version?': type("'1' | '2'").describe(
          'Determines which webhook format will be used, Telnyx API v1 or v2.',
        ),
        'webhook_event_failover_url?': type('string.url | null').describe(
          "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
        ),
        'webhook_event_url?': type('string.url').describe(
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        ),
        'webhook_timeout_secs?': type('number.integer >= 0 & number.integer <= 30 | null').describe(
          'Specifies how many seconds to wait before timing out a webhook.',
        ),
      }),
    )
    .output(type({ 'data?': FqdnConnectionSchema })),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[connection_id]?': type('string'),
        'filter[fqdn]?': type('string'),
        'filter[port]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter[dns_record_type]?': type('string'),
      }),
    )
    .output(type({ 'data?': type(FqdnSchema).array(), 'meta?': PaginationMetaSchema })),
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
    .output(type({ 'data?': FqdnSchema })),
  getFqdnsId: oc
    .route({
      method: 'GET',
      path: '/fqdns/{id}',
      tags: ['FQDNs'],
      summary: 'Retrieve an FQDN',
      description: 'Return the details regarding a specific FQDN.',
      successDescription: 'Successful response with details about an FQDN connection.',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': FqdnSchema })),
  deleteFqdnsId: oc
    .route({
      method: 'DELETE',
      path: '/fqdns/{id}',
      tags: ['FQDNs'],
      summary: 'Delete an FQDN',
      description: 'Delete an FQDN.',
      successDescription: 'Successful response with details about an FQDN connection.',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': FqdnSchema })),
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
      type({
        id: type('string'),
        'connection_id?': type('string').describe(
          'ID of the FQDN connection to which this IP should be attached.',
        ),
        'dns_record_type?': type('string').describe(
          "The DNS record type for the FQDN. For cases where a port is not set, the DNS record type must be 'srv'. For cases where a port is set, the DNS record type must be 'a'. If the DNS record type is 'a' and a port is not specified, 5060 will be used.",
        ),
        'fqdn?': type('string').describe('FQDN represented by this resource.'),
        'port?': type('number.integer | null').describe(
          'Port to use when connecting to this FQDN.',
        ),
      }),
    )
    .output(type({ 'data?': FqdnSchema })),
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
      type({
        'filter[npa]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Filter by npa'),
        'filter[nxx]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Filter by nxx'),
        'filter[administrative_area]?': type('string').describe('Filter by administrative area'),
        'filter[number_type]?': type("'did' | 'toll-free'").describe('Filter by number type'),
        'filter[phone_number_type]?': type(
          "'local' | 'toll_free' | 'national' | 'mobile' | 'landline' | 'shared_cost'",
        ).describe('Filter by phone number type'),
        'filter[country_code]?': type("'US' | 'CA' | 'GB'").describe(
          'Filter by country. Defaults to US',
        ),
        'filter[count]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Include count in the result'),
        'filter[groupBy]': type(
          "'rate_center' | 'locality' | 'npa' | 'national_destination_code' | 'nxx'",
        ).describe('Filter to group results'),
      }),
    )
    .output(
      type({
        'data?': type(InventoryCoverageSchema).array(),
        'meta?': InventoryCoverageMetadataSchema,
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[connection_name][contains]?': type('string'),
        'filter[outbound.outbound_voice_profile_id]?': type('string'),
        'sort?': type("'created_at' | 'connection_name' | 'active'"),
      }),
    )
    .output(type({ 'data?': type(IpConnectionSchema).array(), 'meta?': PaginationMetaSchema })),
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
    .output(type({ 'data?': IpConnectionSchema })),
  getIpConnectionsId: oc
    .route({
      method: 'GET',
      path: '/ip_connections/{id}',
      tags: ['IP Connections'],
      summary: 'Retrieve an Ip connection',
      description: 'Retrieves the details of an existing ip connection.',
      successDescription: 'Successful response with details about an IP connection.',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': IpConnectionSchema })),
  deleteIpConnectionsId: oc
    .route({
      method: 'DELETE',
      path: '/ip_connections/{id}',
      tags: ['IP Connections'],
      summary: 'Delete an Ip connection',
      description: 'Deletes an existing IP connection.',
      successDescription: 'Successful response with details about an IP connection.',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': IpConnectionSchema })),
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
      type({
        id: type('string'),
        'active?': type('boolean').describe('Defaults to true'),
        'anchorsite_override?': AnchorsiteOverrideSchema,
        'connection_name?': type('string'),
        'default_on_hold_comfort_noise_enabled?': type('boolean').describe(
          'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        ),
        'dtmf_type?': DtmfTypeSchema,
        'encode_contact_header_enabled?': type('boolean').describe(
          'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        ),
        'encrypted_media?': EncryptedMediaSchema,
        'inbound?': InboundIpSchema,
        'onnet_t38_passthrough_enabled?': type('boolean').describe(
          "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
        ),
        'outbound?': OutboundIpSchema,
        'rtcp_settings?': ConnectionRtcpSettingsSchema,
        'transport_protocol?': type("'UDP' | 'TCP' | 'TLS'").describe(
          'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
        ),
        'webhook_api_version?': type("'1' | '2'").describe(
          'Determines which webhook format will be used, Telnyx API v1 or v2.',
        ),
        'webhook_event_failover_url?': type('string.url | null').describe(
          "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
        ),
        'webhook_event_url?': type('string.url').describe(
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        ),
        'webhook_timeout_secs?': type('number.integer >= 0 & number.integer <= 30 | null').describe(
          'Specifies how many seconds to wait before timing out a webhook.',
        ),
      }),
    )
    .output(type({ 'data?': IpConnectionSchema })),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[connection_id]?': type('string'),
        'filter[ip_address]?': type('string'),
        'filter[port]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': type(IpSchema).array() })),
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
    .output(type({ 'data?': IpSchema })),
  getIpsId: oc
    .route({
      method: 'GET',
      path: '/ips/{id}',
      tags: ['IPs'],
      summary: 'Retrieve an Ip',
      description: 'Return the details regarding a specific IP.',
      successDescription: 'Successful response with details about an IP.',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': IpSchema })),
  deleteIpsId: oc
    .route({
      method: 'DELETE',
      path: '/ips/{id}',
      tags: ['IPs'],
      summary: 'Delete an Ip',
      description: 'Delete an IP.',
      successDescription: 'Successful response with details about an IP.',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': IpSchema })),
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
      type({
        id: type('string.uuid'),
        'connection_id?': type('string').describe(
          'ID of the IP Connection to which this IP should be attached.',
        ),
        ip_address: type('string').describe('IP adddress represented by this resource.'),
        'port?': type('number.integer').describe('Port to use when connecting to this IP.'),
      }),
    )
    .output(type({ 'data?': IpSchema })),
  postLedgerBillingGroupReports: oc
    .route({
      method: 'POST',
      path: '/ledger_billing_group_reports',
      tags: ['Reports'],
      summary: 'Create a ledger billing group report',
      successDescription: 'Expected ledger billing group report response to a valid request',
    })
    .input(NewLedgerBillingGroupReportSchema)
    .output(type({ 'data?': LedgerBillingGroupReportSchema })),
  getLedgerBillingGroupReportsId: oc
    .route({
      method: 'GET',
      path: '/ledger_billing_group_reports/{id}',
      tags: ['Reports'],
      summary: 'Retrieve a ledger billing group report',
      successDescription: 'Expected ledger billing group report response to a valid request',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': LedgerBillingGroupReportSchema })),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[email][contains]?': type('string'),
        'filter[email][eq]?': type('string'),
        'sort?': type("'created_at' | 'email'"),
      }),
    )
    .output(type({ 'data?': type(ManagedAccountSchema).array(), 'meta?': PaginationMetaSchema })),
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
    .output(type({ 'data?': ManagedAccountSchema })),
  getManagedAccountsId: oc
    .route({
      method: 'GET',
      path: '/managed_accounts/{id}',
      tags: ['Managed Accounts'],
      summary: 'Retrieve a managed account',
      description: 'Retrieves the details of a single managed account.',
      successDescription: 'Successful response with information about a single managed account.',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': ManagedAccountSchema })),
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
    .input(type({ id: type('string') }))
    .output(type({ 'data?': ManagedAccountSchema })),
  postManagedAccountsIdActionsEnable: oc
    .route({
      method: 'POST',
      path: '/managed_accounts/{id}/actions/enable',
      tags: ['Managed Accounts'],
      summary: 'Enables a managed account',
      description: 'Enables a managed account and its sub-users to use Telnyx services.',
      successDescription: 'Successful response with information about a single managed account.',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': ManagedAccountSchema })),
  getMedia: oc
    .route({
      method: 'GET',
      path: '/media',
      tags: ['Media Storage API'],
      summary: 'List uploaded media',
      description: 'Returns a list of stored media files.',
      successDescription: 'A response with a list of media resources',
    })
    .output(type({ 'data?': type(MediaResourceSchema).array(), 'meta?': PaginationMetaSchema })),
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
    .output(type({ 'data?': MediaResourceSchema })),
  getMediaMediaName: oc
    .route({
      method: 'GET',
      path: '/media/{media_name}',
      tags: ['Media Storage API'],
      summary: 'Retrieve stored media',
      description: 'Returns the information about a stored media file.',
      successDescription: 'A response describing a media resource',
    })
    .input(type({ media_name: type('string') }))
    .output(type({ 'data?': MediaResourceSchema })),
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
      type({
        media_name: type('string'),
        'media_url?': type('string').describe(
          'The URL where the media to be stored in Telnyx network is currently hosted. The maximum allowed size is 20 MB.',
        ),
        'ttl_secs?': type('number.integer').describe(
          'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
        ),
      }),
    )
    .output(type({ 'data?': MediaResourceSchema })),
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
    .input(type({ media_name: type('string') })),
  getMediaMediaNameDownload: oc
    .route({
      method: 'GET',
      path: '/media/{media_name}/download',
      tags: ['Media Storage API'],
      summary: 'Download stored media',
      description: 'Downloads a stored media file.',
      successDescription: 'A response describing a media resource',
    })
    .input(type({ media_name: type('string') })),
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
      type({
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'id?': type('string').describe('Message uuid'),
        'direction?': DirectionSchema,
        'outbound_profile_id?': type('string').describe(
          'Configured profile id. New profiles can be created and configured on Telnyx portal',
        ),
        'cld?': type('string').describe('Destination number'),
        'cli?': type('string').describe('Origination number'),
        'status?': MessageStatusSchema,
        'message_type?': MessageTypeSchema,
        'country_iso?': type('string').describe('Destination number ISO country code'),
        'error?': type('string').describe('Reported error code'),
        'normalized_carrier?': type('string').describe('Carrier'),
        'tag?': type('string').describe('Specified tag'),
        'mcc?': type('string').describe('Mobile country code'),
        'mnc?': type('string').describe('Mobile network code'),
        'product?': ProductSchema,
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
          ),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            "Field used to order the data. If no field is specified, default value is 'created_at'",
          ),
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
    .input(type({ id: type('string') }))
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
    .output(type({ 'data?': OutboundMessagePayloadSchema })),
  postMessagesLongCode: oc
    .route({
      method: 'POST',
      path: '/messages/long_code',
      tags: ['Messages'],
      summary: 'Send a long code message',
      successDescription: 'Successful response with details about a message.',
    })
    .input(CreateLongCodeMessageRequestSchema)
    .output(type({ 'data?': OutboundMessagePayloadSchema })),
  postMessagesNumberPool: oc
    .route({
      method: 'POST',
      path: '/messages/number_pool',
      tags: ['Messages'],
      summary: 'Send a message using number pool',
      successDescription: 'Successful response with details about a message.',
    })
    .input(CreateNumberPoolMessageRequestSchema)
    .output(type({ 'data?': OutboundMessagePayloadSchema })),
  postMessagesShortCode: oc
    .route({
      method: 'POST',
      path: '/messages/short_code',
      tags: ['Messages'],
      summary: 'Send a short code message',
      successDescription: 'Successful response with details about a message.',
    })
    .input(CreateShortCodeMessageRequestSchema)
    .output(type({ 'data?': OutboundMessagePayloadSchema })),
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
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': OutboundMessagePayloadSchema })),
  getMessagingHostedNumberOrders: oc
    .route({
      method: 'GET',
      path: '/messaging_hosted_number_orders',
      tags: ['Messaging Hosted Number'],
      summary: 'List messaging hosted number orders',
      successDescription: 'Successful response with a list of messaging hosted number orders.',
    })
    .input(
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(
      type({
        'data?': type(MessagingHostedNumberOrderSchema).array(),
        'meta?': PaginationMetaSchema,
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
    .output(type({ 'data?': MessagingHostedNumberOrderSchema })),
  getMessagingHostedNumberOrdersId: oc
    .route({
      method: 'GET',
      path: '/messaging_hosted_number_orders/{id}',
      tags: ['Messaging Hosted Number'],
      summary: 'Retrieve a messaging hosted number order',
      successDescription: 'Successful response with details about a messaging hosted number order.',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': MessagingHostedNumberOrderSchema })),
  postMessagingHostedNumberOrdersIdActionsFileUpload: oc
    .route({
      method: 'POST',
      path: '/messaging_hosted_number_orders/{id}/actions/file_upload',
      tags: ['Messaging Hosted Number'],
      summary: 'Upload file required for a messaging hosted number order',
      successDescription: 'Successful response with details about a messaging hosted number order.',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': MessagingHostedNumberOrderSchema })),
  deleteMessagingHostedNumbersId: oc
    .route({
      method: 'DELETE',
      path: '/messaging_hosted_numbers/{id}',
      tags: ['Messaging Hosted Number'],
      summary: 'Delete a messaging hosted number',
      successDescription: 'Successful response with details about a messaging hosted number.',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': HostedNumberSchema })),
  getMessagingProfileMetrics: oc
    .route({
      method: 'GET',
      path: '/messaging_profile_metrics',
      tags: ['Messaging Profiles'],
      summary: 'List messaging profile metrics',
      successDescription: 'Successful response with a list of messaging profile metrics.',
    })
    .input(
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'id?': type('string.uuid'),
        'time_frame?': type("'1h' | '3h' | '24h' | '3d' | '7d' | '30d'"),
      }),
    )
    .output(
      type({
        'data?': type(MessagingProfileHighLevelMetricsSchema).array(),
        'meta?': PaginationMetaSchema,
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'data?': type(MessagingProfileSchema).array(), 'meta?': PaginationMetaSchema })),
  postMessagingProfiles: oc
    .route({
      method: 'POST',
      path: '/messaging_profiles',
      tags: ['Messaging Profiles'],
      summary: 'Create a messaging profile',
      successDescription: 'Successful response with details about a messaging profile.',
    })
    .input(CreateMessagingProfileRequestSchema)
    .output(type({ 'data?': MessagingProfileSchema })),
  getMessagingProfilesId: oc
    .route({
      method: 'GET',
      path: '/messaging_profiles/{id}',
      tags: ['Messaging Profiles'],
      summary: 'Retrieve a messaging profile',
      successDescription: 'Successful response with details about a messaging profile.',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': MessagingProfileSchema })),
  deleteMessagingProfilesId: oc
    .route({
      method: 'DELETE',
      path: '/messaging_profiles/{id}',
      tags: ['Messaging Profiles'],
      summary: 'Delete a messaging profile',
      successDescription: 'Successful response with details about a messaging profile.',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': MessagingProfileSchema })),
  patchMessagingProfilesId: oc
    .route({
      method: 'PATCH',
      path: '/messaging_profiles/{id}',
      tags: ['Messaging Profiles'],
      summary: 'Update a messaging profile',
      successDescription: 'Successful response with details about a messaging profile.',
    })
    .input(
      type({
        id: type('string.uuid'),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ISO 8601 formatted date indicating when the resource was created.'),
        'enabled?': type('boolean').describe(
          'Specifies whether the messaging profile is enabled or not.',
        ),
        'name?': type('string').describe('A user friendly name for the messaging profile.'),
        'number_pool_settings?': NumberPoolSettingsSchema,
        'record_type?': type("'messaging_profile'").describe(
          'Identifies the type of the resource.',
        ),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ISO 8601 formatted date indicating when the resource was updated.'),
        'url_shortener_settings?': UrlShortenerSettingsSchema,
        'v1_secret?': type('string').describe('Secret used to authenticate with v1 endpoints.'),
        'webhook_api_version?': type("'1' | '2' | '2010-04-01'").describe(
          'Determines which webhook format will be used, Telnyx API v1, v2, or a legacy 2010-04-01 format.',
        ),
        'webhook_failover_url?': type('string.url | null').describe(
          'The failover URL where webhooks related to this messaging profile will be sent if sending to the primary URL fails.',
        ),
        'webhook_url?': type('string.url | null').describe(
          'The URL where webhooks related to this messaging profile will be sent.',
        ),
        'whitelisted_destinations?': type(
          type(
            type('string')
              .and(/^[A-Z]{2}$/)
              .describe('ISO 3166-1 alpha-2 country code.'),
          ).array(),
        )
          .or('null')
          .describe(
            'Destinations to which the messaging profile is allowed to send. If set to `null`, all destinations will be allowed. Setting a value of `["*"]` has the equivalent effect. The elements in the list must be valid ISO 3166-1 alpha-2 country codes.',
          ),
      }),
    )
    .output(type({ 'data?': MessagingProfileSchema })),
  getMessagingProfilesIdMetrics: oc
    .route({
      method: 'GET',
      path: '/messaging_profiles/{id}/metrics',
      tags: ['Messaging Profiles'],
      summary: 'Retrieve messaging profile metrics',
      successDescription: "Successful response with details about a messaging profile's metrics.",
    })
    .input(
      type({
        id: type('string.uuid'),
        'time_frame?': type("'1h' | '3h' | '24h' | '3d' | '7d' | '30d'"),
      }),
    )
    .output(type({ 'data?': MessagingProfileDetailedMetricsSchema })),
  getMessagingProfilesIdPhoneNumbers: oc
    .route({
      method: 'GET',
      path: '/messaging_profiles/{id}/phone_numbers',
      tags: ['Messaging Profiles'],
      summary: 'List phone numbers associated with a messaging profile',
      successDescription: 'Successful response with a list of messaging profile phone numbers.',
    })
    .input(
      type({
        id: type('string.uuid'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(
      type({
        'data?': type(PhoneNumberWithMessagingSettingsSchema).array(),
        'meta?': PaginationMetaSchema,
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
      type({
        id: type('string.uuid'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'data?': type(ShortCodeSchema).array(), 'meta?': PaginationMetaSchema })),
  getMessagingUrlDomains: oc
    .route({
      method: 'GET',
      path: '/messaging_url_domains',
      tags: ['Messaging URL Domains'],
      summary: 'List messaging URL domains',
      successDescription: 'Successful response with details about a messaging URL domain.',
    })
    .input(
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(
      type({ 'data?': type(MessagingUrlDomainSchema).array(), 'meta?': PaginationMetaSchema }),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[name][starts_with]?': type('string'),
        'filter[name][contains]?': type('string'),
        'filter[name][ends_with]?': type('string'),
        'filter[country_code]?': type('string'),
        'filter[mcc]?': type('string'),
        'filter[mnc]?': type('string'),
        'filter[tadig]?': type('string'),
      }),
    )
    .output(
      type({ 'data?': type(MobileOperatorNetworkSchema).array(), 'meta?': PaginationMetaSchema }),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[channel_type_id][eq]?': type("'webhook' | 'sms' | 'email' | 'voice'"),
      }),
    )
    .output(
      type({ 'data?': type(NotificationChannelSchema).array(), 'meta?': PaginationMetaSchema }),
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
    .output(type({ 'data?': NotificationChannelSchema })),
  getNotificationChannelsId: oc
    .route({
      method: 'GET',
      path: '/notification_channels/{id}',
      tags: ['Notifications'],
      summary: 'Retrieve a notification channel',
      description: 'Retrieve a notification channel.',
      successDescription: 'A Notification Channel response',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': NotificationChannelSchema })),
  deleteNotificationChannelsId: oc
    .route({
      method: 'DELETE',
      path: '/notification_channels/{id}',
      tags: ['Notifications'],
      summary: 'Delete a notification channel',
      description: 'Delete a notification channel.',
      successDescription: 'A Notification Channel response',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': NotificationChannelSchema })),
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
      type({
        id: type('string.uuid'),
        'channel_destination?': type('string').describe(
          'The destination associated with the channel type.',
        ),
        'channel_type_id?': type("'sms' | 'voice' | 'email' | 'webhook'").describe(
          'A Channel Type ID',
        ),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ISO 8601 formatted date indicating when the resource was created.'),
        'notification_profile_id?': type('string').describe(
          'A UUID reference to the associated Notification Profile.',
        ),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ISO 8601 formatted date indicating when the resource was updated.'),
      }),
    )
    .output(type({ 'data?': NotificationChannelSchema })),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[associated_record_type][eq]?': type("'account' | 'phone_number'"),
      }),
    )
    .output(
      type({
        'data?': type(NotificationEventConditionSchema).array(),
        'meta?': PaginationMetaSchema,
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(
      type({ 'data?': type(NotificationEventSchema).array(), 'meta?': PaginationMetaSchema }),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(
      type({ 'data?': type(NotificationProfileSchema).array(), 'meta?': PaginationMetaSchema }),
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
    .output(type({ 'data?': NotificationProfileSchema })),
  getNotificationProfilesId: oc
    .route({
      method: 'GET',
      path: '/notification_profiles/{id}',
      tags: ['Notifications'],
      summary: 'Retrieve a notification profile',
      description: 'Retrieve a notification profile.',
      successDescription: 'A Notification Profile response',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': NotificationProfileSchema })),
  deleteNotificationProfilesId: oc
    .route({
      method: 'DELETE',
      path: '/notification_profiles/{id}',
      tags: ['Notifications'],
      summary: 'Delete a notification profile',
      description: 'Delete a notification profile.',
      successDescription: 'A Notification Profile response',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': NotificationProfileSchema })),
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
      type({
        id: type('string.uuid'),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ISO 8601 formatted date indicating when the resource was created.'),
        'name?': type('string').describe('A human readable name.'),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ISO 8601 formatted date indicating when the resource was updated.'),
      }),
    )
    .output(type({ 'data?': NotificationProfileSchema })),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[notification_profile_id][eq]?': type('string'),
        'filter[notification_channel][eq]?': type('string'),
        'filter[notification_event_condition_id][eq]?': type('string'),
        'filter[associated_record_type][eq]?': type("'account' | 'phone_number'"),
        'filter[status][eq]?': type(
          "'enabled' | 'enable-received' | 'enable-pending' | 'enable-submtited' | 'delete-received' | 'delete-pending' | 'delete-submitted' | 'deleted'",
        ),
      }),
    )
    .output(
      type({ 'data?': type(NotificationSettingSchema).array(), 'meta?': PaginationMetaSchema }),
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
    .output(type({ 'data?': NotificationSettingSchema })),
  getNotificationSettingsId: oc
    .route({
      method: 'GET',
      path: '/notification_settings/{id}',
      tags: ['Notifications'],
      summary: 'Retrieve a notification setting',
      description: 'Retrieve a notification setting.',
      successDescription: 'A Notification Setting response',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': NotificationSettingSchema })),
  deleteNotificationSettingsId: oc
    .route({
      method: 'DELETE',
      path: '/notification_settings/{id}',
      tags: ['Notifications'],
      summary: 'Delete a notification setting',
      description: 'Delete a notification setting.',
      successDescription: 'A Notification Setting response',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': NotificationSettingSchema })),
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
      type({
        'filter[status]?': type('string'),
        'filter[created_at][gt]?': type('string'),
        'filter[created_at][lt]?': type('string'),
        'filter[phone_numbers.starting_number]?': type('string'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'data?': type(NumberBlockOrderSchema).array(), 'meta?': PaginationMetaSchema })),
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
    .output(type({ 'data?': NumberBlockOrderSchema })),
  getNumberBlockOrdersNumberBlockOrderId: oc
    .route({
      method: 'GET',
      path: '/number_block_orders/{number_block_order_id}',
      tags: ['Number Block Orders'],
      summary: 'Retrieve a number block order',
      description: 'Get an existing phone number block order.',
      successDescription: 'Successful response with details about a number block order.',
    })
    .input(type({ number_block_order_id: type('string') }))
    .output(type({ 'data?': NumberBlockOrderSchema })),
  getNumberLookupPhoneNumber: oc
    .route({
      method: 'GET',
      path: '/number_lookup/{phone_number}',
      tags: ['Number Lookup'],
      summary: 'Lookup phone number data',
      description: 'Returns information about the provided phone number.',
      successDescription: 'Successful response',
    })
    .input(type({ phone_number: type('string'), 'type?': type("'carrier' | 'caller-name'") }))
    .output(type({ 'data?': NumberLookupRecordSchema })),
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
      type({
        'filter[requirement_id]?': type('string'),
        'filter[created_at][gt]?': type('string'),
        'filter[created_at][lt]?': type('string'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(
      type({ 'data?': type(NumberOrderDocumentSchema).array(), 'meta?': PaginationMetaSchema }),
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
    .output(type({ 'data?': NumberOrderDocumentSchema })),
  getNumberOrderDocumentsNumberOrderDocumentId: oc
    .route({
      method: 'GET',
      path: '/number_order_documents/{number_order_document_id}',
      tags: ['Number Order Documents'],
      summary: 'Retrieve a number order document',
      description: 'Gets a single number order document.',
      successDescription: 'Successful response with details about a number order document.',
    })
    .input(type({ number_order_document_id: type('string') }))
    .output(type({ 'data?': NumberOrderDocumentSchema })),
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
      type({
        number_order_document_id: type('string'),
        'created_at?': type('string').describe(
          'An ISO 8901 datetime string denoting when the number order document was uploaded.',
        ),
        'customer_reference?': type('string').describe(
          'A customer reference string for customer look ups.',
        ),
        'file_id?': type('string').describe(
          'The id of the file to associate as a number order document.',
        ),
        'id?': type('string.uuid'),
        'record_type?': type('string'),
        'requirement_type?': type("'address_proof' | 'identification' | 'reg_form'"),
        'requirements_id?': type('string').describe('Unique id for a requirement.'),
      }),
    )
    .output(type({ 'data?': NumberOrderDocumentSchema })),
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
      type({ 'data?': type(NumberOrderPhoneNumberSchema).array(), 'meta?': PaginationMetaSchema }),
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
    .input(type({ number_order_phone_number_id: type('string') }))
    .output(type({ 'data?': NumberOrderPhoneNumberSchema })),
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
      type({
        number_order_phone_number_id: type('string'),
        'regulatory_requirements?': type(UpdateRegulatoryRequirementSchema).array(),
      }),
    )
    .output(type({ 'data?': NumberOrderPhoneNumberSchema })),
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
      type({
        'filter[status]?': type('string'),
        'filter[created_at][gt]?': type('string'),
        'filter[created_at][lt]?': type('string'),
        'filter[phone_numbers_count]?': type('string'),
        'filter[customer_reference]?': type('string'),
        'filter[requirements_met]?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'data?': type(NumberOrderSchema).array(), 'meta?': PaginationMetaSchema })),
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
    .output(type({ 'data?': NumberOrderWithPhoneNumbersSchema })),
  getNumberOrdersNumberOrderId: oc
    .route({
      method: 'GET',
      path: '/number_orders/{number_order_id}',
      tags: ['Number Orders'],
      summary: 'Retrieve a number order',
      description: 'Get an existing phone number order.',
      successDescription: 'Successful response with details about a number order.',
    })
    .input(type({ number_order_id: type('string') }))
    .output(type({ 'data?': NumberOrderWithPhoneNumbersSchema })),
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
      type({
        number_order_id: type('string'),
        'created_at?': type('string').describe(
          'An ISO 8901 datetime string denoting when the number order was created.',
        ),
        'customer_reference?': type('string').describe(
          'A customer reference string for customer look ups.',
        ),
        'id?': type('string.uuid'),
        'phone_numbers?': type(PhoneNumberSchema).array(),
        'phone_numbers_count?': type('number.integer').describe(
          'The count of phone numbers in the number order.',
        ),
        'record_type?': type('string'),
        'requirements_met?': type('boolean').describe(
          'True if all requirements are met for every phone number, false otherwise.',
        ),
        'status?': type("'pending' | 'success' | 'failure'").describe('The status of the order.'),
        'updated_at?': type('string').describe(
          'An ISO 8901 datetime string for when the number order was updated.',
        ),
      }),
    )
    .output(type({ 'data?': NumberOrderWithPhoneNumbersSchema })),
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
      type({
        'filter[status]?': type('string'),
        'filter[created_at][gt]?': type('string'),
        'filter[created_at][lt]?': type('string'),
        'filter[phone_numbers.phone_number]?': type('string'),
        'filter[customer_reference]?': type('string'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(
      type({ 'data?': type(NumberReservationSchema).array(), 'meta?': PaginationMetaSchema }),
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
    .output(type({ 'data?': NumberReservationSchema })),
  getNumberReservationsNumberReservationId: oc
    .route({
      method: 'GET',
      path: '/number_reservations/{number_reservation_id}',
      tags: ['Number Reservations'],
      summary: 'Retrieve a number reservation',
      description: 'Gets a single phone number reservation.',
      successDescription: 'Successful response with details about a number reservation.',
    })
    .input(type({ number_reservation_id: type('string') }))
    .output(type({ 'data?': NumberReservationSchema })),
  postNumberReservationsNumberReservationIdActionsExtend: oc
    .route({
      method: 'POST',
      path: '/number_reservations/{number_reservation_id}/actions/extend',
      tags: ['Number Reservations'],
      summary: 'Extend a number reservation',
      description: 'Extends reservation expiry time on all phone numbers.',
      successDescription: 'Successful response with details about a number reservation.',
    })
    .input(type({ number_reservation_id: type('string') }))
    .output(type({ 'data?': NumberReservationSchema })),
  getOtaUpdates: oc
    .route({
      method: 'GET',
      path: '/ota_updates',
      tags: ['OTA updates'],
      summary: 'List OTA updates',
      successDescription: 'Successful response',
    })
    .input(
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[status]?': type("'in-progress' | 'completed' | 'failed'"),
        'filter[sim_card_id]?': type('string'),
        'filter[type]?': type("'sim_card_network_preferences'"),
      }),
    )
    .output(
      type({ 'data?': type(SimplifiedOTAUpdateSchema).array(), 'meta?': PaginationMetaSchema }),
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
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': CompleteOTAUpdateSchema })),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[name][contains]?': type('string'),
        'sort?': type(
          "'enabled' | '-enabled' | 'created_at' | '-created_at' | 'name' | '-name' | 'service_plan' | '-service_plan' | 'traffic_type' | '-traffic_type' | 'usage_payment_method' | '-usage_payment_method'",
        ),
      }),
    )
    .output(
      type({ 'data?': type(OutboundVoiceProfileSchema).array(), 'meta?': PaginationMetaSchema }),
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
    .output(type({ 'data?': OutboundVoiceProfileSchema })),
  getOutboundVoiceProfilesId: oc
    .route({
      method: 'GET',
      path: '/outbound_voice_profiles/{id}',
      tags: ['Outbound Voice Profiles'],
      summary: 'Retrieve an outbound voice profile',
      description: 'Retrieves the details of an existing outbound voice profile.',
      successDescription: 'Successful response',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': OutboundVoiceProfileSchema })),
  deleteOutboundVoiceProfilesId: oc
    .route({
      method: 'DELETE',
      path: '/outbound_voice_profiles/{id}',
      tags: ['Outbound Voice Profiles'],
      summary: 'Delete an outbound voice profile',
      description: 'Deletes an existing outbound voice profile.',
      successDescription: 'Successful response',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': OutboundVoiceProfileSchema })),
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
      type({
        id: type('string'),
        'billing_group_id?': type('string.uuid | null').describe(
          'The ID of the billing group associated with the outbound proflile. Defaults to null (for no group assigned).',
        ),
        'call_recording?': OutboundCallRecordingSchema,
        'concurrent_call_limit?': type('number.integer | null').describe(
          'Must be no more than your global concurrent call limit. Null means no limit.',
        ),
        'daily_spend_limit?': type('string').describe(
          'The maximum amount of usage charges, in USD, you want Telnyx to allow on this outbound voice profile in a day before disallowing new calls.',
        ),
        'daily_spend_limit_enabled?': type('boolean').describe(
          'Specifies whether to enforce the daily_spend_limit on this outbound voice profile.',
        ),
        'enabled?': type('boolean').describe(
          'Specifies whether the outbound voice profile can be used. Disabled profiles will result in outbound calls being blocked for the associated Connections.',
        ),
        'max_destination_rate?': type('number').describe(
          'Maximum rate (price per minute) for a Destination to be allowed when making outbound calls.',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .describe('A user-supplied name to help with organization.'),
        'service_plan?': ServicePlanSchema,
        'tags?': type('string[]'),
        'traffic_type?': TrafficTypeSchema,
        'usage_payment_method?': UsagePaymentMethodSchema,
        'whitelisted_destinations?': type('string[]').describe(
          'The list of destinations you want to be able to call using this outbound voice profile formatted in alpha2.',
        ),
      }),
    )
    .output(type({ 'data?': OutboundVoiceProfileSchema })),
  getPhoneNumberBlocksJobs: oc
    .route({
      method: 'GET',
      path: '/phone_number_blocks/jobs',
      tags: ['Number Blocks Background Jobs'],
      summary: 'Lists the phone number blocks jobs',
      successDescription: 'Successful response with a list of phone number blocks background jobs.',
    })
    .input(
      type({
        'filter[type]?': type("'delete_phone_number_block'").describe(
          'Identifies the type of the background job.',
        ),
        'filter[status]?': type("'pending' | 'in_progress' | 'completed' | 'failed'").describe(
          'Identifies the status of the background job.',
        ),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'sort?': type("'created_at'"),
      }),
    )
    .output(
      type({ 'data?': type(PhoneNumberBlocksJobSchema).array(), 'meta?': PaginationMetaSchema }),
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
    .output(type({ 'data?': PhoneNumberBlocksJobSchema })),
  getPhoneNumberBlocksJobsId: oc
    .route({
      method: 'GET',
      path: '/phone_number_blocks/jobs/{id}',
      tags: ['Number Blocks Background Jobs'],
      summary: 'Retrieves a phone number blocks job',
      successDescription: 'Phone number blocks job details.',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': PhoneNumberBlocksJobSchema })),
  getPhoneNumbers: oc
    .route({
      method: 'GET',
      path: '/phone_numbers',
      tags: ['Number Configurations'],
      summary: 'List phone numbers',
      successDescription: 'Successful response with a list of phone numbers.',
    })
    .input(
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[tag]?': type('string'),
        'filter[phone_number]?': type('string'),
        'filter[status]?': type(
          "'purchase_pending' | 'purchase_failed' | 'port_pending' | 'active' | 'deleted' | 'port_failed' | 'emergency_only' | 'ported_out' | 'port_out_pending'",
        ),
        'filter[voice.connection_name][contains]?': type('string'),
        'filter[voice.connection_name][starts_with]?': type('string'),
        'filter[voice.connection_name][ends_with]?': type('string'),
        'filter[voice.connection_name][eq]?': type('string'),
        'filter[usage_payment_method]?': type("'pay-per-minute' | 'channel'"),
        'filter[billing_group_id]?': type('string'),
        'filter[emergency_address_id]?': type('string'),
        'filter[customer_reference]?': type('string'),
        'sort?': type(
          "'purchased_at' | 'phone_number' | 'connection_name' | 'usage_payment_method'",
        ),
      }),
    )
    .output(
      type({ 'data?': type(PhoneNumberDetailedSchema).array(), 'meta?': PaginationMetaSchema }),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'data?': type(CsvDownloadSchema).array(), 'meta?': PaginationMetaSchema })),
  postPhoneNumbersCsvDownloads: oc
    .route({
      method: 'POST',
      path: '/phone_numbers/csv_downloads',
      tags: ['CSV Downloads'],
      summary: 'Create a CSV download',
      successDescription: 'Successful response with details about a CSV download.',
    })
    .output(type({ 'data?': type(CsvDownloadSchema).array() })),
  getPhoneNumbersCsvDownloadsId: oc
    .route({
      method: 'GET',
      path: '/phone_numbers/csv_downloads/{id}',
      tags: ['CSV Downloads'],
      summary: 'Retrieve a CSV download',
      successDescription: 'Successful response with details about a CSV download.',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': type(CsvDownloadSchema).array() })),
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
      type({
        'data?': type({
          'channels?': type('number.integer').describe(
            'The current number of concurrent channels set for the account',
          ),
          'record_type?': type('string').describe('Identifies the type of the response'),
        }),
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
      type({
        channels: type('number.integer').describe(
          'The new number of concurrent channels for the account',
        ),
      }),
    )
    .output(
      type({
        'data?': type({
          'channels?': type('number.integer').describe(
            'The number of channels set for the account',
          ),
          'record_type?': type('string').describe('Identifies the type of the response'),
        }),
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
      type({
        'filter[type]?': type(
          "'update_emergency_settings' | 'delete_phone_numbers' | 'update_phone_numbers'",
        ).describe('Identifies the type of the background job.'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'sort?': type("'created_at'"),
      }),
    )
    .output(type({ 'data?': type(PhoneNumbersJobSchema).array(), 'meta?': PaginationMetaSchema })),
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
    .output(type({ 'data?': PhoneNumbersJobSchema })),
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
    .output(type({ 'data?': PhoneNumbersJobSchema })),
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
    .output(type({ 'data?': PhoneNumbersJobSchema })),
  getPhoneNumbersJobsId: oc
    .route({
      method: 'GET',
      path: '/phone_numbers/jobs/{id}',
      tags: ['Number Background Jobs'],
      summary: 'Retrieve a phone numbers job',
      successDescription: 'Phone numbers job details.',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': PhoneNumbersJobSchema })),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(
      type({
        'data?': type(PhoneNumberWithMessagingSettingsSchema).array(),
        'meta?': PaginationMetaSchema,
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[phone_number]?': type('string'),
        'filter[connection_name][contains]?': type('string'),
        'filter[customer_reference]?': type('string'),
        'filter[usage_payment_method]?': type("'pay-per-minute' | 'channel'"),
        'sort?': type(
          "'purchased_at' | 'phone_number' | 'connection_name' | 'usage_payment_method'",
        ),
      }),
    )
    .output(
      type({
        'data?': type(PhoneNumberWithVoiceSettingsSchema).array(),
        'meta?': PaginationMetaSchema,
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
    .input(type({ id: type('string') }))
    .output(type({ 'data?': PhoneNumberDetailedSchema })),
  deletePhoneNumbersId: oc
    .route({
      method: 'DELETE',
      path: '/phone_numbers/{id}',
      tags: ['Number Configurations'],
      summary: 'Delete a phone number',
      successDescription: 'Successful response with details about a phone number.',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': PhoneNumberDeletedDetailedSchema })),
  patchPhoneNumbersId: oc
    .route({
      method: 'PATCH',
      path: '/phone_numbers/{id}',
      tags: ['Number Configurations'],
      summary: 'Update a phone number',
      successDescription: 'Successful response with details about a phone number.',
    })
    .input(
      type({
        id: type('string'),
        'billing_group_id?': type('string').describe(
          'Identifies the billing group associated with the phone number.',
        ),
        'connection_id?': type('string').describe(
          'Identifies the connection associated with the phone number.',
        ),
        'customer_reference?': type('string').describe(
          'A customer reference string for customer look ups.',
        ),
        'external_pin?': type('string').describe(
          'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, we will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
        ),
        'number_level_routing?': type("'enabled' | 'disabled'").describe(
          'Specifies whether the number can have overrides to the routing settings on itself (enabled) or if it uses the associated connection for all routing settings (disabled). Defaults to enabled but will be changed to disabled in the future. There are performance advantages to using disabled and setting all routing information at the connection level.',
        ),
        'tags?': type('string[]').describe(
          'A list of user-assigned tags to help organize phone numbers.',
        ),
      }),
    )
    .output(type({ 'data?': PhoneNumberDetailedSchema })),
  postPhoneNumbersIdActionsEnableEmergency: oc
    .route({
      method: 'POST',
      path: '/phone_numbers/{id}/actions/enable_emergency',
      tags: ['Number Configurations'],
      summary: 'Enable emergency for a phone number',
      successDescription: 'Phone number emergency enabled.',
    })
    .input(
      type({
        id: type('string'),
        emergency_address_id: type('string').describe(
          'Identifies the address to be used with emergency services.',
        ),
        emergency_enabled: type('boolean').describe(
          'Indicates whether to enable emergency services on this number.',
        ),
      }),
    )
    .output(type({ 'data?': PhoneNumberWithVoiceSettingsSchema })),
  getPhoneNumbersIdMessaging: oc
    .route({
      method: 'GET',
      path: '/phone_numbers/{id}/messaging',
      tags: ['Number Configurations'],
      summary: 'Retrieve a phone number with messaging settings',
      successDescription:
        'Successful response with details about a phone number including voice settings.',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': PhoneNumberWithMessagingSettingsSchema })),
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
      type({
        id: type('string'),
        'messaging_product?': type('string').describe(
          'The requested messaging product the number should be on',
        ),
        'messaging_profile_id?': type('string').describe(
          'Unique identifier for a messaging profile.',
        ),
      }),
    )
    .output(type({ 'data?': PhoneNumberWithMessagingSettingsSchema })),
  getPhoneNumbersIdVoice: oc
    .route({
      method: 'GET',
      path: '/phone_numbers/{id}/voice',
      tags: ['Number Configurations'],
      summary: 'Retrieve a phone number with voice settings',
      successDescription:
        'Successful response with details about a phone number including voice settings.',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': PhoneNumberWithVoiceSettingsSchema })),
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
      type({
        id: type('string'),
        'call_forwarding?': CallForwardingSchema,
        'call_recording?': CallRecordingSchema,
        'cnam_listing?': CnamListingSchema,
        'media_features?': MediaFeaturesSchema,
        'tech_prefix_enabled?': type('boolean').describe(
          'Controls whether a tech prefix is enabled for this phone number.',
        ),
        'translated_number?': type('string').describe(
          'This field allows you to rewrite the destination number of an inbound call before the call is routed to you. The value of this field may be any alphanumeric value, and the value will replace the number originally dialed.',
        ),
        'usage_payment_method?': type("'pay-per-minute' | 'channel'").describe(
          'Controls whether a number is billed per minute or uses your concurrent channels.',
        ),
      }),
    )
    .output(type({ 'data?': PhoneNumberWithVoiceSettingsSchema })),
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
      type({
        'phone_numbers?': type('string[]').describe(
          'The list of +E.164 formatted phone numbers to check for portability',
        ),
      }),
    )
    .output(type({ 'data?': type(PortabilityCheckDetailsSchema).array() })),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'include_phone_numbers?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'filter[status]?': PortingOrderStatusSchema,
        'filter[customer_reference]?': type('string'),
        'filter[phone_numbers][country_code]?': type('string'),
        'filter[phone_numbers][carrier_name]?': type('string'),
        'filter[misc][type]?': PortingOrderTypeSchema,
        'filter[end_user][admin][entity_name]?': type('string'),
        'filter[end_user][admin][auth_person_name]?': type('string'),
        'filter[activation_settings][fast_port_eligible]?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'filter[activation_settings][foc_datetime_requested][gt]?': type('string'),
        'filter[activation_settings][foc_datetime_requested][lt]?': type('string'),
        'sort?': type(
          "'created_at' | '-created_at' | 'activation_settings.foc_datetime_requested' | '-activation_settings.foc_datetime_requested'",
        ),
      }),
    )
    .output(type({ 'data?': type(PortingOrderSchema).array(), 'meta?': PaginationMetaSchema })),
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
    .output(type({ 'data?': type(PortingOrderSchema).array() })),
  getPortingOrdersExceptionTypes: oc
    .route({
      method: 'GET',
      path: '/porting_orders/exception_types',
      tags: ['Porting Order'],
      summary: 'List all exception types',
      description: 'Returns a list of all possible exception types for a porting order.',
      successDescription: 'Successful response',
    })
    .output(type({ 'data?': type(PortingOrdersExceptionTypeSchema).array() })),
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
      type({
        id: type('string.uuid'),
        'include_phone_numbers?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(
      type({
        'data?': PortingOrderSchema,
        'meta?': type({
          'phone_numbers_url?': type('string').describe('Link to list all phone numbers'),
        }),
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
    .input(type({ id: type('string.uuid') }))
    .output(
      type({
        'data?': PortingOrderSchema,
        'meta?': type({
          'phone_numbers_url?': type('string').describe('Link to list all phone numbers'),
        }),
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
      type({
        id: type('string.uuid'),
        'activation_settings?': type({
          'foc_datetime_requested?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('ISO 8601 formatted Date/Time requested for the FOC date'),
        }),
        'customer_reference?': type('string'),
        'end_user?': PortingEndUserSchema,
        'misc?': PortingOrderMiscSchema,
        'phone_number_configuration?': PortingOrderPhoneNumberConfigurationSchema,
        'requirements?': type(UpdatePortingOrderRequirementSchema)
          .array()
          .describe('List of requirements for porting numbers.'),
        'user_feedback?': PortingOrderUserFeedbackSchema,
        'webhook_url?': type('string.url'),
      }),
    )
    .output(
      type({
        'data?': PortingOrderSchema,
        'meta?': type({
          'phone_numbers_url?': type('string').describe('Link to list all phone numbers'),
        }),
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
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': PortingOrdersActivationJobSchema })),
  postPortingOrdersIdActionsCancel: oc
    .route({
      method: 'POST',
      path: '/porting_orders/{id}/actions/cancel',
      tags: ['Porting Order'],
      summary: 'Cancel this porting order',
      description: 'Cancel this porting order',
      successDescription: 'Successful response',
    })
    .input(type({ id: type('string.uuid') }))
    .output(
      type({
        'data?': PortingOrderSchema,
        'meta?': type({
          'phone_numbers_url?': type('string').describe('Link to list all phone numbers'),
        }),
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
    .input(type({ id: type('string.uuid') }))
    .output(
      type({
        'data?': PortingOrderSchema,
        'meta?': type({
          'phone_numbers_url?': type('string').describe('Link to list all phone numbers'),
        }),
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
      type({
        id: type('string.uuid'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(
      type({
        'data?': type(PortingOrdersActivationJobSchema).array(),
        'meta?': PaginationMetaSchema,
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
    .input(type({ id: type('string.uuid'), activationJobId: type('string.uuid') }))
    .output(type({ 'data?': PortingOrdersActivationJobSchema })),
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
      type({
        id: type('string.uuid'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(
      type({ 'data?': type(PortingOrdersCommentSchema).array(), 'meta?': PaginationMetaSchema }),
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
    .input(type({ id: type('string.uuid'), 'body?': type('string') }))
    .output(type({ 'data?': PortingOrdersCommentSchema })),
  getPortingOrdersIdLoaTemplate: oc
    .route({
      method: 'GET',
      path: '/porting_orders/{id}/loa_template',
      tags: ['Porting Order'],
      summary: 'Download a porting order loa template',
      description: 'Download a porting order loa template',
      successDescription: 'Successful response',
    })
    .input(type({ id: type('string.uuid') })),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[porting_order_id]?': type('string.uuid'),
        'filter[phone_number]?': type('string'),
        'filter[activation_status]?': ActivationStatusSchema,
        'filter[portability_status]?': PortabilityStatusSchema,
      }),
    )
    .output(type({ 'data?': type(PhoneNumberSchema).array(), 'meta?': PaginationMetaSchema })),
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
      type({
        'filter[carrier_name]?': type('string'),
        'filter[spid]?': type('string'),
        'filter[status]?': type(
          "'pending' | 'authorized' | 'ported' | 'rejected' | 'rejected-pending' | 'canceled'",
        ),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'data?': type(PortoutDetailsSchema).array(), 'meta?': MetadataSchema })),
  getPortoutsId: oc
    .route({
      method: 'GET',
      path: '/portouts/{id}',
      tags: ['Number Portout'],
      summary: 'Retrieve a portout request',
      description: 'Returns the portout request based on the ID provided',
      successDescription: 'Portout Response',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': PortoutDetailsSchema })),
  getPortoutsIdComments: oc
    .route({
      method: 'GET',
      path: '/portouts/{id}/comments',
      tags: ['Number Portout'],
      summary: 'List all comments for a portout request',
      description: 'Returns a list of comments for a portout request.',
      successDescription: 'Portout Comments',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': type(PortoutCommentSchema).array(), 'meta?': MetadataSchema })),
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
      type({
        id: type('string.uuid'),
        'body?': type('string').describe('Comment to post on this portout request'),
      }),
    )
    .output(type({ 'data?': PortoutCommentSchema })),
  patchPortoutsIdStatus: oc
    .route({
      method: 'PATCH',
      path: '/portouts/{id}/{status}',
      tags: ['Number Portout'],
      summary: 'Update Status',
      description: 'Authorize or reject portout request',
      successDescription: 'Portout Response',
    })
    .input(type({ id: type('string.uuid'), status: type("'authorized' | 'rejected'") }))
    .output(type({ 'data?': PortoutDetailsSchema })),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[name]?': type('string'),
        'filter[ip_range]?': type('string'),
        'filter[region_code]?': type('string'),
        'filter[created_at]?': type('string'),
        'filter[updated_at]?': type('string'),
      }),
    )
    .output(
      type({ 'data?': type(PrivateWirelessGatewaySchema).array(), 'meta?': PaginationMetaSchema }),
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
      type({
        name: type('string').describe('The private wireless gateway name.'),
        network_id: type('string.uuid').describe(
          'The identification of the related network resource.',
        ),
      }),
    )
    .output(type({ 'data?': PrivateWirelessGatewaySchema })),
  getPrivateWirelessGatewaysId: oc
    .route({
      method: 'GET',
      path: '/private_wireless_gateways/{id}',
      tags: ['Private Wireless Gateways'],
      summary: 'Get a Private Wireless Gateway',
      description: 'Retrieve information about a Private Wireless Gateway.',
      successDescription: 'Successful response',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': PrivateWirelessGatewaySchema })),
  deletePrivateWirelessGatewaysId: oc
    .route({
      method: 'DELETE',
      path: '/private_wireless_gateways/{id}',
      tags: ['Private Wireless Gateways'],
      summary: 'Delete a Private Wireless Gateway',
      description: 'Deletes the Private Wireless Gateway.',
      successDescription: 'Successful response',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': PrivateWirelessGatewaySchema })),
  getQueuesQueueName: oc
    .route({
      method: 'GET',
      path: '/queues/{queue_name}',
      tags: ['Queue Commands'],
      summary: 'Retrieve a call queue',
      description: 'Retrieve an existing call queue',
      successDescription: 'Successful response with details about a queue.',
    })
    .input(type({ queue_name: type('string') }))
    .output(type({ 'data?': QueueSchema })),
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
      type({
        queue_name: type('string'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'data?': type(QueueCallSchema).array(), 'meta?': PaginationMetaSchema })),
  getQueuesQueueNameCallsCallControlId: oc
    .route({
      method: 'GET',
      path: '/queues/{queue_name}/calls/{call_control_id}',
      tags: ['Queue Commands'],
      summary: 'Retrieve a call from a queue',
      description: 'Retrieve an existing call from an existing queue',
      successDescription: 'Successful response with details about a call in a queue.',
    })
    .input(type({ queue_name: type('string'), call_control_id: type('string') }))
    .output(type({ 'data?': QueueCallSchema })),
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
      type({
        'filter[conference_id]?': type('string'),
        'filter[created_at][gte]?': type('string'),
        'filter[created_at][lte]?': type('string'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'data?': type(RecordingSchema).array(), 'meta?': PaginationMetaSchema })),
  getRecordingsId: oc
    .route({
      method: 'GET',
      path: '/recordings/{id}',
      tags: ['Recordings Commands'],
      summary: 'Retrieve a recording',
      description: "Retrieve a recording from the authenticated user's recordings",
      successDescription: 'Successful response with details about a recording.',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': RecordingSchema })),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    .input(type({ id: type('unknown') }))
    .output(MdrGetDetailReportByIdResponseSchema),
  deleteReportsBatchMdrReportsId: oc
    .route({
      method: 'DELETE',
      path: '/reports/batch_mdr_reports/{id}',
      tags: ['MDR Detail Reports'],
      description: 'Delete generated messaging detail report by id',
      successDescription: 'Successful',
    })
    .input(type({ id: type('unknown') }))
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
      type({
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        aggregation_type: type("'NO_AGGREGATION' | 'CONNECTION' | 'TAG' | 'BILLING_GROUP'"),
        product_breakdown: type(
          "'NO_BREAKDOWN' | 'DID_VS_TOLL_FREE' | 'COUNTRY' | 'DID_VS_TOLL_FREE_PER_COUNTRY'",
        ),
        'connections?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).array(),
        ),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        aggregation_type: type("'NO_AGGREGATION' | 'PROFILE' | 'TAGS'"),
        'profiles?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    .input(type({ id: type('unknown') }))
    .output(MdrGetUsageReportsByIdResponseSchema),
  deleteReportsMdrUsageReportsId: oc
    .route({
      method: 'DELETE',
      path: '/reports/mdr_usage_reports/{id}',
      tags: ['MDR Usage Reports'],
      description: 'Delete messaging usage report by id',
      successDescription: 'Successful',
    })
    .input(type({ id: type('unknown') }))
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
      type({
        'start_date?': type('string'),
        'end_date?': type('string'),
        'id?': type('string').describe('Message uuid'),
        'direction?': type("'INBOUND' | 'OUTBOUND'").describe('Direction (inbound or outbound)'),
        'profile?': type('string').describe('Name of the profile'),
        'cld?': type('string').describe('Destination number'),
        'cli?': type('string').describe('Origination number'),
        'status?': type(
          "'GW_TIMEOUT' | 'DELIVERED' | 'DLR_UNCONFIRMED' | 'DLR_TIMEOUT' | 'RECEIVED' | 'GW_REJECT' | 'FAILED'",
        ).describe('Message status'),
        'message_type?': type("'SMS' | 'MMS'").describe('Type of message'),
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
      type({
        'start_date?': type('string'),
        'end_date?': type('string'),
        'id?': type('string').describe('WDR uuid'),
        'mcc?': type('string').describe('Mobile country code'),
        'mnc?': type('string').describe('Mobile network code'),
        'imsi?': type('string').describe('International mobile subscriber identity'),
        'sim_group_name?': type('string').describe('Sim group name'),
        'sim_group_id?': type('string').describe('Sim group unique identifier'),
        'sim_card_id?': type('string').describe('Sim card unique identifier'),
        'phone_number?': type('string').describe('Phone number'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            "Field used to order the data. If no field is specified, default value is 'created_at'",
          ),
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
      type({
        'filter[name][contains]?': type('string'),
        'sort[]?': type("'created_at' | 'name' | 'updated_at'"),
      }),
    )
    .output(type({ 'data?': DocReqsRequirementTypeListSchema, 'meta?': PaginationMetaSchema })),
  getRequirementTypesId: oc
    .route({
      method: 'GET',
      path: '/requirement_types/{id}',
      tags: ['Requirement Types'],
      summary: 'Retrieve a requirement types',
      description: 'Retrieve a requirement type by id',
      successDescription: 'Successful response',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': DocReqsRequirementTypeSchema })),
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
      type({
        'filter[country_code]?': type('string'),
        'filter[phone_number_type]?': type("'local' | 'national' | 'toll-free'"),
        'filter[action]?': type("'ordering' | 'porting'"),
        'sort[]?': type("'action' | 'country_code' | 'locality' | 'phone_number_type'"),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'data?': DocReqsRequirementListSchema, 'meta?': PaginationMetaSchema })),
  getRequirementsId: oc
    .route({
      method: 'GET',
      path: '/requirements/{id}',
      tags: ['Requirements'],
      summary: 'Retrieve a document requirement',
      description: 'Retrieve a document requirement record',
      successDescription: 'Successful response',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': DocReqsRequirementSchema })),
  getRoomParticipants: oc
    .route({
      method: 'GET',
      path: '/room_participants',
      tags: ['Room Participants'],
      summary: 'View a list of room participants.',
      successDescription: 'List room participants response.',
    })
    .input(
      type({
        'filter[date_joined_at][eq]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_joined_at][gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_joined_at][lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_updated_at][eq]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_updated_at][gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_updated_at][lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_left_at][eq]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_left_at][gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_left_at][lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[context]?': type('string'),
        'filter[session_id]?': type('string'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(type({ 'data?': type(RoomParticipantSchema).array(), 'meta?': PaginationMetaSchema })),
  getRoomParticipantsRoomParticipantId: oc
    .route({
      method: 'GET',
      path: '/room_participants/{room_participant_id}',
      tags: ['Room Participants'],
      summary: 'View a room participant.',
      successDescription: 'Get room participant response.',
    })
    .input(type({ room_participant_id: type('string.uuid') }))
    .output(type({ 'data?': RoomParticipantSchema })),
  getRoomSessions: oc
    .route({
      method: 'GET',
      path: '/room_sessions',
      tags: ['Room Sessions'],
      summary: 'View a list of room sessions.',
      successDescription: 'List room sessions response.',
    })
    .input(
      type({
        'filter[date_created_at][eq]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_created_at][gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_created_at][lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_updated_at][eq]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_updated_at][gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_updated_at][lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_ended_at][eq]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_ended_at][gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_ended_at][lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[room_id]?': type('string'),
        'filter[active]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_participants?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(type({ 'data?': type(RoomSessionSchema).array(), 'meta?': PaginationMetaSchema })),
  getRoomSessionsRoomSessionId: oc
    .route({
      method: 'GET',
      path: '/room_sessions/{room_session_id}',
      tags: ['Room Sessions'],
      summary: 'View a room session.',
      successDescription: 'Get room session response.',
    })
    .input(
      type({
        room_session_id: type('string.uuid'),
        'include_participants?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type({ 'data?': RoomSessionSchema })),
  getRoomSessionsRoomSessionIdParticipants: oc
    .route({
      method: 'GET',
      path: '/room_sessions/{room_session_id}/participants',
      tags: ['Room Sessions'],
      summary: 'View a list of room participants.',
      successDescription: 'List room participants response.',
    })
    .input(
      type({
        room_session_id: type('string.uuid'),
        'filter[date_joined_at][eq]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_joined_at][gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_joined_at][lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_updated_at][eq]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_updated_at][gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_updated_at][lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_left_at][eq]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_left_at][gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_left_at][lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[context]?': type('string'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(type({ 'data?': type(RoomParticipantSchema).array(), 'meta?': PaginationMetaSchema })),
  getRooms: oc
    .route({
      method: 'GET',
      path: '/rooms',
      tags: ['Rooms'],
      summary: 'View a list of rooms.',
      successDescription: 'List rooms response.',
    })
    .input(
      type({
        'filter[date_created_at][eq]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_created_at][gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_created_at][lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_updated_at][eq]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_updated_at][gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_updated_at][lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[unique_name]?': type('string'),
        'include_sessions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(type({ 'data?': type(RoomSchema).array(), 'meta?': PaginationMetaSchema })),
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
    .output(type({ 'data?': RoomSchema })),
  getRoomsRoomId: oc
    .route({
      method: 'GET',
      path: '/rooms/{room_id}',
      tags: ['Rooms'],
      summary: 'View a room.',
      successDescription: 'Get room response.',
    })
    .input(
      type({
        room_id: type('string.uuid'),
        'include_sessions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({ 'data?': RoomSchema })),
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
    .input(type({ room_id: type('string.uuid') })),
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
      type({
        room_id: type('string.uuid'),
        'refresh_token_ttl_secs?': type('number.integer >= 60 & number.integer <= 86400').describe(
          "The time to live in seconds of the Refresh Token, after that time the Refresh Token is invalid and can't be used to refresh Client Token.",
        ),
        'token_ttl_secs?': type('number.integer >= 10 & number.integer <= 3600').describe(
          "The time to live in seconds of the Client Token, after that time the Client Token is invalid and can't be used to join a Room.",
        ),
      }),
    )
    .output(
      type({
        'data?': type({
          'refresh_token?': 'string',
          'refresh_token_expires_at?': type('string').describe(
            'ISO 8601 timestamp when the refresh token expires.',
          ),
          'token?': 'string',
          'token_expires_at?': type('string').describe(
            'ISO 8601 timestamp when the token expires.',
          ),
        }),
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
      type({
        room_id: type('string.uuid'),
        refresh_token: type('string'),
        'token_ttl_secs?': type('number.integer >= 10 & number.integer <= 3600').describe(
          "The time to live in seconds of the Client Token, after that time the Client Token is invalid and can't be used to join a Room.",
        ),
      }),
    )
    .output(
      type({
        'data?': type({
          'token?': 'string',
          'token_expires_at?': type('string').describe(
            'ISO 8601 timestamp when the token expires.',
          ),
        }),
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
      type({
        room_id: type('string.uuid'),
        'filter[date_created_at][eq]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_created_at][gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_created_at][lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_updated_at][eq]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_updated_at][gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_updated_at][lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_ended_at][eq]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_ended_at][gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[date_ended_at][lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter[active]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_participants?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(type({ 'data?': type(RoomSessionSchema).array(), 'meta?': PaginationMetaSchema })),
  getShortCodes: oc
    .route({
      method: 'GET',
      path: '/short_codes',
      tags: ['Short Codes'],
      summary: 'List short codes',
      successDescription: 'Successful response with a list of short codes.',
    })
    .input(
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[messaging_profile_id]?': type('string'),
      }),
    )
    .output(type({ 'data?': type(ShortCodeSchema).array(), 'meta?': PaginationMetaSchema })),
  getShortCodesId: oc
    .route({
      method: 'GET',
      path: '/short_codes/{id}',
      tags: ['Short Codes'],
      summary: 'Retrieve a short code',
      successDescription: 'Successful response with details about a short code.',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': ShortCodeSchema })),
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
      type({
        id: type('string.uuid'),
        messaging_profile_id: type('string').describe('Unique identifier for a messaging profile.'),
      }),
    )
    .output(type({ 'data?': ShortCodeSchema })),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[sim_card_group_id]?': type('string.uuid'),
        'filter[status]?': type("'in-progress' | 'completed' | 'failed'"),
        'filter[type]?': type("'set_private_wireless_gateway' | 'remove_private_wireless_gateway'"),
      }),
    )
    .output(
      type({ 'data?': type(SIMCardGroupActionSchema).array(), 'meta?': PaginationMetaSchema }),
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
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': SIMCardGroupActionSchema })),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[name]?': type('string.uuid'),
      }),
    )
    .output(type({ 'data?': type(SIMCardGroupSchema).array(), 'meta?': PaginationMetaSchema })),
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
    .output(type({ 'data?': SIMCardGroupSchema })),
  getSimCardGroupsId: oc
    .route({
      method: 'GET',
      path: '/sim_card_groups/{id}',
      tags: ['SIM Card Groups'],
      summary: 'Get SIM card group',
      description: 'Returns the details regarding a specific SIM card group',
      successDescription: 'Successful Response',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': SIMCardGroupSchema })),
  deleteSimCardGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/sim_card_groups/{id}',
      tags: ['SIM Card Groups'],
      summary: 'Delete a SIM card group',
      description: 'Permanently deletes a SIM card group',
      successDescription: 'Successful Response',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': SIMCardGroupSchema })),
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
      type({
        id: type('string.uuid'),
        'data_limit?': type('number.integer').describe(
          'Upper limit on the amount of data the SIM cards, within the group, can use.',
        ),
        'name?': type('string').describe('A user friendly name for the SIM card group.'),
      }),
    )
    .output(type({ 'data?': SIMCardGroupSchema })),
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
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': SIMCardGroupActionSchema })),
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
      type({
        id: type('string.uuid'),
        private_wireless_gateway_id: type('string.uuid').describe(
          'The identification of the related Private Wireless Gateway resource.',
        ),
      }),
    )
    .output(type({ 'data?': SIMCardGroupActionSchema })),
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
      type({
        address_id: type('string').describe('Uniquely identifies the address for the order.'),
        quantity: type('number.integer >= 1').describe(
          'The amount of SIM cards that the user would like to purchase in the SIM card order.',
        ),
      }),
    )
    .output(type({ 'data?': SIMCardOrderPreviewSchema })),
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
      type({
        'filter[created_at]?': type('string'),
        'filter[updated_at]?': type('string'),
        'filter[quantity]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter[cost.amount]?': type('string'),
        'filter[cost.currency]?': type('string'),
        'filter[address.id]?': type('string'),
        'filter[address.street_address]?': type('string'),
        'filter[address.extended_address]?': type('string'),
        'filter[address.locality]?': type('string'),
        'filter[address.administrative_area]?': type('string'),
        'filter[address.country_code]?': type('string'),
        'filter[address.postal_code]?': type('string'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'data?': type(SIMCardOrderSchema).array(), 'meta?': PaginationMetaSchema })),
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
    .output(type({ 'data?': SIMCardOrderSchema })),
  getSimCardOrdersId: oc
    .route({
      method: 'GET',
      path: '/sim_card_orders/{id}',
      tags: ['SIM Card Orders'],
      summary: 'Get a single SIM card order',
      description: 'Get a single SIM card order by its ID.',
      successDescription: 'Successful Response',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': SIMCardOrderSchema })),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'include_sim_card_group?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'filter[sim_card_group_id]?': type('string.uuid'),
        'filter[tags]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[iccid]?': type('string'),
      }),
    )
    .output(type({ 'data?': type(SimpleSIMCardSchema).array(), 'meta?': PaginationMetaSchema })),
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
      type({ 'registration_codes?': 'string[]' }).describe(
        'The object containing the Array of SIM card registration codes.',
      ),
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
      type({
        id: type('string.uuid'),
        'include_sim_card_group?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type({ 'data?': SIMCardSchema })),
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
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': SIMCardSchema })),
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
      type({
        id: type('string.uuid'),
        'created_at?': type('string').describe(
          'ISO 8601 formatted date-time indicating when the resource was created.',
        ),
        'iccid?': type('string').describe(
          "The ICCID is the identifier of the specific SIM card/chip. Each SIM is internationally identified by its integrated circuit card identifier (ICCID). ICCIDs are stored in the SIM card's memory and are also engraved or printed on the SIM card body during a process called personalization.\n",
        ),
        'imsi?': type('string').describe(
          'SIM cards are identified on their individual operator networks by a unique International Mobile Subscriber Identity (IMSI). <br/>\nMobile network operators connect mobile phone calls and communicate with their market SIM cards using their IMSIs. The IMSI is stored in the Subscriber  Identity Module (SIM) inside the device and is sent by the device to the appropriate network. It is used to acquire the details of the device in the Home  Location Register (HLR) or the Visitor Location Register (VLR).\n',
        ),
        'ipv4?': type('string').describe(
          "The SIM's address in the currently connected network. This IPv4 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
        ),
        'ipv6?': type('string').describe(
          "The SIM's address in the currently connected network. This IPv6 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
        ),
        'msisdn?': type('string').describe(
          "Mobile Station International Subscriber Directory Number (MSISDN) is a number used to identify a mobile phone number internationally. <br/>\nMSISDN is defined by the E.164 numbering plan. It includes a country code and a National Destination Code which identifies the subscriber's operator.\n",
        ),
        'record_type?': type('string'),
        'sim_card_group_id?': type('string.uuid').describe(
          "The group SIMCardGroup identification. This attribute can be <code>null</code> when it's present in an associated resource.",
        ),
        'status?': type(
          "'registering' | 'enabling' | 'enabled' | 'disabling' | 'disabled' | 'data_limit_exceeded'",
        ).describe(
          'The current status of the SIM card. It will be one of the following: <br/>\n<ul>\n <li><code>registering</code> - the card is being registered</li>\n <li><code>enabling</code> - the card is being enabled</li>\n <li><code>enabled</code> - the card is enabled and ready for use</li>\n <li><code>disabling</code> - the card is being disabled</li>\n <li><code>disabled</code> - the card has been disabled and cannot be used</li>\n <li><code>data_limit_exceeded</code> - the card has exceeded its data consumption limit</li>\n</ul>\nTransitioning between the enabled and disabled states may take a period of time.\n',
        ),
        'tags?': type('string[]').describe('Searchable tags associated with the SIM card'),
        'updated_at?': type('string').describe(
          'ISO 8601 formatted date-time indicating when the resource was updated.',
        ),
      }),
    )
    .output(type({ 'data?': SIMCardSchema })),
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
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': SimpleSIMCardSchema })),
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
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': SimpleSIMCardSchema })),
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
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': SimpleSIMCardSchema })),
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
      type({
        sim_card_id: type('string.uuid'),
        'include_ota_updates?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type({ 'data?': SIMCardNetworkPreferenceWithOTAUpdatesSchema })),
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
      type({
        sim_card_id: type('string.uuid'),
        'mobile_operator_networks_preferences?': type(MobileOperatorNetworkPreferencesRequestSchema)
          .array()
          .describe(
            'A list of mobile operator networks and the priority that should be applied when the SIM is connecting to the network.',
          ),
      }),
    )
    .output(type({ 'data?': SIMCardNetworkPreferenceWithOTAUpdatesSchema })),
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
    .input(type({ sim_card_id: type('string.uuid') }))
    .output(type({ 'data?': SIMCardNetworkPreferenceWithOTAUpdatesSchema })),
  getSimCardsSimCardIdPublicIp: oc
    .route({
      method: 'GET',
      path: '/sim_cards/{sim_card_id}/public_ip',
      tags: ['SIM Cards'],
      summary: 'Get SIM card public IP definition',
      description: 'It returns the public IP requested for a SIM card.\n',
      successDescription: 'Successful response',
    })
    .input(type({ sim_card_id: type('string.uuid') }))
    .output(type({ 'data?': SIMCardPublicIPSchema })),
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
    .input(type({ sim_card_id: type('string.uuid') }))
    .output(type({ 'data?': SIMCardPublicIPSchema })),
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
    .input(type({ sim_card_id: type('string.uuid') }))
    .output(type({ 'data?': SIMCardPublicIPSchema })),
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
      type({
        sim_card_id: type('string.uuid'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(
      type({ 'data?': type(WirelessConnectivityLogSchema).array(), 'meta?': PaginationMetaSchema }),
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
      type({
        'filter[user_id]?': type('string.uuid'),
        'filter[order_request_id]?': type('string.uuid'),
        'filter[country_code]?': type('string'),
        'filter[phone_number_type]?': type('string'),
        'filter[phone_numbers_count]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': type(SubNumberOrderSchema).array(), 'meta?': PaginationMetaSchema })),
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
      type({
        sub_number_order_id: type('string'),
        'filter[include_phone_numbers]?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type({ 'data?': SubNumberOrderSchema })),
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
      type({
        sub_number_order_id: type('string'),
        'regulatory_requirements?': type(UpdateRegulatoryRequirementSchema).array(),
      }),
    )
    .output(type({ 'data?': SubNumberOrderSchema })),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[tag]?': type('string'),
        'filter[name]?': type('string'),
        'filter[status]?': type('string'),
        'filter[resource_id]?': type('string'),
        'filter[sip_username]?': type('string'),
      }),
    )
    .output(
      type({ 'data?': type(TelephonyCredentialSchema).array(), 'meta?': PaginationMetaSchema }),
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
    .output(type({ 'data?': TelephonyCredentialSchema })),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(
      type({
        'data?': type(type({ 'amount?': 'number.integer', 'tag?': 'string' })).array(),
        'meta?': PaginationMetaSchema,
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
    .input(type({ id: type('string') }))
    .output(type({ 'data?': TelephonyCredentialSchema })),
  deleteTelephonyCredentialsId: oc
    .route({
      method: 'DELETE',
      path: '/telephony_credentials/{id}',
      tags: ['Credentials'],
      summary: 'Delete a credential',
      description: 'Delete an existing credential.',
      successDescription: 'Successful response with details about a credential',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': TelephonyCredentialSchema })),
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
      type({
        id: type('string'),
        'connection_id?': type('string').describe(
          'Identifies the Credential Connection this credential is associated with.',
        ),
        'expires_at?': type('string').describe(
          'ISO-8601 formatted date indicating when the credential will expire.',
        ),
        'name?': type('string'),
        'tag?': type('string').describe(
          'Tags a credential to filter for bulk operations. A single tag can hold at maximum 1000 credentials.',
        ),
      }),
    )
    .output(type({ 'data?': TelephonyCredentialSchema })),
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
    .input(type({ id: type('string'), action: type("'activate' | 'deactivate'") }))
    .output(type({ 'data?': TelephonyCredentialSchema })),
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
    .input(type({ id: type('string') })),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[friendly_name][contains]?': type('string'),
        'filter[outbound_voice_profile_id]?': type('string'),
        'sort?': type("'created_at' | 'connection_name' | 'active'"),
      }),
    )
    .output(type({ 'data?': type(TexmlApplicationSchema).array(), 'meta?': PaginationMetaSchema })),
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
    .output(type({ 'data?': TexmlApplicationSchema })),
  getTexmlApplicationsId: oc
    .route({
      method: 'GET',
      path: '/texml_applications/{id}',
      tags: ['TeXML Applications'],
      summary: 'Retrieve a TeXML Application',
      description: 'Retrieves the details of an existing TeXML Application.',
      successDescription: 'Successful response',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': TexmlApplicationSchema })),
  deleteTexmlApplicationsId: oc
    .route({
      method: 'DELETE',
      path: '/texml_applications/{id}',
      tags: ['TeXML Applications'],
      summary: 'Deletes a TeXML Application',
      description: 'Deletes a TeXML Application.',
      successDescription: 'Successful response',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': TexmlApplicationSchema })),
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
      type({
        id: type('string'),
        'active?': ConnectionActiveSchema,
        'anchorsite_override?': AnchorsiteOverrideSchema,
        'dtmf_type?': DtmfTypeSchema,
        'first_command_timeout?': FirstCommandTimeoutSchema,
        'first_command_timeout_secs?': FirstCommandTimeoutSecsSchema,
        friendly_name: ApplicationNameSchema,
        'inbound?': type({
          'channel_limit?': type('number.integer').describe(
            'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
          ),
          'sip_subdomain?': type('string').describe(
            'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
          ),
          'sip_subdomain_receive_settings?': type("'only_my_connections' | 'from_anyone'").describe(
            'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
          ),
        }),
        'outbound?': type({
          'channel_limit?': type('number.integer').describe(
            'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
          ),
          'outbound_voice_profile_id?': OutboundVoiceProfileIdSchema,
        }),
        'status_callback?': type('string.url').describe(
          'URL for Telnyx to send requests to containing information about call progress events.',
        ),
        'status_callback_method?': type("'get' | 'post'").describe(
          'HTTP request method Telnyx should use when requesting the status_callback URL.',
        ),
        'voice_fallback_url?': type('string.url').describe(
          'URL to which Telnyx will deliver your XML Translator webhooks if we get an error response from your voice_url.',
        ),
        'voice_method?': type("'get' | 'post'").describe(
          "HTTP request method Telnyx will use to interact with your XML Translator webhooks. Either 'get' or 'post'.",
        ),
        voice_url: type('string.url').describe(
          'URL to which Telnyx will deliver your XML Translator webhooks.',
        ),
      }),
    )
    .output(type({ 'data?': TexmlApplicationSchema })),
  getVerificationsByPhoneNumberPhoneNumber: oc
    .route({
      method: 'GET',
      path: '/verifications/by_phone_number/{phone_number}',
      tags: ['Verify'],
      summary: 'List verifications by phone number',
      successDescription: 'Expected verifications response to a valid request.',
    })
    .input(type({ phone_number: type('string').describe('+E164 formatted phone number.') }))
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
      type({
        phone_number: type('string').describe('+E164 formatted phone number.'),
        code: type('string').describe('This is the code the user submits for verification.'),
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
    .input(type({ verification_id: type('string.uuid') }))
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
      type({
        'filter[name]?': type('string').describe('Optional filter for profile names.'),
        'page[size]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page[number]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'call?': CreateVerifyProfileCallRequestSchema,
        'flashcall?': CreateVerifyProfileFlashcallRequestSchema,
        'language?': 'string',
        name: 'string',
        'psd2?': CreateVerifyProfilePSD2RequestSchema,
        'sms?': CreateVerifyProfileSMSRequestSchema,
        'webhook_failover_url?': 'string',
        'webhook_url?': 'string',
        'whatsapp?': CreateVerifyProfileWhatsappRequestSchema,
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
    .input(type({ verify_profile_id: type('string.uuid') }))
    .output(VerifyProfileResponseDataWrapperSchema),
  deleteVerifyProfilesVerifyProfileId: oc
    .route({
      method: 'DELETE',
      path: '/verify_profiles/{verify_profile_id}',
      tags: ['Verify'],
      summary: 'Delete a Verify profile',
      successDescription: 'Expected Verify profile response to a valid request.',
    })
    .input(type({ verify_profile_id: type('string.uuid') }))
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
      type({
        verify_profile_id: type('string.uuid'),
        'call?': UpdateVerifyProfileCallRequestSchema,
        'flashcall?': UpdateVerifyProfileFlashcallRequestSchema,
        'language?': type('string'),
        'name?': type('string'),
        'psd2?': UpdateVerifyProfilePSD2RequestSchema,
        'sms?': UpdateVerifyProfileSMSRequestSchema,
        'webhook_failover_url?': type('string'),
        'webhook_url?': type('string'),
        'whatsapp?': UpdateVerifyProfileWhatsappRequestSchema,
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
      type({
        'filter[status][eq]?': type("'delivered' | 'failed'"),
        'filter[webhook][contains]?': type('string'),
        'filter[attempts][contains]?': type('string'),
        'filter[started_at][gte]?': type('string'),
        'filter[started_at][lte]?': type('string'),
        'filter[finished_at][gte]?': type('string'),
        'filter[finished_at][lte]?': type('string'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(
      type({ 'data?': type(WebhookDeliverySchema).array(), 'meta?': PaginationMetaSimpleSchema }),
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
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': WebhookDeliverySchema })),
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
    .output(type({ 'data?': type(CheckContactSchema).array() })),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    .input(type({ id: type('unknown') }))
    .output(WhatsAppDetailReportResponseSchema),
  deleteWhatsappDetailRecordReportsId: oc
    .route({
      method: 'DELETE',
      path: '/whatsapp_detail_record_reports/{id}',
      tags: ['WhatsApp Detail Reports'],
      description: 'Delete generated WhatsApp detail report by id',
      successDescription: 'Successful',
    })
    .input(type({ id: type('unknown') }))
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
    .output(type({ 'data?': type(UploadMediaSchema).array() })),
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
    .input(type({ whatsapp_user_id: type('string'), media_id: type('string') })),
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
    .input(type({ whatsapp_user_id: type('string'), media_id: type('string') })),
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
    .output(type({ 'data?': MessageSchema })),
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
      type({
        message_id: type('string'),
        status: type('string'),
        whatsapp_user_id: type('string').describe("The user's WhatsApp ID."),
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
      type({
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
    .input(type({ whatsapp_user_id: type('string') }))
    .output(type({ 'data?': WhatsAppUserSchema })),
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
      type({
        whatsapp_user_id: type('string'),
        webhook_url: type('string').describe(
          'The desired URL to set for your WhatsApp webhook endpoint.',
        ),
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'data?': type(WdrReportSchema).array() })),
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
    .output(type({ 'data?': WdrReportSchema })),
  getWirelessDetailRecordsReportsId: oc
    .route({
      method: 'GET',
      path: '/wireless/detail_records_reports/{id}',
      tags: ['Reporting'],
      summary: 'Get a Wireless Detail Record (WDR) Report',
      description: 'Returns one specific WDR report',
      successDescription: 'Successful response',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': WdrReportSchema })),
  deleteWirelessDetailRecordsReportsId: oc
    .route({
      method: 'DELETE',
      path: '/wireless/detail_records_reports/{id}',
      tags: ['Reporting'],
      summary: 'Delete a Wireless Detail Record (WDR) Report',
      description: 'Deletes one specific WDR report',
      successDescription: 'Successful response',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'data?': WdrReportSchema })),
}
