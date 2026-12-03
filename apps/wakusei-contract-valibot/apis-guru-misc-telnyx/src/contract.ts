import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              credentials: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Amount of credentials affected'),
                v.metadata({ examples: [0] }),
              ),
            }),
          ),
        }),
      ),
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
    .input(v.object({ 'filter[tag]': v.string() }))
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              credentials: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Amount of credentials affected'),
                v.metadata({ examples: [0] }),
              ),
            }),
          ),
        }),
      ),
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
      v.object({
        'filter[tag]': v.string(),
        amount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Amount of credentials to be created. A single tag can hold at maximum 1000 credentials',
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        connection_id: v.pipe(
          v.string(),
          v.description('Identifies the connection this credential is associated with.'),
          v.metadata({ examples: ['1234567890'] }),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('A default name for all credentials.'),
            v.metadata({ examples: ['Default Credentials'] }),
          ),
        ),
        tag: v.pipe(
          v.string(),
          v.description(
            'Tags a credential for bulk operations. A single tag can hold at maximum 1000 credentials.',
          ),
          v.metadata({ examples: ['My Credentials'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              credentials: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Amount of credentials affected'),
                v.metadata({ examples: [0] }),
              ),
            }),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          mobile_operator_networks_preferences: MobileOperatorNetworksPreferencesRequestSchema,
          sim_card_ids: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.metadata({
              examples: [
                ['6b14e151-8493-4fa1-8664-1cc4e6d14158', '6b14e151-8493-4fa1-8664-1cc4e6d14158'],
              ],
            }),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          data: v.pipe(
            v.array(SIMCardNetworkPreferenceWithOTAUpdatesSchema),
            v.description('Multi requested SIM cards network preferences.'),
          ),
          errors: v.array(ErrorSchema),
        }),
      ),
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
      v.partial(
        v.object({
          data: v.pipe(
            v.array(SimpleSIMCardSchema),
            v.description('Successfully registered SIM cards.'),
          ),
          errors: v.array(ErrorSchema),
        }),
      ),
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
    .input(v.object({ action: v.picklist(['activate', 'deactivate']), 'filter[tag]': v.string() }))
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              credentials: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Amount of credentials affected'),
                v.metadata({ examples: [0] }),
              ),
            }),
          ),
        }),
      ),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[customer_reference][eq]': v.optional(v.string()),
        'filter[customer_reference][contains]': v.optional(v.string()),
        'filter[used_as_emergency]': v.optional(v.optional(v.string(), 'null')),
        'filter[street_address][contains]': v.optional(v.optional(v.string(), 'null')),
        'filter[address_book][eq]': v.optional(v.optional(v.string(), 'null')),
        sort: v.optional(
          v.pipe(
            v.optional(
              v.picklist([
                'created_at',
                'first_name',
                'last_name',
                'business_name',
                'street_address',
              ]),
              'created_at',
            ),
            v.metadata({ examples: ['street_address'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(AddressSchema), meta: PaginationMetaSchema }))),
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
    .output(v.partial(v.object({ data: AddressSchema }))),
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
    .output(v.partial(v.object({ data: ValidateAddressResultSchema }))),
  getAddressesId: oc
    .route({
      method: 'GET',
      path: '/addresses/{id}',
      tags: ['Addresses'],
      summary: 'Retrieve an address',
      description: 'Retrieves the details of an existing address.',
      successDescription: 'Successful response',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: AddressSchema }))),
  deleteAddressesId: oc
    .route({
      method: 'DELETE',
      path: '/addresses/{id}',
      tags: ['Addresses'],
      summary: 'Deletes an address',
      description: 'Deletes an existing address.',
      successDescription: 'Successful response',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: AddressSchema }))),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.optional(
              v.picklist([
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
              ]),
              '-created_at',
            ),
            v.metadata({ examples: ['name'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(AuthenticationProviderSchema), meta: PaginationMetaSchema }),
      ),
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
    .output(v.partial(v.object({ data: AuthenticationProviderSchema }))),
  getAuthenticationProvidersId: oc
    .route({
      method: 'GET',
      path: '/authentication_providers/{id}',
      tags: ['Authentication Providers'],
      summary: 'Retrieve an authentication provider',
      description: 'Retrieves the details of an existing authentication provider.',
      successDescription: 'Successful response',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: AuthenticationProviderSchema }))),
  deleteAuthenticationProvidersId: oc
    .route({
      method: 'DELETE',
      path: '/authentication_providers/{id}',
      tags: ['Authentication Providers'],
      summary: 'Deletes an authentication provider',
      description: 'Deletes an existing authentication provider.',
      successDescription: 'Successful response',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: AuthenticationProviderSchema }))),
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
      v.object({
        id: v.string(),
        active: v.optional(ActiveSchema),
        name: v.optional(Name2Schema),
        settings: v.optional(SettingsSchema),
        settings_url: v.optional(SettingsUrlSchema),
        short_name: v.optional(ShortNameSchema),
      }),
    )
    .output(v.partial(v.object({ data: AuthenticationProviderSchema }))),
  getAvailablePhoneNumberBlocks: oc
    .route({
      method: 'GET',
      path: '/available_phone_number_blocks',
      tags: ['Number Search'],
      summary: 'List available phone number blocks',
      successDescription: 'Successful response with a list of available phone numbers blocks.',
    })
    .input(
      v.object({
        'filter[phone_number][starts_with]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['201'] })),
        ),
        'filter[phone_number][ends_with]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['8000'] })),
        ),
        'filter[phone_number][contains]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['456'] })),
        ),
        'filter[locality]': v.optional(v.string()),
        'filter[administrative_area]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['IL'] })),
        ),
        'filter[country_code]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
        'filter[national_destination_code]': v.optional(v.string()),
        'filter[rate_center]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['CHICAGO HEIGHTS'] })),
        ),
        'filter[number_type]': v.optional(
          v.pipe(v.literal('toll-free'), v.metadata({ examples: ['toll-free'] })),
        ),
        'filter[features]': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['sms', 'mms', 'voice', 'fax', 'emergency'])),
            ),
            v.metadata({ examples: ['voice,sms'] }),
          ),
        ),
        'filter[minimum_block_size]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        'filter[limit]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(AvailablePhoneNumberBlockSchema),
          meta: AvailablePhoneNumbersMetadataSchema,
        }),
      ),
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
      v.object({
        'filter[phone_number][starts_with]': v.optional(v.string()),
        'filter[phone_number][ends_with]': v.optional(v.string()),
        'filter[phone_number][contains]': v.optional(v.string()),
        'filter[locality]': v.optional(v.string()),
        'filter[administrative_area]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['IL'] })),
        ),
        'filter[country_code]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
        'filter[national_destination_code]': v.optional(v.string()),
        'filter[rate_center]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['CHICAGO HEIGHTS'] })),
        ),
        'filter[number_type]': v.optional(
          v.pipe(
            v.picklist(['toll-free', 'national', 'mobile', 'local']),
            v.metadata({ examples: ['local'] }),
          ),
        ),
        'filter[features]': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['sms', 'mms', 'voice', 'fax', 'emergency'])),
            ),
            v.metadata({ examples: ['voice,sms'] }),
          ),
        ),
        'filter[limit]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        'filter[best_effort]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        'filter[quickship]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        'filter[reservable]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        'filter[exclude_held_numbers]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(AvailablePhoneNumberSchema),
          meta: AvailablePhoneNumbersMetadataSchema,
        }),
      ),
    ),
  getBalance: oc
    .route({
      method: 'GET',
      path: '/balance',
      tags: ['Billing'],
      summary: 'Retrieve user balance details',
      successDescription: 'Retrieve user balance details',
    })
    .output(v.partial(v.object({ data: UserBalanceSchema }))),
  getBillingGroups: oc
    .route({
      method: 'GET',
      path: '/billing_groups',
      tags: ['Billing Groups'],
      summary: 'List all billing groups',
      successDescription: 'A paginated array of billing groups',
    })
    .input(
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(BillingGroupSchema), meta: PaginationMetaSchema }))),
  postBillingGroups: oc
    .route({
      method: 'POST',
      path: '/billing_groups',
      tags: ['Billing Groups'],
      summary: 'Create a billing group',
      successDescription: 'Expected billing group response to a valid request',
    })
    .input(NewBillingGroupSchema)
    .output(v.partial(v.object({ data: BillingGroupSchema }))),
  getBillingGroupsId: oc
    .route({
      method: 'GET',
      path: '/billing_groups/{id}',
      tags: ['Billing Groups'],
      summary: 'Retrieve a billing group',
      successDescription: 'Expected billing group response to a valid request',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: BillingGroupSchema }))),
  deleteBillingGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/billing_groups/{id}',
      tags: ['Billing Groups'],
      summary: 'Delete a billing group',
      successDescription: 'Expected billing group response to a valid request',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: BillingGroupSchema }))),
  patchBillingGroupsId: oc
    .route({
      method: 'PATCH',
      path: '/billing_groups/{id}',
      tags: ['Billing Groups'],
      summary: 'Update a billing group',
      successDescription: 'Expected billing group response to a valid request',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('A name for the billing group'))),
      }),
    )
    .output(v.partial(v.object({ data: BillingGroupSchema }))),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[application_name][contains]': v.optional(v.optional(v.string(), 'null')),
        'filter[outbound_voice_profile_id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        ),
        sort: v.optional(
          v.pipe(
            v.optional(v.picklist(['created_at', 'connection_name', 'active']), 'created_at'),
            v.metadata({ examples: ['connection_name'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(CallControlApplicationSchema), meta: PaginationMetaSchema }),
      ),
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
    .output(v.partial(v.object({ data: CallControlApplicationSchema }))),
  getCallControlApplicationsId: oc
    .route({
      method: 'GET',
      path: '/call_control_applications/{id}',
      tags: ['Call Control Applications'],
      summary: 'Retrieve a call control application',
      description: 'Retrieves the details of an existing call control application.',
      successDescription: 'Successful response with details about a call control application.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
    .output(v.partial(v.object({ data: CallControlApplicationSchema }))),
  deleteCallControlApplicationsId: oc
    .route({
      method: 'DELETE',
      path: '/call_control_applications/{id}',
      tags: ['Call Control Applications'],
      summary: 'Delete a call control application',
      description: 'Deletes a call control application.',
      successDescription: 'Successful response with details about a call control application.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
    .output(v.partial(v.object({ data: CallControlApplicationSchema }))),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        active: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description('Specifies whether the connection can be used.'),
          ),
        ),
        anchorsite_override: v.optional(
          v.pipe(
            v.optional(
              v.picklist(['"Latency"', '"Chicago, IL"', '"Ashburn, VA"', '"San Jose, CA"']),
              '"Latency"',
            ),
            v.description(
              "<code>Latency</code> directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.\n",
            ),
            v.metadata({ examples: ['"Amsterdam, Netherlands"'] }),
          ),
        ),
        application_name: v.pipe(
          v.string(),
          v.description('A user-assigned name to help manage the application.'),
          v.metadata({ examples: ['call-router'] }),
        ),
        dtmf_type: v.optional(
          v.pipe(
            v.optional(v.picklist(['RFC 2833', 'Inband', 'SIP INFO']), 'RFC 2833'),
            v.description(
              'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
            ),
            v.metadata({ examples: ['Inband'] }),
          ),
        ),
        first_command_timeout: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        first_command_timeout_secs: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 30),
            v.description('Specifies how many seconds to wait before timing out a dial command.'),
            v.metadata({ examples: [10] }),
          ),
        ),
        inbound: v.optional(CallControlApplicationInboundSchema),
        outbound: v.optional(CallControlApplicationOutboundSchema),
        webhook_api_version: v.optional(
          v.pipe(
            v.optional(v.picklist(['1', '2']), '1'),
            v.description('Determines which webhook format will be used, Telnyx API v1 or v2.'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        webhook_event_failover_url: v.optional(
          v.pipe(
            v.optional(v.nullable(v.pipe(v.string(), v.url())), ''),
            v.description(
              "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
            ),
            v.metadata({ examples: ['https://failover.example.com'] }),
          ),
        ),
        webhook_event_url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
          ),
          v.metadata({ examples: ['https://example.com'] }),
        ),
        webhook_timeout_secs: v.optional(
          v.pipe(
            v.optional(
              v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30))),
              null,
            ),
            v.description('Specifies how many seconds to wait before timing out a webhook.'),
            v.metadata({ examples: [25] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlApplicationSchema }))),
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
      v.object({
        'filter[call_leg_id]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        'filter[call_session_id]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        'filter[status]': v.optional(
          v.pipe(v.picklist(['delivered', 'failed']), v.metadata({ examples: ['delivered'] })),
        ),
        'filter[type]': v.optional(
          v.pipe(v.picklist(['command', 'webhook']), v.metadata({ examples: ['webhook'] })),
        ),
        'filter[event_timestamp][gt]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'filter[event_timestamp][gte]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'filter[event_timestamp][lt]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'filter[event_timestamp][lte]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'filter[event_timestamp][eq]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(CallEventSchema), meta: PaginationMetaSchema }))),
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
    .output(v.partial(v.object({ data: CallSchema }))),
  getCallsCallControlId: oc
    .route({
      method: 'GET',
      path: '/calls/{call_control_id}',
      tags: ['Call Information'],
      summary: 'Retrieve a call status',
      description: 'Returns the status of a call (data is available 10 minutes after call ended).',
      successDescription: 'Successful response with details about a call status.',
    })
    .input(v.object({ call_control_id: v.string() }))
    .output(v.partial(v.object({ data: CallSchema }))),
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
      v.object({
        call_control_id: v.string(),
        billing_group_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Use this field to set the Billing Group ID for the call. Must be a valid and existing Billing Group ID.',
            ),
            v.metadata({ examples: ['f5586561-8ff0-4291-a0ac-84fe544797bd'] }),
          ),
        ),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        webhook_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
            ),
            v.metadata({ examples: ['https://www.example.com/server-b/'] }),
          ),
        ),
        webhook_url_method: v.optional(
          v.pipe(
            v.optional(v.picklist(['POST', 'GET']), 'POST'),
            v.description('HTTP request type used for `webhook_url`.'),
            v.metadata({ examples: ['GET'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema }))),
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
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        park_after_unbridge: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies behavior after the bridge ends (i.e. the opposite leg either hangs up or is transferred). If supplied with the value `self`, the current leg will be parked after unbridge. If not set, the default behavior is to hang up the leg.',
            ),
            v.metadata({ examples: ['self'] }),
          ),
        ),
        queue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The name of the queue you want to bridge with, can't be used together with call_control_id parameter. Bridging with a queue means bridging with the first call in the queue. The call will always be removed from the queue regardless of whether bridging succeeds. Returns an error when the queue is empty.",
            ),
            v.metadata({ examples: ['support'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema }))),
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
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        max_size: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 100),
            v.description(
              "The maximum number of calls allowed in the queue at a given time. Can't be modified for an existing queue.",
            ),
            v.metadata({ examples: [200] }),
          ),
        ),
        max_wait_time_secs: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of seconds after which the call will be removed from the queue.',
            ),
            v.metadata({ examples: [600] }),
          ),
        ),
        queue_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The name of the queue the call should be put in. If a queue with a given name doesn't exist yet it will be created.",
            ),
            v.metadata({ examples: ['tier_1_support'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema }))),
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
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        rx: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The network target, <udp:ip_address:port>, where the call's incoming RTP media packets should be forwarded.",
            ),
            v.metadata({ examples: ['192.0.2.1:9000'] }),
          ),
        ),
        stream_type: v.optional(
          v.pipe(
            v.optional(v.picklist(['raw', 'decrypted']), 'raw'),
            v.description(
              'Optionally specify a media type to stream. If `decrpyted` selected, Telnyx will decrypt incoming SIP media before forking to the target. `rx` and `tx` are required fields if `decrypted` selected.',
            ),
            v.metadata({ examples: ['decrypted'] }),
          ),
        ),
        target: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The network target, <udp:ip_address:port>, where the call's RTP media packets should be forwarded. Both incoming and outgoing media packets will be delivered to the specified target, and information about the stream will be included in the encapsulation protocol header, including the direction (0 = inbound; 1 = outbound), leg (0 = A-leg; 1 = B-leg), and call_leg_id.",
            ),
            v.metadata({ examples: ['udp:192.0.2.1:9000'] }),
          ),
        ),
        tx: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The network target, <udp:ip_address:port>, where the call's outgoing RTP media packets should be forwarded.",
            ),
            v.metadata({ examples: ['192.0.2.1:9001'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema }))),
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
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema }))),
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
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema }))),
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
      v.object({
        call_control_id: v.string(),
        audio_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of a file to be played back at the beginning of each prompt. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
            ),
            v.metadata({ examples: ['http://example.com/message.wav'] }),
          ),
        ),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        inter_digit_timeout_millis: v.optional(
          v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              5000,
            ),
            v.description('The number of milliseconds to wait for input between digits.'),
            v.metadata({ examples: [10000] }),
          ),
        ),
        invalid_audio_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The URL of a file to play when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. The URL can point to either a WAV or MP3 file. invalid_media_name and invalid_audio_url cannot be used together in one request.",
            ),
            v.metadata({ examples: ['http://example.com/invalid.wav'] }),
          ),
        ),
        invalid_media_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The media_name of a file to be played back when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.",
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
        ),
        maximum_digits: v.optional(
          v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              128,
            ),
            v.description(
              'The maximum number of digits to fetch. This parameter has a maximum value of 128.',
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        maximum_tries: v.optional(
          v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              3,
            ),
            v.description(
              'The maximum number of times the file should be played if there is no input from the user on the call.',
            ),
            v.metadata({ examples: [3] }),
          ),
        ),
        media_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The media_name of a file to be played back at the beginning of each prompt. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
        ),
        minimum_digits: v.optional(
          v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              1,
            ),
            v.description(
              'The minimum number of digits to fetch. This parameter has a minimum value of 1.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        terminating_digit: v.optional(
          v.pipe(
            v.optional(v.string(), '#'),
            v.description(
              'The digit used to terminate input if fewer than `maximum_digits` digits have been gathered.',
            ),
            v.metadata({ examples: ['#'] }),
          ),
        ),
        timeout_millis: v.optional(
          v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              60000,
            ),
            v.description(
              'The number of milliseconds to wait for a DTMF response after file playback ends before a replaying the sound file.',
            ),
            v.metadata({ examples: [60000] }),
          ),
        ),
        valid_digits: v.optional(
          v.pipe(
            v.optional(v.string(), '0123456789#*'),
            v.description('A list of all digits accepted as valid.'),
            v.metadata({ examples: ['123'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema }))),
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
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        inter_digit_timeout_millis: v.optional(
          v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              5000,
            ),
            v.description('The number of milliseconds to wait for input between digits.'),
            v.metadata({ examples: [10000] }),
          ),
        ),
        invalid_payload: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The text or SSML to be converted into speech when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. There is a 5,000 character limit.",
            ),
            v.metadata({ examples: ['Say this on the call'] }),
          ),
        ),
        language: v.pipe(
          v.picklist([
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
          ]),
          v.description('The language you want spoken.'),
          v.metadata({ examples: ['en-US'] }),
        ),
        maximum_digits: v.optional(
          v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              128,
            ),
            v.description(
              'The maximum number of digits to fetch. This parameter has a maximum value of 128.',
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        maximum_tries: v.optional(
          v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              3,
            ),
            v.description(
              'The maximum number of times that a file should be played back if there is no input from the user on the call.',
            ),
            v.metadata({ examples: [3] }),
          ),
        ),
        minimum_digits: v.optional(
          v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              1,
            ),
            v.description(
              'The minimum number of digits to fetch. This parameter has a minimum value of 1.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        payload: v.pipe(
          v.string(),
          v.description(
            'The text or SSML to be converted into speech. There is a 5,000 character limit.',
          ),
          v.metadata({ examples: ['Say this on the call'] }),
        ),
        payload_type: v.optional(
          v.pipe(
            v.optional(v.picklist(['text', 'ssml']), 'text'),
            v.description(
              'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
            ),
            v.metadata({ examples: ['ssml'] }),
          ),
        ),
        service_level: v.optional(
          v.pipe(
            v.optional(v.picklist(['basic', 'premium']), 'premium'),
            v.description(
              'This parameter impacts speech quality, language options and payload types. When using `basic`, only the `en-US` language and payload type `text` are allowed.',
            ),
            v.metadata({ examples: ['premium'] }),
          ),
        ),
        terminating_digit: v.optional(
          v.pipe(
            v.optional(v.string(), '#'),
            v.description(
              'The digit used to terminate input if fewer than `maximum_digits` digits have been gathered.',
            ),
            v.metadata({ examples: ['#'] }),
          ),
        ),
        timeout_millis: v.optional(
          v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              60000,
            ),
            v.description(
              'The number of milliseconds to wait for a DTMF response after speak ends before a replaying the sound file.',
            ),
            v.metadata({ examples: [60000] }),
          ),
        ),
        valid_digits: v.optional(
          v.pipe(
            v.optional(v.string(), '0123456789#*'),
            v.description('A list of all digits accepted as valid.'),
            v.metadata({ examples: ['123'] }),
          ),
        ),
        voice: v.pipe(
          v.picklist(['male', 'female']),
          v.description('The gender of the voice used to speak back the text.'),
          v.metadata({ examples: ['female'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema }))),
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
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema }))),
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
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema }))),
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
      v.object({
        call_control_id: v.string(),
        audio_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of a file to be played back on the call. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
            ),
            v.metadata({ examples: ['http://example.com/message.wav'] }),
          ),
        ),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        loop: v.optional(LoopcountSchema),
        media_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The media_name of a file to be played back on the call. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
        ),
        overlay: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'When enabled, audio will be mixed on top of any other audio that is actively being played back. Note that `overlay: true` will only work if there is another audio file already being played on the call.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        stop: v.optional(
          v.pipe(
            v.optional(v.string(), 'all'),
            v.description(
              'When specified, it stops the current audio being played.  Specify `current` to stop the current audio being played, and to play the next file in the queue. Specify `all` to stop the current audio file being played and to also clear all audio files from the queue.',
            ),
            v.metadata({ examples: ['current'] }),
          ),
        ),
        target_legs: v.optional(
          v.pipe(
            v.optional(v.string(), 'self'),
            v.description(
              'Specifies the leg or legs on which audio will be played. If supplied, the value must be either `self`, `opposite` or `both`.',
            ),
            v.metadata({ examples: ['self'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema }))),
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
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        stop: v.optional(
          v.pipe(
            v.optional(v.string(), 'all'),
            v.description(
              'Use `current` to stop only the current audio or `all` to stop all audios in the queue.',
            ),
            v.metadata({ examples: ['current'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema }))),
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
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema }))),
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
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema }))),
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
      v.object({
        call_control_id: v.string(),
        channels: v.pipe(
          v.picklist(['single', 'dual']),
          v.description(
            'When `dual`, final audio file will be stereo recorded with the first leg on channel A, and the rest on channel B.',
          ),
          v.metadata({ examples: ['single'] }),
        ),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        format: v.pipe(
          v.picklist(['wav', 'mp3']),
          v.description(
            'The audio file format used when storing the call recording. Can be either `mp3` or `wav`.',
          ),
          v.metadata({ examples: ['mp3'] }),
        ),
        max_length: v.optional(
          v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              0,
            ),
            v.description(
              'Defines the maximum length for the recording in seconds. Minimum value is 0. Maximum value is 14400. Default is 0 (infinite)',
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        play_beep: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If enabled, a beep sound will be played at the start of a recording.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema }))),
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
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema }))),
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
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        custom_headers: v.optional(
          v.pipe(
            v.array(CustomSipHeaderSchema),
            v.description('Custom headers to be added to the SIP INVITE.'),
            v.metadata({
              examples: [
                [
                  { name: 'head_1', value: 'val_1' },
                  { name: 'head_2', value: 'val_2' },
                ],
              ],
            }),
          ),
        ),
        sip_address: v.pipe(
          v.string(),
          v.description('The SIP URI to which the call will be referred to.'),
          v.metadata({ examples: ['sip:username@sip.non-telnyx-address.com'] }),
        ),
        sip_auth_password: v.optional(
          v.pipe(v.string(), v.description('SIP Authentication password used for SIP challenges.')),
        ),
        sip_auth_username: v.optional(
          v.pipe(v.string(), v.description('SIP Authentication username used for SIP challenges.')),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema }))),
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
      v.object({
        call_control_id: v.string(),
        cause: v.pipe(
          v.picklist(['CALL_REJECTED', 'USER_BUSY']),
          v.description('Cause for call rejection.'),
          v.metadata({ examples: ['USER_BUSY'] }),
        ),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema }))),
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
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        digits: v.pipe(
          v.string(),
          v.description(
            'DTMF digits to send. Valid digits are 0-9, A-D, *, and #. Pauses can be added using w (0.5s) and W (1s).',
          ),
          v.metadata({ examples: ['1www2WABCDw9'] }),
        ),
        duration_millis: v.optional(
          v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              250,
            ),
            v.description(
              'Specifies for how many milliseconds each digit will be played in the audio stream. Ranges from 100 to 500ms',
            ),
            v.metadata({ examples: [500] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema }))),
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
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        language: v.pipe(
          v.picklist([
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
          ]),
          v.description('The language you want spoken.'),
          v.metadata({ examples: ['en-US'] }),
        ),
        payload: v.pipe(
          v.string(),
          v.description(
            'The text or SSML to be converted into speech. There is a 5,000 character limit.',
          ),
          v.metadata({ examples: ['Say this on the call'] }),
        ),
        payload_type: v.optional(
          v.pipe(
            v.optional(v.picklist(['text', 'ssml']), 'text'),
            v.description(
              'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
            ),
            v.metadata({ examples: ['ssml'] }),
          ),
        ),
        service_level: v.optional(
          v.pipe(
            v.optional(v.picklist(['basic', 'premium']), 'premium'),
            v.description(
              'This parameter impacts speech quality, language options and payload types. When using `basic`, only the `en-US` language and payload type `text` are allowed.',
            ),
            v.metadata({ examples: ['premium'] }),
          ),
        ),
        stop: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When specified, it stops the current audio being played.  Specify `current` to stop the current audio being played, and to play the next file in the queue. Specify `all` to stop the current audio file being played and to also clear all audio files from the queue.',
            ),
            v.metadata({ examples: ['current'] }),
          ),
        ),
        voice: v.pipe(
          v.picklist(['male', 'female']),
          v.description('The gender of the voice used to speak back the text.'),
          v.metadata({ examples: ['female'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema }))),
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
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.optional(v.picklist(['de', 'en', 'es', 'fr', 'it', 'pl']), 'en'),
            v.description('Language to use for speech recognition'),
            v.metadata({ examples: ['en'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema }))),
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
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema }))),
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
      v.object({
        call_control_id: v.string(),
        answering_machine_detection: v.optional(
          v.pipe(
            v.optional(
              v.picklist(['detect', 'detect_beep', 'detect_words', 'greeting_end', 'disabled']),
              'disabled',
            ),
            v.description(
              "Enables Answering Machine Detection. When a call is answered, Telnyx runs real-time detection to determine if it was picked up by a human or a machine and sends an `call.machine.detection.ended` webhook with the analysis result. If 'greeting_end' or 'detect_words' is used and a 'machine' is detected, you will receive another 'call.machine.greeting.ended' webhook when the answering machine greeting ends with a beep or silence. If `detect_beep` is used, you will only receive 'call.machine.greeting.ended' if a beep is detected.",
            ),
          ),
        ),
        answering_machine_detection_config: v.optional(
          v.pipe(
            v.object({
              after_greeting_silence_millis: v.pipe(
                v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  800,
                ),
                v.description(
                  'Silence duration threshold after a greeting message or voice for it be considered human.',
                ),
                v.metadata({ examples: [1000] }),
              ),
              between_words_silence_millis: v.pipe(
                v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  50,
                ),
                v.description('Maximum threshold for silence between words.'),
                v.metadata({ examples: [100] }),
              ),
              greeting_duration_millis: v.pipe(
                v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  3500,
                ),
                v.description(
                  'Maximum threshold of a human greeting. If greeting longer than this value, considered machine.',
                ),
                v.metadata({ examples: [1500] }),
              ),
              greeting_silence_duration_millis: v.pipe(
                v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  1500,
                ),
                v.description(
                  'If machine already detected, maximum threshold for silence between words. If exceeded, the greeting is considered ended.',
                ),
                v.metadata({ examples: [2000] }),
              ),
              greeting_total_analysis_time_millis: v.pipe(
                v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  5000,
                ),
                v.description(
                  'If machine already detected, maximum timeout threshold to determine the end of the machine greeting.',
                ),
                v.metadata({ examples: [7500] }),
              ),
              initial_silence_millis: v.pipe(
                v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  3500,
                ),
                v.description(
                  'If initial silence duration is greater than this value, consider it a machine.',
                ),
                v.metadata({ examples: [1800] }),
              ),
              maximum_number_of_words: v.pipe(
                v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  5,
                ),
                v.description(
                  'If number of detected words is greater than this value, consder it a machine.',
                ),
                v.metadata({ examples: [3] }),
              ),
              maximum_word_length_millis: v.pipe(
                v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  3500,
                ),
                v.description(
                  'If a single word lasts longer than this threshold, consider it a machine.',
                ),
                v.metadata({ examples: [2000] }),
              ),
              silence_threshold: v.pipe(
                v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  256,
                ),
                v.description('Minimum noise threshold for any analysis.'),
                v.metadata({ examples: [512] }),
              ),
              total_analysis_time_millis: v.pipe(
                v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  3500,
                ),
                v.description('Maximum timeout threshold for overall detection.'),
                v.metadata({ examples: [5000] }),
              ),
            }),
            v.description(
              "Optional configuration parameters to modify 'answering_machine_detection' performance.",
            ),
          ),
        ),
        audio_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of a file to be played back when the transfer destination answers before bridging the call. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
            ),
            v.metadata({ examples: ['http://example.com/message.wav'] }),
          ),
        ),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        custom_headers: v.optional(
          v.pipe(
            v.array(CustomSipHeaderSchema),
            v.description('Custom headers to be added to the SIP INVITE.'),
            v.metadata({
              examples: [
                [
                  { name: 'head_1', value: 'val_1' },
                  { name: 'head_2', value: 'val_2' },
                ],
              ],
            }),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The `from` number to be used as the caller id presented to the destination (`to` number). The number should be in +E164 format. This attribute will default to the `from` number of the original call if omitted.',
            ),
            v.metadata({ examples: ['+18005550101'] }),
          ),
        ),
        from_display_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The `from_display_name` string to be used as the caller id name (SIP From Display Name) presented to the destination (`to` number). The string should have a maximum of 128 characters, containing only letters, numbers, spaces, and -_~!.+ special characters. If ommited, the display name will be the same as the number in the `from` field.',
            ),
            v.metadata({ examples: ['Company Name'] }),
          ),
        ),
        media_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The media_name of a file to be played back when the transfer destination answers before bridging the call. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
        ),
        sip_auth_password: v.optional(
          v.pipe(
            v.string(),
            v.description('SIP Authentication password used for SIP challenges.'),
            v.metadata({ examples: ['password'] }),
          ),
        ),
        sip_auth_username: v.optional(
          v.pipe(
            v.string(),
            v.description('SIP Authentication username used for SIP challenges.'),
            v.metadata({ examples: ['username'] }),
          ),
        ),
        target_leg_client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook for the new leg. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        time_limit_secs: v.optional(
          v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              14400,
            ),
            v.description(
              'Sets the maximum duration of a Call Control Leg in seconds. If the time limit is reached, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `time_limit` will be sent. For example, by setting a time limit of 120 seconds, a Call Leg will be automatically terminated two minutes after being answered. The default time limit is 14400 seconds or 4 hours and this is also the maximum allowed call length.',
            ),
            v.metadata({ examples: [600] }),
          ),
        ),
        timeout_secs: v.optional(
          v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              30,
            ),
            v.description(
              'The number of seconds that Telnyx will wait for the call to be answered by the destination to which it is being transferred. If the timeout is reached before an answer is received, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `timeout` will be sent. Minimum value is 5 seconds. Maximum value is 120 seconds.',
            ),
            v.metadata({ examples: [60] }),
          ),
        ),
        to: v.pipe(
          v.string(),
          v.description('The DID or SIP URI to dial out and bridge to the given call.'),
          v.metadata({ examples: ['+18005550100 or sip:username@sip.telnyx.com'] }),
        ),
        webhook_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
            ),
            v.metadata({ examples: ['https://www.example.com/server-b/'] }),
          ),
        ),
        webhook_url_method: v.optional(
          v.pipe(
            v.optional(v.picklist(['POST', 'GET']), 'POST'),
            v.description('HTTP request type used for `webhook_url`.'),
            v.metadata({ examples: ['GET'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema }))),
  getComments: oc
    .route({
      method: 'GET',
      path: '/comments',
      tags: ['Number Orders'],
      summary: 'Retrieve all comments',
      successDescription: 'An array of Comment Responses',
    })
    .input(
      v.object({
        'filter[comment_record_type]': v.pipe(
          v.string(),
          v.metadata({ examples: ['sub_number_order'] }),
        ),
        'filter[comment_record_id]': v.pipe(
          v.string(),
          v.metadata({ examples: ['8ffb3622-7c6b-4ccc-b65f-7a3dc0099576'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(CommentSchema), meta: PaginationMetaSchema }))),
  postComments: oc
    .route({
      method: 'POST',
      path: '/comments',
      tags: ['Number Orders'],
      summary: 'Create a comment',
      successDescription: 'A Comment Response',
    })
    .input(CommentSchema)
    .output(v.partial(v.object({ data: v.intersect([CommentSchema, v.object({})]) }))),
  getCommentsId: oc
    .route({
      method: 'GET',
      path: '/comments/{id}',
      tags: ['Number Orders'],
      summary: 'Retrieve a comment',
      successDescription: 'A Comment Response',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: v.intersect([CommentSchema, v.object({})]) }))),
  patchCommentsIdRead: oc
    .route({
      method: 'PATCH',
      path: '/comments/{id}/read',
      tags: ['Number Orders'],
      summary: 'Mark a comment as read',
      successDescription: 'A Comment Response',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: v.intersect([ReadCommentSchema, v.object({})]) }))),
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
      v.object({
        'filter[name]': v.optional(v.string()),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ConferenceSchema), meta: PaginationMetaSchema }))),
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
    .output(v.partial(v.object({ data: ConferenceSchema }))),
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
      v.object({
        conference_id: v.string(),
        'filter[muted]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'filter[on_hold]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'filter[whispering]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ParticipantSchema), meta: PaginationMetaSchema }))),
  getConferencesId: oc
    .route({
      method: 'GET',
      path: '/conferences/{id}',
      tags: ['Conference Commands'],
      summary: 'Retrieve a conference',
      description: 'Retrieve an existing conference',
      successDescription: 'Successful response with details about a conference.',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: ConferenceSchema }))),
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
      v.object({
        id: v.string(),
        call_control_id: v.pipe(
          v.string(),
          v.description('Unique identifier and token for controlling the call'),
          v.metadata({
            examples: [
              'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
            ],
          }),
        ),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        from: v.pipe(
          v.string(),
          v.description(
            'The `from` number to be used as the caller id presented to the destination (`to` number).',
          ),
          v.metadata({ examples: ['+18005550101'] }),
        ),
        hold: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether the participant should be put on hold immediately after joining the conference.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        hold_audio_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of a file to be played to the participant when they are put on hold after joining the conference. If media_name is also supplied, this is currently ignored. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
            ),
            v.metadata({ examples: ['http://example.com/message.wav'] }),
          ),
        ),
        hold_media_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The media_name of a file to be played to the participant when they are put on hold after joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
        ),
        mute: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether the participant should be muted immediately after joining the conference.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        start_conference_on_enter: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether the conference should be started after the participant joins the conference.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        supervisor_role: v.optional(
          v.pipe(
            v.picklist(['barge', 'monitor', 'none', 'whisper']),
            v.description(
              'Sets the joining participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
            ),
            v.metadata({ examples: ['whisper'] }),
          ),
        ),
        to: v.pipe(
          v.string(),
          v.description('The DID or SIP URI to dial out and bridge to the given call.'),
          v.metadata({ examples: ['+18005550100 or sip:username@sip.telnyx.com'] }),
        ),
        whisper_call_control_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of unique call_control_ids the joining supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
            ),
            v.metadata({
              examples: [
                [
                  'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
                  'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
                ],
              ],
            }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema }))),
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
      v.object({
        id: v.string(),
        audio_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of a file to be played to the participants when they are put on hold. media_name and audio_url cannot be used together in one request.',
            ),
            v.metadata({ examples: ['http://example.com/message.wav'] }),
          ),
        ),
        call_control_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of unique identifiers and tokens for controlling the call. When empty all participants will be placed on hold.',
            ),
          ),
        ),
        media_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The media_name of a file to be played to the participants when they are put on hold. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema }))),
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
      v.object({
        id: v.string(),
        beep_enabled: v.optional(
          v.pipe(
            v.picklist(['always', 'never', 'on_enter', 'on_exit']),
            v.description(
              'Whether a beep sound should be played when the participant joins and/or leaves the conference. Can be used to override the conference-level setting.',
            ),
            v.metadata({ examples: ['on_exit'] }),
          ),
        ),
        call_control_id: v.pipe(
          v.string(),
          v.description('Unique identifier and token for controlling the call'),
          v.metadata({
            examples: [
              'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
            ],
          }),
        ),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        end_conference_on_exit: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the conference should end and all remaining participants be hung up after the participant leaves the conference. Defaults to "false".',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        hold: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the participant should be put on hold immediately after joining the conference. Defaults to "false".',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        hold_audio_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of a file to be played to the participant when they are put on hold after joining the conference. hold_media_name and hold_audio_url cannot be used together in one request. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
            ),
            v.metadata({ examples: ['http://example.com/message.wav'] }),
          ),
        ),
        hold_media_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The media_name of a file to be played to the participant when they are put on hold after joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
        ),
        mute: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the participant should be muted immediately after joining the conference. Defaults to "false".',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        soft_end_conference_on_exit: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the conference should end after the participant leaves the conference. NOTE this doesn\'t hang up the other participants. Defaults to "false".',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        start_conference_on_enter: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the conference should be started after the participant joins the conference. Defaults to "false".',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        supervisor_role: v.optional(
          v.pipe(
            v.picklist(['barge', 'monitor', 'none', 'whisper']),
            v.description(
              'Sets the joining participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
            ),
            v.metadata({ examples: ['whisper'] }),
          ),
        ),
        whisper_call_control_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of unique call_control_ids the joining supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
            ),
            v.metadata({
              examples: [
                [
                  'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
                  'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
                ],
              ],
            }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema }))),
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
      v.object({
        id: v.string(),
        beep_enabled: v.optional(
          v.pipe(
            v.picklist(['always', 'never', 'on_enter', 'on_exit']),
            v.description(
              'Whether a beep sound should be played when the participant leaves the conference. Can be used to override the conference-level setting.',
            ),
            v.metadata({ examples: ['on_exit'] }),
          ),
        ),
        call_control_id: v.pipe(
          v.string(),
          v.description('Unique identifier and token for controlling the call'),
          v.metadata({ examples: ['f91269aa-61d1-417f-97b3-10e020e8bc47'] }),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema }))),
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
      v.object({
        id: v.string(),
        call_control_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of unique identifiers and tokens for controlling the call. When empty all participants will be muted.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema }))),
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
      v.object({
        id: v.string(),
        audio_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of a file to be played back in the conference. media_name and audio_url cannot be used together in one request.',
            ),
            v.metadata({ examples: ['http://example.com/message.wav'] }),
          ),
        ),
        call_control_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of call control ids identifying participants the audio file should be played to. If not given, the audio file will be played to the entire conference.',
            ),
          ),
        ),
        loop: v.optional(LoopcountSchema),
        media_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The media_name of a file to be played back in the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema }))),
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
      v.object({
        id: v.string(),
        channels: v.pipe(
          v.picklist(['single', 'dual']),
          v.description(
            'When `dual`, final audio file will be stereo recorded with the first leg on channel A, and the rest on channel B.',
          ),
          v.metadata({ examples: ['single'] }),
        ),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        format: v.pipe(
          v.picklist(['wav', 'mp3']),
          v.description(
            'The audio file format used when storing the call recording. Can be either `mp3` or `wav`.',
          ),
          v.metadata({ examples: ['mp3'] }),
        ),
        max_length: v.optional(
          v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              0,
            ),
            v.description(
              'Defines the maximum length for the recording in seconds. Minimum value is 0. Maximum value is 14400. Default is 0 (infinite)',
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        play_beep: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If enabled, a beep sound will be played at the start of a recording.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema }))),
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
      v.object({
        id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema }))),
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
      v.object({
        id: v.string(),
        call_control_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Call Control IDs of participants who will hear the spoken text. When empty all participants will hear the spoken text.',
            ),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        language: v.pipe(
          v.picklist([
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
          ]),
          v.description('The language used to speak the text.'),
          v.metadata({ examples: ['en-US'] }),
        ),
        payload: v.pipe(
          v.string(),
          v.description(
            'The text or SSML to be converted into speech. There is a 5,000 character limit.',
          ),
          v.metadata({ examples: ['Say this to participants'] }),
        ),
        payload_type: v.optional(
          v.pipe(
            v.optional(v.picklist(['text', 'ssml']), 'text'),
            v.description(
              'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
            ),
            v.metadata({ examples: ['ssml'] }),
          ),
        ),
        voice: v.pipe(
          v.picklist(['male', 'female']),
          v.description('The gender of the voice used to speak the text.'),
          v.metadata({ examples: ['female'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema }))),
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
      v.object({
        id: v.string(),
        call_control_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of call control ids identifying participants the audio file should stop be played to. If not given, the audio will be stoped to the entire conference.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema }))),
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
      v.object({
        id: v.string(),
        call_control_ids: v.pipe(
          v.array(v.string()),
          v.description(
            'List of unique identifiers and tokens for controlling the call. Enter each call control ID to be unheld.',
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema }))),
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
      v.object({
        id: v.string(),
        call_control_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of unique identifiers and tokens for controlling the call. Enter each call control ID to be unmuted. When empty all participants will be unmuted.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema }))),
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
      v.object({
        id: v.string(),
        call_control_id: v.pipe(
          v.string(),
          v.description('Unique identifier and token for controlling the call'),
          v.metadata({
            examples: [
              'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
            ],
          }),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        supervisor_role: v.pipe(
          v.picklist(['barge', 'monitor', 'none', 'whisper']),
          v.description(
            'Sets the participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
          ),
          v.metadata({ examples: ['whisper'] }),
        ),
        whisper_call_control_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of unique call_control_ids the supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
            ),
            v.metadata({
              examples: [
                [
                  'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
                  'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
                ],
              ],
            }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema }))),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[connection_name][contains]': v.optional(v.string()),
        'filter[outbound_voice_profile_id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        ),
        sort: v.optional(
          v.pipe(
            v.optional(v.picklist(['created_at', 'connection_name', 'active']), 'created_at'),
            v.metadata({ examples: ['connection_name'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ConnectionSchema), meta: PaginationMetaSchema }))),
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
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: ConnectionSchema }))),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[connection_name][contains]': v.optional(v.string()),
        'filter[outbound.outbound_voice_profile_id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        ),
        sort: v.optional(
          v.pipe(
            v.optional(v.picklist(['created_at', 'connection_name', 'active']), 'created_at'),
            v.metadata({ examples: ['connection_name'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(CredentialConnectionSchema), meta: PaginationMetaSchema }),
      ),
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
    .output(v.partial(v.object({ data: CredentialConnectionSchema }))),
  getCredentialConnectionsId: oc
    .route({
      method: 'GET',
      path: '/credential_connections/{id}',
      tags: ['Credential Connections'],
      summary: 'Retrieve a credential connection',
      description: 'Retrieves the details of an existing credential connection.',
      successDescription: 'Successful response with details about a credential connection.',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: CredentialConnectionSchema }))),
  deleteCredentialConnectionsId: oc
    .route({
      method: 'DELETE',
      path: '/credential_connections/{id}',
      tags: ['Credential Connections'],
      summary: 'Delete a credential connection',
      description: 'Deletes an existing credential connection.',
      successDescription: 'Successful response with details about a credential connection.',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: CredentialConnectionSchema }))),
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
      v.object({
        id: v.string(),
        active: v.optional(v.pipe(v.boolean(), v.description('Defaults to true'))),
        anchorsite_override: v.optional(AnchorsiteOverrideSchema),
        connection_name: v.optional(v.string()),
        default_on_hold_comfort_noise_enabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
            ),
          ),
        ),
        dtmf_type: v.optional(DtmfTypeSchema),
        encode_contact_header_enabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
            ),
          ),
        ),
        encrypted_media: v.optional(EncryptedMediaSchema),
        inbound: v.optional(CredentialInboundSchema),
        onnet_t38_passthrough_enabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
            ),
          ),
        ),
        outbound: v.optional(CredentialOutboundSchema),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The password to be used as part of the credentials. Must be 8 to 128 characters long.',
            ),
            v.metadata({ examples: ['my123secure456password789'] }),
          ),
        ),
        rtcp_settings: v.optional(ConnectionRtcpSettingsSchema),
        sip_uri_calling_preference: v.optional(
          v.pipe(
            v.optional(v.picklist(['disabled', 'unrestricted', 'internal']), 'disabled'),
            v.description(
              'This feature enables inbound SIP URI calls to your Credential Auth Connection. If enabled for all (unrestricted) then anyone who calls the SIP URI <your-username>@telnyx.com will be connected to your Connection. You can also choose to allow only calls that are originated on any Connections under your account (internal).',
            ),
          ),
        ),
        user_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user name to be used as part of the credentials. Must be 4-32 characters long and alphanumeric values only (no spaces or special characters).',
            ),
            v.metadata({ examples: ['myusername123'] }),
          ),
        ),
        webhook_api_version: v.optional(
          v.pipe(
            v.optional(v.picklist(['1', '2']), '1'),
            v.description('Determines which webhook format will be used, Telnyx API v1 or v2.'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        webhook_event_failover_url: v.optional(
          v.pipe(
            v.optional(v.nullable(v.pipe(v.string(), v.url())), ''),
            v.description(
              "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
            ),
            v.metadata({ examples: ['https://failover.example.com'] }),
          ),
        ),
        webhook_event_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
            ),
            v.metadata({ examples: ['https://example.com'] }),
          ),
        ),
        webhook_timeout_secs: v.optional(
          v.pipe(
            v.optional(
              v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30))),
              null,
            ),
            v.description('Specifies how many seconds to wait before timing out a webhook.'),
            v.metadata({ examples: [25] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CredentialConnectionSchema }))),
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
      v.object({
        'filter[record_type]': v.string(),
        'filter[date_range]': v.optional(v.string()),
        filter: v.optional(v.any()),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(50),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[document_id]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
          ),
        ),
        'filter[linked_record_type]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['porting_order'] })),
        ),
        'filter[linked_resource_id]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(DocServiceDocumentLinkSchema), meta: PaginationMetaSchema }),
      ),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(DocServiceDocumentSchema), meta: PaginationMetaSchema })),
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
    .output(v.partial(v.object({ data: DocServiceDocumentSchema }))),
  getDocumentsId: oc
    .route({
      method: 'GET',
      path: '/documents/{id}',
      tags: ['Documents'],
      summary: 'Retrieve a document',
      description: 'Retrieve a document.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: DocServiceDocumentSchema }))),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: DocServiceDocumentSchema }))),
  patchDocumentsId: oc
    .route({
      method: 'PATCH',
      path: '/documents/{id}',
      tags: ['Documents'],
      summary: 'Update a document',
      description: 'Update a document.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: DocServiceDocumentSchema }))),
  getDocumentsIdDownload: oc
    .route({
      method: 'GET',
      path: '/documents/{id}/download',
      tags: ['Documents'],
      summary: 'Download a document',
      description: 'Download a document.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[application_name][contains]': v.optional(v.optional(v.string(), 'null')),
        'filter[outbound_voice_profile_id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        ),
        sort: v.optional(
          v.pipe(
            v.optional(v.picklist(['created_at', 'connection_name', 'active']), 'created_at'),
            v.metadata({ examples: ['connection_name'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(FaxApplicationSchema), meta: PaginationMetaSchema })),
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
    .output(v.partial(v.object({ data: FaxApplicationSchema }))),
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
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
    .output(v.partial(v.object({ data: FaxApplicationSchema }))),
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
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
    .output(v.partial(v.object({ data: FaxApplicationSchema }))),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        active: v.optional(ConnectionActiveSchema),
        anchorsite_override: v.optional(AnchorsiteOverrideSchema),
        application_name: ApplicationNameSchema,
        inbound: v.optional(
          v.object({
            channel_limit: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'When set, this will limit the number of concurrent inbound calls to phone numbers associated with this connection.',
                ),
                v.metadata({ examples: [10] }),
              ),
            ),
            sip_subdomain: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
                ),
                v.metadata({ examples: ['example'] }),
              ),
            ),
            sip_subdomain_receive_settings: v.pipe(
              v.optional(v.picklist(['only_my_connections', 'from_anyone']), 'from_anyone'),
              v.description(
                'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
              ),
              v.metadata({ examples: ['only_my_connections'] }),
            ),
          }),
        ),
        outbound: v.optional(
          v.partial(
            v.object({
              channel_limit: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'When set, this will limit the number of concurrent outbound calls to phone numbers associated with this connection.',
                ),
                v.metadata({ examples: [10] }),
              ),
              outbound_voice_profile_id: OutboundVoiceProfileIdSchema,
            }),
          ),
        ),
        webhook_event_failover_url: v.optional(WebhookEventFailoverUrlSchema),
        webhook_event_url: WebhookEventUrlSchema,
        webhook_timeout_secs: v.optional(WebhookTimeoutSecsSchema),
      }),
    )
    .output(v.partial(v.object({ data: FaxApplicationSchema }))),
  getFaxes: oc
    .route({
      method: 'GET',
      path: '/faxes',
      tags: ['Programmable Fax Commands'],
      summary: 'View a list of faxes',
      successDescription: 'List faxes response',
    })
    .input(
      v.object({
        'filter[created_at][gte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-02-02T22:25:27.521992Z'] }),
          ),
        ),
        'filter[created_at][gt]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-02-02T22:25:27.521992Z'] }),
          ),
        ),
        'filter[created_at][lte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-02-02T22:25:27.521992Z'] }),
          ),
        ),
        'filter[created_at][lt]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-02-02T22:25:27.521992Z'] }),
          ),
        ),
        'filter[direction][eq]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['inbound'] })),
        ),
        'filter[from][eq]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['+13127367276'] })),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        'page[number]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(FaxSchema),
          meta: v.pipe(
            v.object({}),
            v.metadata({
              examples: [{ page_number: 2, page_size: 1, total_pages: 3, total_results: 3 }],
            }),
          ),
        }),
      ),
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
    .output(v.partial(v.object({ data: FaxSchema }))),
  getFaxesId: oc
    .route({
      method: 'GET',
      path: '/faxes/{id}',
      tags: ['Programmable Fax Commands'],
      summary: 'View a fax',
      successDescription: 'Get fax response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: FaxSchema }))),
  deleteFaxesId: oc
    .route({
      method: 'DELETE',
      path: '/faxes/{id}',
      tags: ['Programmable Fax Commands'],
      summary: 'Delete a fax',
      successStatus: 204,
      successDescription: 'The resource was deleted successfully.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postFaxesIdActionsRefresh: oc
    .route({
      method: 'POST',
      path: '/faxes/{id}/actions/refresh',
      tags: ['Programmable Fax Commands'],
      summary: 'Refresh a fax',
      description: "Refreshes the inbound fax's media_url when it has expired",
      successDescription: 'Refresh fax response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(v.object({ result: v.pipe(v.string(), v.metadata({ examples: ['ok'] })) })),
        v.metadata({ examples: [{ data: { result: 'ok' } }] }),
      ),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[connection_name][contains]': v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.optional(v.picklist(['created_at', 'connection_name', 'active']), 'created_at'),
            v.metadata({ examples: ['connection_name'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(FqdnConnectionSchema), meta: PaginationMetaSchema })),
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
    .output(v.partial(v.object({ data: FqdnConnectionSchema }))),
  getFqdnConnectionsId: oc
    .route({
      method: 'GET',
      path: '/fqdn_connections/{id}',
      tags: ['FQDN Connections'],
      summary: 'Retrieve an FQDN connection',
      description: 'Retrieves the details of an existing FQDN connection.',
      successDescription: 'Successful response with details about an FQDN connection.',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: FqdnConnectionSchema }))),
  deleteFqdnConnectionsId: oc
    .route({
      method: 'DELETE',
      path: '/fqdn_connections/{id}',
      tags: ['FQDN Connections'],
      summary: 'Delete an FQDN connection',
      description: 'Deletes an FQDN connection.',
      successDescription: 'Successful response with details about an FQDN connection.',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: FqdnConnectionSchema }))),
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
      v.object({
        id: v.string(),
        active: v.optional(v.pipe(v.boolean(), v.description('Defaults to true'))),
        anchorsite_override: v.optional(AnchorsiteOverrideSchema),
        connection_name: v.optional(v.string()),
        default_on_hold_comfort_noise_enabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
            ),
          ),
        ),
        dtmf_type: v.optional(DtmfTypeSchema),
        encode_contact_header_enabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
            ),
          ),
        ),
        encrypted_media: v.optional(EncryptedMediaSchema),
        inbound: v.optional(InboundFqdnSchema),
        onnet_t38_passthrough_enabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "Enable on-net T38 if you prefer that the sender and receiver negotiate T38 directly when both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call according to each leg's settings.",
            ),
          ),
        ),
        rtcp_settings: v.optional(ConnectionRtcpSettingsSchema),
        transport_protocol: v.optional(FqdnConnectionTransportProtocolSchema),
        webhook_api_version: v.optional(
          v.pipe(
            v.optional(v.picklist(['1', '2']), '1'),
            v.description('Determines which webhook format will be used, Telnyx API v1 or v2.'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        webhook_event_failover_url: v.optional(
          v.pipe(
            v.optional(v.nullable(v.pipe(v.string(), v.url())), ''),
            v.description(
              "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
            ),
            v.metadata({ examples: ['https://failover.example.com'] }),
          ),
        ),
        webhook_event_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
            ),
            v.metadata({ examples: ['https://example.com'] }),
          ),
        ),
        webhook_timeout_secs: v.optional(
          v.pipe(
            v.optional(
              v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30))),
              null,
            ),
            v.description('Specifies how many seconds to wait before timing out a webhook.'),
            v.metadata({ examples: [25] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: FqdnConnectionSchema }))),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[connection_id]': v.optional(v.string()),
        'filter[fqdn]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['example.com'] }))),
        'filter[port]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [5060] }),
          ),
        ),
        'filter[dns_record_type]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['a'] }))),
      }),
    )
    .output(v.partial(v.object({ data: v.array(FqdnSchema), meta: PaginationMetaSchema }))),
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
    .output(v.partial(v.object({ data: FqdnSchema }))),
  getFqdnsId: oc
    .route({
      method: 'GET',
      path: '/fqdns/{id}',
      tags: ['FQDNs'],
      summary: 'Retrieve an FQDN',
      description: 'Return the details regarding a specific FQDN.',
      successDescription: 'Successful response with details about an FQDN connection.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1517907029795014409'] })) }))
    .output(v.partial(v.object({ data: FqdnSchema }))),
  deleteFqdnsId: oc
    .route({
      method: 'DELETE',
      path: '/fqdns/{id}',
      tags: ['FQDNs'],
      summary: 'Delete an FQDN',
      description: 'Delete an FQDN.',
      successDescription: 'Successful response with details about an FQDN connection.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1517907029795014409'] })) }))
    .output(v.partial(v.object({ data: FqdnSchema }))),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['1517907029795014409'] })),
        connection_id: v.optional(
          v.pipe(
            v.string(),
            v.description('ID of the FQDN connection to which this IP should be attached.'),
          ),
        ),
        dns_record_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The DNS record type for the FQDN. For cases where a port is not set, the DNS record type must be 'srv'. For cases where a port is set, the DNS record type must be 'a'. If the DNS record type is 'a' and a port is not specified, 5060 will be used.",
            ),
            v.metadata({ examples: ['a'] }),
          ),
        ),
        fqdn: v.optional(
          v.pipe(
            v.string(),
            v.description('FQDN represented by this resource.'),
            v.metadata({ examples: ['example.com'] }),
          ),
        ),
        port: v.optional(
          v.pipe(
            v.optional(v.nullable(v.pipe(v.number(), v.integer())), 5060),
            v.description('Port to use when connecting to this FQDN.'),
            v.metadata({ examples: [5060] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: FqdnSchema }))),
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
      v.object({
        'filter[npa]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Filter by npa'),
          ),
        ),
        'filter[nxx]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Filter by nxx'),
          ),
        ),
        'filter[administrative_area]': v.optional(
          v.pipe(v.string(), v.description('Filter by administrative area')),
        ),
        'filter[number_type]': v.optional(
          v.pipe(v.picklist(['did', 'toll-free']), v.description('Filter by number type')),
        ),
        'filter[phone_number_type]': v.optional(
          v.pipe(
            v.picklist(['local', 'toll_free', 'national', 'mobile', 'landline', 'shared_cost']),
            v.description('Filter by phone number type'),
          ),
        ),
        'filter[country_code]': v.optional(
          v.pipe(
            v.picklist(['US', 'CA', 'GB']),
            v.description('Filter by country. Defaults to US'),
          ),
        ),
        'filter[count]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Include count in the result'),
          ),
        ),
        'filter[groupBy]': v.pipe(
          v.picklist(['rate_center', 'locality', 'npa', 'national_destination_code', 'nxx']),
          v.description('Filter to group results'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(InventoryCoverageSchema), meta: InventoryCoverageMetadataSchema }),
      ),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[connection_name][contains]': v.optional(v.string()),
        'filter[outbound.outbound_voice_profile_id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        ),
        sort: v.optional(
          v.pipe(
            v.optional(v.picklist(['created_at', 'connection_name', 'active']), 'created_at'),
            v.metadata({ examples: ['connection_name'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(IpConnectionSchema), meta: PaginationMetaSchema }))),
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
    .output(v.partial(v.object({ data: IpConnectionSchema }))),
  getIpConnectionsId: oc
    .route({
      method: 'GET',
      path: '/ip_connections/{id}',
      tags: ['IP Connections'],
      summary: 'Retrieve an Ip connection',
      description: 'Retrieves the details of an existing ip connection.',
      successDescription: 'Successful response with details about an IP connection.',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: IpConnectionSchema }))),
  deleteIpConnectionsId: oc
    .route({
      method: 'DELETE',
      path: '/ip_connections/{id}',
      tags: ['IP Connections'],
      summary: 'Delete an Ip connection',
      description: 'Deletes an existing IP connection.',
      successDescription: 'Successful response with details about an IP connection.',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: IpConnectionSchema }))),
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
      v.object({
        id: v.string(),
        active: v.optional(v.pipe(v.boolean(), v.description('Defaults to true'))),
        anchorsite_override: v.optional(AnchorsiteOverrideSchema),
        connection_name: v.optional(v.string()),
        default_on_hold_comfort_noise_enabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
            ),
          ),
        ),
        dtmf_type: v.optional(DtmfTypeSchema),
        encode_contact_header_enabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
            ),
          ),
        ),
        encrypted_media: v.optional(EncryptedMediaSchema),
        inbound: v.optional(InboundIpSchema),
        onnet_t38_passthrough_enabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
            ),
          ),
        ),
        outbound: v.optional(OutboundIpSchema),
        rtcp_settings: v.optional(ConnectionRtcpSettingsSchema),
        transport_protocol: v.optional(
          v.pipe(
            v.optional(v.picklist(['UDP', 'TCP', 'TLS']), 'UDP'),
            v.description(
              'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
            ),
          ),
        ),
        webhook_api_version: v.optional(
          v.pipe(
            v.optional(v.picklist(['1', '2']), '1'),
            v.description('Determines which webhook format will be used, Telnyx API v1 or v2.'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        webhook_event_failover_url: v.optional(
          v.pipe(
            v.optional(v.nullable(v.pipe(v.string(), v.url())), ''),
            v.description(
              "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
            ),
            v.metadata({ examples: ['https://failover.example.com'] }),
          ),
        ),
        webhook_event_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
            ),
            v.metadata({ examples: ['https://example.com'] }),
          ),
        ),
        webhook_timeout_secs: v.optional(
          v.pipe(
            v.optional(
              v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30))),
              null,
            ),
            v.description('Specifies how many seconds to wait before timing out a webhook.'),
            v.metadata({ examples: [25] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: IpConnectionSchema }))),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[connection_id]': v.optional(v.string()),
        'filter[ip_address]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['192.168.0.0'] })),
        ),
        'filter[port]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [5060] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(IpSchema) }))),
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
    .output(v.partial(v.object({ data: IpSchema }))),
  getIpsId: oc
    .route({
      method: 'GET',
      path: '/ips/{id}',
      tags: ['IPs'],
      summary: 'Retrieve an Ip',
      description: 'Return the details regarding a specific IP.',
      successDescription: 'Successful response with details about an IP.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: IpSchema }))),
  deleteIpsId: oc
    .route({
      method: 'DELETE',
      path: '/ips/{id}',
      tags: ['IPs'],
      summary: 'Delete an Ip',
      description: 'Delete an IP.',
      successDescription: 'Successful response with details about an IP.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: IpSchema }))),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
        connection_id: v.optional(
          v.pipe(
            v.string(),
            v.description('ID of the IP Connection to which this IP should be attached.'),
          ),
        ),
        ip_address: v.pipe(
          v.string(),
          v.description('IP adddress represented by this resource.'),
          v.metadata({ examples: ['192.168.0.0'] }),
        ),
        port: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 5060),
            v.description('Port to use when connecting to this IP.'),
            v.metadata({ examples: [5060] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: IpSchema }))),
  postLedgerBillingGroupReports: oc
    .route({
      method: 'POST',
      path: '/ledger_billing_group_reports',
      tags: ['Reports'],
      summary: 'Create a ledger billing group report',
      successDescription: 'Expected ledger billing group report response to a valid request',
    })
    .input(NewLedgerBillingGroupReportSchema)
    .output(v.partial(v.object({ data: LedgerBillingGroupReportSchema }))),
  getLedgerBillingGroupReportsId: oc
    .route({
      method: 'GET',
      path: '/ledger_billing_group_reports/{id}',
      tags: ['Reports'],
      summary: 'Retrieve a ledger billing group report',
      successDescription: 'Expected ledger billing group report response to a valid request',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: LedgerBillingGroupReportSchema }))),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[email][contains]': v.optional(v.optional(v.string(), 'null')),
        'filter[email][eq]': v.optional(v.optional(v.string(), 'null')),
        sort: v.optional(
          v.pipe(
            v.optional(v.picklist(['created_at', 'email']), 'created_at'),
            v.metadata({ examples: ['email'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(ManagedAccountSchema), meta: PaginationMetaSchema })),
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
    .output(v.partial(v.object({ data: ManagedAccountSchema }))),
  getManagedAccountsId: oc
    .route({
      method: 'GET',
      path: '/managed_accounts/{id}',
      tags: ['Managed Accounts'],
      summary: 'Retrieve a managed account',
      description: 'Retrieves the details of a single managed account.',
      successDescription: 'Successful response with information about a single managed account.',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: ManagedAccountSchema }))),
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
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: ManagedAccountSchema }))),
  postManagedAccountsIdActionsEnable: oc
    .route({
      method: 'POST',
      path: '/managed_accounts/{id}/actions/enable',
      tags: ['Managed Accounts'],
      summary: 'Enables a managed account',
      description: 'Enables a managed account and its sub-users to use Telnyx services.',
      successDescription: 'Successful response with information about a single managed account.',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: ManagedAccountSchema }))),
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
      v.partial(v.object({ data: v.array(MediaResourceSchema), meta: PaginationMetaSchema })),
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
    .output(v.partial(v.object({ data: MediaResourceSchema }))),
  getMediaMediaName: oc
    .route({
      method: 'GET',
      path: '/media/{media_name}',
      tags: ['Media Storage API'],
      summary: 'Retrieve stored media',
      description: 'Returns the information about a stored media file.',
      successDescription: 'A response describing a media resource',
    })
    .input(v.object({ media_name: v.string() }))
    .output(v.partial(v.object({ data: MediaResourceSchema }))),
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
      v.object({
        media_name: v.string(),
        media_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL where the media to be stored in Telnyx network is currently hosted. The maximum allowed size is 20 MB.',
            ),
            v.metadata({ examples: ['http://www.example.com/audio.mp3'] }),
          ),
        ),
        ttl_secs: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
            ),
            v.metadata({ examples: [86400] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: MediaResourceSchema }))),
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
    .input(v.object({ media_name: v.string() })),
  getMediaMediaNameDownload: oc
    .route({
      method: 'GET',
      path: '/media/{media_name}/download',
      tags: ['Media Storage API'],
      summary: 'Download stored media',
      description: 'Downloads a stored media file.',
      successDescription: 'A response describing a media resource',
    })
    .input(v.object({ media_name: v.string() })),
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
      v.object({
        start_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
        ),
        end_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Message uuid'),
            v.metadata({ examples: ['e093fbe0-5bde-11eb-ae93-0242ac130002'] }),
          ),
        ),
        direction: v.optional(DirectionSchema),
        outbound_profile_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Configured profile id. New profiles can be created and configured on Telnyx portal',
            ),
            v.metadata({ examples: ['30ef55db-c4a2-4c4a-9804-a68077973d07'] }),
          ),
        ),
        cld: v.optional(
          v.pipe(
            v.string(),
            v.description('Destination number'),
            v.metadata({ examples: ['+15551237654'] }),
          ),
        ),
        cli: v.optional(
          v.pipe(
            v.string(),
            v.description('Origination number'),
            v.metadata({ examples: ['+15551237654'] }),
          ),
        ),
        status: v.optional(MessageStatusSchema),
        message_type: v.optional(MessageTypeSchema),
        country_iso: v.optional(
          v.pipe(
            v.string(),
            v.description('Destination number ISO country code'),
            v.metadata({ examples: ['US'] }),
          ),
        ),
        error: v.optional(
          v.pipe(
            v.string(),
            v.description('Reported error code'),
            v.metadata({ examples: ['40001'] }),
          ),
        ),
        normalized_carrier: v.optional(
          v.pipe(v.string(), v.description('Carrier'), v.metadata({ examples: ['Verizon'] })),
        ),
        tag: v.optional(
          v.pipe(v.string(), v.description('Specified tag'), v.metadata({ examples: ['Tag1'] })),
        ),
        mcc: v.optional(
          v.pipe(
            v.string(),
            v.description('Mobile country code'),
            v.metadata({ examples: ['204'] }),
          ),
        ),
        mnc: v.optional(
          v.pipe(
            v.string(),
            v.description('Mobile network code'),
            v.metadata({ examples: ['01'] }),
          ),
        ),
        product: v.optional(ProductSchema),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(50),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              "Field used to order the data. If no field is specified, default value is 'created_at'",
            ),
            v.metadata({ examples: ['created_at'] }),
          ),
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
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['ee5d9b20-15db-4b86-a5d7-9c32bfa7b47e'] })),
      }),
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
    .output(v.partial(v.object({ data: OutboundMessagePayloadSchema }))),
  postMessagesLongCode: oc
    .route({
      method: 'POST',
      path: '/messages/long_code',
      tags: ['Messages'],
      summary: 'Send a long code message',
      successDescription: 'Successful response with details about a message.',
    })
    .input(CreateLongCodeMessageRequestSchema)
    .output(v.partial(v.object({ data: OutboundMessagePayloadSchema }))),
  postMessagesNumberPool: oc
    .route({
      method: 'POST',
      path: '/messages/number_pool',
      tags: ['Messages'],
      summary: 'Send a message using number pool',
      successDescription: 'Successful response with details about a message.',
    })
    .input(CreateNumberPoolMessageRequestSchema)
    .output(v.partial(v.object({ data: OutboundMessagePayloadSchema }))),
  postMessagesShortCode: oc
    .route({
      method: 'POST',
      path: '/messages/short_code',
      tags: ['Messages'],
      summary: 'Send a short code message',
      successDescription: 'Successful response with details about a message.',
    })
    .input(CreateShortCodeMessageRequestSchema)
    .output(v.partial(v.object({ data: OutboundMessagePayloadSchema }))),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: OutboundMessagePayloadSchema }))),
  getMessagingHostedNumberOrders: oc
    .route({
      method: 'GET',
      path: '/messaging_hosted_number_orders',
      tags: ['Messaging Hosted Number'],
      summary: 'List messaging hosted number orders',
      successDescription: 'Successful response with a list of messaging hosted number orders.',
    })
    .input(
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(MessagingHostedNumberOrderSchema), meta: PaginationMetaSchema }),
      ),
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
    .output(v.partial(v.object({ data: MessagingHostedNumberOrderSchema }))),
  getMessagingHostedNumberOrdersId: oc
    .route({
      method: 'GET',
      path: '/messaging_hosted_number_orders/{id}',
      tags: ['Messaging Hosted Number'],
      summary: 'Retrieve a messaging hosted number order',
      successDescription: 'Successful response with details about a messaging hosted number order.',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: MessagingHostedNumberOrderSchema }))),
  postMessagingHostedNumberOrdersIdActionsFileUpload: oc
    .route({
      method: 'POST',
      path: '/messaging_hosted_number_orders/{id}/actions/file_upload',
      tags: ['Messaging Hosted Number'],
      summary: 'Upload file required for a messaging hosted number order',
      successDescription: 'Successful response with details about a messaging hosted number order.',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: MessagingHostedNumberOrderSchema }))),
  deleteMessagingHostedNumbersId: oc
    .route({
      method: 'DELETE',
      path: '/messaging_hosted_numbers/{id}',
      tags: ['Messaging Hosted Number'],
      summary: 'Delete a messaging hosted number',
      successDescription: 'Successful response with details about a messaging hosted number.',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: HostedNumberSchema }))),
  getMessagingProfileMetrics: oc
    .route({
      method: 'GET',
      path: '/messaging_profile_metrics',
      tags: ['Messaging Profiles'],
      summary: 'List messaging profile metrics',
      successDescription: 'Successful response with a list of messaging profile metrics.',
    })
    .input(
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        time_frame: v.optional(
          v.optional(v.picklist(['1h', '3h', '24h', '3d', '7d', '30d']), '24h'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(MessagingProfileHighLevelMetricsSchema),
          meta: PaginationMetaSchema,
        }),
      ),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(MessagingProfileSchema), meta: PaginationMetaSchema })),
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
    .output(v.partial(v.object({ data: MessagingProfileSchema }))),
  getMessagingProfilesId: oc
    .route({
      method: 'GET',
      path: '/messaging_profiles/{id}',
      tags: ['Messaging Profiles'],
      summary: 'Retrieve a messaging profile',
      successDescription: 'Successful response with details about a messaging profile.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: MessagingProfileSchema }))),
  deleteMessagingProfilesId: oc
    .route({
      method: 'DELETE',
      path: '/messaging_profiles/{id}',
      tags: ['Messaging Profiles'],
      summary: 'Delete a messaging profile',
      successDescription: 'Successful response with details about a messaging profile.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: MessagingProfileSchema }))),
  patchMessagingProfilesId: oc
    .route({
      method: 'PATCH',
      path: '/messaging_profiles/{id}',
      tags: ['Messaging Profiles'],
      summary: 'Update a messaging profile',
      successDescription: 'Successful response with details about a messaging profile.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 formatted date indicating when the resource was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Specifies whether the messaging profile is enabled or not.'),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('A user friendly name for the messaging profile.')),
        ),
        number_pool_settings: v.optional(NumberPoolSettingsSchema),
        record_type: v.optional(
          v.pipe(
            v.literal('messaging_profile'),
            v.description('Identifies the type of the resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 formatted date indicating when the resource was updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        url_shortener_settings: v.optional(UrlShortenerSettingsSchema),
        v1_secret: v.optional(
          v.pipe(v.string(), v.description('Secret used to authenticate with v1 endpoints.')),
        ),
        webhook_api_version: v.optional(
          v.pipe(
            v.picklist(['1', '2', '2010-04-01']),
            v.description(
              'Determines which webhook format will be used, Telnyx API v1, v2, or a legacy 2010-04-01 format.',
            ),
          ),
        ),
        webhook_failover_url: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.url())),
            v.description(
              'The failover URL where webhooks related to this messaging profile will be sent if sending to the primary URL fails.',
            ),
          ),
        ),
        webhook_url: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.url())),
            v.description('The URL where webhooks related to this messaging profile will be sent.'),
          ),
        ),
        whitelisted_destinations: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
                  v.description('ISO 3166-1 alpha-2 country code.'),
                ),
              ),
            ),
            v.description(
              'Destinations to which the messaging profile is allowed to send. If set to `null`, all destinations will be allowed. Setting a value of `["*"]` has the equivalent effect. The elements in the list must be valid ISO 3166-1 alpha-2 country codes.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: MessagingProfileSchema }))),
  getMessagingProfilesIdMetrics: oc
    .route({
      method: 'GET',
      path: '/messaging_profiles/{id}/metrics',
      tags: ['Messaging Profiles'],
      summary: 'Retrieve messaging profile metrics',
      successDescription: "Successful response with details about a messaging profile's metrics.",
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        time_frame: v.optional(
          v.optional(v.picklist(['1h', '3h', '24h', '3d', '7d', '30d']), '24h'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: MessagingProfileDetailedMetricsSchema }))),
  getMessagingProfilesIdPhoneNumbers: oc
    .route({
      method: 'GET',
      path: '/messaging_profiles/{id}/phone_numbers',
      tags: ['Messaging Profiles'],
      summary: 'List phone numbers associated with a messaging profile',
      successDescription: 'Successful response with a list of messaging profile phone numbers.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(PhoneNumberWithMessagingSettingsSchema),
          meta: PaginationMetaSchema,
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ShortCodeSchema), meta: PaginationMetaSchema }))),
  getMessagingUrlDomains: oc
    .route({
      method: 'GET',
      path: '/messaging_url_domains',
      tags: ['Messaging URL Domains'],
      summary: 'List messaging URL domains',
      successDescription: 'Successful response with details about a messaging URL domain.',
    })
    .input(
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(MessagingUrlDomainSchema), meta: PaginationMetaSchema })),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[name][starts_with]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['AT'] })),
        ),
        'filter[name][contains]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['T&T'] }))),
        'filter[name][ends_with]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
        'filter[country_code]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
        'filter[mcc]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['310'] }))),
        'filter[mnc]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['410'] }))),
        'filter[tadig]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['USACG'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(MobileOperatorNetworkSchema), meta: PaginationMetaSchema }),
      ),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[channel_type_id][eq]': v.optional(
          v.pipe(
            v.picklist(['webhook', 'sms', 'email', 'voice']),
            v.metadata({ examples: ['webhook'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(NotificationChannelSchema), meta: PaginationMetaSchema })),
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
    .output(v.partial(v.object({ data: NotificationChannelSchema }))),
  getNotificationChannelsId: oc
    .route({
      method: 'GET',
      path: '/notification_channels/{id}',
      tags: ['Notifications'],
      summary: 'Retrieve a notification channel',
      description: 'Retrieve a notification channel.',
      successDescription: 'A Notification Channel response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: NotificationChannelSchema }))),
  deleteNotificationChannelsId: oc
    .route({
      method: 'DELETE',
      path: '/notification_channels/{id}',
      tags: ['Notifications'],
      summary: 'Delete a notification channel',
      description: 'Delete a notification channel.',
      successDescription: 'A Notification Channel response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: NotificationChannelSchema }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        channel_destination: v.optional(
          v.pipe(
            v.string(),
            v.description('The destination associated with the channel type.'),
            v.metadata({ examples: ['+13125550000'] }),
          ),
        ),
        channel_type_id: v.optional(
          v.pipe(
            v.picklist(['sms', 'voice', 'email', 'webhook']),
            v.description('A Channel Type ID'),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 formatted date indicating when the resource was created.'),
            v.metadata({ examples: ['2019-10-15T10:07:15.527Z'], readOnly: true }),
          ),
        ),
        notification_profile_id: v.optional(
          v.pipe(
            v.string(),
            v.description('A UUID reference to the associated Notification Profile.'),
            v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 formatted date indicating when the resource was updated.'),
            v.metadata({ examples: ['2019-10-15T10:07:15.527Z'], readOnly: true }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: NotificationChannelSchema }))),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[associated_record_type][eq]': v.optional(
          v.pipe(
            v.picklist(['account', 'phone_number']),
            v.metadata({ examples: ['phone_number'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(NotificationEventConditionSchema), meta: PaginationMetaSchema }),
      ),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(NotificationEventSchema), meta: PaginationMetaSchema })),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(NotificationProfileSchema), meta: PaginationMetaSchema })),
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
    .output(v.partial(v.object({ data: NotificationProfileSchema }))),
  getNotificationProfilesId: oc
    .route({
      method: 'GET',
      path: '/notification_profiles/{id}',
      tags: ['Notifications'],
      summary: 'Retrieve a notification profile',
      description: 'Retrieve a notification profile.',
      successDescription: 'A Notification Profile response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: NotificationProfileSchema }))),
  deleteNotificationProfilesId: oc
    .route({
      method: 'DELETE',
      path: '/notification_profiles/{id}',
      tags: ['Notifications'],
      summary: 'Delete a notification profile',
      description: 'Delete a notification profile.',
      successDescription: 'A Notification Profile response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: NotificationProfileSchema }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 formatted date indicating when the resource was created.'),
            v.metadata({ examples: ['2019-10-15T10:07:15.527Z'], readOnly: true }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('A human readable name.'))),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 formatted date indicating when the resource was updated.'),
            v.metadata({ examples: ['2019-10-15T10:07:15.527Z'], readOnly: true }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: NotificationProfileSchema }))),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[notification_profile_id][eq]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })),
        ),
        'filter[notification_channel][eq]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })),
        ),
        'filter[notification_event_condition_id][eq]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })),
        ),
        'filter[associated_record_type][eq]': v.optional(
          v.pipe(
            v.picklist(['account', 'phone_number']),
            v.metadata({ examples: ['phone_number'] }),
          ),
        ),
        'filter[status][eq]': v.optional(
          v.pipe(
            v.picklist([
              'enabled',
              'enable-received',
              'enable-pending',
              'enable-submtited',
              'delete-received',
              'delete-pending',
              'delete-submitted',
              'deleted',
            ]),
            v.metadata({ examples: ['enable-received'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(NotificationSettingSchema), meta: PaginationMetaSchema })),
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
    .output(v.partial(v.object({ data: NotificationSettingSchema }))),
  getNotificationSettingsId: oc
    .route({
      method: 'GET',
      path: '/notification_settings/{id}',
      tags: ['Notifications'],
      summary: 'Retrieve a notification setting',
      description: 'Retrieve a notification setting.',
      successDescription: 'A Notification Setting response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: NotificationSettingSchema }))),
  deleteNotificationSettingsId: oc
    .route({
      method: 'DELETE',
      path: '/notification_settings/{id}',
      tags: ['Notifications'],
      summary: 'Delete a notification setting',
      description: 'Delete a notification setting.',
      successDescription: 'A Notification Setting response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: NotificationSettingSchema }))),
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
      v.object({
        'filter[status]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['pending'] }))),
        'filter[created_at][gt]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'] })),
        ),
        'filter[created_at][lt]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'] })),
        ),
        'filter[phone_numbers.starting_number]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['+19705555000'] })),
        ),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(NumberBlockOrderSchema), meta: PaginationMetaSchema })),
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
    .output(v.partial(v.object({ data: NumberBlockOrderSchema }))),
  getNumberBlockOrdersNumberBlockOrderId: oc
    .route({
      method: 'GET',
      path: '/number_block_orders/{number_block_order_id}',
      tags: ['Number Block Orders'],
      summary: 'Retrieve a number block order',
      description: 'Get an existing phone number block order.',
      successDescription: 'Successful response with details about a number block order.',
    })
    .input(v.object({ number_block_order_id: v.string() }))
    .output(v.partial(v.object({ data: NumberBlockOrderSchema }))),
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
      v.object({
        phone_number: v.pipe(v.string(), v.metadata({ examples: ['+18665552368'] })),
        type: v.optional(v.picklist(['carrier', 'caller-name'])),
      }),
    )
    .output(v.partial(v.object({ data: NumberLookupRecordSchema }))),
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
      v.object({
        'filter[requirement_id]': v.optional(v.string()),
        'filter[created_at][gt]': v.optional(v.string()),
        'filter[created_at][lt]': v.optional(v.string()),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(NumberOrderDocumentSchema), meta: PaginationMetaSchema })),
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
    .output(v.partial(v.object({ data: NumberOrderDocumentSchema }))),
  getNumberOrderDocumentsNumberOrderDocumentId: oc
    .route({
      method: 'GET',
      path: '/number_order_documents/{number_order_document_id}',
      tags: ['Number Order Documents'],
      summary: 'Retrieve a number order document',
      description: 'Gets a single number order document.',
      successDescription: 'Successful response with details about a number order document.',
    })
    .input(v.object({ number_order_document_id: v.string() }))
    .output(v.partial(v.object({ data: NumberOrderDocumentSchema }))),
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
      v.object({
        number_order_document_id: v.string(),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An ISO 8901 datetime string denoting when the number order document was uploaded.',
            ),
            v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
          ),
        ),
        customer_reference: v.optional(
          v.pipe(
            v.string(),
            v.description('A customer reference string for customer look ups.'),
            v.metadata({ examples: ['MY REF 001'] }),
          ),
        ),
        file_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The id of the file to associate as a number order document.'),
            v.metadata({ examples: ['1e3c5822-0362-4702-8e46-5a129f0d3976'] }),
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
            v.metadata({ examples: ['387d1e31-a218-4375-8151-103f2d5e2d2c'], readOnly: true }),
          ),
        ),
        record_type: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['number_order_document'], readOnly: true })),
        ),
        requirement_type: v.optional(
          v.pipe(
            v.picklist(['address_proof', 'identification', 'reg_form']),
            v.metadata({ readOnly: true }),
          ),
        ),
        requirements_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Unique id for a requirement.'),
            v.metadata({ examples: ['36aaf27d-986b-493c-bd1b-de16af2e4292'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: NumberOrderDocumentSchema }))),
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
      v.partial(
        v.object({ data: v.array(NumberOrderPhoneNumberSchema), meta: PaginationMetaSchema }),
      ),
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
    .input(v.object({ number_order_phone_number_id: v.string() }))
    .output(v.partial(v.object({ data: NumberOrderPhoneNumberSchema }))),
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
      v.object({
        number_order_phone_number_id: v.string(),
        regulatory_requirements: v.optional(v.array(UpdateRegulatoryRequirementSchema)),
      }),
    )
    .output(v.partial(v.object({ data: NumberOrderPhoneNumberSchema }))),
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
      v.object({
        'filter[status]': v.optional(v.string()),
        'filter[created_at][gt]': v.optional(v.string()),
        'filter[created_at][lt]': v.optional(v.string()),
        'filter[phone_numbers_count]': v.optional(v.string()),
        'filter[customer_reference]': v.optional(v.string()),
        'filter[requirements_met]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(NumberOrderSchema), meta: PaginationMetaSchema }))),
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
    .output(v.partial(v.object({ data: NumberOrderWithPhoneNumbersSchema }))),
  getNumberOrdersNumberOrderId: oc
    .route({
      method: 'GET',
      path: '/number_orders/{number_order_id}',
      tags: ['Number Orders'],
      summary: 'Retrieve a number order',
      description: 'Get an existing phone number order.',
      successDescription: 'Successful response with details about a number order.',
    })
    .input(v.object({ number_order_id: v.string() }))
    .output(v.partial(v.object({ data: NumberOrderWithPhoneNumbersSchema }))),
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
      v.object({
        number_order_id: v.string(),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An ISO 8901 datetime string denoting when the number order was created.',
            ),
            v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
          ),
        ),
        customer_reference: v.optional(
          v.pipe(
            v.string(),
            v.description('A customer reference string for customer look ups.'),
            v.metadata({ examples: ['MY REF 001'] }),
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
            v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'], readOnly: true }),
          ),
        ),
        phone_numbers: v.optional(
          v.pipe(v.array(PhoneNumberSchema), v.metadata({ writeOnly: true })),
        ),
        phone_numbers_count: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The count of phone numbers in the number order.'),
            v.metadata({ examples: [1], readOnly: true }),
          ),
        ),
        record_type: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['number_order'], readOnly: true })),
        ),
        requirements_met: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'True if all requirements are met for every phone number, false otherwise.',
            ),
            v.metadata({ examples: [true], readOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['pending', 'success', 'failure']),
            v.description('The status of the order.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.description('An ISO 8901 datetime string for when the number order was updated.'),
            v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: NumberOrderWithPhoneNumbersSchema }))),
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
      v.object({
        'filter[status]': v.optional(v.string()),
        'filter[created_at][gt]': v.optional(v.string()),
        'filter[created_at][lt]': v.optional(v.string()),
        'filter[phone_numbers.phone_number]': v.optional(v.string()),
        'filter[customer_reference]': v.optional(v.string()),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(NumberReservationSchema), meta: PaginationMetaSchema })),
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
    .output(v.partial(v.object({ data: NumberReservationSchema }))),
  getNumberReservationsNumberReservationId: oc
    .route({
      method: 'GET',
      path: '/number_reservations/{number_reservation_id}',
      tags: ['Number Reservations'],
      summary: 'Retrieve a number reservation',
      description: 'Gets a single phone number reservation.',
      successDescription: 'Successful response with details about a number reservation.',
    })
    .input(v.object({ number_reservation_id: v.string() }))
    .output(v.partial(v.object({ data: NumberReservationSchema }))),
  postNumberReservationsNumberReservationIdActionsExtend: oc
    .route({
      method: 'POST',
      path: '/number_reservations/{number_reservation_id}/actions/extend',
      tags: ['Number Reservations'],
      summary: 'Extend a number reservation',
      description: 'Extends reservation expiry time on all phone numbers.',
      successDescription: 'Successful response with details about a number reservation.',
    })
    .input(v.object({ number_reservation_id: v.string() }))
    .output(v.partial(v.object({ data: NumberReservationSchema }))),
  getOtaUpdates: oc
    .route({
      method: 'GET',
      path: '/ota_updates',
      tags: ['OTA updates'],
      summary: 'List OTA updates',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[status]': v.optional(
          v.pipe(
            v.picklist(['in-progress', 'completed', 'failed']),
            v.metadata({ examples: ['in-progress'] }),
          ),
        ),
        'filter[sim_card_id]': v.optional(v.string()),
        'filter[type]': v.optional(
          v.pipe(
            v.literal('sim_card_network_preferences'),
            v.metadata({ examples: ['sim_card_network_preferences'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(SimplifiedOTAUpdateSchema), meta: PaginationMetaSchema })),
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
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CompleteOTAUpdateSchema }))),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[name][contains]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['office-profile'] })),
        ),
        sort: v.optional(
          v.pipe(
            v.optional(
              v.picklist([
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
              ]),
              '-created_at',
            ),
            v.metadata({ examples: ['name'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(OutboundVoiceProfileSchema), meta: PaginationMetaSchema }),
      ),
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
    .output(v.partial(v.object({ data: OutboundVoiceProfileSchema }))),
  getOutboundVoiceProfilesId: oc
    .route({
      method: 'GET',
      path: '/outbound_voice_profiles/{id}',
      tags: ['Outbound Voice Profiles'],
      summary: 'Retrieve an outbound voice profile',
      description: 'Retrieves the details of an existing outbound voice profile.',
      successDescription: 'Successful response',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
    .output(v.partial(v.object({ data: OutboundVoiceProfileSchema }))),
  deleteOutboundVoiceProfilesId: oc
    .route({
      method: 'DELETE',
      path: '/outbound_voice_profiles/{id}',
      tags: ['Outbound Voice Profiles'],
      summary: 'Delete an outbound voice profile',
      description: 'Deletes an existing outbound voice profile.',
      successDescription: 'Successful response',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
    .output(v.partial(v.object({ data: OutboundVoiceProfileSchema }))),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        billing_group_id: v.optional(
          v.pipe(
            v.optional(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
              null,
            ),
            v.description(
              'The ID of the billing group associated with the outbound proflile. Defaults to null (for no group assigned).',
            ),
            v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
          ),
        ),
        call_recording: v.optional(OutboundCallRecordingSchema),
        concurrent_call_limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Must be no more than your global concurrent call limit. Null means no limit.',
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        daily_spend_limit: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The maximum amount of usage charges, in USD, you want Telnyx to allow on this outbound voice profile in a day before disallowing new calls.',
            ),
            v.metadata({ examples: ['100.00'] }),
          ),
        ),
        daily_spend_limit_enabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Specifies whether to enforce the daily_spend_limit on this outbound voice profile.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'Specifies whether the outbound voice profile can be used. Disabled profiles will result in outbound calls being blocked for the associated Connections.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        max_destination_rate: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Maximum rate (price per minute) for a Destination to be allowed when making outbound calls.',
            ),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(3)),
          v.description('A user-supplied name to help with organization.'),
          v.metadata({ examples: ['office'] }),
        ),
        service_plan: v.optional(ServicePlanSchema),
        tags: v.optional(
          v.pipe(v.array(v.string()), v.metadata({ examples: [['office-profile']] })),
        ),
        traffic_type: v.optional(TrafficTypeSchema),
        usage_payment_method: v.optional(UsagePaymentMethodSchema),
        whitelisted_destinations: v.optional(
          v.pipe(
            v.optional(v.array(v.string()), ['US', 'CA']),
            v.description(
              'The list of destinations you want to be able to call using this outbound voice profile formatted in alpha2.',
            ),
            v.metadata({ examples: [['US', 'BR', 'AU']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: OutboundVoiceProfileSchema }))),
  getPhoneNumberBlocksJobs: oc
    .route({
      method: 'GET',
      path: '/phone_number_blocks/jobs',
      tags: ['Number Blocks Background Jobs'],
      summary: 'Lists the phone number blocks jobs',
      successDescription: 'Successful response with a list of phone number blocks background jobs.',
    })
    .input(
      v.object({
        'filter[type]': v.optional(
          v.pipe(
            v.literal('delete_phone_number_block'),
            v.description('Identifies the type of the background job.'),
            v.metadata({ examples: ['delete_phone_number_block'] }),
          ),
        ),
        'filter[status]': v.optional(
          v.pipe(
            v.picklist(['pending', 'in_progress', 'completed', 'failed']),
            v.description('Identifies the status of the background job.'),
            v.metadata({ examples: ['in_progress'] }),
          ),
        ),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        sort: v.optional(v.pipe(v.literal('created_at'), v.metadata({ examples: ['created_at'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(PhoneNumberBlocksJobSchema), meta: PaginationMetaSchema }),
      ),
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
    .output(v.partial(v.object({ data: PhoneNumberBlocksJobSchema }))),
  getPhoneNumberBlocksJobsId: oc
    .route({
      method: 'GET',
      path: '/phone_number_blocks/jobs/{id}',
      tags: ['Number Blocks Background Jobs'],
      summary: 'Retrieves a phone number blocks job',
      successDescription: 'Phone number blocks job details.',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: PhoneNumberBlocksJobSchema }))),
  getPhoneNumbers: oc
    .route({
      method: 'GET',
      path: '/phone_numbers',
      tags: ['Number Configurations'],
      summary: 'List phone numbers',
      successDescription: 'Successful response with a list of phone numbers.',
    })
    .input(
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[tag]': v.optional(v.string()),
        'filter[phone_number]': v.optional(v.string()),
        'filter[status]': v.optional(
          v.pipe(
            v.picklist([
              'purchase_pending',
              'purchase_failed',
              'port_pending',
              'active',
              'deleted',
              'port_failed',
              'emergency_only',
              'ported_out',
              'port_out_pending',
            ]),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        'filter[voice.connection_name][contains]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['test'] })),
        ),
        'filter[voice.connection_name][starts_with]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['test'] })),
        ),
        'filter[voice.connection_name][ends_with]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['test'] })),
        ),
        'filter[voice.connection_name][eq]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['test'] })),
        ),
        'filter[usage_payment_method]': v.optional(
          v.pipe(v.picklist(['pay-per-minute', 'channel']), v.metadata({ examples: ['channel'] })),
        ),
        'filter[billing_group_id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['62e4bf2e-c278-4282-b524-488d9c9c43b2'] })),
        ),
        'filter[emergency_address_id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['9102160989215728032'] })),
        ),
        'filter[customer_reference]': v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.picklist(['purchased_at', 'phone_number', 'connection_name', 'usage_payment_method']),
            v.metadata({ examples: ['connection_name'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(PhoneNumberDetailedSchema), meta: PaginationMetaSchema })),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(CsvDownloadSchema), meta: PaginationMetaSchema }))),
  postPhoneNumbersCsvDownloads: oc
    .route({
      method: 'POST',
      path: '/phone_numbers/csv_downloads',
      tags: ['CSV Downloads'],
      summary: 'Create a CSV download',
      successDescription: 'Successful response with details about a CSV download.',
    })
    .output(v.partial(v.object({ data: v.array(CsvDownloadSchema) }))),
  getPhoneNumbersCsvDownloadsId: oc
    .route({
      method: 'GET',
      path: '/phone_numbers/csv_downloads/{id}',
      tags: ['CSV Downloads'],
      summary: 'Retrieve a CSV download',
      successDescription: 'Successful response with details about a CSV download.',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: v.array(CsvDownloadSchema) }))),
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
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              channels: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The current number of concurrent channels set for the account'),
                v.metadata({ examples: [7] }),
              ),
              record_type: v.pipe(
                v.string(),
                v.description('Identifies the type of the response'),
                v.metadata({ examples: ['inbound_channels'] }),
              ),
            }),
          ),
        }),
      ),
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
      v.object({
        channels: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The new number of concurrent channels for the account'),
          v.metadata({ examples: [7] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              channels: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of channels set for the account'),
                v.metadata({ examples: [7] }),
              ),
              record_type: v.pipe(
                v.string(),
                v.description('Identifies the type of the response'),
                v.metadata({ examples: ['inbound_channels'] }),
              ),
            }),
          ),
        }),
      ),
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
      v.object({
        'filter[type]': v.optional(
          v.pipe(
            v.picklist([
              'update_emergency_settings',
              'delete_phone_numbers',
              'update_phone_numbers',
            ]),
            v.description('Identifies the type of the background job.'),
            v.metadata({ examples: ['update_emergency_settings'] }),
          ),
        ),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        sort: v.optional(v.pipe(v.literal('created_at'), v.metadata({ examples: ['created_at'] }))),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(PhoneNumbersJobSchema), meta: PaginationMetaSchema })),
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
    .output(v.partial(v.object({ data: PhoneNumbersJobSchema }))),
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
    .output(v.partial(v.object({ data: PhoneNumbersJobSchema }))),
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
    .output(v.partial(v.object({ data: PhoneNumbersJobSchema }))),
  getPhoneNumbersJobsId: oc
    .route({
      method: 'GET',
      path: '/phone_numbers/jobs/{id}',
      tags: ['Number Background Jobs'],
      summary: 'Retrieve a phone numbers job',
      successDescription: 'Phone numbers job details.',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: PhoneNumbersJobSchema }))),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(PhoneNumberWithMessagingSettingsSchema),
          meta: PaginationMetaSchema,
        }),
      ),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[phone_number]': v.optional(v.string()),
        'filter[connection_name][contains]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['test'] })),
        ),
        'filter[customer_reference]': v.optional(v.string()),
        'filter[usage_payment_method]': v.optional(
          v.pipe(v.picklist(['pay-per-minute', 'channel']), v.metadata({ examples: ['channel'] })),
        ),
        sort: v.optional(
          v.pipe(
            v.picklist(['purchased_at', 'phone_number', 'connection_name', 'usage_payment_method']),
            v.metadata({ examples: ['connection_name'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(PhoneNumberWithVoiceSettingsSchema), meta: PaginationMetaSchema }),
      ),
    ),
  getPhoneNumbersId: oc
    .route({
      method: 'GET',
      path: '/phone_numbers/{id}',
      tags: ['Number Configurations'],
      summary: 'Retrieve a phone number',
      successDescription: 'Successful response with details about a phone number.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
    .output(v.partial(v.object({ data: PhoneNumberDetailedSchema }))),
  deletePhoneNumbersId: oc
    .route({
      method: 'DELETE',
      path: '/phone_numbers/{id}',
      tags: ['Number Configurations'],
      summary: 'Delete a phone number',
      successDescription: 'Successful response with details about a phone number.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
    .output(v.partial(v.object({ data: PhoneNumberDeletedDetailedSchema }))),
  patchPhoneNumbersId: oc
    .route({
      method: 'PATCH',
      path: '/phone_numbers/{id}',
      tags: ['Number Configurations'],
      summary: 'Update a phone number',
      successDescription: 'Successful response with details about a phone number.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        billing_group_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Identifies the billing group associated with the phone number.'),
          ),
        ),
        connection_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Identifies the connection associated with the phone number.'),
          ),
        ),
        customer_reference: v.optional(
          v.pipe(
            v.string(),
            v.description('A customer reference string for customer look ups.'),
            v.metadata({ examples: ['MY REF 001'] }),
          ),
        ),
        external_pin: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, we will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
            ),
          ),
        ),
        number_level_routing: v.optional(
          v.pipe(
            v.optional(v.picklist(['enabled', 'disabled']), 'enabled'),
            v.description(
              'Specifies whether the number can have overrides to the routing settings on itself (enabled) or if it uses the associated connection for all routing settings (disabled). Defaults to enabled but will be changed to disabled in the future. There are performance advantages to using disabled and setting all routing information at the connection level.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A list of user-assigned tags to help organize phone numbers.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PhoneNumberDetailedSchema }))),
  postPhoneNumbersIdActionsEnableEmergency: oc
    .route({
      method: 'POST',
      path: '/phone_numbers/{id}/actions/enable_emergency',
      tags: ['Number Configurations'],
      summary: 'Enable emergency for a phone number',
      successDescription: 'Phone number emergency enabled.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        emergency_address_id: v.pipe(
          v.string(),
          v.description('Identifies the address to be used with emergency services.'),
        ),
        emergency_enabled: v.pipe(
          v.boolean(),
          v.description('Indicates whether to enable emergency services on this number.'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PhoneNumberWithVoiceSettingsSchema }))),
  getPhoneNumbersIdMessaging: oc
    .route({
      method: 'GET',
      path: '/phone_numbers/{id}/messaging',
      tags: ['Number Configurations'],
      summary: 'Retrieve a phone number with messaging settings',
      successDescription:
        'Successful response with details about a phone number including voice settings.',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: PhoneNumberWithMessagingSettingsSchema }))),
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
      v.object({
        id: v.string(),
        messaging_product: v.optional(
          v.pipe(
            v.string(),
            v.description('The requested messaging product the number should be on'),
            v.metadata({ examples: ['P2P'] }),
          ),
        ),
        messaging_profile_id: v.optional(
          v.pipe(v.string(), v.description('Unique identifier for a messaging profile.')),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PhoneNumberWithMessagingSettingsSchema }))),
  getPhoneNumbersIdVoice: oc
    .route({
      method: 'GET',
      path: '/phone_numbers/{id}/voice',
      tags: ['Number Configurations'],
      summary: 'Retrieve a phone number with voice settings',
      successDescription:
        'Successful response with details about a phone number including voice settings.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
    .output(v.partial(v.object({ data: PhoneNumberWithVoiceSettingsSchema }))),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        call_forwarding: v.optional(CallForwardingSchema),
        call_recording: v.optional(CallRecordingSchema),
        cnam_listing: v.optional(CnamListingSchema),
        media_features: v.optional(MediaFeaturesSchema),
        tech_prefix_enabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Controls whether a tech prefix is enabled for this phone number.'),
          ),
        ),
        translated_number: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This field allows you to rewrite the destination number of an inbound call before the call is routed to you. The value of this field may be any alphanumeric value, and the value will replace the number originally dialed.',
            ),
          ),
        ),
        usage_payment_method: v.optional(
          v.pipe(
            v.optional(v.picklist(['pay-per-minute', 'channel']), 'pay-per-minute'),
            v.description(
              'Controls whether a number is billed per minute or uses your concurrent channels.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PhoneNumberWithVoiceSettingsSchema }))),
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
      v.partial(
        v.object({
          phone_numbers: v.pipe(
            v.array(v.string()),
            v.description('The list of +E.164 formatted phone numbers to check for portability'),
            v.metadata({ examples: [['+13035550000', '+13035550001', '+13035550002']] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(PortabilityCheckDetailsSchema) }))),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        include_phone_numbers: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        'filter[status]': v.optional(PortingOrderStatusSchema),
        'filter[customer_reference]': v.optional(v.string()),
        'filter[phone_numbers][country_code]': v.optional(v.string()),
        'filter[phone_numbers][carrier_name]': v.optional(v.string()),
        'filter[misc][type]': v.optional(PortingOrderTypeSchema),
        'filter[end_user][admin][entity_name]': v.optional(v.string()),
        'filter[end_user][admin][auth_person_name]': v.optional(v.string()),
        'filter[activation_settings][fast_port_eligible]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'filter[activation_settings][foc_datetime_requested][gt]': v.optional(v.string()),
        'filter[activation_settings][foc_datetime_requested][lt]': v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.picklist([
              'created_at',
              '-created_at',
              'activation_settings.foc_datetime_requested',
              '-activation_settings.foc_datetime_requested',
            ]),
            v.metadata({ examples: ['created_at'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(PortingOrderSchema), meta: PaginationMetaSchema }))),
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
    .output(v.partial(v.object({ data: v.array(PortingOrderSchema) }))),
  getPortingOrdersExceptionTypes: oc
    .route({
      method: 'GET',
      path: '/porting_orders/exception_types',
      tags: ['Porting Order'],
      summary: 'List all exception types',
      description: 'Returns a list of all possible exception types for a porting order.',
      successDescription: 'Successful response',
    })
    .output(v.partial(v.object({ data: v.array(PortingOrdersExceptionTypeSchema) }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        include_phone_numbers: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: PortingOrderSchema,
          meta: v.partial(
            v.object({
              phone_numbers_url: v.pipe(
                v.string(),
                v.description('Link to list all phone numbers'),
                v.metadata({
                  examples: [
                    '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
                  ],
                }),
              ),
            }),
          ),
        }),
      ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: PortingOrderSchema,
          meta: v.partial(
            v.object({
              phone_numbers_url: v.pipe(
                v.string(),
                v.description('Link to list all phone numbers'),
                v.metadata({
                  examples: [
                    '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
                  ],
                }),
              ),
            }),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        activation_settings: v.optional(
          v.partial(
            v.object({
              foc_datetime_requested: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('ISO 8601 formatted Date/Time requested for the FOC date'),
                v.metadata({ examples: ['2021-03-19T10:07:15.527Z'] }),
              ),
            }),
          ),
        ),
        customer_reference: v.optional(v.string()),
        end_user: v.optional(PortingEndUserSchema),
        misc: v.optional(PortingOrderMiscSchema),
        phone_number_configuration: v.optional(PortingOrderPhoneNumberConfigurationSchema),
        requirements: v.optional(
          v.pipe(
            v.array(UpdatePortingOrderRequirementSchema),
            v.description('List of requirements for porting numbers.'),
          ),
        ),
        user_feedback: v.optional(PortingOrderUserFeedbackSchema),
        webhook_url: v.optional(v.pipe(v.string(), v.url())),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: PortingOrderSchema,
          meta: v.partial(
            v.object({
              phone_numbers_url: v.pipe(
                v.string(),
                v.description('Link to list all phone numbers'),
                v.metadata({
                  examples: [
                    '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
                  ],
                }),
              ),
            }),
          ),
        }),
      ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PortingOrdersActivationJobSchema }))),
  postPortingOrdersIdActionsCancel: oc
    .route({
      method: 'POST',
      path: '/porting_orders/{id}/actions/cancel',
      tags: ['Porting Order'],
      summary: 'Cancel this porting order',
      description: 'Cancel this porting order',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: PortingOrderSchema,
          meta: v.partial(
            v.object({
              phone_numbers_url: v.pipe(
                v.string(),
                v.description('Link to list all phone numbers'),
                v.metadata({
                  examples: [
                    '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
                  ],
                }),
              ),
            }),
          ),
        }),
      ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: PortingOrderSchema,
          meta: v.partial(
            v.object({
              phone_numbers_url: v.pipe(
                v.string(),
                v.description('Link to list all phone numbers'),
                v.metadata({
                  examples: [
                    '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
                  ],
                }),
              ),
            }),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(PortingOrdersActivationJobSchema), meta: PaginationMetaSchema }),
      ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        activationJobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PortingOrdersActivationJobSchema }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(PortingOrdersCommentSchema), meta: PaginationMetaSchema }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        body: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['Please, let me know when the port completes'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PortingOrdersCommentSchema }))),
  getPortingOrdersIdLoaTemplate: oc
    .route({
      method: 'GET',
      path: '/porting_orders/{id}/loa_template',
      tags: ['Porting Order'],
      summary: 'Download a porting order loa template',
      description: 'Download a porting order loa template',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[porting_order_id]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        'filter[phone_number]': v.optional(v.string()),
        'filter[activation_status]': v.optional(ActivationStatusSchema),
        'filter[portability_status]': v.optional(PortabilityStatusSchema),
      }),
    )
    .output(v.partial(v.object({ data: v.array(PhoneNumberSchema), meta: PaginationMetaSchema }))),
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
      v.object({
        'filter[carrier_name]': v.optional(v.string()),
        'filter[spid]': v.optional(v.string()),
        'filter[status]': v.optional(
          v.picklist([
            'pending',
            'authorized',
            'ported',
            'rejected',
            'rejected-pending',
            'canceled',
          ]),
        ),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(PortoutDetailsSchema), meta: MetadataSchema }))),
  getPortoutsId: oc
    .route({
      method: 'GET',
      path: '/portouts/{id}',
      tags: ['Number Portout'],
      summary: 'Retrieve a portout request',
      description: 'Returns the portout request based on the ID provided',
      successDescription: 'Portout Response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PortoutDetailsSchema }))),
  getPortoutsIdComments: oc
    .route({
      method: 'GET',
      path: '/portouts/{id}/comments',
      tags: ['Number Portout'],
      summary: 'List all comments for a portout request',
      description: 'Returns a list of comments for a portout request.',
      successDescription: 'Portout Comments',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(PortoutCommentSchema), meta: MetadataSchema }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        body: v.optional(
          v.pipe(v.string(), v.description('Comment to post on this portout request')),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PortoutCommentSchema }))),
  patchPortoutsIdStatus: oc
    .route({
      method: 'PATCH',
      path: '/portouts/{id}/{status}',
      tags: ['Number Portout'],
      summary: 'Update Status',
      description: 'Authorize or reject portout request',
      successDescription: 'Portout Response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        status: v.picklist(['authorized', 'rejected']),
      }),
    )
    .output(v.partial(v.object({ data: PortoutDetailsSchema }))),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[name]': v.optional(v.string()),
        'filter[ip_range]': v.optional(v.string()),
        'filter[region_code]': v.optional(v.string()),
        'filter[created_at]': v.optional(v.string()),
        'filter[updated_at]': v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(PrivateWirelessGatewaySchema), meta: PaginationMetaSchema }),
      ),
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
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The private wireless gateway name.'),
          v.metadata({ examples: ['My private wireless gateway'] }),
        ),
        network_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The identification of the related network resource.'),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PrivateWirelessGatewaySchema }))),
  getPrivateWirelessGatewaysId: oc
    .route({
      method: 'GET',
      path: '/private_wireless_gateways/{id}',
      tags: ['Private Wireless Gateways'],
      summary: 'Get a Private Wireless Gateway',
      description: 'Retrieve information about a Private Wireless Gateway.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PrivateWirelessGatewaySchema }))),
  deletePrivateWirelessGatewaysId: oc
    .route({
      method: 'DELETE',
      path: '/private_wireless_gateways/{id}',
      tags: ['Private Wireless Gateways'],
      summary: 'Delete a Private Wireless Gateway',
      description: 'Deletes the Private Wireless Gateway.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PrivateWirelessGatewaySchema }))),
  getQueuesQueueName: oc
    .route({
      method: 'GET',
      path: '/queues/{queue_name}',
      tags: ['Queue Commands'],
      summary: 'Retrieve a call queue',
      description: 'Retrieve an existing call queue',
      successDescription: 'Successful response with details about a queue.',
    })
    .input(v.object({ queue_name: v.string() }))
    .output(v.partial(v.object({ data: QueueSchema }))),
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
      v.object({
        queue_name: v.string(),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(QueueCallSchema), meta: PaginationMetaSchema }))),
  getQueuesQueueNameCallsCallControlId: oc
    .route({
      method: 'GET',
      path: '/queues/{queue_name}/calls/{call_control_id}',
      tags: ['Queue Commands'],
      summary: 'Retrieve a call from a queue',
      description: 'Retrieve an existing call from an existing queue',
      successDescription: 'Successful response with details about a call in a queue.',
    })
    .input(v.object({ queue_name: v.string(), call_control_id: v.string() }))
    .output(v.partial(v.object({ data: QueueCallSchema }))),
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
      v.object({
        'filter[conference_id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] })),
        ),
        'filter[created_at][gte]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'filter[created_at][lte]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(RecordingSchema), meta: PaginationMetaSchema }))),
  getRecordingsId: oc
    .route({
      method: 'GET',
      path: '/recordings/{id}',
      tags: ['Recordings Commands'],
      summary: 'Retrieve a recording',
      description: "Retrieve a recording from the authenticated user's recordings",
      successDescription: 'Successful response with details about a recording.',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: RecordingSchema }))),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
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
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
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
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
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
    .input(v.object({ id: v.any() }))
    .output(MdrGetDetailReportByIdResponseSchema),
  deleteReportsBatchMdrReportsId: oc
    .route({
      method: 'DELETE',
      path: '/reports/batch_mdr_reports/{id}',
      tags: ['MDR Detail Reports'],
      description: 'Delete generated messaging detail report by id',
      successDescription: 'Successful',
    })
    .input(v.object({ id: v.any() }))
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
      v.object({
        start_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
          ),
        ),
        aggregation_type: v.pipe(
          v.picklist(['NO_AGGREGATION', 'CONNECTION', 'TAG', 'BILLING_GROUP']),
          v.metadata({ examples: ['no_aggregation'] }),
        ),
        product_breakdown: v.pipe(
          v.picklist([
            'NO_BREAKDOWN',
            'DID_VS_TOLL_FREE',
            'COUNTRY',
            'DID_VS_TOLL_FREE_PER_COUNTRY',
          ]),
          v.metadata({ examples: ['no_breakdown'] }),
        ),
        connections: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.metadata({ examples: [1234567890123] }),
                ),
              ),
            ),
            v.metadata({ examples: [1234567890123] }),
          ),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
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
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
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
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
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
      v.object({
        start_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
          ),
        ),
        aggregation_type: v.pipe(
          v.picklist(['NO_AGGREGATION', 'PROFILE', 'TAGS']),
          v.metadata({ examples: ['profile'] }),
        ),
        profiles: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: ['My profile'] }))),
            ),
            v.metadata({ examples: ['My profile'] }),
          ),
        ),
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
    .input(v.object({ id: v.any() }))
    .output(MdrGetUsageReportsByIdResponseSchema),
  deleteReportsMdrUsageReportsId: oc
    .route({
      method: 'DELETE',
      path: '/reports/mdr_usage_reports/{id}',
      tags: ['MDR Usage Reports'],
      description: 'Delete messaging usage report by id',
      successDescription: 'Successful',
    })
    .input(v.object({ id: v.any() }))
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
      v.object({
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Message uuid'),
            v.metadata({ examples: ['e093fbe0-5bde-11eb-ae93-0242ac130002'] }),
          ),
        ),
        direction: v.optional(
          v.pipe(
            v.picklist(['INBOUND', 'OUTBOUND']),
            v.description('Direction (inbound or outbound)'),
            v.metadata({ examples: ['INBOUND'] }),
          ),
        ),
        profile: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the profile'),
            v.metadata({ examples: ['My profile'] }),
          ),
        ),
        cld: v.optional(
          v.pipe(
            v.string(),
            v.description('Destination number'),
            v.metadata({ examples: ['+15551237654'] }),
          ),
        ),
        cli: v.optional(
          v.pipe(
            v.string(),
            v.description('Origination number'),
            v.metadata({ examples: ['+15551237654'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist([
              'GW_TIMEOUT',
              'DELIVERED',
              'DLR_UNCONFIRMED',
              'DLR_TIMEOUT',
              'RECEIVED',
              'GW_REJECT',
              'FAILED',
            ]),
            v.description('Message status'),
            v.metadata({ examples: ['DELIVERED'] }),
          ),
        ),
        message_type: v.optional(
          v.pipe(
            v.picklist(['SMS', 'MMS']),
            v.description('Type of message'),
            v.metadata({ examples: ['SMS'] }),
          ),
        ),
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
      v.object({
        start_date: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2021-05-01T00:00:00Z'] })),
        ),
        end_date: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2021-06-01T00:00:00Z'] })),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('WDR uuid'),
            v.metadata({ examples: ['e093fbe0-5bde-11eb-ae93-0242ac130002'] }),
          ),
        ),
        mcc: v.optional(
          v.pipe(
            v.string(),
            v.description('Mobile country code'),
            v.metadata({ examples: ['204'] }),
          ),
        ),
        mnc: v.optional(
          v.pipe(
            v.string(),
            v.description('Mobile network code'),
            v.metadata({ examples: ['01'] }),
          ),
        ),
        imsi: v.optional(
          v.pipe(
            v.string(),
            v.description('International mobile subscriber identity'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        sim_group_name: v.optional(
          v.pipe(
            v.string(),
            v.description('Sim group name'),
            v.metadata({ examples: ['sim name'] }),
          ),
        ),
        sim_group_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Sim group unique identifier'),
            v.metadata({ examples: ['f05a189f-7c46-4531-ac56-1460dc465a42'] }),
          ),
        ),
        sim_card_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Sim card unique identifier'),
            v.metadata({ examples: ['877f80a6-e5b2-4687-9a04-88076265720f'] }),
          ),
        ),
        phone_number: v.optional(
          v.pipe(
            v.string(),
            v.description('Phone number'),
            v.metadata({ examples: ['+12345678910'] }),
          ),
        ),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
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
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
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
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              "Field used to order the data. If no field is specified, default value is 'created_at'",
            ),
            v.metadata({ examples: ['created_at'] }),
          ),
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
      v.object({
        'filter[name][contains]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['utility bill'] })),
        ),
        'sort[]': v.optional(
          v.pipe(
            v.picklist(['created_at', 'name', 'updated_at']),
            v.metadata({ examples: ['country_code'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: DocReqsRequirementTypeListSchema, meta: PaginationMetaSchema })),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: DocReqsRequirementTypeSchema }))),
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
      v.object({
        'filter[country_code]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
        'filter[phone_number_type]': v.optional(
          v.pipe(
            v.picklist(['local', 'national', 'toll-free']),
            v.metadata({ examples: ['local'] }),
          ),
        ),
        'filter[action]': v.optional(
          v.pipe(v.picklist(['ordering', 'porting']), v.metadata({ examples: ['porting'] })),
        ),
        'sort[]': v.optional(
          v.pipe(
            v.picklist(['action', 'country_code', 'locality', 'phone_number_type']),
            v.metadata({ examples: ['country_code'] }),
          ),
        ),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: DocReqsRequirementListSchema, meta: PaginationMetaSchema })),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: DocReqsRequirementSchema }))),
  getRoomParticipants: oc
    .route({
      method: 'GET',
      path: '/room_participants',
      tags: ['Room Participants'],
      summary: 'View a list of room participants.',
      successDescription: 'List room participants response.',
    })
    .input(
      v.object({
        'filter[date_joined_at][eq]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_joined_at][gte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_joined_at][lte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_updated_at][eq]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_updated_at][gte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_updated_at][lte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_left_at][eq]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_left_at][gte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_left_at][lte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[context]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['Alice'] }))),
        'filter[session_id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] })),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(RoomParticipantSchema), meta: PaginationMetaSchema })),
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
      v.object({
        room_participant_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: RoomParticipantSchema }))),
  getRoomSessions: oc
    .route({
      method: 'GET',
      path: '/room_sessions',
      tags: ['Room Sessions'],
      summary: 'View a list of room sessions.',
      successDescription: 'List room sessions response.',
    })
    .input(
      v.object({
        'filter[date_created_at][eq]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_created_at][gte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_created_at][lte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_updated_at][eq]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_updated_at][gte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_updated_at][lte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_ended_at][eq]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_ended_at][gte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_ended_at][lte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[room_id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] })),
        ),
        'filter[active]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        include_participants: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(RoomSessionSchema), meta: PaginationMetaSchema }))),
  getRoomSessionsRoomSessionId: oc
    .route({
      method: 'GET',
      path: '/room_sessions/{room_session_id}',
      tags: ['Room Sessions'],
      summary: 'View a room session.',
      successDescription: 'Get room session response.',
    })
    .input(
      v.object({
        room_session_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
        ),
        include_participants: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: RoomSessionSchema }))),
  getRoomSessionsRoomSessionIdParticipants: oc
    .route({
      method: 'GET',
      path: '/room_sessions/{room_session_id}/participants',
      tags: ['Room Sessions'],
      summary: 'View a list of room participants.',
      successDescription: 'List room participants response.',
    })
    .input(
      v.object({
        room_session_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
        ),
        'filter[date_joined_at][eq]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_joined_at][gte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_joined_at][lte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_updated_at][eq]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_updated_at][gte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_updated_at][lte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_left_at][eq]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_left_at][gte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_left_at][lte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[context]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['Alice'] }))),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(RoomParticipantSchema), meta: PaginationMetaSchema })),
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
      v.object({
        'filter[date_created_at][eq]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_created_at][gte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_created_at][lte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_updated_at][eq]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_updated_at][gte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_updated_at][lte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[unique_name]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['my_video_room'] })),
        ),
        include_sessions: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(RoomSchema), meta: PaginationMetaSchema }))),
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
    .output(v.partial(v.object({ data: RoomSchema }))),
  getRoomsRoomId: oc
    .route({
      method: 'GET',
      path: '/rooms/{room_id}',
      tags: ['Rooms'],
      summary: 'View a room.',
      successDescription: 'Get room response.',
    })
    .input(
      v.object({
        room_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
        ),
        include_sessions: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: RoomSchema }))),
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
      v.object({
        room_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
        ),
      }),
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
      v.object({
        room_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
        ),
        refresh_token_ttl_secs: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(86400)), 3600),
            v.description(
              "The time to live in seconds of the Refresh Token, after that time the Refresh Token is invalid and can't be used to refresh Client Token.",
            ),
            v.metadata({ examples: [3600] }),
          ),
        ),
        token_ttl_secs: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(3600)), 600),
            v.description(
              "The time to live in seconds of the Client Token, after that time the Client Token is invalid and can't be used to join a Room.",
            ),
            v.metadata({ examples: [600] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.pipe(
            v.partial(
              v.object({
                refresh_token: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
                    ],
                  }),
                ),
                refresh_token_expires_at: v.pipe(
                  v.string(),
                  v.description('ISO 8601 timestamp when the refresh token expires.'),
                  v.metadata({ examples: ['2021-03-26T17:51:59Z'] }),
                ),
                token: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
                    ],
                  }),
                ),
                token_expires_at: v.pipe(
                  v.string(),
                  v.description('ISO 8601 timestamp when the token expires.'),
                  v.metadata({ examples: ['2021-03-26T17:51:59Z'] }),
                ),
              }),
            ),
            v.metadata({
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
            }),
          ),
        }),
      ),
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
      v.object({
        room_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
        ),
        refresh_token: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
            ],
          }),
        ),
        token_ttl_secs: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(3600)), 600),
            v.description(
              "The time to live in seconds of the Client Token, after that time the Client Token is invalid and can't be used to join a Room.",
            ),
            v.metadata({ examples: [600] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.pipe(
            v.partial(
              v.object({
                token: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
                    ],
                  }),
                ),
                token_expires_at: v.pipe(
                  v.string(),
                  v.description('ISO 8601 timestamp when the token expires.'),
                  v.metadata({ examples: ['2021-03-26T17:51:59Z'] }),
                ),
              }),
            ),
            v.metadata({
              examples: [
                {
                  token:
                    'eyJhbGciOiJFZDI1NTE5IiwidHlwIjoiSldUIn0.eyJhdWQiOiJ0ZWxueXhfYWNjZXNzX3Rva2VuIiwiZXhwIjoxNjE5MDk0Mjk1LCJncmFudHMiOlt7ImFjdGlvbnMiOlsiam9pbiJdLCJyZXNvdXJjZXMiOlsidGVsbnl4OnZpZGVvOnJvb21zOjllMmEwY2JlLWNlNjYtNDExZS1hMWFjLTQ2OGYwYjEwM2M5YSJdLCJzdWJqZWN0cyI6WyJ0ZWxueXg6dXNlcnM6NzgyYjJjYmUtODQ2Ni00ZTNmLWE0ZDMtOTc4MWViNTc3ZTUwIl19XSwiZ3JhbnRzX3ZlcnNpb24iOiIxLjAuMCIsImlhdCI6MTYxOTA5MzY5NSwiaXNzIjoidGVsbnl4X2FjY2Vzc190b2tlbiIsImp0aSI6IjllNjIyOTA2LTc1ZTctNDBiNi1iOTAwLTc1NGIxZjNlZDMyZiIsIm5iZiI6MTYxOTA5MzY5NCwic3ViIjoibnVsbCIsInR5cCI6ImFjY2VzcyJ9.1JGK9PyHkTtoP_iMu-8TzXH_fhmnsDtZZOAJLDzLW6DDtAb80wZ93l1VH5yNx5tFqwIFG0t48dRiBKWlW-nzDA',
                  token_expires_at: '2021-04-22T12:24:55Z',
                },
              ],
            }),
          ),
        }),
      ),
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
      v.object({
        room_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
        ),
        'filter[date_created_at][eq]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_created_at][gte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_created_at][lte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_updated_at][eq]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_updated_at][gte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_updated_at][lte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_ended_at][eq]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_ended_at][gte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[date_ended_at][lte]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2021-04-25'] }),
          ),
        ),
        'filter[active]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        include_participants: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(RoomSessionSchema), meta: PaginationMetaSchema }))),
  getShortCodes: oc
    .route({
      method: 'GET',
      path: '/short_codes',
      tags: ['Short Codes'],
      summary: 'List short codes',
      successDescription: 'Successful response with a list of short codes.',
    })
    .input(
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[messaging_profile_id]': v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ShortCodeSchema), meta: PaginationMetaSchema }))),
  getShortCodesId: oc
    .route({
      method: 'GET',
      path: '/short_codes/{id}',
      tags: ['Short Codes'],
      summary: 'Retrieve a short code',
      successDescription: 'Successful response with details about a short code.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ShortCodeSchema }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        messaging_profile_id: v.pipe(
          v.string(),
          v.description('Unique identifier for a messaging profile.'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ShortCodeSchema }))),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[sim_card_group_id]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['47a1c2b0-cc7b-4ab1-bb98-b33fb0fc61b9'] }),
          ),
        ),
        'filter[status]': v.optional(
          v.pipe(
            v.picklist(['in-progress', 'completed', 'failed']),
            v.metadata({ examples: ['in-progress'] }),
          ),
        ),
        'filter[type]': v.optional(
          v.pipe(
            v.picklist(['set_private_wireless_gateway', 'remove_private_wireless_gateway']),
            v.metadata({ examples: ['set_private_wireless_gateway'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(SIMCardGroupActionSchema), meta: PaginationMetaSchema })),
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
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardGroupActionSchema }))),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[name]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['My Test Group'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(SIMCardGroupSchema), meta: PaginationMetaSchema }))),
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
    .output(v.partial(v.object({ data: SIMCardGroupSchema }))),
  getSimCardGroupsId: oc
    .route({
      method: 'GET',
      path: '/sim_card_groups/{id}',
      tags: ['SIM Card Groups'],
      summary: 'Get SIM card group',
      description: 'Returns the details regarding a specific SIM card group',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardGroupSchema }))),
  deleteSimCardGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/sim_card_groups/{id}',
      tags: ['SIM Card Groups'],
      summary: 'Delete a SIM card group',
      description: 'Permanently deletes a SIM card group',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardGroupSchema }))),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
        data_limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Upper limit on the amount of data the SIM cards, within the group, can use.',
            ),
            v.metadata({ examples: [2048] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('A user friendly name for the SIM card group.'),
            v.metadata({ examples: ['My Test Group'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardGroupSchema }))),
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
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardGroupActionSchema }))),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
        private_wireless_gateway_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The identification of the related Private Wireless Gateway resource.'),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardGroupActionSchema }))),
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
      v.object({
        address_id: v.pipe(
          v.string(),
          v.description('Uniquely identifies the address for the order.'),
          v.metadata({ examples: ['1293384261075731499'] }),
        ),
        quantity: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'The amount of SIM cards that the user would like to purchase in the SIM card order.',
          ),
          v.metadata({ examples: [21] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardOrderPreviewSchema }))),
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
      v.object({
        'filter[created_at]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] })),
        ),
        'filter[updated_at]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] })),
        ),
        'filter[quantity]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [21] }),
          ),
        ),
        'filter[cost.amount]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['2.53'] }))),
        'filter[cost.currency]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['USD'] }))),
        'filter[address.id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        ),
        'filter[address.street_address]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['311 W Superior St'] })),
        ),
        'filter[address.extended_address]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['Suite 504'] })),
        ),
        'filter[address.locality]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['Chicago'] })),
        ),
        'filter[address.administrative_area]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['IL'] })),
        ),
        'filter[address.country_code]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['US'] })),
        ),
        'filter[address.postal_code]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['60654'] })),
        ),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(SIMCardOrderSchema), meta: PaginationMetaSchema }))),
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
    .output(v.partial(v.object({ data: SIMCardOrderSchema }))),
  getSimCardOrdersId: oc
    .route({
      method: 'GET',
      path: '/sim_card_orders/{id}',
      tags: ['SIM Card Orders'],
      summary: 'Get a single SIM card order',
      description: 'Get a single SIM card order by its ID.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardOrderSchema }))),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        include_sim_card_group: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        'filter[sim_card_group_id]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['47a1c2b0-cc7b-4ab1-bb98-b33fb0fc61b9'] }),
          ),
        ),
        'filter[tags]': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['personal', 'customers', 'active-customers']] }),
          ),
        ),
        'filter[iccid]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['89310410106543789301'] })),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(SimpleSIMCardSchema), meta: PaginationMetaSchema })),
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
      v.pipe(
        v.partial(v.object({ registration_codes: v.array(v.string()) })),
        v.description('The object containing the Array of SIM card registration codes.'),
        v.metadata({ examples: [{ registration_codes: ['123456780', '1231231230'] }] }),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
        include_sim_card_group: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardSchema }))),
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
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardSchema }))),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.description('ISO 8601 formatted date-time indicating when the resource was created.'),
            v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
          ),
        ),
        iccid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ICCID is the identifier of the specific SIM card/chip. Each SIM is internationally identified by its integrated circuit card identifier (ICCID). ICCIDs are stored in the SIM card's memory and are also engraved or printed on the SIM card body during a process called personalization.\n",
            ),
            v.metadata({ examples: ['89310410106543789301'], readOnly: true }),
          ),
        ),
        imsi: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'SIM cards are identified on their individual operator networks by a unique International Mobile Subscriber Identity (IMSI). <br/>\nMobile network operators connect mobile phone calls and communicate with their market SIM cards using their IMSIs. The IMSI is stored in the Subscriber  Identity Module (SIM) inside the device and is sent by the device to the appropriate network. It is used to acquire the details of the device in the Home  Location Register (HLR) or the Visitor Location Register (VLR).\n',
            ),
            v.metadata({ examples: [81932214823362980], readOnly: true }),
          ),
        ),
        ipv4: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The SIM's address in the currently connected network. This IPv4 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
            ),
            v.metadata({ examples: ['192.168.0.0'], readOnly: true }),
          ),
        ),
        ipv6: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The SIM's address in the currently connected network. This IPv6 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
            ),
            v.metadata({ examples: ['2001:cdba:0000:0000:0000:0000:3257:9652'], readOnly: true }),
          ),
        ),
        msisdn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Mobile Station International Subscriber Directory Number (MSISDN) is a number used to identify a mobile phone number internationally. <br/>\nMSISDN is defined by the E.164 numbering plan. It includes a country code and a National Destination Code which identifies the subscriber's operator.\n",
            ),
            v.metadata({ examples: ['+13109976224'], readOnly: true }),
          ),
        ),
        record_type: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['sim_card'], readOnly: true })),
        ),
        sim_card_group_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              "The group SIMCardGroup identification. This attribute can be <code>null</code> when it's present in an associated resource.",
            ),
            v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist([
              'registering',
              'enabling',
              'enabled',
              'disabling',
              'disabled',
              'data_limit_exceeded',
            ]),
            v.description(
              'The current status of the SIM card. It will be one of the following: <br/>\n<ul>\n <li><code>registering</code> - the card is being registered</li>\n <li><code>enabling</code> - the card is being enabled</li>\n <li><code>enabled</code> - the card is enabled and ready for use</li>\n <li><code>disabling</code> - the card is being disabled</li>\n <li><code>disabled</code> - the card has been disabled and cannot be used</li>\n <li><code>data_limit_exceeded</code> - the card has exceeded its data consumption limit</li>\n</ul>\nTransitioning between the enabled and disabled states may take a period of time.\n',
            ),
            v.metadata({ examples: ['enabled'], readOnly: true }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Searchable tags associated with the SIM card'),
            v.metadata({ examples: [['personal', 'customers', 'active-customers']] }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.description('ISO 8601 formatted date-time indicating when the resource was updated.'),
            v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardSchema }))),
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
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SimpleSIMCardSchema }))),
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
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SimpleSIMCardSchema }))),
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
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SimpleSIMCardSchema }))),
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
      v.object({
        sim_card_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
        include_ota_updates: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardNetworkPreferenceWithOTAUpdatesSchema }))),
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
      v.object({
        sim_card_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
        mobile_operator_networks_preferences: v.optional(
          v.pipe(
            v.array(MobileOperatorNetworkPreferencesRequestSchema),
            v.description(
              'A list of mobile operator networks and the priority that should be applied when the SIM is connecting to the network.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardNetworkPreferenceWithOTAUpdatesSchema }))),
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
      v.object({
        sim_card_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardNetworkPreferenceWithOTAUpdatesSchema }))),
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
      v.object({
        sim_card_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardPublicIPSchema }))),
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
      v.object({
        sim_card_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardPublicIPSchema }))),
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
      v.object({
        sim_card_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardPublicIPSchema }))),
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
      v.object({
        sim_card_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(WirelessConnectivityLogSchema), meta: PaginationMetaSchema }),
      ),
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
      v.object({
        'filter[user_id]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['d70873cd-7c98-401a-81b6-b1ae08246995'] }),
          ),
        ),
        'filter[order_request_id]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c293'] }),
          ),
        ),
        'filter[country_code]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
        'filter[phone_number_type]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['local'] })),
        ),
        'filter[phone_numbers_count]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(SubNumberOrderSchema), meta: PaginationMetaSchema })),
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
      v.object({
        sub_number_order_id: v.string(),
        'filter[include_phone_numbers]': v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SubNumberOrderSchema }))),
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
      v.object({
        sub_number_order_id: v.string(),
        regulatory_requirements: v.optional(v.array(UpdateRegulatoryRequirementSchema)),
      }),
    )
    .output(v.partial(v.object({ data: SubNumberOrderSchema }))),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[tag]': v.optional(v.string()),
        'filter[name]': v.optional(v.string()),
        'filter[status]': v.optional(v.string()),
        'filter[resource_id]': v.optional(v.string()),
        'filter[sip_username]': v.optional(v.string()),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(TelephonyCredentialSchema), meta: PaginationMetaSchema })),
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
    .output(v.partial(v.object({ data: TelephonyCredentialSchema }))),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(
            v.partial(
              v.object({
                amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
                tag: v.pipe(v.string(), v.metadata({ examples: ['a_tag'] })),
              }),
            ),
          ),
          meta: PaginationMetaSchema,
        }),
      ),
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
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: TelephonyCredentialSchema }))),
  deleteTelephonyCredentialsId: oc
    .route({
      method: 'DELETE',
      path: '/telephony_credentials/{id}',
      tags: ['Credentials'],
      summary: 'Delete a credential',
      description: 'Delete an existing credential.',
      successDescription: 'Successful response with details about a credential',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: TelephonyCredentialSchema }))),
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
      v.object({
        id: v.string(),
        connection_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies the Credential Connection this credential is associated with.',
            ),
            v.metadata({ examples: ['987654321'] }),
          ),
        ),
        expires_at: v.optional(
          v.pipe(
            v.string(),
            v.description('ISO-8601 formatted date indicating when the credential will expire.'),
            v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] }),
          ),
        ),
        name: v.optional(v.string()),
        tag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Tags a credential to filter for bulk operations. A single tag can hold at maximum 1000 credentials.',
            ),
            v.metadata({ examples: ['some_tag'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: TelephonyCredentialSchema }))),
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
    .input(v.object({ id: v.string(), action: v.picklist(['activate', 'deactivate']) }))
    .output(v.partial(v.object({ data: TelephonyCredentialSchema }))),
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
    .input(v.object({ id: v.string() })),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        'filter[friendly_name][contains]': v.optional(v.optional(v.string(), 'null')),
        'filter[outbound_voice_profile_id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        ),
        sort: v.optional(
          v.pipe(
            v.optional(v.picklist(['created_at', 'connection_name', 'active']), 'created_at'),
            v.metadata({ examples: ['connection_name'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(TexmlApplicationSchema), meta: PaginationMetaSchema })),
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
    .output(v.partial(v.object({ data: TexmlApplicationSchema }))),
  getTexmlApplicationsId: oc
    .route({
      method: 'GET',
      path: '/texml_applications/{id}',
      tags: ['TeXML Applications'],
      summary: 'Retrieve a TeXML Application',
      description: 'Retrieves the details of an existing TeXML Application.',
      successDescription: 'Successful response',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
    .output(v.partial(v.object({ data: TexmlApplicationSchema }))),
  deleteTexmlApplicationsId: oc
    .route({
      method: 'DELETE',
      path: '/texml_applications/{id}',
      tags: ['TeXML Applications'],
      summary: 'Deletes a TeXML Application',
      description: 'Deletes a TeXML Application.',
      successDescription: 'Successful response',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
    .output(v.partial(v.object({ data: TexmlApplicationSchema }))),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        active: v.optional(ConnectionActiveSchema),
        anchorsite_override: v.optional(AnchorsiteOverrideSchema),
        dtmf_type: v.optional(DtmfTypeSchema),
        first_command_timeout: v.optional(FirstCommandTimeoutSchema),
        first_command_timeout_secs: v.optional(FirstCommandTimeoutSecsSchema),
        friendly_name: ApplicationNameSchema,
        inbound: v.optional(
          v.object({
            channel_limit: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
                ),
                v.metadata({ examples: [10] }),
              ),
            ),
            sip_subdomain: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
                ),
                v.metadata({ examples: ['example'] }),
              ),
            ),
            sip_subdomain_receive_settings: v.pipe(
              v.optional(v.picklist(['only_my_connections', 'from_anyone']), 'from_anyone'),
              v.description(
                'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
              ),
              v.metadata({ examples: ['only_my_connections'] }),
            ),
          }),
        ),
        outbound: v.optional(
          v.partial(
            v.object({
              channel_limit: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
                ),
                v.metadata({ examples: [10] }),
              ),
              outbound_voice_profile_id: OutboundVoiceProfileIdSchema,
            }),
          ),
        ),
        status_callback: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'URL for Telnyx to send requests to containing information about call progress events.',
            ),
            v.metadata({ examples: ['https://example.com'] }),
          ),
        ),
        status_callback_method: v.optional(
          v.pipe(
            v.optional(v.picklist(['get', 'post']), 'post'),
            v.description(
              'HTTP request method Telnyx should use when requesting the status_callback URL.',
            ),
            v.metadata({ examples: ['get'] }),
          ),
        ),
        voice_fallback_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'URL to which Telnyx will deliver your XML Translator webhooks if we get an error response from your voice_url.',
            ),
            v.metadata({ examples: ['https://fallback.example.com'] }),
          ),
        ),
        voice_method: v.optional(
          v.pipe(
            v.optional(v.picklist(['get', 'post']), 'post'),
            v.description(
              "HTTP request method Telnyx will use to interact with your XML Translator webhooks. Either 'get' or 'post'.",
            ),
            v.metadata({ examples: ['get'] }),
          ),
        ),
        voice_url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('URL to which Telnyx will deliver your XML Translator webhooks.'),
          v.metadata({ examples: ['https://example.com'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: TexmlApplicationSchema }))),
  getVerificationsByPhoneNumberPhoneNumber: oc
    .route({
      method: 'GET',
      path: '/verifications/by_phone_number/{phone_number}',
      tags: ['Verify'],
      summary: 'List verifications by phone number',
      successDescription: 'Expected verifications response to a valid request.',
    })
    .input(
      v.object({
        phone_number: v.pipe(
          v.string(),
          v.description('+E164 formatted phone number.'),
          v.metadata({ examples: ['+13035551234'] }),
        ),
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
      v.object({
        phone_number: v.pipe(
          v.string(),
          v.description('+E164 formatted phone number.'),
          v.metadata({ examples: ['+13035551234'] }),
        ),
        code: v.pipe(
          v.string(),
          v.description('This is the code the user submits for verification.'),
          v.metadata({ examples: ['17686'] }),
        ),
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
      v.object({
        verification_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
        ),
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
      v.object({
        'filter[name]': v.optional(
          v.pipe(v.string(), v.description('Optional filter for profile names.')),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        call: v.optional(CreateVerifyProfileCallRequestSchema),
        flashcall: v.optional(CreateVerifyProfileFlashcallRequestSchema),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en-US'] }))),
        name: v.pipe(v.string(), v.metadata({ examples: ['Test Profile'] })),
        psd2: v.optional(CreateVerifyProfilePSD2RequestSchema),
        sms: v.optional(CreateVerifyProfileSMSRequestSchema),
        webhook_failover_url: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['http://example.com/webhook/failover'] })),
        ),
        webhook_url: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['http://example.com/webhook'] })),
        ),
        whatsapp: v.optional(CreateVerifyProfileWhatsappRequestSchema),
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
      v.object({
        verify_profile_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
        ),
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
      v.object({
        verify_profile_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
        ),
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
      v.object({
        verify_profile_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
        ),
        call: v.optional(UpdateVerifyProfileCallRequestSchema),
        flashcall: v.optional(UpdateVerifyProfileFlashcallRequestSchema),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en-US'] }))),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Test Profile'] }))),
        psd2: v.optional(UpdateVerifyProfilePSD2RequestSchema),
        sms: v.optional(UpdateVerifyProfileSMSRequestSchema),
        webhook_failover_url: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['http://example.com/webhook/failover'] })),
        ),
        webhook_url: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['http://example.com/webhook'] })),
        ),
        whatsapp: v.optional(UpdateVerifyProfileWhatsappRequestSchema),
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
      v.object({
        'filter[status][eq]': v.optional(
          v.pipe(v.picklist(['delivered', 'failed']), v.metadata({ examples: ['delivered'] })),
        ),
        'filter[webhook][contains]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['call.initiated'] })),
        ),
        'filter[attempts][contains]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['https://fallback.example.com/webhooks'] })),
        ),
        'filter[started_at][gte]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'filter[started_at][lte]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'filter[finished_at][gte]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'filter[finished_at][lte]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(WebhookDeliverySchema), meta: PaginationMetaSimpleSchema }),
      ),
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
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['C9C0797E-901D-4349-A33C-C2C8F31A92C2'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: WebhookDeliverySchema }))),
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
    .output(v.partial(v.object({ data: v.array(CheckContactSchema) }))),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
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
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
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
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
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
    .input(v.object({ id: v.any() }))
    .output(WhatsAppDetailReportResponseSchema),
  deleteWhatsappDetailRecordReportsId: oc
    .route({
      method: 'DELETE',
      path: '/whatsapp_detail_record_reports/{id}',
      tags: ['WhatsApp Detail Reports'],
      description: 'Delete generated WhatsApp detail report by id',
      successDescription: 'Successful',
    })
    .input(v.object({ id: v.any() }))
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
    .output(v.partial(v.object({ data: v.array(UploadMediaSchema) }))),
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
    .input(v.object({ whatsapp_user_id: v.string(), media_id: v.string() })),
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
    .input(v.object({ whatsapp_user_id: v.string(), media_id: v.string() })),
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
    .output(v.partial(v.object({ data: MessageSchema }))),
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
      v.object({
        message_id: v.string(),
        status: v.optional(v.string(), 'read'),
        whatsapp_user_id: v.pipe(
          v.string(),
          v.description("The user's WhatsApp ID."),
          v.metadata({ examples: ['15125551212'] }),
        ),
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
      v.object({
        start_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
          ),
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
    .input(v.object({ whatsapp_user_id: v.string() }))
    .output(v.partial(v.object({ data: WhatsAppUserSchema }))),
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
      v.object({
        whatsapp_user_id: v.string(),
        webhook_url: v.pipe(
          v.string(),
          v.description('The desired URL to set for your WhatsApp webhook endpoint.'),
          v.metadata({ examples: ['https://mywebhook.com/example/endpoint'] }),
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
      v.object({
        'page[number]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        'page[size]': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(WdrReportSchema) }))),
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
    .output(v.partial(v.object({ data: WdrReportSchema }))),
  getWirelessDetailRecordsReportsId: oc
    .route({
      method: 'GET',
      path: '/wireless/detail_records_reports/{id}',
      tags: ['Reporting'],
      summary: 'Get a Wireless Detail Record (WDR) Report',
      description: 'Returns one specific WDR report',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: WdrReportSchema }))),
  deleteWirelessDetailRecordsReportsId: oc
    .route({
      method: 'DELETE',
      path: '/wireless/detail_records_reports/{id}',
      tags: ['Reporting'],
      summary: 'Delete a Wireless Detail Record (WDR) Report',
      description: 'Deletes one specific WDR report',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: WdrReportSchema }))),
}
