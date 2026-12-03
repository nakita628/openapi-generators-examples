import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AddressSchema,
  AmountSchema,
  AttachmentConversationContentListingSchema,
  AttachmentMonetaryAccountContentListingSchema,
  AttachmentMonetaryAccountCreateSchema,
  AttachmentMonetaryAccountPaymentSchema,
  AttachmentPublicContentListingSchema,
  AttachmentPublicCreateSchema,
  AttachmentPublicReadSchema,
  AttachmentPublicSchema,
  AttachmentSchema,
  AttachmentUserContentListingSchema,
  AttachmentUserReadSchema,
  AvatarCreateSchema,
  AvatarReadSchema,
  AvatarSchema,
  BankSwitchServiceNetherlandsIncomingPaymentReadSchema,
  BillingContractSubscriptionListingSchema,
  BillingContractSubscriptionSchema,
  BunqIdSchema,
  BunqMeFundraiserProfileUserListingSchema,
  BunqMeFundraiserProfileUserReadSchema,
  BunqMeFundraiserResultReadSchema,
  BunqMeTabCreateSchema,
  BunqMeTabEntrySchema,
  BunqMeTabListingSchema,
  BunqMeTabReadSchema,
  BunqMeTabResultResponseReadSchema,
  BunqMeTabUpdateSchema,
  CardBatchCreateSchema,
  CardBatchEntrySchema,
  CardBatchReplaceCreateSchema,
  CardBatchReplaceEntrySchema,
  CardCountryPermissionSchema,
  CardCreditCreateSchema,
  CardDebitCreateSchema,
  CardGeneratedCvc2CreateSchema,
  CardGeneratedCvc2ListingSchema,
  CardGeneratedCvc2ReadSchema,
  CardGeneratedCvc2UpdateSchema,
  CardListingSchema,
  CardNameListingSchema,
  CardPinAssignmentSchema,
  CardPrimaryAccountNumberSchema,
  CardReadSchema,
  CardReplaceCreateSchema,
  CardUpdateSchema,
  CertificatePinnedCreateSchema,
  CertificatePinnedDeleteSchema,
  CertificatePinnedListingSchema,
  CertificatePinnedReadSchema,
  CertificateSchema,
  CoOwnerSchema,
  CompanyCreateSchema,
  CompanyListingSchema,
  CompanyReadSchema,
  CompanyUpdateSchema,
  CompanyVatNumberSchema,
  ConfirmationOfFundsCreateSchema,
  CurrencyCloudBeneficiaryCreateSchema,
  CurrencyCloudBeneficiaryListingSchema,
  CurrencyCloudBeneficiaryReadSchema,
  CurrencyCloudBeneficiaryRequirementListingSchema,
  CurrencyCloudPaymentQuoteCreateSchema,
  CurrencyConversionListingSchema,
  CurrencyConversionQuoteCreateSchema,
  CurrencyConversionQuoteReadSchema,
  CurrencyConversionQuoteUpdateSchema,
  CurrencyConversionReadSchema,
  CustomerLimitListingSchema,
  CustomerLimitSchema,
  CustomerSchema,
  DeviceListingSchema,
  DeviceReadSchema,
  DeviceServerCreateSchema,
  DeviceServerListingSchema,
  DeviceServerReadSchema,
  DeviceServerSchema,
  DraftPaymentCreateSchema,
  DraftPaymentEntrySchema,
  DraftPaymentListingSchema,
  DraftPaymentReadSchema,
  DraftPaymentUpdateSchema,
  ErrorSchema,
  EventListingSchema,
  EventReadSchema,
  ExportAnnualOverviewContentListingSchema,
  ExportAnnualOverviewCreateSchema,
  ExportAnnualOverviewDeleteSchema,
  ExportAnnualOverviewListingSchema,
  ExportAnnualOverviewReadSchema,
  ExportRibContentListingSchema,
  ExportRibCreateSchema,
  ExportRibDeleteSchema,
  ExportRibListingSchema,
  ExportRibReadSchema,
  ExportStatementCardContentListingSchema,
  ExportStatementCardCsvCreateSchema,
  ExportStatementCardCsvDeleteSchema,
  ExportStatementCardCsvListingSchema,
  ExportStatementCardCsvReadSchema,
  ExportStatementCardListingSchema,
  ExportStatementCardPdfCreateSchema,
  ExportStatementCardPdfDeleteSchema,
  ExportStatementCardPdfListingSchema,
  ExportStatementCardPdfReadSchema,
  ExportStatementCardReadSchema,
  ExportStatementContentListingSchema,
  ExportStatementCreateSchema,
  ExportStatementDeleteSchema,
  ExportStatementListingSchema,
  ExportStatementPaymentContentListingSchema,
  ExportStatementPaymentCreateSchema,
  ExportStatementPaymentReadSchema,
  ExportStatementReadSchema,
  FeatureAnnouncementReadSchema,
  GeolocationSchema,
  IdealMerchantTransactionCreateSchema,
  IdealMerchantTransactionListingSchema,
  IdealMerchantTransactionReadSchema,
  InsightEventListingSchema,
  InsightListingSchema,
  InsightPreferenceDateListingSchema,
  InstallationCreateSchema,
  InstallationListingSchema,
  InstallationReadSchema,
  InstallationSchema,
  InstallationServerPublicKeyListingSchema,
  InvoiceByUserListingSchema,
  InvoiceByUserReadSchema,
  InvoiceExportPdfContentListingSchema,
  InvoiceListingSchema,
  InvoiceReadSchema,
  LabelMonetaryAccountSchema,
  LabelUserSchema,
  MasterCardActionListingSchema,
  MasterCardActionReadSchema,
  MasterCardIdentityCheckChallengeRequestUserReadSchema,
  MasterCardIdentityCheckChallengeRequestUserUpdateSchema,
  MasterCardPaymentListingSchema,
  MonetaryAccountBankCreateSchema,
  MonetaryAccountBankListingSchema,
  MonetaryAccountBankReadSchema,
  MonetaryAccountBankUpdateSchema,
  MonetaryAccountExternalListingSchema,
  MonetaryAccountExternalReadSchema,
  MonetaryAccountJointCreateSchema,
  MonetaryAccountJointListingSchema,
  MonetaryAccountJointReadSchema,
  MonetaryAccountJointUpdateSchema,
  MonetaryAccountListingSchema,
  MonetaryAccountReadSchema,
  MonetaryAccountSavingsCreateSchema,
  MonetaryAccountSavingsListingSchema,
  MonetaryAccountSavingsReadSchema,
  MonetaryAccountSavingsUpdateSchema,
  MonetaryAccountSettingSchema,
  NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema,
  NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema,
  NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema,
  NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema,
  NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema,
  NoteAttachmentBunqMeFundraiserResultCreateSchema,
  NoteAttachmentBunqMeFundraiserResultDeleteSchema,
  NoteAttachmentBunqMeFundraiserResultListingSchema,
  NoteAttachmentBunqMeFundraiserResultReadSchema,
  NoteAttachmentBunqMeFundraiserResultUpdateSchema,
  NoteAttachmentDraftPaymentCreateSchema,
  NoteAttachmentDraftPaymentDeleteSchema,
  NoteAttachmentDraftPaymentListingSchema,
  NoteAttachmentDraftPaymentReadSchema,
  NoteAttachmentDraftPaymentUpdateSchema,
  NoteAttachmentIdealMerchantTransactionCreateSchema,
  NoteAttachmentIdealMerchantTransactionDeleteSchema,
  NoteAttachmentIdealMerchantTransactionListingSchema,
  NoteAttachmentIdealMerchantTransactionReadSchema,
  NoteAttachmentIdealMerchantTransactionUpdateSchema,
  NoteAttachmentMasterCardActionCreateSchema,
  NoteAttachmentMasterCardActionDeleteSchema,
  NoteAttachmentMasterCardActionListingSchema,
  NoteAttachmentMasterCardActionReadSchema,
  NoteAttachmentMasterCardActionUpdateSchema,
  NoteAttachmentPaymentBatchCreateSchema,
  NoteAttachmentPaymentBatchDeleteSchema,
  NoteAttachmentPaymentBatchListingSchema,
  NoteAttachmentPaymentBatchReadSchema,
  NoteAttachmentPaymentBatchUpdateSchema,
  NoteAttachmentPaymentCreateSchema,
  NoteAttachmentPaymentDeleteSchema,
  NoteAttachmentPaymentListingSchema,
  NoteAttachmentPaymentReadSchema,
  NoteAttachmentPaymentUpdateSchema,
  NoteAttachmentRequestInquiryBatchCreateSchema,
  NoteAttachmentRequestInquiryBatchDeleteSchema,
  NoteAttachmentRequestInquiryBatchListingSchema,
  NoteAttachmentRequestInquiryBatchReadSchema,
  NoteAttachmentRequestInquiryBatchUpdateSchema,
  NoteAttachmentRequestInquiryCreateSchema,
  NoteAttachmentRequestInquiryDeleteSchema,
  NoteAttachmentRequestInquiryListingSchema,
  NoteAttachmentRequestInquiryReadSchema,
  NoteAttachmentRequestInquiryUpdateSchema,
  NoteAttachmentRequestResponseCreateSchema,
  NoteAttachmentRequestResponseDeleteSchema,
  NoteAttachmentRequestResponseListingSchema,
  NoteAttachmentRequestResponseReadSchema,
  NoteAttachmentRequestResponseUpdateSchema,
  NoteAttachmentScheduleInstanceCreateSchema,
  NoteAttachmentScheduleInstanceDeleteSchema,
  NoteAttachmentScheduleInstanceListingSchema,
  NoteAttachmentScheduleInstanceReadSchema,
  NoteAttachmentScheduleInstanceUpdateSchema,
  NoteAttachmentSchedulePaymentBatchCreateSchema,
  NoteAttachmentSchedulePaymentBatchDeleteSchema,
  NoteAttachmentSchedulePaymentBatchListingSchema,
  NoteAttachmentSchedulePaymentBatchReadSchema,
  NoteAttachmentSchedulePaymentBatchUpdateSchema,
  NoteAttachmentSchedulePaymentCreateSchema,
  NoteAttachmentSchedulePaymentDeleteSchema,
  NoteAttachmentSchedulePaymentListingSchema,
  NoteAttachmentSchedulePaymentReadSchema,
  NoteAttachmentSchedulePaymentUpdateSchema,
  NoteAttachmentSofortMerchantTransactionCreateSchema,
  NoteAttachmentSofortMerchantTransactionDeleteSchema,
  NoteAttachmentSofortMerchantTransactionListingSchema,
  NoteAttachmentSofortMerchantTransactionReadSchema,
  NoteAttachmentSofortMerchantTransactionUpdateSchema,
  NoteAttachmentWhitelistResultCreateSchema,
  NoteAttachmentWhitelistResultDeleteSchema,
  NoteAttachmentWhitelistResultListingSchema,
  NoteAttachmentWhitelistResultReadSchema,
  NoteAttachmentWhitelistResultUpdateSchema,
  NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema,
  NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema,
  NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema,
  NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema,
  NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema,
  NoteTextBunqMeFundraiserResultCreateSchema,
  NoteTextBunqMeFundraiserResultDeleteSchema,
  NoteTextBunqMeFundraiserResultListingSchema,
  NoteTextBunqMeFundraiserResultReadSchema,
  NoteTextBunqMeFundraiserResultUpdateSchema,
  NoteTextDraftPaymentCreateSchema,
  NoteTextDraftPaymentDeleteSchema,
  NoteTextDraftPaymentListingSchema,
  NoteTextDraftPaymentReadSchema,
  NoteTextDraftPaymentUpdateSchema,
  NoteTextIdealMerchantTransactionCreateSchema,
  NoteTextIdealMerchantTransactionDeleteSchema,
  NoteTextIdealMerchantTransactionListingSchema,
  NoteTextIdealMerchantTransactionReadSchema,
  NoteTextIdealMerchantTransactionUpdateSchema,
  NoteTextMasterCardActionCreateSchema,
  NoteTextMasterCardActionDeleteSchema,
  NoteTextMasterCardActionListingSchema,
  NoteTextMasterCardActionReadSchema,
  NoteTextMasterCardActionUpdateSchema,
  NoteTextPaymentBatchCreateSchema,
  NoteTextPaymentBatchDeleteSchema,
  NoteTextPaymentBatchListingSchema,
  NoteTextPaymentBatchReadSchema,
  NoteTextPaymentBatchUpdateSchema,
  NoteTextPaymentCreateSchema,
  NoteTextPaymentDeleteSchema,
  NoteTextPaymentListingSchema,
  NoteTextPaymentReadSchema,
  NoteTextPaymentUpdateSchema,
  NoteTextRequestInquiryBatchCreateSchema,
  NoteTextRequestInquiryBatchDeleteSchema,
  NoteTextRequestInquiryBatchListingSchema,
  NoteTextRequestInquiryBatchReadSchema,
  NoteTextRequestInquiryBatchUpdateSchema,
  NoteTextRequestInquiryCreateSchema,
  NoteTextRequestInquiryDeleteSchema,
  NoteTextRequestInquiryListingSchema,
  NoteTextRequestInquiryReadSchema,
  NoteTextRequestInquiryUpdateSchema,
  NoteTextRequestResponseCreateSchema,
  NoteTextRequestResponseDeleteSchema,
  NoteTextRequestResponseListingSchema,
  NoteTextRequestResponseReadSchema,
  NoteTextRequestResponseUpdateSchema,
  NoteTextScheduleInstanceCreateSchema,
  NoteTextScheduleInstanceDeleteSchema,
  NoteTextScheduleInstanceListingSchema,
  NoteTextScheduleInstanceReadSchema,
  NoteTextScheduleInstanceUpdateSchema,
  NoteTextSchedulePaymentBatchCreateSchema,
  NoteTextSchedulePaymentBatchDeleteSchema,
  NoteTextSchedulePaymentBatchListingSchema,
  NoteTextSchedulePaymentBatchReadSchema,
  NoteTextSchedulePaymentBatchUpdateSchema,
  NoteTextSchedulePaymentCreateSchema,
  NoteTextSchedulePaymentDeleteSchema,
  NoteTextSchedulePaymentListingSchema,
  NoteTextSchedulePaymentReadSchema,
  NoteTextSchedulePaymentUpdateSchema,
  NoteTextSofortMerchantTransactionCreateSchema,
  NoteTextSofortMerchantTransactionDeleteSchema,
  NoteTextSofortMerchantTransactionListingSchema,
  NoteTextSofortMerchantTransactionReadSchema,
  NoteTextSofortMerchantTransactionUpdateSchema,
  NoteTextWhitelistResultCreateSchema,
  NoteTextWhitelistResultDeleteSchema,
  NoteTextWhitelistResultListingSchema,
  NoteTextWhitelistResultReadSchema,
  NoteTextWhitelistResultUpdateSchema,
  NotificationFilterEmailCreateSchema,
  NotificationFilterEmailListingSchema,
  NotificationFilterEmailSchema,
  NotificationFilterPushCreateSchema,
  NotificationFilterPushListingSchema,
  NotificationFilterPushSchema,
  NotificationFilterSchema,
  NotificationFilterUrlCreateSchema,
  NotificationFilterUrlListingSchema,
  NotificationFilterUrlMonetaryAccountCreateSchema,
  NotificationFilterUrlMonetaryAccountListingSchema,
  NotificationFilterUrlSchema,
  OauthCallbackUrlCreateSchema,
  OauthCallbackUrlDeleteSchema,
  OauthCallbackUrlListingSchema,
  OauthCallbackUrlReadSchema,
  OauthCallbackUrlUpdateSchema,
  OauthClientCreateSchema,
  OauthClientListingSchema,
  OauthClientReadSchema,
  OauthClientUpdateSchema,
  PaymentAutoAllocateCreateSchema,
  PaymentAutoAllocateDefinitionListingSchema,
  PaymentAutoAllocateDefinitionSchema,
  PaymentAutoAllocateDeleteSchema,
  PaymentAutoAllocateInstanceListingSchema,
  PaymentAutoAllocateInstanceReadSchema,
  PaymentAutoAllocateInstanceSchema,
  PaymentAutoAllocateListingSchema,
  PaymentAutoAllocateReadSchema,
  PaymentAutoAllocateUpdateSchema,
  PaymentAutoAllocateUserListingSchema,
  PaymentBatchAnchoredPaymentSchema,
  PaymentBatchCreateSchema,
  PaymentBatchListingSchema,
  PaymentBatchReadSchema,
  PaymentBatchUpdateSchema,
  PaymentCreateSchema,
  PaymentListingSchema,
  PaymentReadSchema,
  PaymentSchema,
  PaymentServiceProviderCredentialCreateSchema,
  PaymentServiceProviderCredentialReadSchema,
  PaymentServiceProviderCredentialSchema,
  PaymentServiceProviderDraftPaymentCreateSchema,
  PaymentServiceProviderDraftPaymentListingSchema,
  PaymentServiceProviderDraftPaymentReadSchema,
  PaymentServiceProviderDraftPaymentUpdateSchema,
  PermittedIpCreateSchema,
  PermittedIpListingSchema,
  PermittedIpReadSchema,
  PermittedIpUpdateSchema,
  PlacePhotoLookupContentListingSchema,
  PointerSchema,
  RegistrySettlementCreateSchema,
  RegistrySettlementListingSchema,
  RegistrySettlementReadSchema,
  RelationUserSchema,
  RequestInquiryBatchCreateSchema,
  RequestInquiryBatchListingSchema,
  RequestInquiryBatchReadSchema,
  RequestInquiryBatchUpdateSchema,
  RequestInquiryCreateSchema,
  RequestInquiryListingSchema,
  RequestInquiryReadSchema,
  RequestInquiryReferenceSchema,
  RequestInquirySchema,
  RequestInquiryUpdateSchema,
  RequestReferenceSplitTheBillAnchorObjectSchema,
  RequestResponseListingSchema,
  RequestResponseReadSchema,
  RequestResponseUpdateSchema,
  RewardListingSchema,
  RewardReadSchema,
  RewardRecipientListingSchema,
  RewardRecipientReadSchema,
  RewardSenderListingSchema,
  RewardSenderReadSchema,
  SandboxUserCompanyCreateSchema,
  SandboxUserCompanySchema,
  SandboxUserPersonCreateSchema,
  SandboxUserPersonSchema,
  ScheduleAnchorObjectSchema,
  ScheduleInstanceAnchorObjectSchema,
  ScheduleInstanceListingSchema,
  ScheduleInstanceReadSchema,
  ScheduleInstanceUpdateSchema,
  ScheduleListingSchema,
  SchedulePaymentBatchCreateSchema,
  SchedulePaymentBatchDeleteSchema,
  SchedulePaymentBatchReadSchema,
  SchedulePaymentBatchUpdateSchema,
  SchedulePaymentCreateSchema,
  SchedulePaymentDeleteSchema,
  SchedulePaymentEntrySchema,
  SchedulePaymentListingSchema,
  SchedulePaymentReadSchema,
  SchedulePaymentUpdateSchema,
  ScheduleReadSchema,
  ScheduleSchema,
  ScheduleUserListingSchema,
  ServerErrorCreateSchema,
  ServerErrorSchema,
  SessionDeleteSchema,
  SessionServerCreateSchema,
  SessionServerSchema,
  ShareDetailSchema,
  ShareInviteMonetaryAccountInquiryCreateSchema,
  ShareInviteMonetaryAccountInquiryListingSchema,
  ShareInviteMonetaryAccountInquiryReadSchema,
  ShareInviteMonetaryAccountInquiryUpdateSchema,
  ShareInviteMonetaryAccountResponseListingSchema,
  ShareInviteMonetaryAccountResponseReadSchema,
  ShareInviteMonetaryAccountResponseUpdateSchema,
  SofortMerchantTransactionListingSchema,
  SofortMerchantTransactionReadSchema,
  TaxResidentSchema,
  TokenQrRequestIdealCreateSchema,
  TokenQrRequestSofortCreateSchema,
  TransferwiseAccountQuoteCreateSchema,
  TransferwiseAccountQuoteDeleteSchema,
  TransferwiseAccountQuoteListingSchema,
  TransferwiseAccountQuoteReadSchema,
  TransferwiseAccountRequirementCreateSchema,
  TransferwiseAccountRequirementListingSchema,
  TransferwiseCurrencyListingSchema,
  TransferwiseQuoteCreateSchema,
  TransferwiseQuoteReadSchema,
  TransferwiseQuoteSchema,
  TransferwiseQuoteTemporaryCreateSchema,
  TransferwiseQuoteTemporaryReadSchema,
  TransferwiseRequirementFieldSchema,
  TransferwiseTransferCreateSchema,
  TransferwiseTransferListingSchema,
  TransferwiseTransferReadSchema,
  TransferwiseTransferRequirementCreateSchema,
  TransferwiseUserCreateSchema,
  TransferwiseUserListingSchema,
  TranslinkTransactionCreateSchema,
  TranslinkTransactionListingSchema,
  TranslinkTransactionReadSchema,
  TreeProgressListingSchema,
  UboSchema,
  UserCompanyNameListingSchema,
  UserCompanyReadSchema,
  UserCompanyUpdateSchema,
  UserCredentialPasswordIpListingSchema,
  UserCredentialPasswordIpReadSchema,
  UserLegalNameListingSchema,
  UserListingSchema,
  UserPaymentServiceProviderReadSchema,
  UserPersonReadSchema,
  UserPersonUpdateSchema,
  UserReadSchema,
  WhitelistSddListingSchema,
  WhitelistSddMonetaryAccountPayingListingSchema,
  WhitelistSddMonetaryAccountPayingReadSchema,
  WhitelistSddOneOffCreateSchema,
  WhitelistSddOneOffDeleteSchema,
  WhitelistSddOneOffListingSchema,
  WhitelistSddOneOffReadSchema,
  WhitelistSddOneOffUpdateSchema,
  WhitelistSddReadSchema,
  WhitelistSddRecurringCreateSchema,
  WhitelistSddRecurringDeleteSchema,
  WhitelistSddRecurringListingSchema,
  WhitelistSddRecurringReadSchema,
  WhitelistSddRecurringUpdateSchema,
} from './components'

export const contract = {
  postAttachmentPublic: oc
    .route({
      method: 'POST',
      path: '/attachment-public',
      tags: ['attachment-public'],
      description:
        'Create a new public attachment. Create a POST request with a payload that contains a binary representation of the file, without any JSON wrapping. Make sure you define the MIME type (i.e. image/jpeg, or image/png) in the Content-Type header. You are required to provide a description of the attachment using the X-Bunq-Attachment-Description header.',
      successDescription:
        'This call is used to upload an attachment that can be referenced to as an avatar (through the Avatar endpoint) or in a tab sent. Attachments supported are png, jpg and gif.',
    })
    .input(AttachmentPublicSchema)
    .output(AttachmentPublicCreateSchema),
  getAttachmentPublicAttachmentPublicUUIDContent: oc
    .route({
      method: 'GET',
      path: '/attachment-public/{attachment-publicUUID}/content',
      tags: ['content'],
      description: 'Get the raw content of a specific attachment.',
      successDescription:
        'Fetch the raw content of a public attachment with given ID. The raw content is the binary representation of a file, without any JSON wrapping.',
    })
    .input(v.object({ 'attachment-publicUUID': v.string() }))
    .output(v.array(AttachmentPublicContentListingSchema)),
  getAttachmentPublicItemId: oc
    .route({
      method: 'GET',
      path: '/attachment-public/{itemId}',
      tags: ['attachment-public'],
      description:
        "Get a specific attachment's metadata through its UUID. The Content-Type header of the response will describe the MIME type of the attachment file.",
      successDescription:
        'This call is used to upload an attachment that can be referenced to as an avatar (through the Avatar endpoint) or in a tab sent. Attachments supported are png, jpg and gif.',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(AttachmentPublicReadSchema),
  postAvatar: oc
    .route({
      method: 'POST',
      path: '/avatar',
      tags: ['avatar'],
      description:
        'Avatars are public images used to represent you or your company. Avatars are used to represent users, monetary accounts and cash registers. Avatars cannot be deleted, only replaced. Avatars can be updated after uploading the image you would like to use through AttachmentPublic. Using the attachment_public_uuid which is returned you can update your Avatar. Avatars used for cash registers and company accounts will be reviewed by bunq.',
      successDescription:
        'Avatars are public images used to represent you or your company. Avatars are used to represent users, monetary accounts and cash registers. Avatars cannot be deleted, only replaced. Avatars can be updated after uploading the image you would like to use through AttachmentPublic. Using the attachment_public_uuid which is returned you can update your Avatar. Avatars used for cash registers and company accounts will be reviewed by bunq.',
    })
    .input(AvatarSchema)
    .output(AvatarCreateSchema),
  getAvatarItemId: oc
    .route({
      method: 'GET',
      path: '/avatar/{itemId}',
      tags: ['avatar'],
      description:
        'Avatars are public images used to represent you or your company. Avatars are used to represent users, monetary accounts and cash registers. Avatars cannot be deleted, only replaced. Avatars can be updated after uploading the image you would like to use through AttachmentPublic. Using the attachment_public_uuid which is returned you can update your Avatar. Avatars used for cash registers and company accounts will be reviewed by bunq.',
      successDescription:
        'Avatars are public images used to represent you or your company. Avatars are used to represent users, monetary accounts and cash registers. Avatars cannot be deleted, only replaced. Avatars can be updated after uploading the image you would like to use through AttachmentPublic. Using the attachment_public_uuid which is returned you can update your Avatar. Avatars used for cash registers and company accounts will be reviewed by bunq.',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(AvatarReadSchema),
  getDevice: oc
    .route({
      method: 'GET',
      path: '/device',
      tags: ['device'],
      description:
        'Get a collection of Devices. A Device is either a DevicePhone or a DeviceServer.',
      successDescription:
        'Used to get a Device or a listing of Devices. Creating a DeviceServer should happen via /device-server',
    })
    .output(v.array(DeviceListingSchema)),
  getDeviceServer: oc
    .route({
      method: 'GET',
      path: '/device-server',
      tags: ['device-server'],
      description: 'Get a collection of all the DeviceServers you have created.',
      successDescription:
        'After having created an Installation you can now create a DeviceServer. A DeviceServer is needed to do a login call with session-server.',
    })
    .output(v.array(DeviceServerListingSchema)),
  postDeviceServer: oc
    .route({
      method: 'POST',
      path: '/device-server',
      tags: ['device-server'],
      description:
        'Create a new DeviceServer providing the installation token in the header and signing the request with the private part of the key you used to create the installation. The API Key that you are using will be bound to the IP address of the DeviceServer which you have created.<br/><br/>Using a Wildcard API Key gives you the freedom to make API calls even if the IP address has changed after the POST device-server.<br/><br/>Find out more at this link <a href="https:/bunq.com/en/apikey-dynamic-ip" target="_blank">https:/bunq.com/en/apikey-dynamic-ip</a>.',
      successDescription:
        'After having created an Installation you can now create a DeviceServer. A DeviceServer is needed to do a login call with session-server.',
    })
    .input(DeviceServerSchema)
    .output(DeviceServerCreateSchema),
  getDeviceServerItemId: oc
    .route({
      method: 'GET',
      path: '/device-server/{itemId}',
      tags: ['device-server'],
      description: 'Get one of your DeviceServers.',
      successDescription:
        'After having created an Installation you can now create a DeviceServer. A DeviceServer is needed to do a login call with session-server.',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(DeviceServerReadSchema),
  getDeviceItemId: oc
    .route({
      method: 'GET',
      path: '/device/{itemId}',
      tags: ['device'],
      description: 'Get a single Device. A Device is either a DevicePhone or a DeviceServer.',
      successDescription:
        'Used to get a Device or a listing of Devices. Creating a DeviceServer should happen via /device-server',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(DeviceReadSchema),
  getInstallation: oc
    .route({
      method: 'GET',
      path: '/installation',
      tags: ['installation'],
      description:
        'You must have an active session to make this call. This call returns the Id of the the Installation you are using in your session.',
      successDescription:
        'Installation is used to tell the server about the public key of your key pair. The server uses this key to verify your subsequent calls, which need to be signed with your own private key. Additionally, you can use the token you get from an Installation to authenticate the registration of a new device.',
    })
    .output(v.array(InstallationListingSchema)),
  postInstallation: oc
    .route({
      method: 'POST',
      path: '/installation',
      tags: ['installation'],
      description:
        'This is the only API call that does not require you to use the "X-Bunq-Client-Authentication" and "X-Bunq-Client-Signature" headers.\n You provide the server with the public part of the key pair that you are going to use to create the value of the signature header for all future API calls. The server creates an installation for you. Store the Installation Token and ServerPublicKey from the response. This token is used in the "X-Bunq-Client-Authentication" header for the creation of a DeviceServer and SessionServer.',
      successDescription:
        'Installation is used to tell the server about the public key of your key pair. The server uses this key to verify your subsequent calls, which need to be signed with your own private key. Additionally, you can use the token you get from an Installation to authenticate the registration of a new device.',
    })
    .input(InstallationSchema)
    .output(InstallationCreateSchema),
  getInstallationInstallationIDServerPublicKey: oc
    .route({
      method: 'GET',
      path: '/installation/{installationID}/server-public-key',
      tags: ['server-public-key'],
      description: 'Show the ServerPublicKey for this Installation.',
      successDescription:
        'Using /installation/_/server-public-key you can request the ServerPublicKey again. This is done by referring to the id of the Installation.',
    })
    .input(
      v.object({
        installationID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(InstallationServerPublicKeyListingSchema)),
  getInstallationItemId: oc
    .route({
      method: 'GET',
      path: '/installation/{itemId}',
      tags: ['installation'],
      description:
        'You must have an active session to make this call. This call is used to check whether the Id you provide is the Id of your current installation or not.',
      successDescription:
        'Installation is used to tell the server about the public key of your key pair. The server uses this key to verify your subsequent calls, which need to be signed with your own private key. Additionally, you can use the token you get from an Installation to authenticate the registration of a new device.',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(InstallationReadSchema),
  postPaymentServiceProviderCredential: oc
    .route({
      method: 'POST',
      path: '/payment-service-provider-credential',
      tags: ['payment-service-provider-credential'],
      description: 'Register a Payment Service Provider and provide credentials',
      successDescription: 'Register a Payment Service Provider and provide credentials',
    })
    .input(PaymentServiceProviderCredentialSchema)
    .output(PaymentServiceProviderCredentialCreateSchema),
  getPaymentServiceProviderCredentialItemId: oc
    .route({
      method: 'GET',
      path: '/payment-service-provider-credential/{itemId}',
      tags: ['payment-service-provider-credential'],
      description: 'Register a Payment Service Provider and provide credentials',
      successDescription: 'Register a Payment Service Provider and provide credentials',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(PaymentServiceProviderCredentialReadSchema),
  getPlaceLookupPlaceLookupIDPhotoPhotoIDContent: oc
    .route({
      method: 'GET',
      path: '/place-lookup/{place-lookupID}/photo/{photoID}/content',
      tags: ['content'],
      description: 'View endpoint for place opening periods.',
      successDescription: 'View endpoint for place opening periods.',
    })
    .input(
      v.object({
        'place-lookupID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        photoID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(PlacePhotoLookupContentListingSchema)),
  postSandboxUserCompany: oc
    .route({
      method: 'POST',
      path: '/sandbox-user-company',
      tags: ['sandbox-user-company'],
      description: 'Used to create a sandbox userCompany.',
      successDescription: 'Used to create a sandbox userCompany.',
    })
    .input(SandboxUserCompanySchema)
    .output(SandboxUserCompanyCreateSchema),
  postSandboxUserPerson: oc
    .route({
      method: 'POST',
      path: '/sandbox-user-person',
      tags: ['sandbox-user-person'],
      description: 'Used to create a sandbox userPerson.',
      successDescription: 'Used to create a sandbox userPerson.',
    })
    .input(SandboxUserPersonSchema)
    .output(SandboxUserPersonCreateSchema),
  postServerError: oc
    .route({
      method: 'POST',
      path: '/server-error',
      tags: ['server-error'],
      description: 'An endpoint that will always throw an error.',
      successDescription: 'An endpoint that will always throw an error.',
    })
    .input(ServerErrorSchema)
    .output(ServerErrorCreateSchema),
  postSessionServer: oc
    .route({
      method: 'POST',
      path: '/session-server',
      tags: ['session-server'],
      description:
        'Create a new session for a DeviceServer. Provide the Installation token in the "X-Bunq-Client-Authentication" header. And don\'t forget to create the "X-Bunq-Client-Signature" header. The response contains a Session token that should be used for as the "X-Bunq-Client-Authentication" header for all future API calls. The ip address making this call needs to match the ip address bound to your API key.',
      successDescription:
        'Once you have created an Installation and a DeviceServer with that Installation, then you are ready to start a session! A session expires after the same amount of time you have set for Auto Logout in your user account. By default this is 1 week. If a request is made 30 seconds before a session expires, it will be extended from that moment by your auto logout time, but never by more than 5 minutes.',
    })
    .input(SessionServerSchema)
    .output(SessionServerCreateSchema),
  deleteSessionItemId: oc
    .route({
      method: 'DELETE',
      path: '/session/{itemId}',
      tags: ['session'],
      description: 'Deletes the current session.',
      successDescription: 'Endpoint for operations over the current session.',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(SessionDeleteSchema),
  getUser: oc
    .route({
      method: 'GET',
      path: '/user',
      tags: ['user'],
      description: 'Get a collection of all available users.',
      successDescription:
        'Using this call you can retrieve information of the user you are logged in as. This includes your user id, which is referred to in endpoints.',
    })
    .output(v.array(UserListingSchema)),
  getUserCompanyItemId: oc
    .route({
      method: 'GET',
      path: '/user-company/{itemId}',
      tags: ['user-company'],
      description: 'Get a specific company.',
      successDescription:
        'With UserCompany you can retrieve information regarding the authenticated UserCompany and update specific fields.<br/><br/>Notification filters can be set on a UserCompany level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(UserCompanyReadSchema),
  putUserCompanyItemId: oc
    .route({
      method: 'PUT',
      path: '/user-company/{itemId}',
      tags: ['user-company'],
      description: "Modify a specific company's data.",
      successDescription:
        'With UserCompany you can retrieve information regarding the authenticated UserCompany and update specific fields.<br/><br/>Notification filters can be set on a UserCompany level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        address_main: v.optional(AddressSchema),
        address_postal: v.optional(AddressSchema),
        alias: v.optional(
          v.pipe(
            v.array(PointerSchema),
            v.description('The aliases of the account.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        avatar: v.optional(AvatarSchema),
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The public UUID of the company's avatar."),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        billing_contract: v.optional(
          v.pipe(
            v.array(BillingContractSubscriptionSchema),
            v.description('The subscription of the company.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        chamber_of_commerce_number: v.optional(
          v.pipe(
            v.string(),
            v.description("The company's chamber of commerce number."),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        counter_bank_iban: v.optional(
          v.pipe(
            v.string(),
            v.description("The company's other bank account IBAN, through which we verify it."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        country: v.optional(
          v.pipe(
            v.string(),
            v.description('The country as an ISO 3166-1 alpha-2 country code.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the company object's creation."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        customer: v.optional(CustomerSchema),
        customer_limit: v.optional(CustomerLimitSchema),
        daily_limit_without_confirmation_login: v.optional(AmountSchema),
        deny_reason: v.optional(
          v.pipe(
            v.string(),
            v.description('The user deny reason.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        directors: v.optional(
          v.pipe(
            v.array(LabelUserSchema),
            v.description("The existing bunq aliases for the company's directors."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        display_name: v.optional(
          v.pipe(
            v.string(),
            v.description("The company's display name."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the modified company.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        legal_form: v.optional(
          v.pipe(
            v.string(),
            v.description("The company's legal form."),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The company name.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        notification_filters: v.optional(
          v.pipe(
            v.array(NotificationFilterSchema),
            v.description(
              'The types of notifications that will result in a push notification or URL callback for this UserCompany.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        public_nick_name: v.optional(
          v.pipe(
            v.string(),
            v.description("The company's public nick name."),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        public_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The company's public UUID."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        region: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        relations: v.optional(
          v.pipe(
            v.array(RelationUserSchema),
            v.description('The relations for this user.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        sector_of_industry: v.optional(
          v.pipe(
            v.string(),
            v.description('The sector of industry.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        session_timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The setting for the session timeout of the company in seconds.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The user status. Can be: ACTIVE, SIGNUP, RECOVERY.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        sub_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        tax_resident: v.optional(
          v.pipe(
            v.array(TaxResidentSchema),
            v.description("The user's tax residence numbers for different countries."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        type_of_business_entity: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of business entity.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        ubo: v.optional(
          v.pipe(
            v.array(UboSchema),
            v.description(
              "The names of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the company object's last update."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        version_terms_of_service: v.optional(
          v.pipe(
            v.string(),
            v.description('The version of the terms of service accepted by the user.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(UserCompanyUpdateSchema),
  getUserCompanyUserCompanyIDName: oc
    .route({
      method: 'GET',
      path: '/user-company/{user-companyID}/name',
      tags: ['name'],
      description: 'Return all the known (trade) names for a specific user company.',
      successDescription:
        'Endpoint for getting all the known (trade) names for a user company. This is needed for updating the user name, as we only accept legal or trade names.',
    })
    .input(
      v.object({
        'user-companyID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(UserCompanyNameListingSchema)),
  getUserPaymentServiceProviderItemId: oc
    .route({
      method: 'GET',
      path: '/user-payment-service-provider/{itemId}',
      tags: ['user-payment-service-provider'],
      description: 'Used to view UserPaymentServiceProvider for session creation.',
      successDescription: 'Used to view UserPaymentServiceProvider for session creation.',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(UserPaymentServiceProviderReadSchema),
  getUserPersonItemId: oc
    .route({
      method: 'GET',
      path: '/user-person/{itemId}',
      tags: ['user-person'],
      description: 'Get a specific person.',
      successDescription:
        'With UserPerson you can retrieve information regarding the authenticated UserPerson and update specific fields.<br/><br/>Notification filters can be set on a UserPerson level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(UserPersonReadSchema),
  putUserPersonItemId: oc
    .route({
      method: 'PUT',
      path: '/user-person/{itemId}',
      tags: ['user-person'],
      description: "Modify a specific person object's data.",
      successDescription:
        'With UserPerson you can retrieve information regarding the authenticated UserPerson and update specific fields.<br/><br/>Notification filters can be set on a UserPerson level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        address_main: v.optional(AddressSchema),
        address_postal: v.optional(AddressSchema),
        alias: v.optional(
          v.pipe(
            v.array(PointerSchema),
            v.description('The aliases of the user.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        avatar: v.optional(AvatarSchema),
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The public UUID of the user's avatar."),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        country_of_birth: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The person's country of birth. Formatted as a SO 3166-1 alpha-2 country code.",
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the person object's creation."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        daily_limit_without_confirmation_login: v.optional(AmountSchema),
        date_of_birth: v.optional(
          v.pipe(
            v.string(),
            v.description("The person's date of birth. Accepts ISO8601 date formats."),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        display_name: v.optional(
          v.pipe(
            v.string(),
            v.description('The display name for the person.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        document_back_attachment_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The reference to the uploaded picture/scan of the back side of the identification document.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        document_country_of_issuance: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The country which issued the identification document the person registered with.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        document_front_attachment_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The reference to the uploaded picture/scan of the front side of the identification document.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        document_number: v.optional(
          v.pipe(
            v.string(),
            v.description('The identification document number the person registered with.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        document_type: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of identification document the person registered with.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        first_name: v.optional(
          v.pipe(
            v.string(),
            v.description("The person's first name."),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        gender: v.optional(
          v.pipe(
            v.string(),
            v.description("The person's gender. Can be MALE, FEMALE or UNKNOWN."),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the modified person object.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        last_name: v.optional(
          v.pipe(
            v.string(),
            v.description("The person's last name."),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        legal_guardian_alias: v.optional(PointerSchema),
        legal_name: v.optional(
          v.pipe(
            v.string(),
            v.description("The person's legal name."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        middle_name: v.optional(
          v.pipe(
            v.string(),
            v.description("The person's middle name."),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        nationality: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The person's nationality. Formatted as a SO 3166-1 alpha-2 country code.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        notification_filters: v.optional(
          v.pipe(
            v.array(NotificationFilterSchema),
            v.description(
              'The types of notifications that will result in a push notification or URL callback for this UserPerson.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        place_of_birth: v.optional(
          v.pipe(
            v.string(),
            v.description("The person's place of birth."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        public_nick_name: v.optional(
          v.pipe(
            v.string(),
            v.description('The public nick name for the person.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        public_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The person's public UUID."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        region: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        relations: v.optional(
          v.pipe(
            v.array(RelationUserSchema),
            v.description('The relations for this user.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        session_timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The setting for the session timeout of the user in seconds.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        signup_track_type: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of signup track the user is following.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user status. The user status. Can be: ACTIVE, BLOCKED, SIGNUP, RECOVERY, DENIED or ABORTED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        sub_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        subscription_type: v.optional(
          v.pipe(
            v.string(),
            v.description('The subscription type the user should start on.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        tax_resident: v.optional(
          v.pipe(
            v.array(TaxResidentSchema),
            v.description("The user's tax residence numbers for different countries."),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the person object's last update."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        version_terms_of_service: v.optional(
          v.pipe(
            v.string(),
            v.description('The version of the terms of service accepted by the user.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(UserPersonUpdateSchema),
  getUserItemId: oc
    .route({
      method: 'GET',
      path: '/user/{itemId}',
      tags: ['user'],
      description: 'Get a specific user.',
      successDescription:
        'Using this call you can retrieve information of the user you are logged in as. This includes your user id, which is referred to in endpoints.',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(UserReadSchema),
  getUserUserIDAttachmentAttachmentIDContent: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/attachment/{attachmentID}/content',
      tags: ['content'],
      description: 'Get the raw content of a specific attachment.',
      successDescription:
        'Fetch the raw content of a user attachment with given ID. The raw content is the binary representation of a file, without any JSON wrapping.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attachmentID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(AttachmentUserContentListingSchema)),
  getUserUserIDAttachmentItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/attachment/{itemId}',
      tags: ['attachment'],
      description:
        'Get a specific attachment. The header of the response contains the content-type of the attachment.',
      successDescription:
        'This call is used to upload an attachment that is accessible only by a specific user. This can be used for example to upload passport scans or other documents. Attachments supported are png, jpg and gif.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(AttachmentUserReadSchema),
  getUserUserIDBillingContractSubscription: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/billing-contract-subscription',
      tags: ['billing-contract-subscription'],
      description: 'Get all subscription billing contract for the authenticated user.',
      successDescription: 'Show the subscription billing contract for the authenticated user.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(BillingContractSubscriptionListingSchema)),
  getUserUserIDBunqmeFundraiserProfile: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/bunqme-fundraiser-profile',
      tags: ['bunqme-fundraiser-profile'],
      description: 'bunq.me public profile of the user.',
      successDescription: 'bunq.me public profile of the user.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(BunqMeFundraiserProfileUserListingSchema)),
  getUserUserIDBunqmeFundraiserProfileItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/bunqme-fundraiser-profile/{itemId}',
      tags: ['bunqme-fundraiser-profile'],
      description: 'bunq.me public profile of the user.',
      successDescription: 'bunq.me public profile of the user.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(BunqMeFundraiserProfileUserReadSchema),
  getUserUserIDCard: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/card',
      tags: ['card'],
      description: 'Return all the cards available to the user.',
      successDescription: 'Endpoint for retrieving details for the cards the user has access to.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(CardListingSchema)),
  postUserUserIDCardBatch: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/card-batch',
      tags: ['card-batch'],
      description: 'Used to update multiple cards in a batch.',
      successDescription: 'Used to update multiple cards in a batch.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cards: v.pipe(
          v.array(CardBatchEntrySchema),
          v.description('The cards that need to be updated.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      }),
    )
    .output(CardBatchCreateSchema),
  postUserUserIDCardBatchReplace: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/card-batch-replace',
      tags: ['card-batch-replace'],
      description: 'Used to replace multiple cards in a batch.',
      successDescription: 'Used to replace multiple cards in a batch.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cards: v.pipe(
          v.array(CardBatchReplaceEntrySchema),
          v.description('The cards that need to be replaced.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      }),
    )
    .output(CardBatchReplaceCreateSchema),
  postUserUserIDCardCredit: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/card-credit',
      tags: ['card-credit'],
      description: 'Create a new credit card request.',
      successDescription:
        'With bunq it is possible to order credit cards that can then be connected with each one of the monetary accounts the user has access to (including connected accounts).',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        alias: v.optional(PointerSchema),
        monetary_account_id_fallback: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        name_on_card: v.pipe(
          v.string(),
          v.description(
            "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
          ),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        order_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        pin_code_assignment: v.optional(
          v.pipe(
            v.array(CardPinAssignmentSchema),
            v.description('Array of Types, PINs, account IDs assigned to the card.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        preferred_name_on_card: v.optional(
          v.pipe(
            v.string(),
            v.description("The user's preferred name that can be put on the card."),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        product_type: v.pipe(
          v.string(),
          v.description('The product type of the card to order.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        second_line: v.pipe(
          v.string(),
          v.description(
            'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
          ),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        type: v.pipe(
          v.string(),
          v.description('The type of card to order. Can be MASTERCARD.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      }),
    )
    .output(CardCreditCreateSchema),
  postUserUserIDCardDebit: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/card-debit',
      tags: ['card-debit'],
      description: 'Create a new debit card request.',
      successDescription:
        'With bunq it is possible to order debit cards that can then be connected with each one of the monetary accounts the user has access to (including connected accounts).',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        alias: v.optional(PointerSchema),
        monetary_account_id_fallback: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        name_on_card: v.pipe(
          v.string(),
          v.description(
            "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
          ),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        order_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        pin_code_assignment: v.optional(
          v.pipe(
            v.array(CardPinAssignmentSchema),
            v.description('Array of Types, PINs, account IDs assigned to the card.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        preferred_name_on_card: v.optional(
          v.pipe(
            v.string(),
            v.description("The user's preferred name that can be put on the card."),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        product_type: v.pipe(
          v.string(),
          v.description('The product type of the card to order.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        second_line: v.pipe(
          v.string(),
          v.description(
            'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
          ),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        type: v.pipe(
          v.string(),
          v.description('The type of card to order. Can be MAESTRO or MASTERCARD.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      }),
    )
    .output(CardDebitCreateSchema),
  getUserUserIDCardName: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/card-name',
      tags: ['card-name'],
      description: 'Return all the accepted card names for a specific user.',
      successDescription:
        'Endpoint for getting all the accepted card names for a user. As bunq do not allow total freedom in choosing the name that is going to be printed on the card, the following formats are accepted: Name Surname, N. Surname, N Surname or Surname.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(CardNameListingSchema)),
  getUserUserIDCardCardIDExportStatementCard: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/card/{cardID}/export-statement-card',
      tags: ['export-statement-card'],
      description:
        'Used to create new and read existing card statement exports. Statement exports can be created in either CSV or PDF file format.',
      successDescription:
        'Used to create new and read existing card statement exports. Statement exports can be created in either CSV or PDF file format.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cardID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(ExportStatementCardListingSchema)),
  getUserUserIDCardCardIDExportStatementCardCsv: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/card/{cardID}/export-statement-card-csv',
      tags: ['export-statement-card-csv'],
      description: 'Used to serialize ExportStatementCardCsv',
      successDescription: 'Used to serialize ExportStatementCardCsv',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cardID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(ExportStatementCardCsvListingSchema)),
  postUserUserIDCardCardIDExportStatementCardCsv: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/card/{cardID}/export-statement-card-csv',
      tags: ['export-statement-card-csv'],
      description: 'Used to serialize ExportStatementCardCsv',
      successDescription: 'Used to serialize ExportStatementCardCsv',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cardID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        date_end: v.pipe(
          v.string(),
          v.description('The end date for making statements.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        date_start: v.pipe(
          v.string(),
          v.description('The start date for making statements.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        regional_format: v.pipe(
          v.string(),
          v.description(
            'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
          ),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      }),
    )
    .output(ExportStatementCardCsvCreateSchema),
  getUserUserIDCardCardIDExportStatementCardCsvItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/card/{cardID}/export-statement-card-csv/{itemId}',
      tags: ['export-statement-card-csv'],
      description: 'Used to serialize ExportStatementCardCsv',
      successDescription: 'Used to serialize ExportStatementCardCsv',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cardID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ExportStatementCardCsvReadSchema),
  deleteUserUserIDCardCardIDExportStatementCardCsvItemId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userID}/card/{cardID}/export-statement-card-csv/{itemId}',
      tags: ['export-statement-card-csv'],
      description: 'Used to serialize ExportStatementCardCsv',
      successDescription: 'Used to serialize ExportStatementCardCsv',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cardID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ExportStatementCardCsvDeleteSchema),
  getUserUserIDCardCardIDExportStatementCardPdf: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/card/{cardID}/export-statement-card-pdf',
      tags: ['export-statement-card-pdf'],
      description: 'Used to serialize ExportStatementCardPdf',
      successDescription: 'Used to serialize ExportStatementCardPdf',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cardID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(ExportStatementCardPdfListingSchema)),
  postUserUserIDCardCardIDExportStatementCardPdf: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/card/{cardID}/export-statement-card-pdf',
      tags: ['export-statement-card-pdf'],
      description: 'Used to serialize ExportStatementCardPdf',
      successDescription: 'Used to serialize ExportStatementCardPdf',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cardID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        date_end: v.pipe(
          v.string(),
          v.description('The end date for making statements.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        date_start: v.pipe(
          v.string(),
          v.description('The start date for making statements.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      }),
    )
    .output(ExportStatementCardPdfCreateSchema),
  getUserUserIDCardCardIDExportStatementCardPdfItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/card/{cardID}/export-statement-card-pdf/{itemId}',
      tags: ['export-statement-card-pdf'],
      description: 'Used to serialize ExportStatementCardPdf',
      successDescription: 'Used to serialize ExportStatementCardPdf',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cardID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ExportStatementCardPdfReadSchema),
  deleteUserUserIDCardCardIDExportStatementCardPdfItemId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userID}/card/{cardID}/export-statement-card-pdf/{itemId}',
      tags: ['export-statement-card-pdf'],
      description: 'Used to serialize ExportStatementCardPdf',
      successDescription: 'Used to serialize ExportStatementCardPdf',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cardID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ExportStatementCardPdfDeleteSchema),
  getUserUserIDCardCardIDExportStatementCardExportStatementCardIDContent: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/card/{cardID}/export-statement-card/{export-statement-cardID}/content',
      tags: ['content'],
      description:
        "Fetch the raw content of a card statement export. The returned file format could be CSV or PDF depending on the statement format specified during the statement creation. The doc won't display the response of a request to get the content of a statement export.",
      successDescription:
        "Fetch the raw content of a card statement export. The returned file format could be CSV or PDF depending on the statement format specified during the statement creation. The doc won't display the response of a request to get the content of a statement export.",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cardID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'export-statement-cardID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(ExportStatementCardContentListingSchema)),
  getUserUserIDCardCardIDExportStatementCardItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/card/{cardID}/export-statement-card/{itemId}',
      tags: ['export-statement-card'],
      description:
        'Used to create new and read existing card statement exports. Statement exports can be created in either CSV or PDF file format.',
      successDescription:
        'Used to create new and read existing card statement exports. Statement exports can be created in either CSV or PDF file format.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cardID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ExportStatementCardReadSchema),
  getUserUserIDCardCardIDGeneratedCvc2: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/card/{cardID}/generated-cvc2',
      tags: ['generated-cvc2'],
      description: 'Get all generated CVC2 codes for a card.',
      successDescription: 'Endpoint for generating and retrieving a new CVC2 code.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cardID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(CardGeneratedCvc2ListingSchema)),
  postUserUserIDCardCardIDGeneratedCvc2: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/card/{cardID}/generated-cvc2',
      tags: ['generated-cvc2'],
      description: 'Generate a new CVC2 code for a card.',
      successDescription: 'Endpoint for generating and retrieving a new CVC2 code.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cardID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of generated cvc2. Can be STATIC or GENERATED.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(CardGeneratedCvc2CreateSchema),
  getUserUserIDCardCardIDGeneratedCvc2ItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/card/{cardID}/generated-cvc2/{itemId}',
      tags: ['generated-cvc2'],
      description: 'Get the details for a specific generated CVC2 code.',
      successDescription: 'Endpoint for generating and retrieving a new CVC2 code.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cardID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(CardGeneratedCvc2ReadSchema),
  putUserUserIDCardCardIDGeneratedCvc2ItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/card/{cardID}/generated-cvc2/{itemId}',
      tags: ['generated-cvc2'],
      description: 'Endpoint for generating and retrieving a new CVC2 code.',
      successDescription: 'Endpoint for generating and retrieving a new CVC2 code.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cardID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of generated cvc2. Can be STATIC or GENERATED.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(CardGeneratedCvc2UpdateSchema),
  postUserUserIDCardCardIDReplace: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/card/{cardID}/replace',
      tags: ['replace'],
      description: 'Request a card replacement.',
      successDescription:
        'It is possible to order a card replacement with the bunq API.<br/><br/>You can order up to one free card replacement per year. Additional replacement requests will be billed.<br/><br/>The card replacement will have the same expiry date and the same pricing as the old card, but it will have a new card number. You can change the description and optional the PIN through the card replacement endpoint.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cardID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name_on_card: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        pin_code_assignment: v.optional(
          v.pipe(
            v.array(CardPinAssignmentSchema),
            v.description('Array of Types, PINs, account IDs assigned to the card.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        preferred_name_on_card: v.optional(
          v.pipe(
            v.string(),
            v.description("The user's preferred name that can be put on the card."),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        second_line: v.optional(
          v.pipe(
            v.string(),
            v.description('The second line on the card.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
      }),
    )
    .output(CardReplaceCreateSchema),
  getUserUserIDCardItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/card/{itemId}',
      tags: ['card'],
      description: 'Return the details of a specific card.',
      successDescription: 'Endpoint for retrieving details for the cards the user has access to.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(CardReadSchema),
  putUserUserIDCardItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/card/{itemId}',
      tags: ['card'],
      description:
        'Update the card details. Allow to change pin code, status, limits, country permissions and the monetary account connected to the card. When the card has been received, it can be also activated through this endpoint.',
      successDescription: 'Endpoint for retrieving details for the cards the user has access to.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        activation_code: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'DEPRECATED: Activate a card by setting status to ACTIVE when the order_status is ACCEPTED_FOR_PRODUCTION.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        card_limit: v.optional(AmountSchema),
        card_limit_atm: v.optional(AmountSchema),
        country_permission: v.optional(
          v.pipe(
            v.array(CardCountryPermissionSchema),
            v.description(
              'The countries for which to grant (temporary) permissions to use the card.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        monetary_account_id_fallback: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        order_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The order status to set for the card. Set to CARD_REQUEST_PENDING to get a virtual card produced.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        pin_code: v.optional(
          v.pipe(
            v.string(),
            v.description('The plaintext pin code. Requests require encryption to be enabled.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        pin_code_assignment: v.optional(
          v.pipe(
            v.array(CardPinAssignmentSchema),
            v.description('Array of Types, PINs, account IDs assigned to the card.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        primary_account_numbers: v.optional(
          v.pipe(
            v.array(CardPrimaryAccountNumberSchema),
            v.description('Array of PANs and their attributes.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN or CANCELLED, and can only be set to LOST/STOLEN/CANCELLED when order status is ACCEPTED_FOR_PRODUCTION/DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Can only be set to DEACTIVATED after initial activation, i.e. order_status is DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Mind that all the possible choices (apart from ACTIVE and DEACTIVATED) are permanent and cannot be changed after.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(CardUpdateSchema),
  getUserUserIDCertificatePinned: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/certificate-pinned',
      tags: ['certificate-pinned'],
      description: 'List all the pinned certificate chain for the given user.',
      successDescription:
        'This endpoint allow you to pin the certificate chains to your account. These certificate chains are used for SSL validation whenever a callback is initiated to one of your https callback urls.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(CertificatePinnedListingSchema)),
  postUserUserIDCertificatePinned: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/certificate-pinned',
      tags: ['certificate-pinned'],
      description: 'Pin the certificate chain.',
      successDescription:
        'This endpoint allow you to pin the certificate chains to your account. These certificate chains are used for SSL validation whenever a callback is initiated to one of your https callback urls.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        certificate_chain: v.pipe(
          v.array(CertificateSchema),
          v.description('The certificate chain in .PEM format.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      }),
    )
    .output(CertificatePinnedCreateSchema),
  getUserUserIDCertificatePinnedItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/certificate-pinned/{itemId}',
      tags: ['certificate-pinned'],
      description: 'Get the pinned certificate chain with the specified ID.',
      successDescription:
        'This endpoint allow you to pin the certificate chains to your account. These certificate chains are used for SSL validation whenever a callback is initiated to one of your https callback urls.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(CertificatePinnedReadSchema),
  deleteUserUserIDCertificatePinnedItemId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userID}/certificate-pinned/{itemId}',
      tags: ['certificate-pinned'],
      description: 'Remove the pinned certificate chain with the specific ID.',
      successDescription:
        'This endpoint allow you to pin the certificate chains to your account. These certificate chains are used for SSL validation whenever a callback is initiated to one of your https callback urls.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(CertificatePinnedDeleteSchema),
  getUserUserIDChallengeRequestItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/challenge-request/{itemId}',
      tags: ['challenge-request'],
      description: 'Endpoint for apps to fetch a challenge request.',
      successDescription: 'Endpoint for apps to fetch a challenge request.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(MasterCardIdentityCheckChallengeRequestUserReadSchema),
  putUserUserIDChallengeRequestItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/challenge-request/{itemId}',
      tags: ['challenge-request'],
      description: 'Endpoint for apps to fetch a challenge request.',
      successDescription: 'Endpoint for apps to fetch a challenge request.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        status: v.pipe(
          v.string(),
          v.description(
            'The status of the identity check. Can be ACCEPTED_PENDING_RESPONSE or REJECTED_PENDING_RESPONSE.',
          ),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      }),
    )
    .output(MasterCardIdentityCheckChallengeRequestUserUpdateSchema),
  getUserUserIDChatConversationChatConversationIDAttachmentAttachmentIDContent: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/chat-conversation/{chat-conversationID}/attachment/{attachmentID}/content',
      tags: ['content'],
      description: 'Get the raw content of a specific attachment.',
      successDescription:
        'Fetch the raw content of an attachment with given ID. The raw content is the base64 of a file, without any JSON wrapping.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'chat-conversationID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attachmentID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(AttachmentConversationContentListingSchema)),
  getUserUserIDCompany: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/company',
      tags: ['company'],
      description: 'Create and manage companies.',
      successDescription: 'Create and manage companies.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(CompanyListingSchema)),
  postUserUserIDCompany: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/company',
      tags: ['company'],
      description: 'Create and manage companies.',
      successDescription: 'Create and manage companies.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        address_main: AddressSchema,
        address_postal: AddressSchema,
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The public UUID of the company's avatar."),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        chamber_of_commerce_number: v.optional(
          v.pipe(
            v.string(),
            v.description("The company's chamber of commerce number."),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        country: v.pipe(
          v.string(),
          v.description('The country where the company is registered.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        legal_form: v.pipe(
          v.string(),
          v.description("The company's legal form."),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The company name.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        signup_track_type: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of signup track the user is following.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        subscription_type: v.pipe(
          v.string(),
          v.description('The subscription type for the company.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        ubo: v.optional(
          v.pipe(
            v.array(UboSchema),
            v.description(
              "The names and birth dates of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        vat_number: v.optional(CompanyVatNumberSchema),
      }),
    )
    .output(CompanyCreateSchema),
  getUserUserIDCompanyItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/company/{itemId}',
      tags: ['company'],
      description: 'Create and manage companies.',
      successDescription: 'Create and manage companies.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(CompanyReadSchema),
  putUserUserIDCompanyItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/company/{itemId}',
      tags: ['company'],
      description: 'Create and manage companies.',
      successDescription: 'Create and manage companies.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        address_main: AddressSchema,
        address_postal: AddressSchema,
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The public UUID of the company's avatar."),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        chamber_of_commerce_number: v.optional(
          v.pipe(
            v.string(),
            v.description("The company's chamber of commerce number."),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        country: v.pipe(
          v.string(),
          v.description('The country where the company is registered.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        legal_form: v.pipe(
          v.string(),
          v.description("The company's legal form."),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The company name.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        signup_track_type: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of signup track the user is following.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        subscription_type: v.pipe(
          v.string(),
          v.description('The subscription type for the company.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        ubo: v.optional(
          v.pipe(
            v.array(UboSchema),
            v.description(
              "The names and birth dates of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        vat_number: v.optional(CompanyVatNumberSchema),
      }),
    )
    .output(CompanyUpdateSchema),
  postUserUserIDConfirmationOfFunds: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/confirmation-of-funds',
      tags: ['confirmation-of-funds'],
      description: 'Used to confirm availability of funds on an account.',
      successDescription: 'Used to confirm availability of funds on an account.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        amount: AmountSchema,
        pointer_iban: PointerSchema,
      }),
    )
    .output(ConfirmationOfFundsCreateSchema),
  getUserUserIDCredentialPasswordIp: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/credential-password-ip',
      tags: ['credential-password-ip'],
      description:
        'Create a credential of a user for server authentication, or delete the credential of a user for server authentication.',
      successDescription:
        'Create a credential of a user for server authentication, or delete the credential of a user for server authentication.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(UserCredentialPasswordIpListingSchema)),
  getUserUserIDCredentialPasswordIpCredentialPasswordIpIDIp: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/credential-password-ip/{credential-password-ipID}/ip',
      tags: ['ip'],
      description:
        'Manage the IPs which may be used for a credential of a user for server authentication.',
      successDescription:
        'Manage the IPs which may be used for a credential of a user for server authentication.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'credential-password-ipID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(PermittedIpListingSchema)),
  postUserUserIDCredentialPasswordIpCredentialPasswordIpIDIp: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/credential-password-ip/{credential-password-ipID}/ip',
      tags: ['ip'],
      description:
        'Manage the IPs which may be used for a credential of a user for server authentication.',
      successDescription:
        'Manage the IPs which may be used for a credential of a user for server authentication.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'credential-password-ipID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        ip: v.pipe(
          v.string(),
          v.description('The IP address.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(PermittedIpCreateSchema),
  getUserUserIDCredentialPasswordIpCredentialPasswordIpIDIpItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/credential-password-ip/{credential-password-ipID}/ip/{itemId}',
      tags: ['ip'],
      description:
        'Manage the IPs which may be used for a credential of a user for server authentication.',
      successDescription:
        'Manage the IPs which may be used for a credential of a user for server authentication.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'credential-password-ipID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(PermittedIpReadSchema),
  putUserUserIDCredentialPasswordIpCredentialPasswordIpIDIpItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/credential-password-ip/{credential-password-ipID}/ip/{itemId}',
      tags: ['ip'],
      description:
        'Manage the IPs which may be used for a credential of a user for server authentication.',
      successDescription:
        'Manage the IPs which may be used for a credential of a user for server authentication.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'credential-password-ipID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        ip: v.pipe(
          v.string(),
          v.description('The IP address.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(PermittedIpUpdateSchema),
  getUserUserIDCredentialPasswordIpItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/credential-password-ip/{itemId}',
      tags: ['credential-password-ip'],
      description:
        'Create a credential of a user for server authentication, or delete the credential of a user for server authentication.',
      successDescription:
        'Create a credential of a user for server authentication, or delete the credential of a user for server authentication.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(UserCredentialPasswordIpReadSchema),
  getUserUserIDCurrencyCloudBeneficiary: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/currency-cloud-beneficiary',
      tags: ['currency-cloud-beneficiary'],
      description: 'Endpoint to manage CurrencyCloud beneficiaries.',
      successDescription: 'Endpoint to manage CurrencyCloud beneficiaries.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(CurrencyCloudBeneficiaryListingSchema)),
  postUserUserIDCurrencyCloudBeneficiary: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/currency-cloud-beneficiary',
      tags: ['currency-cloud-beneficiary'],
      description: 'Endpoint to manage CurrencyCloud beneficiaries.',
      successDescription: 'Endpoint to manage CurrencyCloud beneficiaries.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        all_field: v.pipe(
          v.array(v.string()),
          v.description(
            'All fields that were required by CurrencyCloud. Obtained through the CurrencyCloudBeneficiaryRequirement listing.',
          ),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        country: v.pipe(
          v.string(),
          v.description('The country of the beneficiary.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        currency: v.pipe(
          v.string(),
          v.description('The currency of the beneficiary.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        legal_entity_type: v.pipe(
          v.string(),
          v.description('The legal entity type of the beneficiary.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the beneficiary.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        payment_type: v.pipe(
          v.string(),
          v.description('The payment type this requirement is for.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      }),
    )
    .output(CurrencyCloudBeneficiaryCreateSchema),
  getUserUserIDCurrencyCloudBeneficiaryRequirement: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/currency-cloud-beneficiary-requirement',
      tags: ['currency-cloud-beneficiary-requirement'],
      description: 'Endpoint to list requirements for CurrencyCloud beneficiaries.',
      successDescription: 'Endpoint to list requirements for CurrencyCloud beneficiaries.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(CurrencyCloudBeneficiaryRequirementListingSchema)),
  getUserUserIDCurrencyCloudBeneficiaryItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/currency-cloud-beneficiary/{itemId}',
      tags: ['currency-cloud-beneficiary'],
      description: 'Endpoint to manage CurrencyCloud beneficiaries.',
      successDescription: 'Endpoint to manage CurrencyCloud beneficiaries.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(CurrencyCloudBeneficiaryReadSchema),
  getUserUserIDEvent: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/event',
      tags: ['event'],
      description:
        'Get a collection of events for a given user. You can add query the parameters monetary_account_id, status and/or display_user_event to filter the response. When monetary_account_id={id,id} is provided only events that relate to these monetary account ids are returned. When status={AWAITING_REPLY/FINALIZED} is provided the response only contains events with the status AWAITING_REPLY or FINALIZED. When display_user_event={true/false} is set to false user events are excluded from the response, when not provided user events are displayed. User events are events that are not related to a monetary account (for example: connect invites).',
      successDescription:
        "Used to view events. Events are automatically created and contain information about everything that happens to your bunq account. In the bunq app events are shown in your 'overview'. Examples of when events are created or modified: payment sent, payment received, request for payment received or connect invite received.",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(EventListingSchema)),
  getUserUserIDEventItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/event/{itemId}',
      tags: ['event'],
      description: 'Get a specific event for a given user.',
      successDescription:
        "Used to view events. Events are automatically created and contain information about everything that happens to your bunq account. In the bunq app events are shown in your 'overview'. Examples of when events are created or modified: payment sent, payment received, request for payment received or connect invite received.",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(EventReadSchema),
  getUserUserIDExportAnnualOverview: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/export-annual-overview',
      tags: ['export-annual-overview'],
      description: 'List all the annual overviews for a user.',
      successDescription:
        "Used to create new and read existing annual overviews of all the user's monetary accounts. Once created, annual overviews can be downloaded in PDF format via the 'export-annual-overview/{id}/content' endpoint.",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(ExportAnnualOverviewListingSchema)),
  postUserUserIDExportAnnualOverview: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/export-annual-overview',
      tags: ['export-annual-overview'],
      description:
        'Create a new annual overview for a specific year. An overview can be generated only for a past year.',
      successDescription:
        "Used to create new and read existing annual overviews of all the user's monetary accounts. Once created, annual overviews can be downloaded in PDF format via the 'export-annual-overview/{id}/content' endpoint.",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        year: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The year for which the overview is.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      }),
    )
    .output(ExportAnnualOverviewCreateSchema),
  getUserUserIDExportAnnualOverviewExportAnnualOverviewIDContent: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/export-annual-overview/{export-annual-overviewID}/content',
      tags: ['content'],
      description: 'Used to retrieve the raw content of an annual overview.',
      successDescription:
        "Fetch the raw content of an annual overview. The annual overview is always in PDF format. Doc won't display the response of a request to get the content of an annual overview.",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'export-annual-overviewID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(ExportAnnualOverviewContentListingSchema)),
  getUserUserIDExportAnnualOverviewItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/export-annual-overview/{itemId}',
      tags: ['export-annual-overview'],
      description: 'Get an annual overview for a user by its id.',
      successDescription:
        "Used to create new and read existing annual overviews of all the user's monetary accounts. Once created, annual overviews can be downloaded in PDF format via the 'export-annual-overview/{id}/content' endpoint.",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ExportAnnualOverviewReadSchema),
  deleteUserUserIDExportAnnualOverviewItemId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userID}/export-annual-overview/{itemId}',
      tags: ['export-annual-overview'],
      description:
        "Used to create new and read existing annual overviews of all the user's monetary accounts. Once created, annual overviews can be downloaded in PDF format via the 'export-annual-overview/{id}/content' endpoint.",
      successDescription:
        "Used to create new and read existing annual overviews of all the user's monetary accounts. Once created, annual overviews can be downloaded in PDF format via the 'export-annual-overview/{id}/content' endpoint.",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ExportAnnualOverviewDeleteSchema),
  getUserUserIDFeatureAnnouncementItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/feature-announcement/{itemId}',
      tags: ['feature-announcement'],
      description: 'view for updating the feature display.',
      successDescription: 'view for updating the feature display.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(FeatureAnnouncementReadSchema),
  getUserUserIDInsightPreferenceDate: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/insight-preference-date',
      tags: ['insight-preference-date'],
      description: 'Used to allow users to set insight/budget preferences.',
      successDescription: 'Used to allow users to set insight/budget preferences.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(InsightPreferenceDateListingSchema)),
  getUserUserIDInsights: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/insights',
      tags: ['insights'],
      description: 'Used to get insights about transactions between given time range.',
      successDescription: 'Used to get insights about transactions between given time range.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(InsightListingSchema)),
  getUserUserIDInsightsSearch: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/insights-search',
      tags: ['insights-search'],
      description: 'Used to get events based on time and insight category.',
      successDescription: 'Used to get events based on time and insight category.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(InsightEventListingSchema)),
  getUserUserIDInvoice: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/invoice',
      tags: ['invoice'],
      description: 'Used to list bunq invoices by user.',
      successDescription: 'Used to list bunq invoices by user.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(InvoiceByUserListingSchema)),
  getUserUserIDInvoiceInvoiceIDPdfContent: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/invoice/{invoiceID}/pdf-content',
      tags: ['pdf-content'],
      description: 'Get a PDF export of an invoice.',
      successDescription: 'Get a PDF export of an invoice.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        invoiceID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(InvoiceExportPdfContentListingSchema)),
  getUserUserIDInvoiceItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/invoice/{itemId}',
      tags: ['invoice'],
      description: 'Used to list bunq invoices by user.',
      successDescription: 'Used to list bunq invoices by user.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(InvoiceByUserReadSchema),
  getUserUserIDLegalName: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/legal-name',
      tags: ['legal-name'],
      description: 'Endpoint for getting available legal names that can be used by the user.',
      successDescription:
        'Endpoint for getting available legal names that can be used by the user.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(UserLegalNameListingSchema)),
  getUserUserIDLimit: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/limit',
      tags: ['limit'],
      description: 'Get all limits for the authenticated user.',
      successDescription: 'Show the limits for the authenticated user.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(CustomerLimitListingSchema)),
  getUserUserIDMonetaryAccount: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account',
      tags: ['monetary-account'],
      description: 'Get a collection of all your MonetaryAccounts.',
      successDescription:
        'Used to show the MonetaryAccounts that you can access. Currently the only MonetaryAccount type is MonetaryAccountBank. See also: monetary-account-bank.<br/><br/>Notification filters can be set on a monetary account level to receive callbacks. For more information check the <a href="/api/2/page/callbacks">dedicated callbacks page</a>.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(MonetaryAccountListingSchema)),
  getUserUserIDMonetaryAccountBank: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account-bank',
      tags: ['monetary-account-bank'],
      description: 'Gets a listing of all MonetaryAccountBanks of a given user.',
      successDescription:
        'With MonetaryAccountBank you can create a new bank account, retrieve information regarding your existing MonetaryAccountBanks and update specific fields of an existing MonetaryAccountBank. Examples of fields that can be updated are the description, the daily limit and the avatar of the account.<br/><br/>Notification filters can be set on a monetary account level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(MonetaryAccountBankListingSchema)),
  postUserUserIDMonetaryAccountBank: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account-bank',
      tags: ['monetary-account-bank'],
      description: 'Create new MonetaryAccountBank.',
      successDescription:
        'With MonetaryAccountBank you can create a new bank account, retrieve information regarding your existing MonetaryAccountBanks and update specific fields of an existing MonetaryAccountBank. Examples of fields that can be updated are the description, the daily limit and the avatar of the account.<br/><br/>Notification filters can be set on a monetary account level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description('The UUID of the Avatar of the MonetaryAccountBank.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        country_iban: v.optional(
          v.pipe(
            v.string(),
            v.description('The country of the monetary account IBAN.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        currency: v.pipe(
          v.string(),
          v.description(
            'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
          ),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        daily_limit: v.optional(AmountSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        display_name: v.optional(
          v.pipe(
            v.string(),
            v.description('The legal name of the user / company using this monetary account.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason_description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        setting: v.optional(MonetaryAccountSettingSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the MonetaryAccountBank. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountBank. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        sub_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(MonetaryAccountBankCreateSchema),
  getUserUserIDMonetaryAccountBankItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account-bank/{itemId}',
      tags: ['monetary-account-bank'],
      description: 'Get a specific MonetaryAccountBank.',
      successDescription:
        'With MonetaryAccountBank you can create a new bank account, retrieve information regarding your existing MonetaryAccountBanks and update specific fields of an existing MonetaryAccountBank. Examples of fields that can be updated are the description, the daily limit and the avatar of the account.<br/><br/>Notification filters can be set on a monetary account level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(MonetaryAccountBankReadSchema),
  putUserUserIDMonetaryAccountBankItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account-bank/{itemId}',
      tags: ['monetary-account-bank'],
      description: 'Update a specific existing MonetaryAccountBank.',
      successDescription:
        'With MonetaryAccountBank you can create a new bank account, retrieve information regarding your existing MonetaryAccountBanks and update specific fields of an existing MonetaryAccountBank. Examples of fields that can be updated are the description, the daily limit and the avatar of the account.<br/><br/>Notification filters can be set on a monetary account level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description('The UUID of the Avatar of the MonetaryAccountBank.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        country_iban: v.optional(
          v.pipe(
            v.string(),
            v.description('The country of the monetary account IBAN.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        currency: v.pipe(
          v.string(),
          v.description(
            'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
          ),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        daily_limit: v.optional(AmountSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        display_name: v.optional(
          v.pipe(
            v.string(),
            v.description('The legal name of the user / company using this monetary account.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason_description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        setting: v.optional(MonetaryAccountSettingSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the MonetaryAccountBank. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountBank. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        sub_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(MonetaryAccountBankUpdateSchema),
  getUserUserIDMonetaryAccountExternal: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account-external',
      tags: ['monetary-account-external'],
      description:
        'Endpoint for managing monetary accounts which are connected to external services.',
      successDescription:
        'Endpoint for managing monetary accounts which are connected to external services.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(MonetaryAccountExternalListingSchema)),
  getUserUserIDMonetaryAccountExternalItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account-external/{itemId}',
      tags: ['monetary-account-external'],
      description:
        'Endpoint for managing monetary accounts which are connected to external services.',
      successDescription:
        'Endpoint for managing monetary accounts which are connected to external services.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(MonetaryAccountExternalReadSchema),
  getUserUserIDMonetaryAccountJoint: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account-joint',
      tags: ['monetary-account-joint'],
      description: 'The endpoint for joint monetary accounts.',
      successDescription: 'The endpoint for joint monetary accounts.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(MonetaryAccountJointListingSchema)),
  postUserUserIDMonetaryAccountJoint: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account-joint',
      tags: ['monetary-account-joint'],
      description: 'The endpoint for joint monetary accounts.',
      successDescription: 'The endpoint for joint monetary accounts.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        alias: v.optional(
          v.pipe(
            v.array(PointerSchema),
            v.description(
              'The Aliases to add to MonetaryAccountJoint. Must all be confirmed first. Can mostly be ignored.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        all_co_owner: v.pipe(
          v.array(CoOwnerSchema),
          v.description('The users the account will be joint with.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description('The UUID of the Avatar of the MonetaryAccountJoint.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        currency: v.pipe(
          v.string(),
          v.description(
            'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
          ),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        daily_limit: v.optional(AmountSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        overdraft_limit: v.optional(AmountSchema),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason_description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        setting: v.optional(MonetaryAccountSettingSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the MonetaryAccountJoint. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountJoint. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        sub_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(MonetaryAccountJointCreateSchema),
  getUserUserIDMonetaryAccountJointItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account-joint/{itemId}',
      tags: ['monetary-account-joint'],
      description: 'The endpoint for joint monetary accounts.',
      successDescription: 'The endpoint for joint monetary accounts.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(MonetaryAccountJointReadSchema),
  putUserUserIDMonetaryAccountJointItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account-joint/{itemId}',
      tags: ['monetary-account-joint'],
      description: 'The endpoint for joint monetary accounts.',
      successDescription: 'The endpoint for joint monetary accounts.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        alias: v.optional(
          v.pipe(
            v.array(PointerSchema),
            v.description(
              'The Aliases to add to MonetaryAccountJoint. Must all be confirmed first. Can mostly be ignored.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        all_co_owner: v.pipe(
          v.array(CoOwnerSchema),
          v.description('The users the account will be joint with.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description('The UUID of the Avatar of the MonetaryAccountJoint.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        currency: v.pipe(
          v.string(),
          v.description(
            'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
          ),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        daily_limit: v.optional(AmountSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        overdraft_limit: v.optional(AmountSchema),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason_description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        setting: v.optional(MonetaryAccountSettingSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the MonetaryAccountJoint. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountJoint. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        sub_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(MonetaryAccountJointUpdateSchema),
  getUserUserIDMonetaryAccountSavings: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account-savings',
      tags: ['monetary-account-savings'],
      description: 'Gets a listing of all MonetaryAccountSavingss of a given user.',
      successDescription: 'With MonetaryAccountSavings you can create a new savings account.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(MonetaryAccountSavingsListingSchema)),
  postUserUserIDMonetaryAccountSavings: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account-savings',
      tags: ['monetary-account-savings'],
      description: 'Create new MonetaryAccountSavings.',
      successDescription: 'With MonetaryAccountSavings you can create a new savings account.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        all_co_owner: v.optional(
          v.pipe(
            v.array(CoOwnerSchema),
            v.description('The users the account will be joint with.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description('The UUID of the Avatar of the MonetaryAccountSavings.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        currency: v.pipe(
          v.string(),
          v.description(
            'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
          ),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        daily_limit: v.optional(AmountSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason_description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        savings_goal: v.optional(AmountSchema),
        setting: v.optional(MonetaryAccountSettingSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the MonetaryAccountSavings. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountSavings. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        sub_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(MonetaryAccountSavingsCreateSchema),
  getUserUserIDMonetaryAccountSavingsItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account-savings/{itemId}',
      tags: ['monetary-account-savings'],
      description: 'Get a specific MonetaryAccountSavings.',
      successDescription: 'With MonetaryAccountSavings you can create a new savings account.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(MonetaryAccountSavingsReadSchema),
  putUserUserIDMonetaryAccountSavingsItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account-savings/{itemId}',
      tags: ['monetary-account-savings'],
      description: 'Update a specific existing MonetaryAccountSavings.',
      successDescription: 'With MonetaryAccountSavings you can create a new savings account.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        all_co_owner: v.optional(
          v.pipe(
            v.array(CoOwnerSchema),
            v.description('The users the account will be joint with.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description('The UUID of the Avatar of the MonetaryAccountSavings.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        currency: v.pipe(
          v.string(),
          v.description(
            'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
          ),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        daily_limit: v.optional(AmountSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason_description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        savings_goal: v.optional(AmountSchema),
        setting: v.optional(MonetaryAccountSettingSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the MonetaryAccountSavings. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountSavings. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        sub_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(MonetaryAccountSavingsUpdateSchema),
  getUserUserIDMonetaryAccountItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{itemId}',
      tags: ['monetary-account'],
      description: 'Get a specific MonetaryAccount.',
      successDescription:
        'Used to show the MonetaryAccounts that you can access. Currently the only MonetaryAccount type is MonetaryAccountBank. See also: monetary-account-bank.<br/><br/>Notification filters can be set on a monetary account level to receive callbacks. For more information check the <a href="/api/2/page/callbacks">dedicated callbacks page</a>.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(MonetaryAccountReadSchema),
  postUserUserIDMonetaryAccountMonetaryAccountIDAttachment: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/attachment',
      tags: ['attachment'],
      description:
        'Create a new monetary account attachment. Create a POST request with a payload that contains the binary representation of the file, without any JSON wrapping. Make sure you define the MIME type (i.e. image/jpeg) in the Content-Type header. You are required to provide a description of the attachment using the X-Bunq-Attachment-Description header.',
      successDescription:
        'This call is used to upload an attachment that can be referenced to in payment requests and payments sent from a specific monetary account. Attachments supported are png, jpg and gif.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(AttachmentMonetaryAccountCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDAttachmentAttachmentIDContent: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/attachment/{attachmentID}/content',
      tags: ['content'],
      description: 'Get the raw content of a specific attachment.',
      successDescription:
        'Fetch the raw content of a monetary account attachment with given ID. The raw content is the binary representation of a file, without any JSON wrapping.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attachmentID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(AttachmentMonetaryAccountContentListingSchema)),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachment:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-fundraiser-result/{bunqme-fundraiser-resultID}/note-attachment',
        tags: ['note-attachment'],
        description: 'Manage the notes for a given user.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'bunqme-fundraiser-resultID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(v.array(NoteAttachmentBunqMeFundraiserResultListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachment:
    oc
      .route({
        method: 'POST',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-fundraiser-result/{bunqme-fundraiser-resultID}/note-attachment',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'bunqme-fundraiser-resultID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteAttachmentBunqMeFundraiserResultCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-fundraiser-result/{bunqme-fundraiser-resultID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'bunqme-fundraiser-resultID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteAttachmentBunqMeFundraiserResultReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-fundraiser-result/{bunqme-fundraiser-resultID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'bunqme-fundraiser-resultID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteAttachmentBunqMeFundraiserResultUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-fundraiser-result/{bunqme-fundraiser-resultID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'bunqme-fundraiser-resultID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteAttachmentBunqMeFundraiserResultDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteText:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-fundraiser-result/{bunqme-fundraiser-resultID}/note-text',
        tags: ['note-text'],
        description: 'Manage the notes for a given user.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'bunqme-fundraiser-resultID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(v.array(NoteTextBunqMeFundraiserResultListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteText:
    oc
      .route({
        method: 'POST',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-fundraiser-result/{bunqme-fundraiser-resultID}/note-text',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'bunqme-fundraiser-resultID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextBunqMeFundraiserResultCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-fundraiser-result/{bunqme-fundraiser-resultID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'bunqme-fundraiser-resultID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteTextBunqMeFundraiserResultReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-fundraiser-result/{bunqme-fundraiser-resultID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'bunqme-fundraiser-resultID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextBunqMeFundraiserResultUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-fundraiser-result/{bunqme-fundraiser-resultID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'bunqme-fundraiser-resultID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteTextBunqMeFundraiserResultDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-fundraiser-result/{itemId}',
      tags: ['bunqme-fundraiser-result'],
      description: 'bunq.me fundraiser result containing all payments.',
      successDescription: 'bunq.me fundraiser result containing all payments.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(BunqMeFundraiserResultReadSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTab: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-tab',
      tags: ['bunqme-tab'],
      description:
        'bunq.me tabs allows you to create a payment request and share the link through e-mail, chat, etc. Multiple persons are able to respond to the payment request and pay through bunq, iDeal or SOFORT.',
      successDescription:
        'bunq.me tabs allows you to create a payment request and share the link through e-mail, chat, etc. Multiple persons are able to respond to the payment request and pay through bunq, iDeal or SOFORT.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(BunqMeTabListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTab: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-tab',
      tags: ['bunqme-tab'],
      description:
        'bunq.me tabs allows you to create a payment request and share the link through e-mail, chat, etc. Multiple persons are able to respond to the payment request and pay through bunq, iDeal or SOFORT.',
      successDescription:
        'bunq.me tabs allows you to create a payment request and share the link through e-mail, chat, etc. Multiple persons are able to respond to the payment request and pay through bunq, iDeal or SOFORT.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        bunqme_tab_entry: BunqMeTabEntrySchema,
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the bunq.me. Ignored in POST requests but can be used for cancelling the bunq.me by setting status as CANCELLED with a PUT request.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(BunqMeTabCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabResultResponseItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-tab-result-response/{itemId}',
      tags: ['bunqme-tab-result-response'],
      description:
        'Used to view bunq.me TabResultResponse objects belonging to a tab. A TabResultResponse is an object that holds details on a tab which has been paid from the provided monetary account.',
      successDescription:
        'Used to view bunq.me TabResultResponse objects belonging to a tab. A TabResultResponse is an object that holds details on a tab which has been paid from the provided monetary account.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(BunqMeTabResultResponseReadSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-tab/{itemId}',
      tags: ['bunqme-tab'],
      description:
        'bunq.me tabs allows you to create a payment request and share the link through e-mail, chat, etc. Multiple persons are able to respond to the payment request and pay through bunq, iDeal or SOFORT.',
      successDescription:
        'bunq.me tabs allows you to create a payment request and share the link through e-mail, chat, etc. Multiple persons are able to respond to the payment request and pay through bunq, iDeal or SOFORT.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(BunqMeTabReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-tab/{itemId}',
      tags: ['bunqme-tab'],
      description:
        'bunq.me tabs allows you to create a payment request and share the link through e-mail, chat, etc. Multiple persons are able to respond to the payment request and pay through bunq, iDeal or SOFORT.',
      successDescription:
        'bunq.me tabs allows you to create a payment request and share the link through e-mail, chat, etc. Multiple persons are able to respond to the payment request and pay through bunq, iDeal or SOFORT.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        bunqme_tab_entry: BunqMeTabEntrySchema,
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the bunq.me. Ignored in POST requests but can be used for cancelling the bunq.me by setting status as CANCELLED with a PUT request.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(BunqMeTabUpdateSchema),
  postUserUserIDMonetaryAccountMonetaryAccountIDCurrencyCloudPaymentQuote: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/currency-cloud-payment-quote',
      tags: ['currency-cloud-payment-quote'],
      description: 'Endpoint for managing currency conversions.',
      successDescription: 'Endpoint for managing currency conversions.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pointers: v.pipe(
          v.array(PointerSchema),
          v.description('The points we want to know the fees for.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      }),
    )
    .output(CurrencyCloudPaymentQuoteCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversion: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/currency-conversion',
      tags: ['currency-conversion'],
      description: 'Endpoint for managing currency conversions.',
      successDescription: 'Endpoint for managing currency conversions.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(CurrencyConversionListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuote: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/currency-conversion-quote',
      tags: ['currency-conversion-quote'],
      description: 'Endpoint to create a quote for currency conversions.',
      successDescription: 'Endpoint to create a quote for currency conversions.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        amount: AmountSchema,
        counterparty_alias: PointerSchema,
        currency_source: v.pipe(
          v.string(),
          v.description('The currency we are converting.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        currency_target: v.pipe(
          v.string(),
          v.description('The currency we are converting towards.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the quote.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(CurrencyConversionQuoteCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuoteItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/currency-conversion-quote/{itemId}',
      tags: ['currency-conversion-quote'],
      description: 'Endpoint to create a quote for currency conversions.',
      successDescription: 'Endpoint to create a quote for currency conversions.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(CurrencyConversionQuoteReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuoteItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/currency-conversion-quote/{itemId}',
      tags: ['currency-conversion-quote'],
      description: 'Endpoint to create a quote for currency conversions.',
      successDescription: 'Endpoint to create a quote for currency conversions.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        amount: AmountSchema,
        counterparty_alias: PointerSchema,
        currency_source: v.pipe(
          v.string(),
          v.description('The currency we are converting.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        currency_target: v.pipe(
          v.string(),
          v.description('The currency we are converting towards.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the quote.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(CurrencyConversionQuoteUpdateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/currency-conversion/{itemId}',
      tags: ['currency-conversion'],
      description: 'Endpoint for managing currency conversions.',
      successDescription: 'Endpoint for managing currency conversions.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(CurrencyConversionReadSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatement: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/customer-statement',
      tags: ['customer-statement'],
      description:
        'Used to create new and read existing statement exports. Statement exports can be created in either CSV, MT940 or PDF file format.',
      successDescription:
        'Used to create new and read existing statement exports. Statement exports can be created in either CSV, MT940 or PDF file format.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(ExportStatementListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatement: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/customer-statement',
      tags: ['customer-statement'],
      description:
        'Used to create new and read existing statement exports. Statement exports can be created in either CSV, MT940 or PDF file format.',
      successDescription:
        'Used to create new and read existing statement exports. Statement exports can be created in either CSV, MT940 or PDF file format.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        date_end: v.pipe(
          v.string(),
          v.description('The end date for making statements.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        date_start: v.pipe(
          v.string(),
          v.description('The start date for making statements.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        include_attachment: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Only for PDF exports. Includes attachments to mutations in the export, such as scanned receipts.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        regional_format: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        statement_format: v.pipe(
          v.string(),
          v.description('The format type of statement. Allowed values: MT940, CSV, PDF.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      }),
    )
    .output(ExportStatementCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementCustomerStatementIDContent: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/customer-statement/{customer-statementID}/content',
      tags: ['content'],
      description:
        "Fetch the raw content of a statement export. The returned file format could be MT940, CSV or PDF depending on the statement format specified during the statement creation. The doc won't display the response of a request to get the content of a statement export.",
      successDescription:
        "Fetch the raw content of a statement export. The returned file format could be MT940, CSV or PDF depending on the statement format specified during the statement creation. The doc won't display the response of a request to get the content of a statement export.",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'customer-statementID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(ExportStatementContentListingSchema)),
  getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/customer-statement/{itemId}',
      tags: ['customer-statement'],
      description:
        'Used to create new and read existing statement exports. Statement exports can be created in either CSV, MT940 or PDF file format.',
      successDescription:
        'Used to create new and read existing statement exports. Statement exports can be created in either CSV, MT940 or PDF file format.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ExportStatementReadSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementItemId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/customer-statement/{itemId}',
      tags: ['customer-statement'],
      description:
        'Used to create new and read existing statement exports. Statement exports can be created in either CSV, MT940 or PDF file format.',
      successDescription:
        'Used to create new and read existing statement exports. Statement exports can be created in either CSV, MT940 or PDF file format.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ExportStatementDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPayment: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment',
      tags: ['draft-payment'],
      description: 'Get a listing of all DraftPayments from a given MonetaryAccount.',
      successDescription:
        'A DraftPayment is like a regular Payment, but it needs to be accepted by the sending party before the actual Payment is done.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(DraftPaymentListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDDraftPayment: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment',
      tags: ['draft-payment'],
      description: 'Create a new DraftPayment.',
      successDescription:
        'A DraftPayment is like a regular Payment, but it needs to be accepted by the sending party before the actual Payment is done.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        entries: v.pipe(
          v.array(DraftPaymentEntrySchema),
          v.description(
            'The list of entries in the DraftPayment. Each entry will result in a payment when the DraftPayment is accepted.',
          ),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        number_of_required_accepts: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The number of accepts that are required for the draft payment to receive status ACCEPTED. Currently only 1 is valid.',
          ),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        previous_updated_timestamp: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The last updated_timestamp that you received for this DraftPayment. This needs to be provided to prevent race conditions.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        schedule: v.optional(ScheduleSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the DraftPayment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(DraftPaymentCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachment: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{draft-paymentID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'draft-paymentID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(NoteAttachmentDraftPaymentListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachment: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{draft-paymentID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'draft-paymentID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attachment_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The reference to the uploaded file to attach to this note.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of the attachment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteAttachmentDraftPaymentCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{draft-paymentID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'draft-paymentID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(NoteAttachmentDraftPaymentReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{draft-paymentID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'draft-paymentID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attachment_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The reference to the uploaded file to attach to this note.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of the attachment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteAttachmentDraftPaymentUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{draft-paymentID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'draft-paymentID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(NoteAttachmentDraftPaymentDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteText: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{draft-paymentID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'draft-paymentID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(NoteTextDraftPaymentListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteText: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{draft-paymentID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'draft-paymentID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('The content of the note.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteTextDraftPaymentCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{draft-paymentID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'draft-paymentID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(NoteTextDraftPaymentReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{draft-paymentID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'draft-paymentID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('The content of the note.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteTextDraftPaymentUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{draft-paymentID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'draft-paymentID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(NoteTextDraftPaymentDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{itemId}',
      tags: ['draft-payment'],
      description: 'Get a specific DraftPayment.',
      successDescription:
        'A DraftPayment is like a regular Payment, but it needs to be accepted by the sending party before the actual Payment is done.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(DraftPaymentReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{itemId}',
      tags: ['draft-payment'],
      description: 'Update a DraftPayment.',
      successDescription:
        'A DraftPayment is like a regular Payment, but it needs to be accepted by the sending party before the actual Payment is done.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        entries: v.pipe(
          v.array(DraftPaymentEntrySchema),
          v.description(
            'The list of entries in the DraftPayment. Each entry will result in a payment when the DraftPayment is accepted.',
          ),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        number_of_required_accepts: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The number of accepts that are required for the draft payment to receive status ACCEPTED. Currently only 1 is valid.',
          ),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        previous_updated_timestamp: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The last updated_timestamp that you received for this DraftPayment. This needs to be provided to prevent race conditions.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        schedule: v.optional(ScheduleSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the DraftPayment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(DraftPaymentUpdateSchema),
  postUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatement: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/event/{eventID}/statement',
      tags: ['statement'],
      description: 'Used to create a statement export of a single payment.',
      successDescription: 'Used to create a statement export of a single payment.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        eventID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ExportStatementPaymentCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatementItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/event/{eventID}/statement/{itemId}',
      tags: ['statement'],
      description: 'Used to create a statement export of a single payment.',
      successDescription: 'Used to create a statement export of a single payment.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        eventID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ExportStatementPaymentReadSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatementStatementIDContent: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/event/{eventID}/statement/{statementID}/content',
      tags: ['content'],
      description: 'Fetch the raw content of a payment statement export.',
      successDescription: 'Fetch the raw content of a payment statement export.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        eventID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        statementID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(ExportStatementPaymentContentListingSchema)),
  getUserUserIDMonetaryAccountMonetaryAccountIDExportRib: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/export-rib',
      tags: ['export-rib'],
      description: 'List all the RIBs for a monetary account.',
      successDescription: 'Used to create new and read existing RIBs of a monetary account',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(ExportRibListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDExportRib: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/export-rib',
      tags: ['export-rib'],
      description: 'Create a new RIB.',
      successDescription: 'Used to create new and read existing RIBs of a monetary account',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ExportRibCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDExportRibExportRibIDContent: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/export-rib/{export-ribID}/content',
      tags: ['content'],
      description: 'Used to retrieve the raw content of an RIB.',
      successDescription: 'Fetch the raw content of an RIB. The RIB is always in PDF format.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'export-ribID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(ExportRibContentListingSchema)),
  getUserUserIDMonetaryAccountMonetaryAccountIDExportRibItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/export-rib/{itemId}',
      tags: ['export-rib'],
      description: 'Get a RIB for a monetary account by its id.',
      successDescription: 'Used to create new and read existing RIBs of a monetary account',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ExportRibReadSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDExportRibItemId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/export-rib/{itemId}',
      tags: ['export-rib'],
      description: 'Used to create new and read existing RIBs of a monetary account',
      successDescription: 'Used to create new and read existing RIBs of a monetary account',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ExportRibDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransaction: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction',
      tags: ['ideal-merchant-transaction'],
      description: 'View for requesting iDEAL transactions and polling their status.',
      successDescription: 'View for requesting iDEAL transactions and polling their status.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(IdealMerchantTransactionListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransaction: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction',
      tags: ['ideal-merchant-transaction'],
      description: 'View for requesting iDEAL transactions and polling their status.',
      successDescription: 'View for requesting iDEAL transactions and polling their status.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        alias: v.optional(LabelMonetaryAccountSchema),
        amount_guaranteed: v.optional(AmountSchema),
        amount_requested: v.optional(AmountSchema),
        counterparty_alias: v.optional(LabelMonetaryAccountSchema),
        expiration: v.optional(
          v.pipe(
            v.string(),
            v.description('When the transaction will expire.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        issuer: v.optional(
          v.pipe(
            v.string(),
            v.description('The BIC of the issuer.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        issuer_authentication_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL to visit to '),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        issuer_name: v.optional(
          v.pipe(
            v.string(),
            v.description('The Name of the issuer.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        monetary_account_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The id of the monetary account this ideal merchant transaction links to.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        purchase_identifier: v.optional(
          v.pipe(
            v.string(),
            v.description("The 'purchase ID' of the iDEAL transaction."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the transaction.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        status_timestamp: v.optional(
          v.pipe(
            v.string(),
            v.description('When the status was last updated.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        transaction_identifier: v.optional(
          v.pipe(
            v.string(),
            v.description("The 'transaction ID' of the iDEAL transaction."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(IdealMerchantTransactionCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachment:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction/{ideal-merchant-transactionID}/note-attachment',
        tags: ['note-attachment'],
        description: 'Manage the notes for a given user.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'ideal-merchant-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(v.array(NoteAttachmentIdealMerchantTransactionListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachment:
    oc
      .route({
        method: 'POST',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction/{ideal-merchant-transactionID}/note-attachment',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'ideal-merchant-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteAttachmentIdealMerchantTransactionCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction/{ideal-merchant-transactionID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'ideal-merchant-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteAttachmentIdealMerchantTransactionReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction/{ideal-merchant-transactionID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'ideal-merchant-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteAttachmentIdealMerchantTransactionUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction/{ideal-merchant-transactionID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'ideal-merchant-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteAttachmentIdealMerchantTransactionDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteText:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction/{ideal-merchant-transactionID}/note-text',
        tags: ['note-text'],
        description: 'Manage the notes for a given user.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'ideal-merchant-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(v.array(NoteTextIdealMerchantTransactionListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteText:
    oc
      .route({
        method: 'POST',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction/{ideal-merchant-transactionID}/note-text',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'ideal-merchant-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextIdealMerchantTransactionCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction/{ideal-merchant-transactionID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'ideal-merchant-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteTextIdealMerchantTransactionReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction/{ideal-merchant-transactionID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'ideal-merchant-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextIdealMerchantTransactionUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction/{ideal-merchant-transactionID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'ideal-merchant-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteTextIdealMerchantTransactionDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction/{itemId}',
      tags: ['ideal-merchant-transaction'],
      description: 'View for requesting iDEAL transactions and polling their status.',
      successDescription: 'View for requesting iDEAL transactions and polling their status.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(IdealMerchantTransactionReadSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDInvoice: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/invoice',
      tags: ['invoice'],
      description: 'Used to view a bunq invoice.',
      successDescription: 'Used to view a bunq invoice.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(InvoiceListingSchema)),
  getUserUserIDMonetaryAccountMonetaryAccountIDInvoiceItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/invoice/{itemId}',
      tags: ['invoice'],
      description: 'Used to view a bunq invoice.',
      successDescription: 'Used to view a bunq invoice.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(InvoiceReadSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardAction: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action',
      tags: ['mastercard-action'],
      description: 'MasterCard transaction view.',
      successDescription: 'MasterCard transaction view.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(MasterCardActionListingSchema)),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{itemId}',
      tags: ['mastercard-action'],
      description: 'MasterCard transaction view.',
      successDescription: 'MasterCard transaction view.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(MasterCardActionReadSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachment: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'mastercard-actionID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(NoteAttachmentMasterCardActionListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachment: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'mastercard-actionID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attachment_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The reference to the uploaded file to attach to this note.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of the attachment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteAttachmentMasterCardActionCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'mastercard-actionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteAttachmentMasterCardActionReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'mastercard-actionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteAttachmentMasterCardActionUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'mastercard-actionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteAttachmentMasterCardActionDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteText: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'mastercard-actionID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(NoteTextMasterCardActionListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteText: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'mastercard-actionID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('The content of the note.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteTextMasterCardActionCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'mastercard-actionID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(NoteTextMasterCardActionReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'mastercard-actionID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('The content of the note.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteTextMasterCardActionUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'mastercard-actionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteTextMasterCardActionDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDPayment: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/payment',
      tags: ['payment'],
      description: 'MasterCard transaction view.',
      successDescription: 'MasterCard transaction view.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'mastercard-actionID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(MasterCardPaymentListingSchema)),
  getUserUserIDMonetaryAccountMonetaryAccountIDNotificationFilterUrl: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/notification-filter-url',
      tags: ['notification-filter-url'],
      description: 'Manage the url notification filters for a user.',
      successDescription: 'Manage the url notification filters for a user.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(NotificationFilterUrlMonetaryAccountListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDNotificationFilterUrl: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/notification-filter-url',
      tags: ['notification-filter-url'],
      description: 'Manage the url notification filters for a user.',
      successDescription: 'Manage the url notification filters for a user.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        notification_filters: v.optional(
          v.pipe(
            v.array(NotificationFilterUrlSchema),
            v.description(
              'The types of notifications that will result in a url notification for this monetary account.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NotificationFilterUrlMonetaryAccountCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDPayment: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment',
      tags: ['payment'],
      description:
        'Get a listing of all Payments performed on a given MonetaryAccount (incoming and outgoing).',
      successDescription:
        'Using Payment, you can send payments to bunq and non-bunq users from your bunq MonetaryAccounts. This can be done using bunq Aliases or IBAN Aliases. When transferring money to other bunq MonetaryAccounts you can also refer to Attachments. These will be received by the counter-party as part of the Payment. You can also retrieve a single Payment or all executed Payments of a specific monetary account.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(PaymentListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDPayment: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment',
      tags: ['payment'],
      description: 'Create a new Payment.',
      successDescription:
        'Using Payment, you can send payments to bunq and non-bunq users from your bunq MonetaryAccounts. This can be done using bunq Aliases or IBAN Aliases. When transferring money to other bunq MonetaryAccounts you can also refer to Attachments. These will be received by the counter-party as part of the Payment. You can also retrieve a single Payment or all executed Payments of a specific monetary account.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        address_billing: v.optional(AddressSchema),
        address_shipping: v.optional(AddressSchema),
        alias: v.optional(LabelMonetaryAccountSchema),
        allow_bunqto: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether or not sending a bunq.to payment is allowed.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        amount: v.optional(AmountSchema),
        attachment: v.optional(
          v.pipe(
            v.array(AttachmentMonetaryAccountPaymentSchema),
            v.description('The Attachments attached to the Payment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        balance_after_mutation: v.optional(AmountSchema),
        batch_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the PaymentBatch if this Payment was part of one.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        bunqto_expiry: v.optional(
          v.pipe(
            v.string(),
            v.description('When bunq.to payment is about to expire.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        bunqto_share_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the bunq.to payment.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        bunqto_status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the bunq.to payment.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        bunqto_sub_status: v.optional(
          v.pipe(
            v.string(),
            v.description('The sub status of the bunq.to payment.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        bunqto_time_responded: v.optional(
          v.pipe(
            v.string(),
            v.description('The timestamp of when the bunq.to payment was responded to.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        counterparty_alias: v.optional(LabelMonetaryAccountSchema),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description('The timestamp when the Payment was done.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        geolocation: v.optional(GeolocationSchema),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the created Payment.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        merchant_reference: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional data included with the Payment specific to the merchant.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        monetary_account_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        payment_auto_allocate_instance: v.optional(PaymentAutoAllocateInstanceSchema),
        request_reference_split_the_bill: v.optional(
          v.pipe(
            v.array(RequestInquiryReferenceSchema),
            v.description(
              'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        scheduled_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the JobScheduled if the Payment was scheduled.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        sub_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(PaymentCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocate: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-auto-allocate',
      tags: ['payment-auto-allocate'],
      description: 'Manage a users automatic payment auto allocated settings.',
      successDescription: 'Manage a users automatic payment auto allocated settings.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(PaymentAutoAllocateListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocate: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-auto-allocate',
      tags: ['payment-auto-allocate'],
      description: 'Manage a users automatic payment auto allocated settings.',
      successDescription: 'Manage a users automatic payment auto allocated settings.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        definition: v.pipe(
          v.array(PaymentAutoAllocateDefinitionSchema),
          v.description('The definition of how the money should be allocated.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        payment_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The payment that should be used to define the triggers for the payment auto allocate.',
          ),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        type: v.pipe(
          v.string(),
          v.description('Whether a payment should be sorted ONCE or RECURRING.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      }),
    )
    .output(PaymentAutoAllocateCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-auto-allocate/{itemId}',
      tags: ['payment-auto-allocate'],
      description: 'Manage a users automatic payment auto allocated settings.',
      successDescription: 'Manage a users automatic payment auto allocated settings.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(PaymentAutoAllocateReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-auto-allocate/{itemId}',
      tags: ['payment-auto-allocate'],
      description: 'Manage a users automatic payment auto allocated settings.',
      successDescription: 'Manage a users automatic payment auto allocated settings.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        definition: v.pipe(
          v.array(PaymentAutoAllocateDefinitionSchema),
          v.description('The definition of how the money should be allocated.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        payment_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The payment that should be used to define the triggers for the payment auto allocate.',
          ),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        type: v.pipe(
          v.string(),
          v.description('Whether a payment should be sorted ONCE or RECURRING.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      }),
    )
    .output(PaymentAutoAllocateUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-auto-allocate/{itemId}',
      tags: ['payment-auto-allocate'],
      description: 'Manage a users automatic payment auto allocated settings.',
      successDescription: 'Manage a users automatic payment auto allocated settings.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(PaymentAutoAllocateDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDDefinition:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-auto-allocate/{payment-auto-allocateID}/definition',
        tags: ['definition'],
        description: 'List all the definitions in a payment auto allocate.',
        successDescription: 'List all the definitions in a payment auto allocate.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'payment-auto-allocateID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(v.array(PaymentAutoAllocateDefinitionListingSchema)),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDInstance: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-auto-allocate/{payment-auto-allocateID}/instance',
      tags: ['instance'],
      description: 'List all the times a users payment was automatically allocated.',
      successDescription: 'List all the times a users payment was automatically allocated.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'payment-auto-allocateID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(PaymentAutoAllocateInstanceListingSchema)),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDInstanceItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-auto-allocate/{payment-auto-allocateID}/instance/{itemId}',
        tags: ['instance'],
        description: 'List all the times a users payment was automatically allocated.',
        successDescription: 'List all the times a users payment was automatically allocated.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'payment-auto-allocateID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(PaymentAutoAllocateInstanceReadSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatch: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch',
      tags: ['payment-batch'],
      description: 'Return all the payment batches for a monetary account.',
      successDescription:
        'Create a payment batch, or show the payment batches of a monetary account.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(PaymentBatchListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatch: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch',
      tags: ['payment-batch'],
      description:
        'Create a payment batch by sending an array of single payment objects, that will become part of the batch.',
      successDescription:
        'Create a payment batch, or show the payment batches of a monetary account.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        payments: v.optional(PaymentBatchAnchoredPaymentSchema),
      }),
    )
    .output(PaymentBatchCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{itemId}',
      tags: ['payment-batch'],
      description: 'Return the details of a specific payment batch.',
      successDescription:
        'Create a payment batch, or show the payment batches of a monetary account.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(PaymentBatchReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{itemId}',
      tags: ['payment-batch'],
      description:
        'Revoke a bunq.to payment batch. The status of all the payments will be set to REVOKED.',
      successDescription:
        'Create a payment batch, or show the payment batches of a monetary account.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        payments: v.optional(PaymentBatchAnchoredPaymentSchema),
      }),
    )
    .output(PaymentBatchUpdateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachment: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{payment-batchID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'payment-batchID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(NoteAttachmentPaymentBatchListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachment: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{payment-batchID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'payment-batchID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attachment_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The reference to the uploaded file to attach to this note.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of the attachment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteAttachmentPaymentBatchCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{payment-batchID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'payment-batchID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(NoteAttachmentPaymentBatchReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{payment-batchID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'payment-batchID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attachment_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The reference to the uploaded file to attach to this note.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of the attachment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteAttachmentPaymentBatchUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{payment-batchID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'payment-batchID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(NoteAttachmentPaymentBatchDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteText: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{payment-batchID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'payment-batchID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(NoteTextPaymentBatchListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteText: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{payment-batchID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'payment-batchID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('The content of the note.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteTextPaymentBatchCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{payment-batchID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'payment-batchID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(NoteTextPaymentBatchReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{payment-batchID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'payment-batchID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('The content of the note.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteTextPaymentBatchUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{payment-batchID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'payment-batchID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(NoteTextPaymentBatchDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{itemId}',
      tags: ['payment'],
      description: 'Get a specific previous Payment.',
      successDescription:
        'Using Payment, you can send payments to bunq and non-bunq users from your bunq MonetaryAccounts. This can be done using bunq Aliases or IBAN Aliases. When transferring money to other bunq MonetaryAccounts you can also refer to Attachments. These will be received by the counter-party as part of the Payment. You can also retrieve a single Payment or all executed Payments of a specific monetary account.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(PaymentReadSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachment: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{paymentID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        paymentID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(NoteAttachmentPaymentListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachment: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{paymentID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        paymentID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attachment_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The reference to the uploaded file to attach to this note.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of the attachment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteAttachmentPaymentCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{paymentID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        paymentID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(NoteAttachmentPaymentReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{paymentID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        paymentID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attachment_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The reference to the uploaded file to attach to this note.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of the attachment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteAttachmentPaymentUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{paymentID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        paymentID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(NoteAttachmentPaymentDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteText: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{paymentID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        paymentID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(NoteTextPaymentListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteText: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{paymentID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        paymentID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('The content of the note.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteTextPaymentCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{paymentID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        paymentID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(NoteTextPaymentReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{paymentID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        paymentID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('The content of the note.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteTextPaymentUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{paymentID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        paymentID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(NoteTextPaymentDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiry: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry',
      tags: ['request-inquiry'],
      description:
        "Get all payment requests for a user's monetary account. bunqme_share_url is always null if the counterparty is a bunq user.",
      successDescription:
        "RequestInquiry, aka 'RFP' (Request for Payment), is one of the innovative features that bunq offers. To request payment from another bunq account a new Request Inquiry is created. As with payments you can add attachments to a RFP. Requests for Payment are the foundation for a number of consumer features like 'Split the bill' and 'Request forwarding'. We invite you to invent your own based on the bunq api!",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(RequestInquiryListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiry: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry',
      tags: ['request-inquiry'],
      description: 'Create a new payment request.',
      successDescription:
        "RequestInquiry, aka 'RFP' (Request for Payment), is one of the innovative features that bunq offers. To request payment from another bunq account a new Request Inquiry is created. As with payments you can add attachments to a RFP. Requests for Payment are the foundation for a number of consumer features like 'Split the bill' and 'Request forwarding'. We invite you to invent your own based on the bunq api!",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        address_billing: v.optional(AddressSchema),
        address_shipping: v.optional(AddressSchema),
        allow_amount_higher: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        allow_amount_lower: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        allow_bunqme: v.pipe(
          v.boolean(),
          v.description('Whether or not sending a bunq.me request is allowed.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        amount_inquired: v.optional(AmountSchema),
        amount_responded: v.optional(AmountSchema),
        attachment: v.optional(
          v.pipe(
            v.array(BunqIdSchema),
            v.description('The attachments attached to the payment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        batch_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the batch if the request was part of a batch.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        bunqme_share_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The url that points to the bunq.me request.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        counterparty_alias: v.optional(LabelMonetaryAccountSchema),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the payment request's creation."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the inquiry.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        event_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The ID of the associated event if the request was made using 'split the bill'.",
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        geolocation: v.optional(GeolocationSchema),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the created RequestInquiry.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        merchant_reference: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The client's custom reference that was attached to the request and the mutation.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        minimum_age: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The minimum age the user accepting the RequestInquiry must have.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        monetary_account_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the monetary account the request response applies to.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        redirect_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL which the user is sent to after accepting or rejecting the Request.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reference_split_the_bill: v.optional(RequestReferenceSplitTheBillAnchorObjectSchema),
        require_address: v.optional(
          v.pipe(
            v.string(),
            v.description('Whether or not an address must be provided on accept.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        scheduled_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the scheduled job if the request was scheduled.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the request.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        time_expiry: v.optional(
          v.pipe(
            v.string(),
            v.description('The timestamp of when the payment request expired.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        time_responded: v.optional(
          v.pipe(
            v.string(),
            v.description('The timestamp of when the payment request was responded to.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the payment request's last update."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        user_alias_created: v.optional(LabelUserSchema),
        user_alias_revoked: v.optional(LabelUserSchema),
        want_tip: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
      }),
    )
    .output(RequestInquiryCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatch: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch',
      tags: ['request-inquiry-batch'],
      description: 'Return all the request batches for a monetary account.',
      successDescription:
        'Create a batch of requests for payment, or show the request batches of a monetary account.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(RequestInquiryBatchListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatch: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch',
      tags: ['request-inquiry-batch'],
      description:
        'Create a request batch by sending an array of single request objects, that will become part of the batch.',
      successDescription:
        'Create a batch of requests for payment, or show the request batches of a monetary account.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        event_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The ID of the associated event if the request batch was made using 'split the bill'.",
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        reference_split_the_bill: v.optional(RequestReferenceSplitTheBillAnchorObjectSchema),
        request_inquiries: v.optional(
          v.pipe(
            v.array(RequestInquirySchema),
            v.description('The list of requests that were made.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the request.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        total_amount_inquired: v.optional(AmountSchema),
      }),
    )
    .output(RequestInquiryBatchCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{itemId}',
      tags: ['request-inquiry-batch'],
      description: 'Return the details of a specific request batch.',
      successDescription:
        'Create a batch of requests for payment, or show the request batches of a monetary account.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(RequestInquiryBatchReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{itemId}',
      tags: ['request-inquiry-batch'],
      description: 'Revoke a request batch. The status of all the requests will be set to REVOKED.',
      successDescription:
        'Create a batch of requests for payment, or show the request batches of a monetary account.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        event_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The ID of the associated event if the request batch was made using 'split the bill'.",
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        reference_split_the_bill: v.optional(RequestReferenceSplitTheBillAnchorObjectSchema),
        request_inquiries: v.optional(
          v.pipe(
            v.array(RequestInquirySchema),
            v.description('The list of requests that were made.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the request.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        total_amount_inquired: v.optional(AmountSchema),
      }),
    )
    .output(RequestInquiryBatchUpdateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachment:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{request-inquiry-batchID}/note-attachment',
        tags: ['note-attachment'],
        description: 'Manage the notes for a given user.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'request-inquiry-batchID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(v.array(NoteAttachmentRequestInquiryBatchListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachment:
    oc
      .route({
        method: 'POST',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{request-inquiry-batchID}/note-attachment',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'request-inquiry-batchID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteAttachmentRequestInquiryBatchCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{request-inquiry-batchID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'request-inquiry-batchID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteAttachmentRequestInquiryBatchReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{request-inquiry-batchID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'request-inquiry-batchID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteAttachmentRequestInquiryBatchUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{request-inquiry-batchID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'request-inquiry-batchID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteAttachmentRequestInquiryBatchDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteText: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{request-inquiry-batchID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'request-inquiry-batchID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(NoteTextRequestInquiryBatchListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteText: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{request-inquiry-batchID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'request-inquiry-batchID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('The content of the note.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteTextRequestInquiryBatchCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{request-inquiry-batchID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'request-inquiry-batchID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteTextRequestInquiryBatchReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{request-inquiry-batchID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'request-inquiry-batchID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextRequestInquiryBatchUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{request-inquiry-batchID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'request-inquiry-batchID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteTextRequestInquiryBatchDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{itemId}',
      tags: ['request-inquiry'],
      description:
        'Get the details of a specific payment request, including its status. bunqme_share_url is always null if the counterparty is a bunq user.',
      successDescription:
        "RequestInquiry, aka 'RFP' (Request for Payment), is one of the innovative features that bunq offers. To request payment from another bunq account a new Request Inquiry is created. As with payments you can add attachments to a RFP. Requests for Payment are the foundation for a number of consumer features like 'Split the bill' and 'Request forwarding'. We invite you to invent your own based on the bunq api!",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(RequestInquiryReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{itemId}',
      tags: ['request-inquiry'],
      description: 'Revoke a request for payment, by updating the status to REVOKED.',
      successDescription:
        "RequestInquiry, aka 'RFP' (Request for Payment), is one of the innovative features that bunq offers. To request payment from another bunq account a new Request Inquiry is created. As with payments you can add attachments to a RFP. Requests for Payment are the foundation for a number of consumer features like 'Split the bill' and 'Request forwarding'. We invite you to invent your own based on the bunq api!",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        address_billing: v.optional(AddressSchema),
        address_shipping: v.optional(AddressSchema),
        allow_amount_higher: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        allow_amount_lower: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        allow_bunqme: v.pipe(
          v.boolean(),
          v.description('Whether or not sending a bunq.me request is allowed.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        amount_inquired: v.optional(AmountSchema),
        amount_responded: v.optional(AmountSchema),
        attachment: v.optional(
          v.pipe(
            v.array(BunqIdSchema),
            v.description('The attachments attached to the payment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        batch_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the batch if the request was part of a batch.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        bunqme_share_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The url that points to the bunq.me request.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        counterparty_alias: v.optional(LabelMonetaryAccountSchema),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the payment request's creation."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the inquiry.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        event_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The ID of the associated event if the request was made using 'split the bill'.",
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        geolocation: v.optional(GeolocationSchema),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the created RequestInquiry.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        merchant_reference: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The client's custom reference that was attached to the request and the mutation.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        minimum_age: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The minimum age the user accepting the RequestInquiry must have.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        monetary_account_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the monetary account the request response applies to.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        redirect_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL which the user is sent to after accepting or rejecting the Request.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reference_split_the_bill: v.optional(RequestReferenceSplitTheBillAnchorObjectSchema),
        require_address: v.optional(
          v.pipe(
            v.string(),
            v.description('Whether or not an address must be provided on accept.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        scheduled_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the scheduled job if the request was scheduled.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the request.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        time_expiry: v.optional(
          v.pipe(
            v.string(),
            v.description('The timestamp of when the payment request expired.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        time_responded: v.optional(
          v.pipe(
            v.string(),
            v.description('The timestamp of when the payment request was responded to.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the payment request's last update."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        user_alias_created: v.optional(LabelUserSchema),
        user_alias_revoked: v.optional(LabelUserSchema),
        want_tip: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
      }),
    )
    .output(RequestInquiryUpdateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachment: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{request-inquiryID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'request-inquiryID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(NoteAttachmentRequestInquiryListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachment: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{request-inquiryID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'request-inquiryID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attachment_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The reference to the uploaded file to attach to this note.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of the attachment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteAttachmentRequestInquiryCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{request-inquiryID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'request-inquiryID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteAttachmentRequestInquiryReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{request-inquiryID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'request-inquiryID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteAttachmentRequestInquiryUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{request-inquiryID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'request-inquiryID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteAttachmentRequestInquiryDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteText: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{request-inquiryID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'request-inquiryID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(NoteTextRequestInquiryListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteText: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{request-inquiryID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'request-inquiryID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('The content of the note.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteTextRequestInquiryCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{request-inquiryID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'request-inquiryID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(NoteTextRequestInquiryReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{request-inquiryID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'request-inquiryID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('The content of the note.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteTextRequestInquiryUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{request-inquiryID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'request-inquiryID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(NoteTextRequestInquiryDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponse: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response',
      tags: ['request-response'],
      description: 'Get all RequestResponses for a MonetaryAccount.',
      successDescription:
        'A RequestResponse is what a user on the other side of a RequestInquiry gets when he is sent one. So a RequestInquiry is the initiator and visible for the user that sent it and that wants to receive the money. A RequestResponse is what the other side sees, i.e. the user that pays the money to accept the request. The content is almost identical.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(RequestResponseListingSchema)),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{itemId}',
      tags: ['request-response'],
      description: 'Get the details for a specific existing RequestResponse.',
      successDescription:
        'A RequestResponse is what a user on the other side of a RequestInquiry gets when he is sent one. So a RequestInquiry is the initiator and visible for the user that sent it and that wants to receive the money. A RequestResponse is what the other side sees, i.e. the user that pays the money to accept the request. The content is almost identical.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(RequestResponseReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{itemId}',
      tags: ['request-response'],
      description: 'Update the status to accept or reject the RequestResponse.',
      successDescription:
        'A RequestResponse is what a user on the other side of a RequestInquiry gets when he is sent one. So a RequestInquiry is the initiator and visible for the user that sent it and that wants to receive the money. A RequestResponse is what the other side sees, i.e. the user that pays the money to accept the request. The content is almost identical.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        address_billing: v.optional(AddressSchema),
        address_shipping: v.optional(AddressSchema),
        alias: v.optional(LabelMonetaryAccountSchema),
        amount_inquired: v.optional(AmountSchema),
        amount_responded: v.optional(AmountSchema),
        attachment: v.optional(
          v.pipe(
            v.array(AttachmentSchema),
            v.description('The Attachments attached to the RequestResponse.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        counterparty_alias: v.optional(LabelMonetaryAccountSchema),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description('The timestamp when the Request Response was created.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        credit_scheme_identifier: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        eligible_whitelist_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The whitelist id for this action or null.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        event_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The ID of the latest event for the request.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        geolocation: v.optional(GeolocationSchema),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the Request Response.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        mandate_identifier: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        minimum_age: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The minimum age the user accepting the RequestResponse must have.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        monetary_account_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the MonetaryAccount the RequestResponse was received on.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        redirect_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL which the user is sent to after accepting or rejecting the Request.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        request_reference_split_the_bill: v.optional(
          v.pipe(
            v.array(RequestInquiryReferenceSchema),
            v.description(
              'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        require_address: v.optional(
          v.pipe(
            v.string(),
            v.description('Whether or not an address must be provided on accept.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        sub_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        time_expiry: v.optional(
          v.pipe(
            v.string(),
            v.description('The timestamp of when the RequestResponse expired or will expire.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        time_refund_requested: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp of when a refund request for the RequestResponse was claimed.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        time_refunded: v.optional(
          v.pipe(
            v.string(),
            v.description('The timestamp of when the RequestResponse was refunded.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        time_responded: v.optional(
          v.pipe(
            v.string(),
            v.description('The timestamp of when the RequestResponse was responded to.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        user_refund_requested: v.optional(LabelUserSchema),
      }),
    )
    .output(RequestResponseUpdateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachment: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{request-responseID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'request-responseID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(NoteAttachmentRequestResponseListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachment: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{request-responseID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'request-responseID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attachment_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The reference to the uploaded file to attach to this note.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of the attachment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteAttachmentRequestResponseCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{request-responseID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'request-responseID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteAttachmentRequestResponseReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{request-responseID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'request-responseID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteAttachmentRequestResponseUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{request-responseID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'request-responseID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteAttachmentRequestResponseDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteText: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{request-responseID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'request-responseID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(NoteTextRequestResponseListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteText: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{request-responseID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'request-responseID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('The content of the note.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteTextRequestResponseCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{request-responseID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'request-responseID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(NoteTextRequestResponseReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{request-responseID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'request-responseID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('The content of the note.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteTextRequestResponseUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{request-responseID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'request-responseID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(NoteTextRequestResponseDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedule: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule',
      tags: ['schedule'],
      description:
        'Get a collection of scheduled definition for a given monetary account. You can add the parameter type to filter the response. When type={SCHEDULE_DEFINITION_PAYMENT,SCHEDULE_DEFINITION_PAYMENT_BATCH} is provided only schedule definition object that relate to these definitions are returned.',
      successDescription: 'view for reading the scheduled definitions.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(ScheduleListingSchema)),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePayment: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment',
      tags: ['schedule-payment'],
      description: 'Endpoint for schedule payments.',
      successDescription: 'Endpoint for schedule payments.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(SchedulePaymentListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePayment: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment',
      tags: ['schedule-payment'],
      description: 'Endpoint for schedule payments.',
      successDescription: 'Endpoint for schedule payments.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        payment: v.optional(SchedulePaymentEntrySchema),
        schedule: v.optional(ScheduleSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(SchedulePaymentCreateSchema),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatch: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch',
      tags: ['schedule-payment-batch'],
      description: 'Endpoint for schedule payment batches.',
      successDescription: 'Endpoint for schedule payment batches.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        payments: v.optional(
          v.pipe(
            v.array(SchedulePaymentEntrySchema),
            v.description('The payment details.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        schedule: v.optional(ScheduleSchema),
      }),
    )
    .output(SchedulePaymentBatchCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{itemId}',
      tags: ['schedule-payment-batch'],
      description: 'Endpoint for schedule payment batches.',
      successDescription: 'Endpoint for schedule payment batches.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(SchedulePaymentBatchReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{itemId}',
      tags: ['schedule-payment-batch'],
      description: 'Endpoint for schedule payment batches.',
      successDescription: 'Endpoint for schedule payment batches.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        payments: v.optional(
          v.pipe(
            v.array(SchedulePaymentEntrySchema),
            v.description('The payment details.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        schedule: v.optional(ScheduleSchema),
      }),
    )
    .output(SchedulePaymentBatchUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{itemId}',
      tags: ['schedule-payment-batch'],
      description: 'Endpoint for schedule payment batches.',
      successDescription: 'Endpoint for schedule payment batches.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(SchedulePaymentBatchDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachment:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{schedule-payment-batchID}/note-attachment',
        tags: ['note-attachment'],
        description: 'Manage the notes for a given user.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'schedule-payment-batchID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(v.array(NoteAttachmentSchedulePaymentBatchListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachment:
    oc
      .route({
        method: 'POST',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{schedule-payment-batchID}/note-attachment',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'schedule-payment-batchID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteAttachmentSchedulePaymentBatchCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{schedule-payment-batchID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'schedule-payment-batchID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteAttachmentSchedulePaymentBatchReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{schedule-payment-batchID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'schedule-payment-batchID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteAttachmentSchedulePaymentBatchUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{schedule-payment-batchID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'schedule-payment-batchID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteAttachmentSchedulePaymentBatchDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteText:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{schedule-payment-batchID}/note-text',
        tags: ['note-text'],
        description: 'Manage the notes for a given user.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'schedule-payment-batchID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(v.array(NoteTextSchedulePaymentBatchListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteText:
    oc
      .route({
        method: 'POST',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{schedule-payment-batchID}/note-text',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'schedule-payment-batchID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextSchedulePaymentBatchCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{schedule-payment-batchID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'schedule-payment-batchID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteTextSchedulePaymentBatchReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{schedule-payment-batchID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'schedule-payment-batchID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextSchedulePaymentBatchUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{schedule-payment-batchID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'schedule-payment-batchID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteTextSchedulePaymentBatchDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{itemId}',
      tags: ['schedule-payment'],
      description: 'Endpoint for schedule payments.',
      successDescription: 'Endpoint for schedule payments.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(SchedulePaymentReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{itemId}',
      tags: ['schedule-payment'],
      description: 'Endpoint for schedule payments.',
      successDescription: 'Endpoint for schedule payments.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        payment: v.optional(SchedulePaymentEntrySchema),
        schedule: v.optional(ScheduleSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(SchedulePaymentUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{itemId}',
      tags: ['schedule-payment'],
      description: 'Endpoint for schedule payments.',
      successDescription: 'Endpoint for schedule payments.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(SchedulePaymentDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachment: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{schedule-paymentID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'schedule-paymentID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(NoteAttachmentSchedulePaymentListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachment: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{schedule-paymentID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'schedule-paymentID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attachment_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The reference to the uploaded file to attach to this note.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of the attachment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteAttachmentSchedulePaymentCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{schedule-paymentID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'schedule-paymentID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteAttachmentSchedulePaymentReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{schedule-paymentID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'schedule-paymentID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteAttachmentSchedulePaymentUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{schedule-paymentID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'schedule-paymentID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteAttachmentSchedulePaymentDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteText: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{schedule-paymentID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'schedule-paymentID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(NoteTextSchedulePaymentListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteText: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{schedule-paymentID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'schedule-paymentID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('The content of the note.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteTextSchedulePaymentCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{schedule-paymentID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'schedule-paymentID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(NoteTextSchedulePaymentReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{schedule-paymentID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'schedule-paymentID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('The content of the note.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteTextSchedulePaymentUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{schedule-paymentID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'schedule-paymentID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(NoteTextSchedulePaymentDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{itemId}',
      tags: ['schedule'],
      description: 'Get a specific schedule definition for a given monetary account.',
      successDescription: 'view for reading the scheduled definitions.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ScheduleReadSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstance: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance',
      tags: ['schedule-instance'],
      description: 'view for reading, updating and listing the scheduled instance.',
      successDescription: 'view for reading, updating and listing the scheduled instance.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        scheduleID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(ScheduleInstanceListingSchema)),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{itemId}',
      tags: ['schedule-instance'],
      description: 'view for reading, updating and listing the scheduled instance.',
      successDescription: 'view for reading, updating and listing the scheduled instance.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        scheduleID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ScheduleInstanceReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{itemId}',
      tags: ['schedule-instance'],
      description: 'view for reading, updating and listing the scheduled instance.',
      successDescription: 'view for reading, updating and listing the scheduled instance.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        scheduleID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        error_message: v.optional(
          v.pipe(
            v.array(ErrorSchema),
            v.description(
              'The message when the scheduled instance has run and failed due to user error.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        request_reference_split_the_bill: v.optional(
          v.pipe(
            v.array(RequestInquiryReferenceSchema),
            v.description(
              'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        result_object: v.optional(ScheduleInstanceAnchorObjectSchema),
        scheduled_object: v.optional(ScheduleAnchorObjectSchema),
        state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        time_end: v.optional(
          v.pipe(
            v.string(),
            v.description('The schedule end time (UTC).'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        time_start: v.optional(
          v.pipe(
            v.string(),
            v.description('The schedule start time (UTC).'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(ScheduleInstanceUpdateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachment:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{schedule-instanceID}/note-attachment',
        tags: ['note-attachment'],
        description: 'Manage the notes for a given user.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          scheduleID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'schedule-instanceID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(v.array(NoteAttachmentScheduleInstanceListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachment:
    oc
      .route({
        method: 'POST',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{schedule-instanceID}/note-attachment',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          scheduleID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'schedule-instanceID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteAttachmentScheduleInstanceCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{schedule-instanceID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          scheduleID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'schedule-instanceID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteAttachmentScheduleInstanceReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{schedule-instanceID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          scheduleID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'schedule-instanceID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteAttachmentScheduleInstanceUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{schedule-instanceID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          scheduleID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'schedule-instanceID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteAttachmentScheduleInstanceDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteText:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{schedule-instanceID}/note-text',
        tags: ['note-text'],
        description: 'Manage the notes for a given user.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          scheduleID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'schedule-instanceID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(v.array(NoteTextScheduleInstanceListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteText:
    oc
      .route({
        method: 'POST',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{schedule-instanceID}/note-text',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          scheduleID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'schedule-instanceID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextScheduleInstanceCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{schedule-instanceID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          scheduleID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'schedule-instanceID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteTextScheduleInstanceReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{schedule-instanceID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          scheduleID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'schedule-instanceID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextScheduleInstanceUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{schedule-instanceID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          scheduleID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'schedule-instanceID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteTextScheduleInstanceDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiry: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/share-invite-monetary-account-inquiry',
      tags: ['share-invite-monetary-account-inquiry'],
      description:
        '[DEPRECATED - use /share-invite-monetary-account-response] Get a list with all the share inquiries for a monetary account, only if the requesting user has permission to change the details of the various ones.',
      successDescription:
        "[DEPRECATED - use /share-invite-monetary-account-response] Used to share a monetary account with another bunq user, as in the 'Connect' feature in the bunq app. Allow the creation of share inquiries that, in the same way as request inquiries, can be revoked by the user creating them or accepted/rejected by the other party.",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(ShareInviteMonetaryAccountInquiryListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiry: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/share-invite-monetary-account-inquiry',
      tags: ['share-invite-monetary-account-inquiry'],
      description:
        '[DEPRECATED - use /share-invite-monetary-account-response] Create a new share inquiry for a monetary account, specifying the permission the other bunq user will have on it.',
      successDescription:
        "[DEPRECATED - use /share-invite-monetary-account-response] Used to share a monetary account with another bunq user, as in the 'Connect' feature in the bunq app. Allow the creation of share inquiries that, in the same way as request inquiries, can be revoked by the user creating them or accepted/rejected by the other party.",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        access_type: v.optional(
          v.pipe(
            v.string(),
            v.description('Type of access that is in place.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        alias: v.optional(LabelMonetaryAccountSchema),
        counter_user_alias: v.optional(LabelUserSchema),
        draft_share_invite_bank_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'DEPRECATED: USE `access_type` INSTEAD | The id of the draft share invite bank.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'DEPRECATED: USE `access_type` INSTEAD | The expiration date of this share.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the newly created share invite.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        monetary_account_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the monetary account the share applies to.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        relationship: v.optional(
          v.pipe(
            v.string(),
            v.description('The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        share_detail: v.optional(ShareDetailSchema),
        share_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'DEPRECATED: USE `access_type` INSTEAD | The share type, either STANDARD or MUTUAL.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.description('DEPRECATED: USE `access_type` INSTEAD | The start date of this share.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        user_alias_created: v.optional(LabelUserSchema),
        user_alias_revoked: v.optional(LabelUserSchema),
      }),
    )
    .output(ShareInviteMonetaryAccountInquiryCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiryItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/share-invite-monetary-account-inquiry/{itemId}',
      tags: ['share-invite-monetary-account-inquiry'],
      description:
        '[DEPRECATED - use /share-invite-monetary-account-response] Get the details of a specific share inquiry.',
      successDescription:
        "[DEPRECATED - use /share-invite-monetary-account-response] Used to share a monetary account with another bunq user, as in the 'Connect' feature in the bunq app. Allow the creation of share inquiries that, in the same way as request inquiries, can be revoked by the user creating them or accepted/rejected by the other party.",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ShareInviteMonetaryAccountInquiryReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiryItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/share-invite-monetary-account-inquiry/{itemId}',
      tags: ['share-invite-monetary-account-inquiry'],
      description:
        '[DEPRECATED - use /share-invite-monetary-account-response] Update the details of a share. This includes updating status (revoking or cancelling it), granted permission and validity period of this share.',
      successDescription:
        "[DEPRECATED - use /share-invite-monetary-account-response] Used to share a monetary account with another bunq user, as in the 'Connect' feature in the bunq app. Allow the creation of share inquiries that, in the same way as request inquiries, can be revoked by the user creating them or accepted/rejected by the other party.",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        access_type: v.optional(
          v.pipe(
            v.string(),
            v.description('Type of access that is in place.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        alias: v.optional(LabelMonetaryAccountSchema),
        counter_user_alias: v.optional(LabelUserSchema),
        draft_share_invite_bank_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'DEPRECATED: USE `access_type` INSTEAD | The id of the draft share invite bank.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'DEPRECATED: USE `access_type` INSTEAD | The expiration date of this share.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the newly created share invite.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        monetary_account_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the monetary account the share applies to.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        relationship: v.optional(
          v.pipe(
            v.string(),
            v.description('The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        share_detail: v.optional(ShareDetailSchema),
        share_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'DEPRECATED: USE `access_type` INSTEAD | The share type, either STANDARD or MUTUAL.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.description('DEPRECATED: USE `access_type` INSTEAD | The start date of this share.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        user_alias_created: v.optional(LabelUserSchema),
        user_alias_revoked: v.optional(LabelUserSchema),
      }),
    )
    .output(ShareInviteMonetaryAccountInquiryUpdateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransaction: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction',
      tags: ['sofort-merchant-transaction'],
      description: 'View for requesting Sofort transactions and polling their status.',
      successDescription: 'View for requesting Sofort transactions and polling their status.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(SofortMerchantTransactionListingSchema)),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction/{itemId}',
      tags: ['sofort-merchant-transaction'],
      description: 'View for requesting Sofort transactions and polling their status.',
      successDescription: 'View for requesting Sofort transactions and polling their status.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(SofortMerchantTransactionReadSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachment:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction/{sofort-merchant-transactionID}/note-attachment',
        tags: ['note-attachment'],
        description: 'Manage the notes for a given user.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'sofort-merchant-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(v.array(NoteAttachmentSofortMerchantTransactionListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachment:
    oc
      .route({
        method: 'POST',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction/{sofort-merchant-transactionID}/note-attachment',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'sofort-merchant-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteAttachmentSofortMerchantTransactionCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction/{sofort-merchant-transactionID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'sofort-merchant-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteAttachmentSofortMerchantTransactionReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction/{sofort-merchant-transactionID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'sofort-merchant-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteAttachmentSofortMerchantTransactionUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction/{sofort-merchant-transactionID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'sofort-merchant-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteAttachmentSofortMerchantTransactionDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteText:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction/{sofort-merchant-transactionID}/note-text',
        tags: ['note-text'],
        description: 'Manage the notes for a given user.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'sofort-merchant-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(v.array(NoteTextSofortMerchantTransactionListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteText:
    oc
      .route({
        method: 'POST',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction/{sofort-merchant-transactionID}/note-text',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'sofort-merchant-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextSofortMerchantTransactionCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction/{sofort-merchant-transactionID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'sofort-merchant-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteTextSofortMerchantTransactionReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction/{sofort-merchant-transactionID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'sofort-merchant-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextSofortMerchantTransactionUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction/{sofort-merchant-transactionID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'sofort-merchant-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteTextSofortMerchantTransactionDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/switch-service-payment/{itemId}',
      tags: ['switch-service-payment'],
      description:
        'An incoming payment made towards an account of an external bank and redirected to a bunq account via switch service.',
      successDescription:
        'An incoming payment made towards an account of an external bank and redirected to a bunq account via switch service.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(BankSwitchServiceNetherlandsIncomingPaymentReadSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachment:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/switch-service-payment/{switch-service-paymentID}/note-attachment',
        tags: ['note-attachment'],
        description: 'Manage the notes for a given user.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'switch-service-paymentID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(v.array(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachment:
    oc
      .route({
        method: 'POST',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/switch-service-payment/{switch-service-paymentID}/note-attachment',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'switch-service-paymentID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/switch-service-payment/{switch-service-paymentID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'switch-service-paymentID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/switch-service-payment/{switch-service-paymentID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'switch-service-paymentID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/switch-service-payment/{switch-service-paymentID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'switch-service-paymentID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteText:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/switch-service-payment/{switch-service-paymentID}/note-text',
        tags: ['note-text'],
        description: 'Manage the notes for a given user.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'switch-service-paymentID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(v.array(NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteText:
    oc
      .route({
        method: 'POST',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/switch-service-payment/{switch-service-paymentID}/note-text',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'switch-service-paymentID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/switch-service-payment/{switch-service-paymentID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'switch-service-paymentID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/switch-service-payment/{switch-service-paymentID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'switch-service-paymentID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/switch-service-payment/{switch-service-paymentID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'switch-service-paymentID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDTranslinkTransaction: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/translink-transaction',
      tags: ['translink-transaction'],
      description: 'Used to create translink transactions.',
      successDescription: 'Used to create translink transactions.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(TranslinkTransactionListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDTranslinkTransaction: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/translink-transaction',
      tags: ['translink-transaction'],
      description: 'Used to create translink transactions.',
      successDescription: 'Used to create translink transactions.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        description: v.pipe(
          v.string(),
          v.description('Description of the payment request.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        payments: v.pipe(
          v.array(PaymentSchema),
          v.description('The list of payments we want to send in a single transaction.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        reference: v.pipe(
          v.string(),
          v.description('The request reference.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        type: v.pipe(
          v.string(),
          v.description('Type of transaction, can be TRIP, REFUND, WITHDRAWAL or TOP_UP.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      }),
    )
    .output(TranslinkTransactionCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDTranslinkTransactionItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/translink-transaction/{itemId}',
      tags: ['translink-transaction'],
      description: 'Used to create translink transactions.',
      successDescription: 'Used to create translink transactions.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(TranslinkTransactionReadSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistSdd: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/whitelist-sdd',
      tags: ['whitelist-sdd'],
      description: 'Get a listing of all SDD whitelist entries for a target monetary account.',
      successDescription:
        'Whitelist an SDD so that when one comes in, it is automatically accepted.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(WhitelistSddMonetaryAccountPayingListingSchema)),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistSddItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/whitelist-sdd/{itemId}',
      tags: ['whitelist-sdd'],
      description: 'Get a specific SDD whitelist entry.',
      successDescription:
        'Whitelist an SDD so that when one comes in, it is automatically accepted.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'monetary-accountID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(WhitelistSddMonetaryAccountPayingReadSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachment:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/whitelist/{whitelistID}/whitelist-result/{whitelist-resultID}/note-attachment',
        tags: ['note-attachment'],
        description: 'Manage the notes for a given user.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          whitelistID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'whitelist-resultID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(v.array(NoteAttachmentWhitelistResultListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachment:
    oc
      .route({
        method: 'POST',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/whitelist/{whitelistID}/whitelist-result/{whitelist-resultID}/note-attachment',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          whitelistID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'whitelist-resultID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteAttachmentWhitelistResultCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/whitelist/{whitelistID}/whitelist-result/{whitelist-resultID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          whitelistID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'whitelist-resultID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteAttachmentWhitelistResultReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/whitelist/{whitelistID}/whitelist-result/{whitelist-resultID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          whitelistID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'whitelist-resultID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteAttachmentWhitelistResultUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/whitelist/{whitelistID}/whitelist-result/{whitelist-resultID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          whitelistID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'whitelist-resultID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteAttachmentWhitelistResultDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteText:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/whitelist/{whitelistID}/whitelist-result/{whitelist-resultID}/note-text',
        tags: ['note-text'],
        description: 'Manage the notes for a given user.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          whitelistID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'whitelist-resultID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(v.array(NoteTextWhitelistResultListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteText:
    oc
      .route({
        method: 'POST',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/whitelist/{whitelistID}/whitelist-result/{whitelist-resultID}/note-text',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          whitelistID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'whitelist-resultID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextWhitelistResultCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/whitelist/{whitelistID}/whitelist-result/{whitelist-resultID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          whitelistID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'whitelist-resultID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteTextWhitelistResultReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/whitelist/{whitelistID}/whitelist-result/{whitelist-resultID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          whitelistID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'whitelist-resultID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextWhitelistResultUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/whitelist/{whitelistID}/whitelist-result/{whitelist-resultID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        v.object({
          userID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'monetary-accountID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          whitelistID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'whitelist-resultID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(NoteTextWhitelistResultDeleteSchema),
  getUserUserIDNotificationFilterEmail: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/notification-filter-email',
      tags: ['notification-filter-email'],
      description: 'Manage the email notification filters for a user.',
      successDescription: 'Manage the email notification filters for a user.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(NotificationFilterEmailListingSchema)),
  postUserUserIDNotificationFilterEmail: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/notification-filter-email',
      tags: ['notification-filter-email'],
      description: 'Manage the email notification filters for a user.',
      successDescription: 'Manage the email notification filters for a user.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        notification_filters: v.optional(
          v.pipe(
            v.array(NotificationFilterEmailSchema),
            v.description(
              'The types of notifications that will result in a email notification for this user.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NotificationFilterEmailCreateSchema),
  getUserUserIDNotificationFilterPush: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/notification-filter-push',
      tags: ['notification-filter-push'],
      description: 'Manage the push notification filters for a user.',
      successDescription: 'Manage the push notification filters for a user.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(NotificationFilterPushListingSchema)),
  postUserUserIDNotificationFilterPush: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/notification-filter-push',
      tags: ['notification-filter-push'],
      description: 'Manage the push notification filters for a user.',
      successDescription: 'Manage the push notification filters for a user.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        notification_filters: v.optional(
          v.pipe(
            v.array(NotificationFilterPushSchema),
            v.description(
              'The types of notifications that will result in a push notification for this user.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NotificationFilterPushCreateSchema),
  getUserUserIDNotificationFilterUrl: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/notification-filter-url',
      tags: ['notification-filter-url'],
      description: 'Manage the url notification filters for a user.',
      successDescription: 'Manage the url notification filters for a user.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(NotificationFilterUrlListingSchema)),
  postUserUserIDNotificationFilterUrl: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/notification-filter-url',
      tags: ['notification-filter-url'],
      description: 'Manage the url notification filters for a user.',
      successDescription: 'Manage the url notification filters for a user.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        notification_filters: v.optional(
          v.pipe(
            v.array(NotificationFilterUrlSchema),
            v.description(
              'The types of notifications that will result in a url notification for this user.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NotificationFilterUrlCreateSchema),
  getUserUserIDOauthClient: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/oauth-client',
      tags: ['oauth-client'],
      description: 'Used for managing OAuth Clients.',
      successDescription: 'Used for managing OAuth Clients.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(OauthClientListingSchema)),
  postUserUserIDOauthClient: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/oauth-client',
      tags: ['oauth-client'],
      description: 'Used for managing OAuth Clients.',
      successDescription: 'Used for managing OAuth Clients.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the Oauth Client, can be ACTIVE or CANCELLED.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(OauthClientCreateSchema),
  getUserUserIDOauthClientItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/oauth-client/{itemId}',
      tags: ['oauth-client'],
      description: 'Used for managing OAuth Clients.',
      successDescription: 'Used for managing OAuth Clients.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(OauthClientReadSchema),
  putUserUserIDOauthClientItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/oauth-client/{itemId}',
      tags: ['oauth-client'],
      description: 'Used for managing OAuth Clients.',
      successDescription: 'Used for managing OAuth Clients.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the Oauth Client, can be ACTIVE or CANCELLED.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(OauthClientUpdateSchema),
  getUserUserIDOauthClientOauthClientIDCallbackUrl: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/oauth-client/{oauth-clientID}/callback-url',
      tags: ['callback-url'],
      description: 'Used for managing OAuth Client Callback URLs.',
      successDescription: 'Used for managing OAuth Client Callback URLs.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'oauth-clientID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(OauthCallbackUrlListingSchema)),
  postUserUserIDOauthClientOauthClientIDCallbackUrl: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/oauth-client/{oauth-clientID}/callback-url',
      tags: ['callback-url'],
      description: 'Used for managing OAuth Client Callback URLs.',
      successDescription: 'Used for managing OAuth Client Callback URLs.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'oauth-clientID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        url: v.pipe(
          v.string(),
          v.description('The URL for this callback.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      }),
    )
    .output(OauthCallbackUrlCreateSchema),
  getUserUserIDOauthClientOauthClientIDCallbackUrlItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/oauth-client/{oauth-clientID}/callback-url/{itemId}',
      tags: ['callback-url'],
      description: 'Used for managing OAuth Client Callback URLs.',
      successDescription: 'Used for managing OAuth Client Callback URLs.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'oauth-clientID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(OauthCallbackUrlReadSchema),
  putUserUserIDOauthClientOauthClientIDCallbackUrlItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/oauth-client/{oauth-clientID}/callback-url/{itemId}',
      tags: ['callback-url'],
      description: 'Used for managing OAuth Client Callback URLs.',
      successDescription: 'Used for managing OAuth Client Callback URLs.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'oauth-clientID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        url: v.pipe(
          v.string(),
          v.description('The URL for this callback.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      }),
    )
    .output(OauthCallbackUrlUpdateSchema),
  deleteUserUserIDOauthClientOauthClientIDCallbackUrlItemId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userID}/oauth-client/{oauth-clientID}/callback-url/{itemId}',
      tags: ['callback-url'],
      description: 'Used for managing OAuth Client Callback URLs.',
      successDescription: 'Used for managing OAuth Client Callback URLs.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'oauth-clientID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(OauthCallbackUrlDeleteSchema),
  getUserUserIDPaymentAutoAllocate: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/payment-auto-allocate',
      tags: ['payment-auto-allocate'],
      description: 'List a users automatic payment auto allocated settings.',
      successDescription: 'List a users automatic payment auto allocated settings.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(PaymentAutoAllocateUserListingSchema)),
  getUserUserIDPaymentServiceProviderDraftPayment: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/payment-service-provider-draft-payment',
      tags: ['payment-service-provider-draft-payment'],
      description: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
      successDescription: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(PaymentServiceProviderDraftPaymentListingSchema)),
  postUserUserIDPaymentServiceProviderDraftPayment: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/payment-service-provider-draft-payment',
      tags: ['payment-service-provider-draft-payment'],
      description: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
      successDescription: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        amount: AmountSchema,
        counterparty_iban: v.pipe(
          v.string(),
          v.description('The IBAN of the counterparty.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        counterparty_name: v.pipe(
          v.string(),
          v.description('The name of the counterparty.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        description: v.pipe(
          v.string(),
          v.description('Description of the payment.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        sender_iban: v.pipe(
          v.string(),
          v.description('The IBAN of the sender.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        sender_name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the sender.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The new status of the Draft Payment. Can only be set to REJECTED or CANCELLED by update.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(PaymentServiceProviderDraftPaymentCreateSchema),
  getUserUserIDPaymentServiceProviderDraftPaymentItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/payment-service-provider-draft-payment/{itemId}',
      tags: ['payment-service-provider-draft-payment'],
      description: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
      successDescription: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(PaymentServiceProviderDraftPaymentReadSchema),
  putUserUserIDPaymentServiceProviderDraftPaymentItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/payment-service-provider-draft-payment/{itemId}',
      tags: ['payment-service-provider-draft-payment'],
      description: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
      successDescription: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        amount: AmountSchema,
        counterparty_iban: v.pipe(
          v.string(),
          v.description('The IBAN of the counterparty.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        counterparty_name: v.pipe(
          v.string(),
          v.description('The name of the counterparty.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        description: v.pipe(
          v.string(),
          v.description('Description of the payment.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        sender_iban: v.pipe(
          v.string(),
          v.description('The IBAN of the sender.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        sender_name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the sender.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The new status of the Draft Payment. Can only be set to REJECTED or CANCELLED by update.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(PaymentServiceProviderDraftPaymentUpdateSchema),
  getUserUserIDRegistryRegistryIDRegistrySettlement: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/registry/{registryID}/registry-settlement',
      tags: ['registry-settlement'],
      description: 'Get a listing of all Slice group settlements.',
      successDescription: 'Used to settle a Slice group.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        registryID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(RegistrySettlementListingSchema)),
  postUserUserIDRegistryRegistryIDRegistrySettlement: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/registry/{registryID}/registry-settlement',
      tags: ['registry-settlement'],
      description: 'Create a new Slice group settlement.',
      successDescription: 'Used to settle a Slice group.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        registryID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(RegistrySettlementCreateSchema),
  getUserUserIDRegistryRegistryIDRegistrySettlementItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/registry/{registryID}/registry-settlement/{itemId}',
      tags: ['registry-settlement'],
      description: 'Get a specific Slice group settlement.',
      successDescription: 'Used to settle a Slice group.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        registryID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(RegistrySettlementReadSchema),
  getUserUserIDReward: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/reward',
      tags: ['reward'],
      description: 'Used to view Rewards.',
      successDescription: 'Used to view Rewards.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(RewardListingSchema)),
  getUserUserIDRewardRecipient: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/reward-recipient',
      tags: ['reward-recipient'],
      description: 'Used to view Rewards.',
      successDescription: 'Used to view Rewards.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(RewardRecipientListingSchema)),
  getUserUserIDRewardRecipientItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/reward-recipient/{itemId}',
      tags: ['reward-recipient'],
      description: 'Used to view Rewards.',
      successDescription: 'Used to view Rewards.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(RewardRecipientReadSchema),
  getUserUserIDRewardSender: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/reward-sender',
      tags: ['reward-sender'],
      description: 'Used to view Rewards.',
      successDescription: 'Used to view Rewards.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(RewardSenderListingSchema)),
  getUserUserIDRewardSenderItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/reward-sender/{itemId}',
      tags: ['reward-sender'],
      description: 'Used to view Rewards.',
      successDescription: 'Used to view Rewards.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(RewardSenderReadSchema),
  getUserUserIDRewardItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/reward/{itemId}',
      tags: ['reward'],
      description: 'Used to view Rewards.',
      successDescription: 'Used to view Rewards.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(RewardReadSchema),
  getUserUserIDSchedule: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/schedule',
      tags: ['schedule'],
      description:
        'Get a collection of scheduled definition for all accessible monetary accounts of the user. You can add the parameter type to filter the response. When type={SCHEDULE_DEFINITION_PAYMENT,SCHEDULE_DEFINITION_PAYMENT_BATCH} is provided only schedule definition object that relate to these definitions are returned.',
      successDescription: 'view for reading the scheduled definitions.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(ScheduleUserListingSchema)),
  getUserUserIDShareInviteMonetaryAccountResponse: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/share-invite-monetary-account-response',
      tags: ['share-invite-monetary-account-response'],
      description: 'Return all the shares a user was invited to.',
      successDescription:
        "Used to view or respond to shares a user was invited to. See 'share-invite-bank-inquiry' for more information about the inquiring endpoint.",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(ShareInviteMonetaryAccountResponseListingSchema)),
  getUserUserIDShareInviteMonetaryAccountResponseItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/share-invite-monetary-account-response/{itemId}',
      tags: ['share-invite-monetary-account-response'],
      description: 'Return the details of a specific share a user was invited to.',
      successDescription:
        "Used to view or respond to shares a user was invited to. See 'share-invite-bank-inquiry' for more information about the inquiring endpoint.",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ShareInviteMonetaryAccountResponseReadSchema),
  putUserUserIDShareInviteMonetaryAccountResponseItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/share-invite-monetary-account-response/{itemId}',
      tags: ['share-invite-monetary-account-response'],
      description: 'Accept or reject a share a user was invited to.',
      successDescription:
        "Used to view or respond to shares a user was invited to. See 'share-invite-bank-inquiry' for more information about the inquiring endpoint.",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        access_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        card_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The card to link to the shared monetary account. Used only if share_detail is ShareDetailCardPayment.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        counter_alias: v.optional(LabelMonetaryAccountSchema),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description('The timestamp of the ShareInviteBankResponse creation.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The description of this share. It is basically the monetary account description.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        draft_share_invite_bank_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the draft share invite bank.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The expiration date of this share.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the ShareInviteBankResponse.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        monetary_account_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        relation_user: v.optional(RelationUserSchema),
        share_detail: v.optional(ShareDetailSchema),
        share_type: v.optional(
          v.pipe(
            v.string(),
            v.description('The share type, either STANDARD or MUTUAL.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The start date of this share.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description('The timestamp of the ShareInviteBankResponse last update.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        user_alias_cancelled: v.optional(LabelUserSchema),
      }),
    )
    .output(ShareInviteMonetaryAccountResponseUpdateSchema),
  postUserUserIDTokenQrRequestIdeal: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/token-qr-request-ideal',
      tags: ['token-qr-request-ideal'],
      description: 'Create a request from an ideal transaction.',
      successDescription:
        "Using this call you create a request for payment from an external token provided with an ideal transaction. Make sure your iDEAL payments are compliant with the iDEAL standards, by following the following manual: https:/www.bunq.com/terms-idealstandards. It's very important to keep these points in mind when you are using the endpoint to make iDEAL payments from your application.",
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        token: v.pipe(
          v.string(),
          v.description('The token passed from a site or read from a QR code.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      }),
    )
    .output(TokenQrRequestIdealCreateSchema),
  postUserUserIDTokenQrRequestSofort: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/token-qr-request-sofort',
      tags: ['token-qr-request-sofort'],
      description: 'Create a request from an SOFORT transaction.',
      successDescription:
        'Using this call you can create a SOFORT Request assigned to your User by providing the Token of the request.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        token: v.pipe(
          v.string(),
          v.description('The token passed from a site or read from a QR code.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      }),
    )
    .output(TokenQrRequestSofortCreateSchema),
  getUserUserIDTransferwiseCurrency: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/transferwise-currency',
      tags: ['transferwise-currency'],
      description: 'Used to get a list of supported currencies for Transferwise.',
      successDescription: 'Used to get a list of supported currencies for Transferwise.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(TransferwiseCurrencyListingSchema)),
  postUserUserIDTransferwiseQuote: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/transferwise-quote',
      tags: ['transferwise-quote'],
      description: 'Used to get quotes from Transferwise. These can be used to initiate payments.',
      successDescription:
        'Used to get quotes from Transferwise. These can be used to initiate payments.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        amount_fee: v.optional(AmountSchema),
        amount_source: v.optional(AmountSchema),
        amount_target: v.optional(AmountSchema),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the quote's creation."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        currency_source: v.pipe(
          v.string(),
          v.description('The source currency.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        currency_target: v.pipe(
          v.string(),
          v.description('The target currency.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the quote.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        quote_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The quote id Transferwise needs.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        rate: v.optional(
          v.pipe(
            v.string(),
            v.description('The rate.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        time_delivery_estimate: v.optional(
          v.pipe(
            v.string(),
            v.description('The estimated delivery time.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        time_expiry: v.optional(
          v.pipe(
            v.string(),
            v.description('The expiration timestamp of the quote.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the quote's last update."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(TransferwiseQuoteCreateSchema),
  postUserUserIDTransferwiseQuoteTemporary: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/transferwise-quote-temporary',
      tags: ['transferwise-quote-temporary'],
      description:
        'Used to get temporary quotes from Transferwise. These cannot be used to initiate payments',
      successDescription:
        'Used to get temporary quotes from Transferwise. These cannot be used to initiate payments',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        amount_source: v.optional(AmountSchema),
        amount_target: v.optional(AmountSchema),
        currency_source: v.pipe(
          v.string(),
          v.description('The source currency.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        currency_target: v.pipe(
          v.string(),
          v.description('The target currency.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      }),
    )
    .output(TransferwiseQuoteTemporaryCreateSchema),
  getUserUserIDTransferwiseQuoteTemporaryItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/transferwise-quote-temporary/{itemId}',
      tags: ['transferwise-quote-temporary'],
      description:
        'Used to get temporary quotes from Transferwise. These cannot be used to initiate payments',
      successDescription:
        'Used to get temporary quotes from Transferwise. These cannot be used to initiate payments',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(TransferwiseQuoteTemporaryReadSchema),
  getUserUserIDTransferwiseQuoteItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/transferwise-quote/{itemId}',
      tags: ['transferwise-quote'],
      description: 'Used to get quotes from Transferwise. These can be used to initiate payments.',
      successDescription:
        'Used to get quotes from Transferwise. These can be used to initiate payments.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(TransferwiseQuoteReadSchema),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipient: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-recipient',
      tags: ['transferwise-recipient'],
      description: 'Used to manage recipient accounts with Transferwise.',
      successDescription: 'Used to manage recipient accounts with Transferwise.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'transferwise-quoteID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(TransferwiseAccountQuoteListingSchema)),
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipient: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-recipient',
      tags: ['transferwise-recipient'],
      description: 'Used to manage recipient accounts with Transferwise.',
      successDescription: 'Used to manage recipient accounts with Transferwise.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'transferwise-quoteID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        country: v.optional(
          v.pipe(
            v.string(),
            v.description('The country of the receiving account.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        detail: v.optional(
          v.pipe(
            v.array(TransferwiseRequirementFieldSchema),
            v.description(
              'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        name_account_holder: v.pipe(
          v.string(),
          v.description('The name of the account holder.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
          ),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      }),
    )
    .output(TransferwiseAccountQuoteCreateSchema),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientRequirement: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-recipient-requirement',
      tags: ['transferwise-recipient-requirement'],
      description:
        'Used to determine the recipient account requirements for Transferwise transfers.',
      successDescription:
        'Used to determine the recipient account requirements for Transferwise transfers.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'transferwise-quoteID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(TransferwiseAccountRequirementListingSchema)),
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientRequirement: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-recipient-requirement',
      tags: ['transferwise-recipient-requirement'],
      description:
        'Used to determine the recipient account requirements for Transferwise transfers.',
      successDescription:
        'Used to determine the recipient account requirements for Transferwise transfers.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'transferwise-quoteID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        country: v.optional(
          v.pipe(
            v.string(),
            v.description('The country of the receiving account.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        detail: v.optional(
          v.pipe(
            v.array(TransferwiseRequirementFieldSchema),
            v.description(
              'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        name_account_holder: v.pipe(
          v.string(),
          v.description('The name of the account holder.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
          ),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      }),
    )
    .output(TransferwiseAccountRequirementCreateSchema),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-recipient/{itemId}',
      tags: ['transferwise-recipient'],
      description: 'Used to manage recipient accounts with Transferwise.',
      successDescription: 'Used to manage recipient accounts with Transferwise.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'transferwise-quoteID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(TransferwiseAccountQuoteReadSchema),
  deleteUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientItemId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-recipient/{itemId}',
      tags: ['transferwise-recipient'],
      description: 'Used to manage recipient accounts with Transferwise.',
      successDescription: 'Used to manage recipient accounts with Transferwise.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'transferwise-quoteID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(TransferwiseAccountQuoteDeleteSchema),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransfer: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-transfer',
      tags: ['transferwise-transfer'],
      description: 'Used to create Transferwise payments.',
      successDescription: 'Used to create Transferwise payments.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'transferwise-quoteID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(TransferwiseTransferListingSchema)),
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransfer: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-transfer',
      tags: ['transferwise-transfer'],
      description: 'Used to create Transferwise payments.',
      successDescription: 'Used to create Transferwise payments.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'transferwise-quoteID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        alias: v.optional(LabelMonetaryAccountSchema),
        amount_source: v.optional(AmountSchema),
        amount_target: v.optional(AmountSchema),
        counterparty_alias: v.optional(LabelMonetaryAccountSchema),
        monetary_account_id: v.pipe(
          v.string(),
          v.description('The id of the monetary account the payment should be made from.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        pay_in_reference: v.optional(
          v.pipe(
            v.string(),
            v.description('The Pay-In reference of the payment.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        quote: v.optional(TransferwiseQuoteSchema),
        rate: v.optional(
          v.pipe(
            v.string(),
            v.description('The rate of the payment.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        recipient_id: v.pipe(
          v.string(),
          v.description('The id of the target account.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        reference: v.optional(
          v.pipe(
            v.string(),
            v.description('The reference of the payment.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        status_transferwise: v.optional(
          v.pipe(
            v.string(),
            v.description('The status as Transferwise reports it.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        status_transferwise_issue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        sub_status: v.optional(
          v.pipe(
            v.string(),
            v.description('The subStatus.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        time_delivery_estimate: v.optional(
          v.pipe(
            v.string(),
            v.description('The estimated delivery time.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(TransferwiseTransferCreateSchema),
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferRequirement: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-transfer-requirement',
      tags: ['transferwise-transfer-requirement'],
      description: 'Used to determine the account requirements for Transferwise transfers.',
      successDescription: 'Used to determine the account requirements for Transferwise transfers.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'transferwise-quoteID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        detail: v.optional(
          v.pipe(
            v.array(TransferwiseRequirementFieldSchema),
            v.description(
              'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        recipient_id: v.pipe(
          v.string(),
          v.description('The id of the target account.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      }),
    )
    .output(TransferwiseTransferRequirementCreateSchema),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-transfer/{itemId}',
      tags: ['transferwise-transfer'],
      description: 'Used to create Transferwise payments.',
      successDescription: 'Used to create Transferwise payments.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'transferwise-quoteID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(TransferwiseTransferReadSchema),
  getUserUserIDTransferwiseUser: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/transferwise-user',
      tags: ['transferwise-user'],
      description: 'Used to manage Transferwise users.',
      successDescription: 'Used to manage Transferwise users.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(TransferwiseUserListingSchema)),
  postUserUserIDTransferwiseUser: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/transferwise-user',
      tags: ['transferwise-user'],
      description: 'Used to manage Transferwise users.',
      successDescription: 'Used to manage Transferwise users.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        oauth_code: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The OAuth code returned by Transferwise we should be using to gain access to the user's Transferwise account.",
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
      }),
    )
    .output(TransferwiseUserCreateSchema),
  getUserUserIDTreeProgress: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/tree-progress',
      tags: ['tree-progress'],
      description: 'See how many trees this user has planted.',
      successDescription: 'See how many trees this user has planted.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(TreeProgressListingSchema)),
  getUserUserIDWhitelistSdd: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/whitelist-sdd',
      tags: ['whitelist-sdd'],
      description:
        'Get a listing of all recurring SDD whitelist entries for a target monetary account.',
      successDescription: 'Depreciated route, replaced with whitelist-sdd-recurring',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(WhitelistSddListingSchema)),
  getUserUserIDWhitelistSddOneOff: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/whitelist-sdd-one-off',
      tags: ['whitelist-sdd-one-off'],
      description:
        'Get a listing of all one off SDD whitelist entries for a target monetary account.',
      successDescription:
        'Whitelist an one off SDD so that when another one off SDD from the creditor comes in, it is automatically accepted.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(WhitelistSddOneOffListingSchema)),
  postUserUserIDWhitelistSddOneOff: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/whitelist-sdd-one-off',
      tags: ['whitelist-sdd-one-off'],
      description: 'Create a new one off SDD whitelist entry.',
      successDescription:
        'Whitelist an one off SDD so that when another one off SDD from the creditor comes in, it is automatically accepted.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        maximum_amount_per_month: v.optional(AmountSchema),
        monetary_account_paying_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the monetary account of which you want to pay from.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        request_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the request for which you want to whitelist the originating SDD.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      }),
    )
    .output(WhitelistSddOneOffCreateSchema),
  getUserUserIDWhitelistSddOneOffItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/whitelist-sdd-one-off/{itemId}',
      tags: ['whitelist-sdd-one-off'],
      description: 'Get a specific one off SDD whitelist entry.',
      successDescription:
        'Whitelist an one off SDD so that when another one off SDD from the creditor comes in, it is automatically accepted.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(WhitelistSddOneOffReadSchema),
  putUserUserIDWhitelistSddOneOffItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/whitelist-sdd-one-off/{itemId}',
      tags: ['whitelist-sdd-one-off'],
      description:
        'Whitelist an one off SDD so that when another one off SDD from the creditor comes in, it is automatically accepted.',
      successDescription:
        'Whitelist an one off SDD so that when another one off SDD from the creditor comes in, it is automatically accepted.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        maximum_amount_per_month: v.optional(AmountSchema),
        monetary_account_paying_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the monetary account of which you want to pay from.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        request_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the request for which you want to whitelist the originating SDD.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      }),
    )
    .output(WhitelistSddOneOffUpdateSchema),
  deleteUserUserIDWhitelistSddOneOffItemId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userID}/whitelist-sdd-one-off/{itemId}',
      tags: ['whitelist-sdd-one-off'],
      description:
        'Whitelist an one off SDD so that when another one off SDD from the creditor comes in, it is automatically accepted.',
      successDescription:
        'Whitelist an one off SDD so that when another one off SDD from the creditor comes in, it is automatically accepted.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(WhitelistSddOneOffDeleteSchema),
  getUserUserIDWhitelistSddRecurring: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/whitelist-sdd-recurring',
      tags: ['whitelist-sdd-recurring'],
      description:
        'Get a listing of all recurring SDD whitelist entries for a target monetary account.',
      successDescription:
        'Whitelist a recurring SDD so that when another recurrence comes in, it is automatically accepted.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(WhitelistSddRecurringListingSchema)),
  postUserUserIDWhitelistSddRecurring: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/whitelist-sdd-recurring',
      tags: ['whitelist-sdd-recurring'],
      description: 'Create a new recurring SDD whitelist entry.',
      successDescription:
        'Whitelist a recurring SDD so that when another recurrence comes in, it is automatically accepted.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        maximum_amount_per_month: v.optional(AmountSchema),
        monetary_account_paying_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the monetary account of which you want to pay from.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        request_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the request for which you want to whitelist the originating SDD.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      }),
    )
    .output(WhitelistSddRecurringCreateSchema),
  getUserUserIDWhitelistSddRecurringItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/whitelist-sdd-recurring/{itemId}',
      tags: ['whitelist-sdd-recurring'],
      description: 'Get a specific recurring SDD whitelist entry.',
      successDescription:
        'Whitelist a recurring SDD so that when another recurrence comes in, it is automatically accepted.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(WhitelistSddRecurringReadSchema),
  putUserUserIDWhitelistSddRecurringItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/whitelist-sdd-recurring/{itemId}',
      tags: ['whitelist-sdd-recurring'],
      description:
        'Whitelist a recurring SDD so that when another recurrence comes in, it is automatically accepted.',
      successDescription:
        'Whitelist a recurring SDD so that when another recurrence comes in, it is automatically accepted.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        maximum_amount_per_month: v.optional(AmountSchema),
        monetary_account_paying_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the monetary account of which you want to pay from.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        request_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the request for which you want to whitelist the originating SDD.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      }),
    )
    .output(WhitelistSddRecurringUpdateSchema),
  deleteUserUserIDWhitelistSddRecurringItemId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userID}/whitelist-sdd-recurring/{itemId}',
      tags: ['whitelist-sdd-recurring'],
      description:
        'Whitelist a recurring SDD so that when another recurrence comes in, it is automatically accepted.',
      successDescription:
        'Whitelist a recurring SDD so that when another recurrence comes in, it is automatically accepted.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(WhitelistSddRecurringDeleteSchema),
  getUserUserIDWhitelistSddItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/whitelist-sdd/{itemId}',
      tags: ['whitelist-sdd'],
      description: 'Get a specific recurring SDD whitelist entry.',
      successDescription: 'Depreciated route, replaced with whitelist-sdd-recurring',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(WhitelistSddReadSchema),
}
