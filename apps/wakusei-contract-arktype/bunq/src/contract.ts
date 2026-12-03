import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AdditionalTransactionInformationCategoryListingSchema,
  AdditionalTransactionInformationCategoryUserDefinedCreateSchema,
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
  HealthCheckListingSchema,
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
  InvoiceExportPdfCreateSchema,
  InvoiceExportPdfDeleteSchema,
  InvoiceExportPdfReadSchema,
  InvoiceExportPdfUpdateSchema,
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
  MonetaryAccountCardListingSchema,
  MonetaryAccountCardReadSchema,
  MonetaryAccountCardUpdateSchema,
  MonetaryAccountExternalCreateSchema,
  MonetaryAccountExternalListingSchema,
  MonetaryAccountExternalReadSchema,
  MonetaryAccountExternalSavingsCreateSchema,
  MonetaryAccountExternalSavingsListingSchema,
  MonetaryAccountExternalSavingsReadSchema,
  MonetaryAccountExternalSavingsUpdateSchema,
  MonetaryAccountExternalUpdateSchema,
  MonetaryAccountJointCreateSchema,
  MonetaryAccountJointListingSchema,
  MonetaryAccountJointReadSchema,
  MonetaryAccountJointUpdateSchema,
  MonetaryAccountListingSchema,
  MonetaryAccountProfileSchema,
  MonetaryAccountReadSchema,
  MonetaryAccountSavingsCreateSchema,
  MonetaryAccountSavingsListingSchema,
  MonetaryAccountSavingsReadSchema,
  MonetaryAccountSavingsUpdateSchema,
  MonetaryAccountSettingSchema,
  NoteAttachmentAdyenCardTransactionCreateSchema,
  NoteAttachmentAdyenCardTransactionDeleteSchema,
  NoteAttachmentAdyenCardTransactionListingSchema,
  NoteAttachmentAdyenCardTransactionReadSchema,
  NoteAttachmentAdyenCardTransactionUpdateSchema,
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
  NoteAttachmentOpenBankingMerchantTransactionCreateSchema,
  NoteAttachmentOpenBankingMerchantTransactionDeleteSchema,
  NoteAttachmentOpenBankingMerchantTransactionListingSchema,
  NoteAttachmentOpenBankingMerchantTransactionReadSchema,
  NoteAttachmentOpenBankingMerchantTransactionUpdateSchema,
  NoteAttachmentPaymentBatchCreateSchema,
  NoteAttachmentPaymentBatchDeleteSchema,
  NoteAttachmentPaymentBatchListingSchema,
  NoteAttachmentPaymentBatchReadSchema,
  NoteAttachmentPaymentBatchUpdateSchema,
  NoteAttachmentPaymentCreateSchema,
  NoteAttachmentPaymentDelayedCreateSchema,
  NoteAttachmentPaymentDelayedDeleteSchema,
  NoteAttachmentPaymentDelayedListingSchema,
  NoteAttachmentPaymentDelayedReadSchema,
  NoteAttachmentPaymentDelayedUpdateSchema,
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
  NoteAttachmentScheduleRequestBatchCreateSchema,
  NoteAttachmentScheduleRequestBatchDeleteSchema,
  NoteAttachmentScheduleRequestBatchListingSchema,
  NoteAttachmentScheduleRequestBatchReadSchema,
  NoteAttachmentScheduleRequestBatchUpdateSchema,
  NoteAttachmentScheduleRequestCreateSchema,
  NoteAttachmentScheduleRequestDeleteSchema,
  NoteAttachmentScheduleRequestListingSchema,
  NoteAttachmentScheduleRequestReadSchema,
  NoteAttachmentScheduleRequestUpdateSchema,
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
  NoteTextAdyenCardTransactionCreateSchema,
  NoteTextAdyenCardTransactionDeleteSchema,
  NoteTextAdyenCardTransactionListingSchema,
  NoteTextAdyenCardTransactionReadSchema,
  NoteTextAdyenCardTransactionUpdateSchema,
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
  NoteTextOpenBankingMerchantTransactionCreateSchema,
  NoteTextOpenBankingMerchantTransactionDeleteSchema,
  NoteTextOpenBankingMerchantTransactionListingSchema,
  NoteTextOpenBankingMerchantTransactionReadSchema,
  NoteTextOpenBankingMerchantTransactionUpdateSchema,
  NoteTextPaymentBatchCreateSchema,
  NoteTextPaymentBatchDeleteSchema,
  NoteTextPaymentBatchListingSchema,
  NoteTextPaymentBatchReadSchema,
  NoteTextPaymentBatchUpdateSchema,
  NoteTextPaymentCreateSchema,
  NoteTextPaymentDelayedCreateSchema,
  NoteTextPaymentDelayedDeleteSchema,
  NoteTextPaymentDelayedListingSchema,
  NoteTextPaymentDelayedReadSchema,
  NoteTextPaymentDelayedUpdateSchema,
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
  NoteTextScheduleRequestBatchCreateSchema,
  NoteTextScheduleRequestBatchDeleteSchema,
  NoteTextScheduleRequestBatchListingSchema,
  NoteTextScheduleRequestBatchReadSchema,
  NoteTextScheduleRequestBatchUpdateSchema,
  NoteTextScheduleRequestCreateSchema,
  NoteTextScheduleRequestDeleteSchema,
  NoteTextScheduleRequestListingSchema,
  NoteTextScheduleRequestReadSchema,
  NoteTextScheduleRequestUpdateSchema,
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
  NotificationFilterFailureCreateSchema,
  NotificationFilterFailureListingSchema,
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
  OpenBankingAccountSchema,
  PaymentArrivalExpectedSchema,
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
  PaymentFeeSchema,
  PaymentListingSchema,
  PaymentReadSchema,
  PaymentServiceProviderCredentialCreateSchema,
  PaymentServiceProviderCredentialReadSchema,
  PaymentServiceProviderCredentialSchema,
  PaymentServiceProviderDraftPaymentCreateSchema,
  PaymentServiceProviderDraftPaymentListingSchema,
  PaymentServiceProviderDraftPaymentReadSchema,
  PaymentServiceProviderDraftPaymentUpdateSchema,
  PaymentServiceProviderIssuerTransactionCreateSchema,
  PaymentServiceProviderIssuerTransactionListingSchema,
  PaymentServiceProviderIssuerTransactionReadSchema,
  PaymentServiceProviderIssuerTransactionUpdateSchema,
  PaymentSuspendedOutgoingSchema,
  PermittedIpCreateSchema,
  PermittedIpListingSchema,
  PermittedIpReadSchema,
  PermittedIpUpdateSchema,
  PointerSchema,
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
  getUserUserIDAdditionalTransactionInformationCategory: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/additional-transaction-information-category',
      tags: ['additional-transaction-information-category'],
      description: 'Get the available categories.',
      successDescription: 'Get the available categories.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(AdditionalTransactionInformationCategoryListingSchema).array()),
  postUserUserIDAdditionalTransactionInformationCategoryUserDefined: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/additional-transaction-information-category-user-defined',
      tags: ['additional-transaction-information-category-user-defined'],
      description: 'Manage user-defined categories.',
      successDescription: 'Manage user-defined categories.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'category?': type('string').describe('The category.'),
        status: type('string').describe(
          'Whether this category is active. Only relevant for user-defined categories.',
        ),
        'description?': type('string').describe('The description of the category.'),
        'color?': type('string').describe('The color of the category.'),
        'icon?': type('string').describe('The icon of the category.'),
      }),
    )
    .output(AdditionalTransactionInformationCategoryUserDefinedCreateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AttachmentMonetaryAccountCreateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AttachmentUserReadSchema),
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
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AvatarReadSchema),
  getUserUserIDBillingContractSubscription: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/billing-contract-subscription',
      tags: ['billing-contract-subscription'],
      description: 'Get all subscription billing contract for the authenticated user.',
      successDescription: 'Show the subscription billing contract for the authenticated user.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(BillingContractSubscriptionListingSchema).array()),
  getUserUserIDBunqmeFundraiserProfileItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/bunqme-fundraiser-profile/{itemId}',
      tags: ['bunqme-fundraiser-profile'],
      description: 'bunq.me public profile of the user.',
      successDescription: 'bunq.me public profile of the user.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(BunqMeFundraiserProfileUserReadSchema),
  getUserUserIDBunqmeFundraiserProfile: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/bunqme-fundraiser-profile',
      tags: ['bunqme-fundraiser-profile'],
      description: 'bunq.me public profile of the user.',
      successDescription: 'bunq.me public profile of the user.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(BunqMeFundraiserProfileUserListingSchema).array()),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-fundraiser-result/{itemId}',
      tags: ['bunqme-fundraiser-result'],
      description: 'bunq.me fundraiser result containing all payments.',
      successDescription: 'bunq.me fundraiser result containing all payments.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(BunqMeTabListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        bunqme_tab_entry: BunqMeTabEntrySchema,
        'status?': type('string').describe(
          'The status of the bunq.me. Ignored in POST requests but can be used for cancelling the bunq.me by setting status as CANCELLED with a PUT request.',
        ),
        'event_id?': type('number.integer').describe(
          "The ID of the related event if the bunqMeTab made by 'split' functionality.",
        ),
      }),
    )
    .output(BunqMeTabCreateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        bunqme_tab_entry: BunqMeTabEntrySchema,
        'status?': type('string').describe(
          'The status of the bunq.me. Ignored in POST requests but can be used for cancelling the bunq.me by setting status as CANCELLED with a PUT request.',
        ),
        'event_id?': type('number.integer').describe(
          "The ID of the related event if the bunqMeTab made by 'split' functionality.",
        ),
      }),
    )
    .output(BunqMeTabUpdateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(BunqMeTabResultResponseReadSchema),
  getUserUserIDOauthClientOauthClientIDCallbackUrlItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/oauth-client/{oauth-clientID}/callback-url/{itemId}',
      tags: ['callback-url'],
      description: 'Used for managing OAuth Client Callback URLs.',
      successDescription: 'Used for managing OAuth Client Callback URLs.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'oauth-clientID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'oauth-clientID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        url: type('string').describe('The URL for this callback.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'oauth-clientID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(OauthCallbackUrlDeleteSchema),
  getUserUserIDOauthClientOauthClientIDCallbackUrl: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/oauth-client/{oauth-clientID}/callback-url',
      tags: ['callback-url'],
      description: 'Used for managing OAuth Client Callback URLs.',
      successDescription: 'Used for managing OAuth Client Callback URLs.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'oauth-clientID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(OauthCallbackUrlListingSchema).array()),
  postUserUserIDOauthClientOauthClientIDCallbackUrl: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/oauth-client/{oauth-clientID}/callback-url',
      tags: ['callback-url'],
      description: 'Used for managing OAuth Client Callback URLs.',
      successDescription: 'Used for managing OAuth Client Callback URLs.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'oauth-clientID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        url: type('string').describe('The URL for this callback.'),
      }),
    )
    .output(OauthCallbackUrlCreateSchema),
  getUserUserIDCardItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/card/{itemId}',
      tags: ['card'],
      description: 'Return the details of a specific card.',
      successDescription: 'Endpoint for retrieving details for the cards the user has access to.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pin_code?': type('string').describe(
          'The plaintext pin code. Requests require encryption to be enabled.',
        ),
        'activation_code?': type('string').describe(
          'DEPRECATED: Activate a card by setting status to ACTIVE when the order_status is ACCEPTED_FOR_PRODUCTION.',
        ),
        'status?': type('string').describe(
          'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN or CANCELLED, and can only be set to LOST/STOLEN/CANCELLED when order status is ACCEPTED_FOR_PRODUCTION/DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Can only be set to DEACTIVATED after initial activation, i.e. order_status is DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Mind that all the possible choices (apart from ACTIVE and DEACTIVATED) are permanent and cannot be changed after.',
        ),
        'order_status?': type('string').describe(
          'The order status to set for the card. Set to CARD_REQUEST_PENDING to get a virtual card produced.',
        ),
        'card_limit?': AmountSchema,
        'card_limit_atm?': AmountSchema,
        'country_permission?': type(CardCountryPermissionSchema)
          .array()
          .describe('The countries for which to grant (temporary) permissions to use the card.'),
        'pin_code_assignment?': type(CardPinAssignmentSchema)
          .array()
          .describe('Array of Types, PINs, account IDs assigned to the card.'),
        'primary_account_numbers?': type(CardPrimaryAccountNumberSchema)
          .array()
          .describe('Array of PANs and their attributes.'),
        'monetary_account_id_fallback?': type('number.integer').describe(
          'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
        ),
        'preferred_name_on_card?': type('string').describe(
          "The user's preferred name as it will be on the card.",
        ),
        'second_line?': type('string').describe('The second line of text on the card'),
        'cancellation_reason?': type('string').describe('The reason for card cancellation.'),
      }),
    )
    .output(CardUpdateSchema),
  getUserUserIDCard: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/card',
      tags: ['card'],
      description: 'Return all the cards available to the user.',
      successDescription: 'Endpoint for retrieving details for the cards the user has access to.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(CardListingSchema).array()),
  postUserUserIDCardBatch: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/card-batch',
      tags: ['card-batch'],
      description: 'Used to update multiple cards in a batch.',
      successDescription: 'Used to update multiple cards in a batch.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cards: type(CardBatchEntrySchema).array().describe('The cards that need to be updated.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cards: type(CardBatchReplaceEntrySchema)
          .array()
          .describe('The cards that need to be replaced.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'first_line?': type('string').describe(
          'The first line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
        ),
        second_line: type('string').describe(
          'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
        ),
        name_on_card: type('string').describe(
          "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
        ),
        'preferred_name_on_card?': type('string').describe(
          "The user's preferred name that can be put on the card.",
        ),
        'alias?': PointerSchema,
        type: type('string').describe('The type of card to order. Can be MASTERCARD.'),
        product_type: type('string').describe('The product type of the card to order.'),
        'pin_code_assignment?': type(CardPinAssignmentSchema)
          .array()
          .describe('Array of Types, PINs, account IDs assigned to the card.'),
        'monetary_account_id_fallback?': type('number.integer').describe(
          'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
        ),
        'order_status?': type('string').describe(
          'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        second_line: type('string').describe(
          'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
        ),
        name_on_card: type('string').describe(
          "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
        ),
        'preferred_name_on_card?': type('string').describe(
          "The user's preferred name that can be put on the card.",
        ),
        'alias?': PointerSchema,
        type: type('string').describe('The type of card to order. Can be MAESTRO or MASTERCARD.'),
        product_type: type('string').describe('The product type of the card to order.'),
        'pin_code_assignment?': type(CardPinAssignmentSchema)
          .array()
          .describe('Array of Types, PINs, account IDs assigned to the card.'),
        'monetary_account_id_fallback?': type('number.integer').describe(
          'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
        ),
        'order_status?': type('string').describe(
          'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(CardNameListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(CertificatePinnedListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        certificate_chain: type(CertificateSchema)
          .array()
          .describe('The certificate chain in .PEM format.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        status: type('string').describe(
          'The status of the identity check. Can be ACCEPTED_PENDING_RESPONSE or REJECTED_PENDING_RESPONSE.',
        ),
      }),
    )
    .output(MasterCardIdentityCheckChallengeRequestUserUpdateSchema),
  getUserUserIDCompany: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/company',
      tags: ['company'],
      description: 'Create and manage companies.',
      successDescription: 'Create and manage companies.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(CompanyListingSchema).array()),
  postUserUserIDCompany: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/company',
      tags: ['company'],
      description: 'Create and manage companies.',
      successDescription: 'Create and manage companies.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string').describe('The company name.'),
        address_main: AddressSchema,
        address_postal: AddressSchema,
        country: type('string').describe('The country where the company is registered.'),
        'ubo?': type(UboSchema)
          .array()
          .describe(
            "The names and birth dates of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
          ),
        'chamber_of_commerce_number?': type('string').describe(
          "The company's chamber of commerce number.",
        ),
        legal_form: type('string').describe("The company's legal form."),
        subscription_type: type('string').describe('The subscription type for the company.'),
        'avatar_uuid?': type('string').describe("The public UUID of the company's avatar."),
        'vat_number?': CompanyVatNumberSchema,
        'vat_numbers?': type(CompanyVatNumberSchema)
          .array()
          .describe('All the vat numbers of the company'),
        'signup_track_type?': type('string').describe(
          'The type of signup track the user is following.',
        ),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string').describe('The company name.'),
        address_main: AddressSchema,
        address_postal: AddressSchema,
        country: type('string').describe('The country where the company is registered.'),
        'ubo?': type(UboSchema)
          .array()
          .describe(
            "The names and birth dates of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
          ),
        'chamber_of_commerce_number?': type('string').describe(
          "The company's chamber of commerce number.",
        ),
        legal_form: type('string').describe("The company's legal form."),
        subscription_type: type('string').describe('The subscription type for the company.'),
        'avatar_uuid?': type('string').describe("The public UUID of the company's avatar."),
        'vat_number?': CompanyVatNumberSchema,
        'vat_numbers?': type(CompanyVatNumberSchema)
          .array()
          .describe('All the vat numbers of the company'),
        'signup_track_type?': type('string').describe(
          'The type of signup track the user is following.',
        ),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        pointer_iban: PointerSchema,
        amount: AmountSchema,
      }),
    )
    .output(ConfirmationOfFundsCreateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'chat-conversationID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        attachmentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(AttachmentConversationContentListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        attachmentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(AttachmentMonetaryAccountContentListingSchema).array()),
  getAttachmentPublicAttachmentPublicUUIDContent: oc
    .route({
      method: 'GET',
      path: '/attachment-public/{attachment-publicUUID}/content',
      tags: ['content'],
      description: 'Get the raw content of a specific attachment.',
      successDescription:
        'Fetch the raw content of a public attachment with given ID. The raw content is the binary representation of a file, without any JSON wrapping.',
    })
    .input(type({ 'attachment-publicUUID': type('string') }))
    .output(type(AttachmentPublicContentListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        attachmentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(AttachmentUserContentListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'export-annual-overviewID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ExportAnnualOverviewContentListingSchema).array()),
  getUserUserIDMonetaryAccountMonetaryAccountIDExportRibExportRibIDContent: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/export-rib/{export-ribID}/content',
      tags: ['content'],
      description: 'Used to retrieve the raw content of an RIB.',
      successDescription: 'Fetch the raw content of an RIB. The RIB is always in PDF format.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'export-ribID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ExportRibContentListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'export-statement-cardID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ExportStatementCardContentListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'customer-statementID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ExportStatementContentListingSchema).array()),
  getUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatementStatementIDContent: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/event/{eventID}/statement/{statementID}/content',
      tags: ['content'],
      description: 'Fetch the raw content of a payment statement export.',
      successDescription: 'Fetch the raw content of a payment statement export.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        eventID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        statementID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ExportStatementPaymentContentListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(UserCredentialPasswordIpReadSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UserCredentialPasswordIpListingSchema).array()),
  getUserUserIDCurrencyCloudBeneficiary: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/currency-cloud-beneficiary',
      tags: ['currency-cloud-beneficiary'],
      description: 'Endpoint to manage CurrencyCloud beneficiaries.',
      successDescription: 'Endpoint to manage CurrencyCloud beneficiaries.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(CurrencyCloudBeneficiaryListingSchema).array()),
  postUserUserIDCurrencyCloudBeneficiary: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/currency-cloud-beneficiary',
      tags: ['currency-cloud-beneficiary'],
      description: 'Endpoint to manage CurrencyCloud beneficiaries.',
      successDescription: 'Endpoint to manage CurrencyCloud beneficiaries.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string').describe('The name of the beneficiary.'),
        country: type('string').describe('The country of the beneficiary.'),
        currency: type('string').describe('The currency of the beneficiary.'),
        payment_type: type('string').describe('The payment type this requirement is for.'),
        legal_entity_type: type('string').describe('The legal entity type of the beneficiary.'),
        all_field: type('string[]').describe(
          'All fields that were required by CurrencyCloud. Obtained through the CurrencyCloudBeneficiaryRequirement listing.',
        ),
      }),
    )
    .output(CurrencyCloudBeneficiaryCreateSchema),
  getUserUserIDCurrencyCloudBeneficiaryItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/currency-cloud-beneficiary/{itemId}',
      tags: ['currency-cloud-beneficiary'],
      description: 'Endpoint to manage CurrencyCloud beneficiaries.',
      successDescription: 'Endpoint to manage CurrencyCloud beneficiaries.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CurrencyCloudBeneficiaryReadSchema),
  getUserUserIDCurrencyCloudBeneficiaryRequirement: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/currency-cloud-beneficiary-requirement',
      tags: ['currency-cloud-beneficiary-requirement'],
      description: 'Endpoint to list requirements for CurrencyCloud beneficiaries.',
      successDescription: 'Endpoint to list requirements for CurrencyCloud beneficiaries.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(CurrencyCloudBeneficiaryRequirementListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDCurrencyCloudPaymentQuote: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/currency-cloud-payment-quote',
      tags: ['currency-cloud-payment-quote'],
      description: 'Endpoint for managing currency conversions.',
      successDescription: 'Endpoint for managing currency conversions.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        pointers: type(PointerSchema).array().describe('The points we want to know the fees for.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(CurrencyConversionListingSchema).array()),
  getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/currency-conversion/{itemId}',
      tags: ['currency-conversion'],
      description: 'Endpoint for managing currency conversions.',
      successDescription: 'Endpoint for managing currency conversions.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CurrencyConversionReadSchema),
  postUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuote: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/currency-conversion-quote',
      tags: ['currency-conversion-quote'],
      description: 'Endpoint to create a quote for currency conversions.',
      successDescription: 'Endpoint to create a quote for currency conversions.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        amount: AmountSchema,
        currency_source: type('string').describe('The currency we are converting.'),
        currency_target: type('string').describe('The currency we are converting towards.'),
        order_type: type('string').describe('The type of the quote, SELL or BUY.'),
        counterparty_alias: PointerSchema,
        'status?': type('string').describe('The status of the quote.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        amount: AmountSchema,
        currency_source: type('string').describe('The currency we are converting.'),
        currency_target: type('string').describe('The currency we are converting towards.'),
        order_type: type('string').describe('The type of the quote, SELL or BUY.'),
        counterparty_alias: PointerSchema,
        'status?': type('string').describe('The status of the quote.'),
      }),
    )
    .output(CurrencyConversionQuoteUpdateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ExportStatementListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        statement_format: type('string').describe(
          'The format type of statement. Allowed values: MT940, CSV, PDF.',
        ),
        date_start: type('string').describe('The start date for making statements.'),
        date_end: type('string').describe('The end date for making statements.'),
        'regional_format?': type('string').describe(
          'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
        ),
        'include_attachment?': type('boolean').describe(
          'Only for PDF exports. Includes attachments to mutations in the export, such as scanned receipts.',
        ),
      }),
    )
    .output(ExportStatementCreateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ExportStatementDeleteSchema),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'payment-auto-allocateID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(type(PaymentAutoAllocateDefinitionListingSchema).array()),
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
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(DeviceReadSchema),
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
    .output(type(DeviceListingSchema).array()),
  getDeviceServer: oc
    .route({
      method: 'GET',
      path: '/device-server',
      tags: ['device-server'],
      description: 'Get a collection of all the DeviceServers you have created.',
      successDescription:
        'After having created an Installation you can now create a DeviceServer. A DeviceServer is needed to do a login call with session-server.',
    })
    .output(type(DeviceServerListingSchema).array()),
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
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(DeviceServerReadSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(DraftPaymentListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': type('string').describe('The status of the DraftPayment.'),
        entries: type(DraftPaymentEntrySchema)
          .array()
          .describe(
            'The list of entries in the DraftPayment. Each entry will result in a payment when the DraftPayment is accepted.',
          ),
        'previous_updated_timestamp?': type('string').describe(
          'The last updated_timestamp that you received for this DraftPayment. This needs to be provided to prevent race conditions.',
        ),
        number_of_required_accepts: type('number.integer').describe(
          'The number of accepts that are required for the draft payment to receive status ACCEPTED. Currently only 1 is valid.',
        ),
        'schedule?': ScheduleSchema,
      }),
    )
    .output(DraftPaymentCreateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': type('string').describe('The status of the DraftPayment.'),
        entries: type(DraftPaymentEntrySchema)
          .array()
          .describe(
            'The list of entries in the DraftPayment. Each entry will result in a payment when the DraftPayment is accepted.',
          ),
        'previous_updated_timestamp?': type('string').describe(
          'The last updated_timestamp that you received for this DraftPayment. This needs to be provided to prevent race conditions.',
        ),
        number_of_required_accepts: type('number.integer').describe(
          'The number of accepts that are required for the draft payment to receive status ACCEPTED. Currently only 1 is valid.',
        ),
        'schedule?': ScheduleSchema,
      }),
    )
    .output(DraftPaymentUpdateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(EventReadSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(EventListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ExportAnnualOverviewListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        year: type('number.integer').describe('The year for which the overview is.'),
      }),
    )
    .output(ExportAnnualOverviewCreateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ExportAnnualOverviewDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDExportRib: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/export-rib',
      tags: ['export-rib'],
      description: 'List all the RIBs for a monetary account.',
      successDescription: 'Used to create new and read existing RIBs of a monetary account',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ExportRibListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDExportRib: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/export-rib',
      tags: ['export-rib'],
      description: 'Create a new RIB.',
      successDescription: 'Used to create new and read existing RIBs of a monetary account',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ExportRibCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDExportRibItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/export-rib/{itemId}',
      tags: ['export-rib'],
      description: 'Get a RIB for a monetary account by its id.',
      successDescription: 'Used to create new and read existing RIBs of a monetary account',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ExportRibDeleteSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ExportStatementCardReadSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ExportStatementCardListingSchema).array()),
  getUserUserIDCardCardIDExportStatementCardCsv: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/card/{cardID}/export-statement-card-csv',
      tags: ['export-statement-card-csv'],
      description: 'Used to serialize ExportStatementCardCsv',
      successDescription: 'Used to serialize ExportStatementCardCsv',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ExportStatementCardCsvListingSchema).array()),
  postUserUserIDCardCardIDExportStatementCardCsv: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/card/{cardID}/export-statement-card-csv',
      tags: ['export-statement-card-csv'],
      description: 'Used to serialize ExportStatementCardCsv',
      successDescription: 'Used to serialize ExportStatementCardCsv',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        date_start: type('string').describe('The start date for making statements.'),
        date_end: type('string').describe('The end date for making statements.'),
        regional_format: type('string').describe(
          'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ExportStatementCardPdfListingSchema).array()),
  postUserUserIDCardCardIDExportStatementCardPdf: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/card/{cardID}/export-statement-card-pdf',
      tags: ['export-statement-card-pdf'],
      description: 'Used to serialize ExportStatementCardPdf',
      successDescription: 'Used to serialize ExportStatementCardPdf',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        date_start: type('string').describe('The start date for making statements.'),
        date_end: type('string').describe('The end date for making statements.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ExportStatementCardPdfDeleteSchema),
  getUserUserIDFeatureAnnouncementItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/feature-announcement/{itemId}',
      tags: ['feature-announcement'],
      description: 'view for updating the feature display.',
      successDescription: 'view for updating the feature display.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(FeatureAnnouncementReadSchema),
  getUserUserIDCardCardIDGeneratedCvc2: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/card/{cardID}/generated-cvc2',
      tags: ['generated-cvc2'],
      description: 'Get all generated CVC2 codes for a card.',
      successDescription: 'Endpoint for generating and retrieving a new CVC2 code.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(CardGeneratedCvc2ListingSchema).array()),
  postUserUserIDCardCardIDGeneratedCvc2: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/card/{cardID}/generated-cvc2',
      tags: ['generated-cvc2'],
      description: 'Generate a new CVC2 code for a card.',
      successDescription: 'Endpoint for generating and retrieving a new CVC2 code.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'type?': type('string').describe('The type of generated cvc2. Can be STATIC or GENERATED.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'type?': type('string').describe('The type of generated cvc2. Can be STATIC or GENERATED.'),
      }),
    )
    .output(CardGeneratedCvc2UpdateSchema),
  getHealthCheck: oc
    .route({
      method: 'GET',
      path: '/health-check',
      tags: ['health-check'],
      description: 'Basic health check for uptime and instance health monitoring.',
      successDescription: 'Basic health check for uptime and instance health monitoring.',
    })
    .output(type(HealthCheckListingSchema).array()),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransaction: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction',
      tags: ['ideal-merchant-transaction'],
      description: 'View for requesting iDEAL transactions and polling their status.',
      successDescription: 'View for requesting iDEAL transactions and polling their status.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(IdealMerchantTransactionListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransaction: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction',
      tags: ['ideal-merchant-transaction'],
      description: 'View for requesting iDEAL transactions and polling their status.',
      successDescription: 'View for requesting iDEAL transactions and polling their status.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'amount_requested?': AmountSchema,
        'issuer?': type('string').describe('The BIC of the issuer.'),
        'monetary_account_id?': type('number.integer').describe(
          'The id of the monetary account this ideal merchant transaction links to.',
        ),
        'alias?': LabelMonetaryAccountSchema,
        'counterparty_alias?': LabelMonetaryAccountSchema,
        'amount_guaranteed?': AmountSchema,
        'expiration?': type('string').describe('When the transaction will expire.'),
        'issuer_name?': type('string').describe('The Name of the issuer.'),
        'issuer_authentication_url?': type('string').describe('The URL to visit to '),
        'purchase_identifier?': type('string').describe(
          "The 'purchase ID' of the iDEAL transaction.",
        ),
        'status?': type('string').describe('The status of the transaction.'),
        'status_timestamp?': type('string').describe('When the status was last updated.'),
        'transaction_identifier?': type('string').describe(
          "The 'transaction ID' of the iDEAL transaction.",
        ),
      }),
    )
    .output(IdealMerchantTransactionCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction/{itemId}',
      tags: ['ideal-merchant-transaction'],
      description: 'View for requesting iDEAL transactions and polling their status.',
      successDescription: 'View for requesting iDEAL transactions and polling their status.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(IdealMerchantTransactionReadSchema),
  getUserUserIDInsightPreferenceDate: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/insight-preference-date',
      tags: ['insight-preference-date'],
      description: 'Used to allow users to set insight/budget preferences.',
      successDescription: 'Used to allow users to set insight/budget preferences.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(InsightPreferenceDateListingSchema).array()),
  getUserUserIDInsights: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/insights',
      tags: ['insights'],
      description: 'Used to get insights about transactions between given time range.',
      successDescription: 'Used to get insights about transactions between given time range.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(InsightListingSchema).array()),
  getUserUserIDInsightsSearch: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/insights-search',
      tags: ['insights-search'],
      description: 'Used to get events based on time and insight category.',
      successDescription: 'Used to get events based on time and insight category.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(InsightEventListingSchema).array()),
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
    .output(type(InstallationListingSchema).array()),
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
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(InstallationReadSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDInstance: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-auto-allocate/{payment-auto-allocateID}/instance',
      tags: ['instance'],
      description: 'List all the times a users payment was automatically allocated.',
      successDescription: 'List all the times a users payment was automatically allocated.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-auto-allocateID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(PaymentAutoAllocateInstanceListingSchema).array()),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'payment-auto-allocateID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(PaymentAutoAllocateInstanceReadSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDInvoice: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/invoice',
      tags: ['invoice'],
      description: 'Used to view a bunq invoice.',
      successDescription: 'Used to view a bunq invoice.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(InvoiceListingSchema).array()),
  getUserUserIDMonetaryAccountMonetaryAccountIDInvoiceItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/invoice/{itemId}',
      tags: ['invoice'],
      description: 'Used to view a bunq invoice.',
      successDescription: 'Used to view a bunq invoice.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(InvoiceReadSchema),
  getUserUserIDInvoice: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/invoice',
      tags: ['invoice'],
      description: 'Used to list bunq invoices by user.',
      successDescription: 'Used to list bunq invoices by user.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(InvoiceByUserListingSchema).array()),
  getUserUserIDInvoiceItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/invoice/{itemId}',
      tags: ['invoice'],
      description: 'Used to list bunq invoices by user.',
      successDescription: 'Used to list bunq invoices by user.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(InvoiceByUserReadSchema),
  getUserUserIDInvoiceInvoiceIDInvoiceExportItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/invoice/{invoiceID}/invoice-export/{itemId}',
      tags: ['invoice-export'],
      description: 'Get a PDF export of an invoice.',
      successDescription: 'Get a PDF export of an invoice.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        invoiceID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(InvoiceExportPdfReadSchema),
  putUserUserIDInvoiceInvoiceIDInvoiceExportItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/invoice/{invoiceID}/invoice-export/{itemId}',
      tags: ['invoice-export'],
      description: 'Get a PDF export of an invoice.',
      successDescription: 'Get a PDF export of an invoice.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        invoiceID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(InvoiceExportPdfUpdateSchema),
  deleteUserUserIDInvoiceInvoiceIDInvoiceExportItemId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userID}/invoice/{invoiceID}/invoice-export/{itemId}',
      tags: ['invoice-export'],
      description: 'Get a PDF export of an invoice.',
      successDescription: 'Get a PDF export of an invoice.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        invoiceID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(InvoiceExportPdfDeleteSchema),
  postUserUserIDInvoiceInvoiceIDInvoiceExport: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/invoice/{invoiceID}/invoice-export',
      tags: ['invoice-export'],
      description: 'Get a PDF export of an invoice.',
      successDescription: 'Get a PDF export of an invoice.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        invoiceID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(InvoiceExportPdfCreateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'credential-password-ipID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'credential-password-ipID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        ip: type('string').describe('The IP address.'),
        'status?': type('string').describe(
          'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
        ),
      }),
    )
    .output(PermittedIpUpdateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'credential-password-ipID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(PermittedIpListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'credential-password-ipID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        ip: type('string').describe('The IP address.'),
        'status?': type('string').describe(
          'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
        ),
      }),
    )
    .output(PermittedIpCreateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UserLegalNameListingSchema).array()),
  getUserUserIDLimit: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/limit',
      tags: ['limit'],
      description: 'Get all limits for the authenticated user.',
      successDescription: 'Show the limits for the authenticated user.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(CustomerLimitListingSchema).array()),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{itemId}',
      tags: ['mastercard-action'],
      description: 'MasterCard transaction view.',
      successDescription: 'MasterCard transaction view.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(MasterCardActionReadSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardAction: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action',
      tags: ['mastercard-action'],
      description: 'MasterCard transaction view.',
      successDescription: 'MasterCard transaction view.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(MasterCardActionListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(MonetaryAccountReadSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(MonetaryAccountListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(MonetaryAccountBankListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'currency?': type('string').describe(
          'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
        ),
        'description?': type('string').describe(
          "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
        ),
        'daily_limit?': AmountSchema,
        'avatar_uuid?': type('string').describe(
          'The UUID of the Avatar of the MonetaryAccountBank.',
        ),
        'status?': type('string').describe(
          'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        ),
        'sub_status?': type('string').describe(
          'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        ),
        'reason?': type('string').describe(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
        ),
        'reason_description?': type('string').describe(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
        ),
        'display_name?': type('string').describe(
          'The legal name of the user / company using this monetary account.',
        ),
        'setting?': MonetaryAccountSettingSchema,
        'country_iban?': type('string').describe('The country of the monetary account IBAN.'),
        'id?': type('number.integer').describe('The id of the MonetaryAccountBank.'),
        'created?': type('string').describe("The timestamp of the MonetaryAccountBank's creation."),
        'updated?': type('string').describe(
          "The timestamp of the MonetaryAccountBank's last update.",
        ),
        'avatar?': AvatarSchema,
        'overdraft_limit?': AmountSchema,
        'balance?': AmountSchema,
        'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountBank.'),
        'public_uuid?': type('string').describe("The MonetaryAccountBank's public UUID."),
        'user_id?': type('number.integer').describe(
          'The id of the User who owns the MonetaryAccountBank.',
        ),
        'monetary_account_profile?': MonetaryAccountProfileSchema,
        'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'currency?': type('string').describe(
          'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
        ),
        'description?': type('string').describe(
          "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
        ),
        'daily_limit?': AmountSchema,
        'avatar_uuid?': type('string').describe(
          'The UUID of the Avatar of the MonetaryAccountBank.',
        ),
        'status?': type('string').describe(
          'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        ),
        'sub_status?': type('string').describe(
          'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        ),
        'reason?': type('string').describe(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
        ),
        'reason_description?': type('string').describe(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
        ),
        'display_name?': type('string').describe(
          'The legal name of the user / company using this monetary account.',
        ),
        'setting?': MonetaryAccountSettingSchema,
        'country_iban?': type('string').describe('The country of the monetary account IBAN.'),
        'id?': type('number.integer').describe('The id of the MonetaryAccountBank.'),
        'created?': type('string').describe("The timestamp of the MonetaryAccountBank's creation."),
        'updated?': type('string').describe(
          "The timestamp of the MonetaryAccountBank's last update.",
        ),
        'avatar?': AvatarSchema,
        'overdraft_limit?': AmountSchema,
        'balance?': AmountSchema,
        'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountBank.'),
        'public_uuid?': type('string').describe("The MonetaryAccountBank's public UUID."),
        'user_id?': type('number.integer').describe(
          'The id of the User who owns the MonetaryAccountBank.',
        ),
        'monetary_account_profile?': MonetaryAccountProfileSchema,
        'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
      }),
    )
    .output(MonetaryAccountBankUpdateSchema),
  getUserUserIDMonetaryAccountCardItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account-card/{itemId}',
      tags: ['monetary-account-card'],
      description: 'Get a specific MonetaryAccountCard.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(MonetaryAccountCardReadSchema),
  putUserUserIDMonetaryAccountCardItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account-card/{itemId}',
      tags: ['monetary-account-card'],
      description: 'Update a specific existing MonetaryAccountCard.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'id?': type('number.integer').describe('The id of the MonetaryAccountCard.'),
        'created?': type('string').describe("The timestamp of the MonetaryAccountCard's creation."),
        'updated?': type('string').describe(
          "The timestamp of the MonetaryAccountCard's last update.",
        ),
        'currency?': type('string').describe(
          'The currency of the MonetaryAccountCard as an ISO 4217 formatted currency code.',
        ),
        'description?': type('string').describe(
          "The description of the MonetaryAccountCard. Defaults to 'prepaid credit card'.",
        ),
        'daily_limit?': AmountSchema,
        'overdraft_limit?': AmountSchema,
        'balance?': AmountSchema,
        'balance_real?': AmountSchema,
        'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountCard.'),
        'public_uuid?': type('string').describe("The MonetaryAccountCard's public UUID."),
        'status?': type('string').describe('The status of the MonetaryAccountCard.'),
        'sub_status?': type('string').describe(
          'The sub-status of the MonetaryAccountCard providing extra information regarding the status.',
        ),
        'user_id?': type('number.integer').describe(
          'The id of the User who owns the MonetaryAccountCard.',
        ),
      }),
    )
    .output(MonetaryAccountCardUpdateSchema),
  getUserUserIDMonetaryAccountCard: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account-card',
      tags: ['monetary-account-card'],
      description: 'Gets a listing of all MonetaryAccountCard of a given user.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(MonetaryAccountCardListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(MonetaryAccountExternalListingSchema).array()),
  postUserUserIDMonetaryAccountExternal: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account-external',
      tags: ['monetary-account-external'],
      description:
        'Endpoint for managing monetary accounts which are connected to external services.',
      successDescription:
        'Endpoint for managing monetary accounts which are connected to external services.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'currency?': type('string').describe(
          'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
        ),
        'service?': type('string').describe(
          'The external service the Monetary Account is connected with.',
        ),
        'description?': type('string').describe(
          "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
        ),
        'daily_limit?': AmountSchema,
        'avatar_uuid?': type('string').describe(
          'The UUID of the Avatar of the MonetaryAccountExternal.',
        ),
        'status?': type('string').describe(
          'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        ),
        'sub_status?': type('string').describe(
          'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        ),
        'reason?': type('string').describe(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
        ),
        'reason_description?': type('string').describe(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
        ),
        'display_name?': type('string').describe(
          'The legal name of the user / company using this monetary account.',
        ),
        'setting?': MonetaryAccountSettingSchema,
        'id?': type('number.integer').describe('The id of the MonetaryAccountExternal.'),
        'created?': type('string').describe(
          "The timestamp of the MonetaryAccountExternal's creation.",
        ),
        'updated?': type('string').describe(
          "The timestamp of the MonetaryAccountExternal's last update.",
        ),
        'avatar?': AvatarSchema,
        'overdraft_limit?': AmountSchema,
        'balance?': AmountSchema,
        'alias?': type(PointerSchema)
          .array()
          .describe('The Aliases for the MonetaryAccountExternal.'),
        'public_uuid?': type('string').describe("The MonetaryAccountExternal's public UUID."),
        'user_id?': type('number.integer').describe(
          'The id of the User who owns the MonetaryAccountExternal.',
        ),
        'monetary_account_profile?': MonetaryAccountProfileSchema,
        'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
        'open_banking_account?': OpenBankingAccountSchema,
      }),
    )
    .output(MonetaryAccountExternalCreateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(MonetaryAccountExternalReadSchema),
  putUserUserIDMonetaryAccountExternalItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account-external/{itemId}',
      tags: ['monetary-account-external'],
      description:
        'Endpoint for managing monetary accounts which are connected to external services.',
      successDescription:
        'Endpoint for managing monetary accounts which are connected to external services.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'currency?': type('string').describe(
          'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
        ),
        'service?': type('string').describe(
          'The external service the Monetary Account is connected with.',
        ),
        'description?': type('string').describe(
          "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
        ),
        'daily_limit?': AmountSchema,
        'avatar_uuid?': type('string').describe(
          'The UUID of the Avatar of the MonetaryAccountExternal.',
        ),
        'status?': type('string').describe(
          'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        ),
        'sub_status?': type('string').describe(
          'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        ),
        'reason?': type('string').describe(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
        ),
        'reason_description?': type('string').describe(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
        ),
        'display_name?': type('string').describe(
          'The legal name of the user / company using this monetary account.',
        ),
        'setting?': MonetaryAccountSettingSchema,
        'id?': type('number.integer').describe('The id of the MonetaryAccountExternal.'),
        'created?': type('string').describe(
          "The timestamp of the MonetaryAccountExternal's creation.",
        ),
        'updated?': type('string').describe(
          "The timestamp of the MonetaryAccountExternal's last update.",
        ),
        'avatar?': AvatarSchema,
        'overdraft_limit?': AmountSchema,
        'balance?': AmountSchema,
        'alias?': type(PointerSchema)
          .array()
          .describe('The Aliases for the MonetaryAccountExternal.'),
        'public_uuid?': type('string').describe("The MonetaryAccountExternal's public UUID."),
        'user_id?': type('number.integer').describe(
          'The id of the User who owns the MonetaryAccountExternal.',
        ),
        'monetary_account_profile?': MonetaryAccountProfileSchema,
        'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
        'open_banking_account?': OpenBankingAccountSchema,
      }),
    )
    .output(MonetaryAccountExternalUpdateSchema),
  getUserUserIDMonetaryAccountExternalSavings: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account-external-savings',
      tags: ['monetary-account-external-savings'],
      description:
        'Endpoint for managing monetary account savings which are connected to external services.',
      successDescription:
        'Endpoint for managing monetary account savings which are connected to external services.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(MonetaryAccountExternalSavingsListingSchema).array()),
  postUserUserIDMonetaryAccountExternalSavings: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account-external-savings',
      tags: ['monetary-account-external-savings'],
      description:
        'Endpoint for managing monetary account savings which are connected to external services.',
      successDescription:
        'Endpoint for managing monetary account savings which are connected to external services.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'currency?': type('string').describe(
          'The currency of the MonetaryAccountExternalSavings as an ISO 4217 formatted currency code.',
        ),
        service: type('string').describe(
          'The service the MonetaryAccountExternalSavings is connected with.',
        ),
        'description?': type('string').describe(
          "The description of the MonetaryAccountExternalSavings. Defaults to 'bunq account'.",
        ),
        'daily_limit?': AmountSchema,
        'avatar_uuid?': type('string').describe(
          'The UUID of the Avatar of the MonetaryAccountExternalSavings.',
        ),
        'status?': type('string').describe(
          'The status of the MonetaryAccountExternalSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        ),
        'sub_status?': type('string').describe(
          'The sub-status of the MonetaryAccountExternalSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        ),
        'reason?': type('string').describe(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings, can only be OTHER.',
        ),
        'reason_description?': type('string').describe(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings. Can be any user provided message.',
        ),
        'display_name?': type('string').describe(
          'The legal name of the user / company using this monetary account.',
        ),
        'setting?': MonetaryAccountSettingSchema,
        'savings_goal?': AmountSchema,
        'id?': type('number.integer').describe('The id of the MonetaryAccountExternalSavings.'),
        'created?': type('string').describe(
          "The timestamp of the MonetaryAccountExternalSavings's creation.",
        ),
        'updated?': type('string').describe(
          "The timestamp of the MonetaryAccountExternalSavings's last update.",
        ),
        'avatar?': AvatarSchema,
        'balance?': AmountSchema,
        'alias?': type(PointerSchema)
          .array()
          .describe('The Aliases for the MonetaryAccountExternalSavings.'),
        'public_uuid?': type('string').describe(
          "The MonetaryAccountExternalSavings's public UUID.",
        ),
        'user_id?': type('number.integer').describe(
          'The id of the User who owns the MonetaryAccountExternalSavings.',
        ),
        'monetary_account_profile?': MonetaryAccountProfileSchema,
        'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
        'savings_goal_progress?': type('number.integer').describe(
          'The progress in percentages for the Savings Goal set for this MonetaryAccountExternalSavings.',
        ),
        'number_of_payment_remaining?': type('string').describe(
          'The number of payments that can be made from this savings account',
        ),
      }),
    )
    .output(MonetaryAccountExternalSavingsCreateSchema),
  getUserUserIDMonetaryAccountExternalSavingsItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account-external-savings/{itemId}',
      tags: ['monetary-account-external-savings'],
      description:
        'Endpoint for managing monetary account savings which are connected to external services.',
      successDescription:
        'Endpoint for managing monetary account savings which are connected to external services.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(MonetaryAccountExternalSavingsReadSchema),
  putUserUserIDMonetaryAccountExternalSavingsItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account-external-savings/{itemId}',
      tags: ['monetary-account-external-savings'],
      description:
        'Endpoint for managing monetary account savings which are connected to external services.',
      successDescription:
        'Endpoint for managing monetary account savings which are connected to external services.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'currency?': type('string').describe(
          'The currency of the MonetaryAccountExternalSavings as an ISO 4217 formatted currency code.',
        ),
        service: type('string').describe(
          'The service the MonetaryAccountExternalSavings is connected with.',
        ),
        'description?': type('string').describe(
          "The description of the MonetaryAccountExternalSavings. Defaults to 'bunq account'.",
        ),
        'daily_limit?': AmountSchema,
        'avatar_uuid?': type('string').describe(
          'The UUID of the Avatar of the MonetaryAccountExternalSavings.',
        ),
        'status?': type('string').describe(
          'The status of the MonetaryAccountExternalSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        ),
        'sub_status?': type('string').describe(
          'The sub-status of the MonetaryAccountExternalSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        ),
        'reason?': type('string').describe(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings, can only be OTHER.',
        ),
        'reason_description?': type('string').describe(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings. Can be any user provided message.',
        ),
        'display_name?': type('string').describe(
          'The legal name of the user / company using this monetary account.',
        ),
        'setting?': MonetaryAccountSettingSchema,
        'savings_goal?': AmountSchema,
        'id?': type('number.integer').describe('The id of the MonetaryAccountExternalSavings.'),
        'created?': type('string').describe(
          "The timestamp of the MonetaryAccountExternalSavings's creation.",
        ),
        'updated?': type('string').describe(
          "The timestamp of the MonetaryAccountExternalSavings's last update.",
        ),
        'avatar?': AvatarSchema,
        'balance?': AmountSchema,
        'alias?': type(PointerSchema)
          .array()
          .describe('The Aliases for the MonetaryAccountExternalSavings.'),
        'public_uuid?': type('string').describe(
          "The MonetaryAccountExternalSavings's public UUID.",
        ),
        'user_id?': type('number.integer').describe(
          'The id of the User who owns the MonetaryAccountExternalSavings.',
        ),
        'monetary_account_profile?': MonetaryAccountProfileSchema,
        'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
        'savings_goal_progress?': type('number.integer').describe(
          'The progress in percentages for the Savings Goal set for this MonetaryAccountExternalSavings.',
        ),
        'number_of_payment_remaining?': type('string').describe(
          'The number of payments that can be made from this savings account',
        ),
      }),
    )
    .output(MonetaryAccountExternalSavingsUpdateSchema),
  getUserUserIDMonetaryAccountJoint: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account-joint',
      tags: ['monetary-account-joint'],
      description: 'The endpoint for joint monetary accounts.',
      successDescription: 'The endpoint for joint monetary accounts.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(MonetaryAccountJointListingSchema).array()),
  postUserUserIDMonetaryAccountJoint: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account-joint',
      tags: ['monetary-account-joint'],
      description: 'The endpoint for joint monetary accounts.',
      successDescription: 'The endpoint for joint monetary accounts.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'currency?': type('string').describe(
          'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
        ),
        'description?': type('string').describe(
          "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
        ),
        'daily_limit?': AmountSchema,
        'overdraft_limit?': AmountSchema,
        'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountJoint.'),
        'avatar_uuid?': type('string').describe(
          'The UUID of the Avatar of the MonetaryAccountJoint.',
        ),
        'status?': type('string').describe(
          'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        ),
        'sub_status?': type('string').describe(
          'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        ),
        'reason?': type('string').describe(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
        ),
        'reason_description?': type('string').describe(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
        ),
        'all_co_owner?': type(CoOwnerSchema)
          .array()
          .describe('The users the account will be joint with.'),
        'setting?': MonetaryAccountSettingSchema,
        'id?': type('number.integer').describe('The id of the MonetaryAccountJoint.'),
        'created?': type('string').describe(
          "The timestamp of the MonetaryAccountJoint's creation.",
        ),
        'updated?': type('string').describe(
          "The timestamp of the MonetaryAccountJoint's last update.",
        ),
        'avatar?': AvatarSchema,
        'balance?': AmountSchema,
        'public_uuid?': type('string').describe("The MonetaryAccountJoint's public UUID."),
        'user_id?': type('number.integer').describe(
          'The id of the User who owns the MonetaryAccountJoint.',
        ),
        'monetary_account_profile?': MonetaryAccountProfileSchema,
        'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'currency?': type('string').describe(
          'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
        ),
        'description?': type('string').describe(
          "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
        ),
        'daily_limit?': AmountSchema,
        'overdraft_limit?': AmountSchema,
        'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountJoint.'),
        'avatar_uuid?': type('string').describe(
          'The UUID of the Avatar of the MonetaryAccountJoint.',
        ),
        'status?': type('string').describe(
          'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        ),
        'sub_status?': type('string').describe(
          'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        ),
        'reason?': type('string').describe(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
        ),
        'reason_description?': type('string').describe(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
        ),
        'all_co_owner?': type(CoOwnerSchema)
          .array()
          .describe('The users the account will be joint with.'),
        'setting?': MonetaryAccountSettingSchema,
        'id?': type('number.integer').describe('The id of the MonetaryAccountJoint.'),
        'created?': type('string').describe(
          "The timestamp of the MonetaryAccountJoint's creation.",
        ),
        'updated?': type('string').describe(
          "The timestamp of the MonetaryAccountJoint's last update.",
        ),
        'avatar?': AvatarSchema,
        'balance?': AmountSchema,
        'public_uuid?': type('string').describe("The MonetaryAccountJoint's public UUID."),
        'user_id?': type('number.integer').describe(
          'The id of the User who owns the MonetaryAccountJoint.',
        ),
        'monetary_account_profile?': MonetaryAccountProfileSchema,
        'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(MonetaryAccountSavingsListingSchema).array()),
  postUserUserIDMonetaryAccountSavings: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account-savings',
      tags: ['monetary-account-savings'],
      description: 'Create new MonetaryAccountSavings.',
      successDescription: 'With MonetaryAccountSavings you can create a new savings account.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'currency?': type('string').describe(
          'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
        ),
        'description?': type('string').describe(
          "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
        ),
        'daily_limit?': AmountSchema,
        'avatar_uuid?': type('string').describe(
          'The UUID of the Avatar of the MonetaryAccountSavings.',
        ),
        'status?': type('string').describe(
          'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        ),
        'sub_status?': type('string').describe(
          'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        ),
        'reason?': type('string').describe(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
        ),
        'reason_description?': type('string').describe(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
        ),
        'all_co_owner?': type(CoOwnerSchema)
          .array()
          .describe('The users the account will be joint with.'),
        'setting?': MonetaryAccountSettingSchema,
        'savings_goal?': AmountSchema,
        'id?': type('number.integer').describe('The id of the MonetaryAccountSavings.'),
        'created?': type('string').describe(
          "The timestamp of the MonetaryAccountSavings's creation.",
        ),
        'updated?': type('string').describe(
          "The timestamp of the MonetaryAccountSavings's last update.",
        ),
        'avatar?': AvatarSchema,
        'balance?': AmountSchema,
        'alias?': type(PointerSchema)
          .array()
          .describe('The Aliases for the MonetaryAccountSavings.'),
        'public_uuid?': type('string').describe("The MonetaryAccountSavings's public UUID."),
        'user_id?': type('number.integer').describe(
          'The id of the User who owns the MonetaryAccountSavings.',
        ),
        'monetary_account_profile?': MonetaryAccountProfileSchema,
        'savings_goal_progress?': type('number.integer').describe(
          'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
        ),
        'number_of_payment_remaining?': type('string').describe(
          'The number of payments that can be made from this savings account',
        ),
        'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'currency?': type('string').describe(
          'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
        ),
        'description?': type('string').describe(
          "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
        ),
        'daily_limit?': AmountSchema,
        'avatar_uuid?': type('string').describe(
          'The UUID of the Avatar of the MonetaryAccountSavings.',
        ),
        'status?': type('string').describe(
          'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        ),
        'sub_status?': type('string').describe(
          'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        ),
        'reason?': type('string').describe(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
        ),
        'reason_description?': type('string').describe(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
        ),
        'all_co_owner?': type(CoOwnerSchema)
          .array()
          .describe('The users the account will be joint with.'),
        'setting?': MonetaryAccountSettingSchema,
        'savings_goal?': AmountSchema,
        'id?': type('number.integer').describe('The id of the MonetaryAccountSavings.'),
        'created?': type('string').describe(
          "The timestamp of the MonetaryAccountSavings's creation.",
        ),
        'updated?': type('string').describe(
          "The timestamp of the MonetaryAccountSavings's last update.",
        ),
        'avatar?': AvatarSchema,
        'balance?': AmountSchema,
        'alias?': type(PointerSchema)
          .array()
          .describe('The Aliases for the MonetaryAccountSavings.'),
        'public_uuid?': type('string').describe("The MonetaryAccountSavings's public UUID."),
        'user_id?': type('number.integer').describe(
          'The id of the User who owns the MonetaryAccountSavings.',
        ),
        'monetary_account_profile?': MonetaryAccountProfileSchema,
        'savings_goal_progress?': type('number.integer').describe(
          'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
        ),
        'number_of_payment_remaining?': type('string').describe(
          'The number of payments that can be made from this savings account',
        ),
        'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
      }),
    )
    .output(MonetaryAccountSavingsUpdateSchema),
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
      type({
        'user-companyID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UserCompanyNameListingSchema).array()),
  getUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteAttachment:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/adyen-card-transaction/{adyen-card-transactionID}/note-attachment',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'adyen-card-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(type(NoteAttachmentAdyenCardTransactionListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteAttachment:
    oc
      .route({
        method: 'POST',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/adyen-card-transaction/{adyen-card-transactionID}/note-attachment',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'adyen-card-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
        }),
      )
      .output(NoteAttachmentAdyenCardTransactionCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteAttachmentItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/adyen-card-transaction/{adyen-card-transactionID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'adyen-card-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteAttachmentAdyenCardTransactionReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteAttachmentItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/adyen-card-transaction/{adyen-card-transactionID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'adyen-card-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
        }),
      )
      .output(NoteAttachmentAdyenCardTransactionUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteAttachmentItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/adyen-card-transaction/{adyen-card-transactionID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'adyen-card-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteAttachmentAdyenCardTransactionDeleteSchema),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'switch-service-paymentID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(type(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema).array()),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'switch-service-paymentID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'switch-service-paymentID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'switch-service-paymentID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'switch-service-paymentID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(type(NoteAttachmentBunqMeFundraiserResultListingSchema).array()),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteAttachmentBunqMeFundraiserResultDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachment: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{draft-paymentID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NoteAttachmentDraftPaymentListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachment: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{draft-paymentID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'description?': type('string').describe('Optional description of the attachment.'),
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'description?': type('string').describe('Optional description of the attachment.'),
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(NoteAttachmentDraftPaymentDeleteSchema),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(type(NoteAttachmentIdealMerchantTransactionListingSchema).array()),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteAttachmentIdealMerchantTransactionDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachment: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NoteAttachmentMasterCardActionListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachment: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        description: type('string').describe('Optional description of the attachment.'),
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'mastercard-actionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'mastercard-actionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          description: type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'mastercard-actionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteAttachmentMasterCardActionDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteAttachment:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/open-banking-merchant-transaction/{open-banking-merchant-transactionID}/note-attachment',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'open-banking-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(type(NoteAttachmentOpenBankingMerchantTransactionListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteAttachment:
    oc
      .route({
        method: 'POST',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/open-banking-merchant-transaction/{open-banking-merchant-transactionID}/note-attachment',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'open-banking-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
        }),
      )
      .output(NoteAttachmentOpenBankingMerchantTransactionCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteAttachmentItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/open-banking-merchant-transaction/{open-banking-merchant-transactionID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'open-banking-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteAttachmentOpenBankingMerchantTransactionReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteAttachmentItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/open-banking-merchant-transaction/{open-banking-merchant-transactionID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'open-banking-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
        }),
      )
      .output(NoteAttachmentOpenBankingMerchantTransactionUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteAttachmentItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/open-banking-merchant-transaction/{open-banking-merchant-transactionID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'open-banking-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteAttachmentOpenBankingMerchantTransactionDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachment: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{payment-batchID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NoteAttachmentPaymentBatchListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachment: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{payment-batchID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'description?': type('string').describe('Optional description of the attachment.'),
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'description?': type('string').describe('Optional description of the attachment.'),
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(NoteAttachmentPaymentBatchDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteAttachment: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-delayed/{payment-delayedID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-delayedID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NoteAttachmentPaymentDelayedListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteAttachment: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-delayed/{payment-delayedID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-delayedID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'description?': type('string').describe('Optional description of the attachment.'),
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
      }),
    )
    .output(NoteAttachmentPaymentDelayedCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteAttachmentItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-delayed/{payment-delayedID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'payment-delayedID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteAttachmentPaymentDelayedReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteAttachmentItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-delayed/{payment-delayedID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'payment-delayedID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
        }),
      )
      .output(NoteAttachmentPaymentDelayedUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteAttachmentItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-delayed/{payment-delayedID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        successDescription: 'Used to manage attachment notes.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'payment-delayedID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteAttachmentPaymentDelayedDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachment: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{paymentID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NoteAttachmentPaymentListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachment: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{paymentID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'description?': type('string').describe('Optional description of the attachment.'),
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'description?': type('string').describe('Optional description of the attachment.'),
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(NoteAttachmentPaymentDeleteSchema),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'request-inquiry-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(type(NoteAttachmentRequestInquiryBatchListingSchema).array()),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'request-inquiry-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'request-inquiry-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'request-inquiry-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'request-inquiry-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteAttachmentRequestInquiryBatchDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachment: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{request-inquiryID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NoteAttachmentRequestInquiryListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachment: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{request-inquiryID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'description?': type('string').describe('Optional description of the attachment.'),
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'request-inquiryID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'request-inquiryID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'request-inquiryID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteAttachmentRequestInquiryDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachment: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{request-responseID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NoteAttachmentRequestResponseListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachment: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{request-responseID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'description?': type('string').describe('Optional description of the attachment.'),
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'request-responseID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'request-responseID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'request-responseID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteAttachmentRequestResponseDeleteSchema),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          scheduleID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-instanceID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(type(NoteAttachmentScheduleInstanceListingSchema).array()),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          scheduleID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-instanceID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          scheduleID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-instanceID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          scheduleID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-instanceID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          scheduleID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-instanceID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteAttachmentScheduleInstanceDeleteSchema),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-payment-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(type(NoteAttachmentSchedulePaymentBatchListingSchema).array()),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-payment-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-payment-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-payment-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-payment-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteAttachmentSchedulePaymentBatchDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachment: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{schedule-paymentID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NoteAttachmentSchedulePaymentListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachment: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{schedule-paymentID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'description?': type('string').describe('Optional description of the attachment.'),
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-paymentID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-paymentID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-paymentID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteAttachmentSchedulePaymentDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteAttachment:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry-batch/{schedule-request-inquiry-batchID}/note-attachment',
        tags: ['note-attachment'],
        description: 'Manage the notes for a scheduled request.',
        successDescription: 'Used to manage attachment notes for a scheduled request.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-request-inquiry-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(type(NoteAttachmentScheduleRequestBatchListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteAttachment:
    oc
      .route({
        method: 'POST',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry-batch/{schedule-request-inquiry-batchID}/note-attachment',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes for a scheduled request.',
        successDescription: 'Used to manage attachment notes for a scheduled request.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-request-inquiry-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
        }),
      )
      .output(NoteAttachmentScheduleRequestBatchCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteAttachmentItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry-batch/{schedule-request-inquiry-batchID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes for a scheduled request.',
        successDescription: 'Used to manage attachment notes for a scheduled request.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-request-inquiry-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteAttachmentScheduleRequestBatchReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteAttachmentItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry-batch/{schedule-request-inquiry-batchID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes for a scheduled request.',
        successDescription: 'Used to manage attachment notes for a scheduled request.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-request-inquiry-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
        }),
      )
      .output(NoteAttachmentScheduleRequestBatchUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteAttachmentItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry-batch/{schedule-request-inquiry-batchID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes for a scheduled request.',
        successDescription: 'Used to manage attachment notes for a scheduled request.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-request-inquiry-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteAttachmentScheduleRequestBatchDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteAttachment:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry/{schedule-request-inquiryID}/note-attachment',
        tags: ['note-attachment'],
        description: 'Manage the notes for a scheduled request.',
        successDescription: 'Used to manage attachment notes for a scheduled request.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-request-inquiryID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(type(NoteAttachmentScheduleRequestListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteAttachment:
    oc
      .route({
        method: 'POST',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry/{schedule-request-inquiryID}/note-attachment',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes for a scheduled request.',
        successDescription: 'Used to manage attachment notes for a scheduled request.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-request-inquiryID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
        }),
      )
      .output(NoteAttachmentScheduleRequestCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteAttachmentItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry/{schedule-request-inquiryID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes for a scheduled request.',
        successDescription: 'Used to manage attachment notes for a scheduled request.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-request-inquiryID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteAttachmentScheduleRequestReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteAttachmentItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry/{schedule-request-inquiryID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes for a scheduled request.',
        successDescription: 'Used to manage attachment notes for a scheduled request.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-request-inquiryID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
        }),
      )
      .output(NoteAttachmentScheduleRequestUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteAttachmentItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry/{schedule-request-inquiryID}/note-attachment/{itemId}',
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes for a scheduled request.',
        successDescription: 'Used to manage attachment notes for a scheduled request.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-request-inquiryID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteAttachmentScheduleRequestDeleteSchema),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(type(NoteAttachmentSofortMerchantTransactionListingSchema).array()),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteAttachmentSofortMerchantTransactionDeleteSchema),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          whitelistID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'whitelist-resultID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(type(NoteAttachmentWhitelistResultListingSchema).array()),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          whitelistID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'whitelist-resultID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          whitelistID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'whitelist-resultID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          whitelistID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'whitelist-resultID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'description?': type('string').describe('Optional description of the attachment.'),
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          whitelistID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'whitelist-resultID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteAttachmentWhitelistResultDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteText:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/adyen-card-transaction/{adyen-card-transactionID}/note-text',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'adyen-card-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(type(NoteTextAdyenCardTransactionListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteText:
    oc
      .route({
        method: 'POST',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/adyen-card-transaction/{adyen-card-transactionID}/note-text',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'adyen-card-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextAdyenCardTransactionCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteTextItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/adyen-card-transaction/{adyen-card-transactionID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'adyen-card-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteTextAdyenCardTransactionReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteTextItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/adyen-card-transaction/{adyen-card-transactionID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'adyen-card-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextAdyenCardTransactionUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteTextItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/adyen-card-transaction/{adyen-card-transactionID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'adyen-card-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteTextAdyenCardTransactionDeleteSchema),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'switch-service-paymentID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(type(NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema).array()),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'switch-service-paymentID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'content?': type('string').describe('The content of the note.'),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'switch-service-paymentID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'switch-service-paymentID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'content?': type('string').describe('The content of the note.'),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'switch-service-paymentID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(type(NoteTextBunqMeFundraiserResultListingSchema).array()),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'content?': type('string').describe('The content of the note.'),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'content?': type('string').describe('The content of the note.'),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteTextBunqMeFundraiserResultDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteText: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{draft-paymentID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NoteTextDraftPaymentListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteText: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{draft-paymentID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'content?': type('string').describe('The content of the note.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'content?': type('string').describe('The content of the note.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(NoteTextDraftPaymentDeleteSchema),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(type(NoteTextIdealMerchantTransactionListingSchema).array()),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'content?': type('string').describe('The content of the note.'),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'content?': type('string').describe('The content of the note.'),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteTextIdealMerchantTransactionDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteText: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NoteTextMasterCardActionListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteText: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'content?': type('string').describe('The content of the note.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'content?': type('string').describe('The content of the note.'),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'mastercard-actionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteTextMasterCardActionDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteText:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/open-banking-merchant-transaction/{open-banking-merchant-transactionID}/note-text',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'open-banking-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(type(NoteTextOpenBankingMerchantTransactionListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteText:
    oc
      .route({
        method: 'POST',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/open-banking-merchant-transaction/{open-banking-merchant-transactionID}/note-text',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'open-banking-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextOpenBankingMerchantTransactionCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteTextItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/open-banking-merchant-transaction/{open-banking-merchant-transactionID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'open-banking-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteTextOpenBankingMerchantTransactionReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteTextItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/open-banking-merchant-transaction/{open-banking-merchant-transactionID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'open-banking-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextOpenBankingMerchantTransactionUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteTextItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/open-banking-merchant-transaction/{open-banking-merchant-transactionID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        successDescription: 'Used to manage text notes.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'open-banking-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteTextOpenBankingMerchantTransactionDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteText: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{payment-batchID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NoteTextPaymentBatchListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteText: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{payment-batchID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'content?': type('string').describe('The content of the note.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'content?': type('string').describe('The content of the note.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(NoteTextPaymentBatchDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteText: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-delayed/{payment-delayedID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-delayedID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NoteTextPaymentDelayedListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteText: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-delayed/{payment-delayedID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-delayedID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'content?': type('string').describe('The content of the note.'),
      }),
    )
    .output(NoteTextPaymentDelayedCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteTextItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-delayed/{payment-delayedID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-delayedID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(NoteTextPaymentDelayedReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteTextItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-delayed/{payment-delayedID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-delayedID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'content?': type('string').describe('The content of the note.'),
      }),
    )
    .output(NoteTextPaymentDelayedUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteTextItemId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-delayed/{payment-delayedID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-delayedID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(NoteTextPaymentDelayedDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteText: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{paymentID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NoteTextPaymentListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteText: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{paymentID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'content?': type('string').describe('The content of the note.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'content?': type('string').describe('The content of the note.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(NoteTextPaymentDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteText: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{request-inquiry-batchID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NoteTextRequestInquiryBatchListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteText: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{request-inquiry-batchID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'content?': type('string').describe('The content of the note.'),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'request-inquiry-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'request-inquiry-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'content?': type('string').describe('The content of the note.'),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'request-inquiry-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteTextRequestInquiryBatchDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteText: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{request-inquiryID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NoteTextRequestInquiryListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteText: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{request-inquiryID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'content?': type('string').describe('The content of the note.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'content?': type('string').describe('The content of the note.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(NoteTextRequestInquiryDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteText: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{request-responseID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NoteTextRequestResponseListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteText: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{request-responseID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'content?': type('string').describe('The content of the note.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'content?': type('string').describe('The content of the note.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(NoteTextRequestResponseDeleteSchema),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          scheduleID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-instanceID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(type(NoteTextScheduleInstanceListingSchema).array()),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          scheduleID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-instanceID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'content?': type('string').describe('The content of the note.'),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          scheduleID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-instanceID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          scheduleID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-instanceID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'content?': type('string').describe('The content of the note.'),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          scheduleID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-instanceID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteTextScheduleInstanceDeleteSchema),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-payment-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(type(NoteTextSchedulePaymentBatchListingSchema).array()),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-payment-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'content?': type('string').describe('The content of the note.'),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-payment-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-payment-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'content?': type('string').describe('The content of the note.'),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-payment-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteTextSchedulePaymentBatchDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteText: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{schedule-paymentID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NoteTextSchedulePaymentListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteText: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{schedule-paymentID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'content?': type('string').describe('The content of the note.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'content?': type('string').describe('The content of the note.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(NoteTextSchedulePaymentDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteText:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry-batch/{schedule-request-inquiry-batchID}/note-text',
        tags: ['note-text'],
        description: 'Manage the notes for a given schedule request.',
        successDescription: 'Used to manage text notes for a scheduled request.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-request-inquiry-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(type(NoteTextScheduleRequestBatchListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteText:
    oc
      .route({
        method: 'POST',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry-batch/{schedule-request-inquiry-batchID}/note-text',
        tags: ['note-text'],
        description: 'Used to manage text notes for a scheduled request.',
        successDescription: 'Used to manage text notes for a scheduled request.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-request-inquiry-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextScheduleRequestBatchCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteTextItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry-batch/{schedule-request-inquiry-batchID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes for a scheduled request.',
        successDescription: 'Used to manage text notes for a scheduled request.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-request-inquiry-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteTextScheduleRequestBatchReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteTextItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry-batch/{schedule-request-inquiry-batchID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes for a scheduled request.',
        successDescription: 'Used to manage text notes for a scheduled request.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-request-inquiry-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextScheduleRequestBatchUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteTextItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry-batch/{schedule-request-inquiry-batchID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes for a scheduled request.',
        successDescription: 'Used to manage text notes for a scheduled request.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-request-inquiry-batchID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteTextScheduleRequestBatchDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteText:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry/{schedule-request-inquiryID}/note-text',
        tags: ['note-text'],
        description: 'Manage the notes for a given schedule request.',
        successDescription: 'Used to manage text notes for a scheduled request.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-request-inquiryID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(type(NoteTextScheduleRequestListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteText:
    oc
      .route({
        method: 'POST',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry/{schedule-request-inquiryID}/note-text',
        tags: ['note-text'],
        description: 'Used to manage text notes for a scheduled request.',
        successDescription: 'Used to manage text notes for a scheduled request.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-request-inquiryID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextScheduleRequestCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteTextItemId:
    oc
      .route({
        method: 'GET',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry/{schedule-request-inquiryID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes for a scheduled request.',
        successDescription: 'Used to manage text notes for a scheduled request.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-request-inquiryID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteTextScheduleRequestReadSchema),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteTextItemId:
    oc
      .route({
        method: 'PUT',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry/{schedule-request-inquiryID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes for a scheduled request.',
        successDescription: 'Used to manage text notes for a scheduled request.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-request-inquiryID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextScheduleRequestUpdateSchema),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteTextItemId:
    oc
      .route({
        method: 'DELETE',
        path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry/{schedule-request-inquiryID}/note-text/{itemId}',
        tags: ['note-text'],
        description: 'Used to manage text notes for a scheduled request.',
        successDescription: 'Used to manage text notes for a scheduled request.',
      })
      .input(
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'schedule-request-inquiryID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteTextScheduleRequestDeleteSchema),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(type(NoteTextSofortMerchantTransactionListingSchema).array()),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'content?': type('string').describe('The content of the note.'),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'content?': type('string').describe('The content of the note.'),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(NoteTextSofortMerchantTransactionDeleteSchema),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          whitelistID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'whitelist-resultID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      )
      .output(type(NoteTextWhitelistResultListingSchema).array()),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          whitelistID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'whitelist-resultID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'content?': type('string').describe('The content of the note.'),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          whitelistID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'whitelist-resultID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          whitelistID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'whitelist-resultID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'content?': type('string').describe('The content of the note.'),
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
        type({
          userID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'monetary-accountID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          whitelistID: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'whitelist-resultID': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          itemId: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NotificationFilterEmailListingSchema).array()),
  postUserUserIDNotificationFilterEmail: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/notification-filter-email',
      tags: ['notification-filter-email'],
      description: 'Manage the email notification filters for a user.',
      successDescription: 'Manage the email notification filters for a user.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'notification_filters?': type(NotificationFilterEmailSchema)
          .array()
          .describe(
            'The types of notifications that will result in a email notification for this user.',
          ),
      }),
    )
    .output(NotificationFilterEmailCreateSchema),
  getUserUserIDNotificationFilterFailure: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/notification-filter-failure',
      tags: ['notification-filter-failure'],
      description: 'Manage the url notification filters for a user.',
      successDescription: 'Manage the url notification filters for a user.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NotificationFilterFailureListingSchema).array()),
  postUserUserIDNotificationFilterFailure: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/notification-filter-failure',
      tags: ['notification-filter-failure'],
      description: 'Manage the url notification filters for a user.',
      successDescription: 'Manage the url notification filters for a user.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        notification_filter_failed_ids: type('string').describe('The IDs to retry.'),
      }),
    )
    .output(NotificationFilterFailureCreateSchema),
  getUserUserIDNotificationFilterPush: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/notification-filter-push',
      tags: ['notification-filter-push'],
      description: 'Manage the push notification filters for a user.',
      successDescription: 'Manage the push notification filters for a user.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NotificationFilterPushListingSchema).array()),
  postUserUserIDNotificationFilterPush: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/notification-filter-push',
      tags: ['notification-filter-push'],
      description: 'Manage the push notification filters for a user.',
      successDescription: 'Manage the push notification filters for a user.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'notification_filters?': type(NotificationFilterPushSchema)
          .array()
          .describe(
            'The types of notifications that will result in a push notification for this user.',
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NotificationFilterUrlListingSchema).array()),
  postUserUserIDNotificationFilterUrl: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/notification-filter-url',
      tags: ['notification-filter-url'],
      description: 'Manage the url notification filters for a user.',
      successDescription: 'Manage the url notification filters for a user.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'notification_filters?': type(NotificationFilterUrlSchema)
          .array()
          .describe(
            'The types of notifications that will result in a url notification for this user.',
          ),
      }),
    )
    .output(NotificationFilterUrlCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDNotificationFilterUrl: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/notification-filter-url',
      tags: ['notification-filter-url'],
      description: 'Manage the url notification filters for a user.',
      successDescription: 'Manage the url notification filters for a user.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NotificationFilterUrlMonetaryAccountListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDNotificationFilterUrl: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/notification-filter-url',
      tags: ['notification-filter-url'],
      description: 'Manage the url notification filters for a user.',
      successDescription: 'Manage the url notification filters for a user.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'notification_filters?': type(NotificationFilterUrlSchema)
          .array()
          .describe(
            'The types of notifications that will result in a url notification for this monetary account.',
          ),
      }),
    )
    .output(NotificationFilterUrlMonetaryAccountCreateSchema),
  getUserUserIDOauthClientItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/oauth-client/{itemId}',
      tags: ['oauth-client'],
      description: 'Used for managing OAuth Clients.',
      successDescription: 'Used for managing OAuth Clients.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': type('string').describe(
          'The status of the Oauth Client, can be ACTIVE or CANCELLED.',
        ),
      }),
    )
    .output(OauthClientUpdateSchema),
  getUserUserIDOauthClient: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/oauth-client',
      tags: ['oauth-client'],
      description: 'Used for managing OAuth Clients.',
      successDescription: 'Used for managing OAuth Clients.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(OauthClientListingSchema).array()),
  postUserUserIDOauthClient: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/oauth-client',
      tags: ['oauth-client'],
      description: 'Used for managing OAuth Clients.',
      successDescription: 'Used for managing OAuth Clients.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': type('string').describe(
          'The status of the Oauth Client, can be ACTIVE or CANCELLED.',
        ),
      }),
    )
    .output(OauthClientCreateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(PaymentListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'amount?': AmountSchema,
        'counterparty_alias?': LabelMonetaryAccountSchema,
        'description?': type('string').describe(
          'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
        ),
        'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
          .array()
          .describe('The Attachments attached to the Payment.'),
        'merchant_reference?': type('string').describe(
          'Optional data included with the Payment specific to the merchant.',
        ),
        'allow_bunqto?': type('boolean').describe(
          'Whether or not sending a bunq.to payment is allowed.',
        ),
        'id?': type('number.integer').describe('The id of the created Payment.'),
        'created?': type('string').describe('The timestamp when the Payment was done.'),
        'updated?': type('string').describe(
          'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
        ),
        'monetary_account_id?': type('number.integer').describe(
          'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
        ),
        'alias?': LabelMonetaryAccountSchema,
        'type?': type('string').describe(
          'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
        ),
        'sub_type?': type('string').describe(
          'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
        ),
        'payment_arrival_expected?': PaymentArrivalExpectedSchema,
        'bunqto_status?': type('string').describe('The status of the bunq.to payment.'),
        'bunqto_sub_status?': type('string').describe('The sub status of the bunq.to payment.'),
        'bunqto_share_url?': type('string').describe('The status of the bunq.to payment.'),
        'bunqto_expiry?': type('string').describe('When bunq.to payment is about to expire.'),
        'bunqto_time_responded?': type('string').describe(
          'The timestamp of when the bunq.to payment was responded to.',
        ),
        'batch_id?': type('number.integer').describe(
          'The id of the PaymentBatch if this Payment was part of one.',
        ),
        'scheduled_id?': type('number.integer').describe(
          'The id of the JobScheduled if the Payment was scheduled.',
        ),
        'address_shipping?': AddressSchema,
        'address_billing?': AddressSchema,
        'geolocation?': GeolocationSchema,
        'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
          .array()
          .describe(
            'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
          ),
        'balance_after_mutation?': AmountSchema,
        'payment_auto_allocate_instance?': PaymentAutoAllocateInstanceSchema,
        'payment_suspended_outgoing?': PaymentSuspendedOutgoingSchema,
        'payment_fee?': PaymentFeeSchema,
      }),
    )
    .output(PaymentCreateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaymentReadSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDPayment: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/payment',
      tags: ['payment'],
      description: 'MasterCard transaction view.',
      successDescription: 'MasterCard transaction view.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(MasterCardPaymentListingSchema).array()),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocate: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-auto-allocate',
      tags: ['payment-auto-allocate'],
      description: 'Manage a users automatic payment auto allocated settings.',
      successDescription: 'Manage a users automatic payment auto allocated settings.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(PaymentAutoAllocateListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocate: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-auto-allocate',
      tags: ['payment-auto-allocate'],
      description: 'Manage a users automatic payment auto allocated settings.',
      successDescription: 'Manage a users automatic payment auto allocated settings.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        payment_id: type('number.integer').describe(
          'The payment that should be used to define the triggers for the payment auto allocate.',
        ),
        type: type('string').describe('Whether a payment should be sorted ONCE or RECURRING.'),
        definition: type(PaymentAutoAllocateDefinitionSchema)
          .array()
          .describe('The definition of how the money should be allocated.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        payment_id: type('number.integer').describe(
          'The payment that should be used to define the triggers for the payment auto allocate.',
        ),
        type: type('string').describe('Whether a payment should be sorted ONCE or RECURRING.'),
        definition: type(PaymentAutoAllocateDefinitionSchema)
          .array()
          .describe('The definition of how the money should be allocated.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaymentAutoAllocateDeleteSchema),
  getUserUserIDPaymentAutoAllocate: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/payment-auto-allocate',
      tags: ['payment-auto-allocate'],
      description: 'List a users automatic payment auto allocated settings.',
      successDescription: 'List a users automatic payment auto allocated settings.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(PaymentAutoAllocateUserListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(PaymentBatchListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payments?': PaymentBatchAnchoredPaymentSchema,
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payments?': PaymentBatchAnchoredPaymentSchema,
      }),
    )
    .output(PaymentBatchUpdateSchema),
  getPaymentServiceProviderCredentialItemId: oc
    .route({
      method: 'GET',
      path: '/payment-service-provider-credential/{itemId}',
      tags: ['payment-service-provider-credential'],
      description: 'Register a Payment Service Provider and provide credentials',
      successDescription: 'Register a Payment Service Provider and provide credentials',
    })
    .input(
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaymentServiceProviderCredentialReadSchema),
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
  getUserUserIDPaymentServiceProviderDraftPayment: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/payment-service-provider-draft-payment',
      tags: ['payment-service-provider-draft-payment'],
      description: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
      successDescription: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(PaymentServiceProviderDraftPaymentListingSchema).array()),
  postUserUserIDPaymentServiceProviderDraftPayment: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/payment-service-provider-draft-payment',
      tags: ['payment-service-provider-draft-payment'],
      description: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
      successDescription: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        sender_iban: type('string').describe('The IBAN of the sender.'),
        'sender_name?': type('string').describe('The name of the sender.'),
        counterparty_iban: type('string').describe('The IBAN of the counterparty.'),
        counterparty_name: type('string').describe('The name of the counterparty.'),
        description: type('string').describe('Description of the payment.'),
        amount: AmountSchema,
        'status?': type('string').describe(
          'The new status of the Draft Payment. Can only be set to REJECTED or CANCELLED by update.',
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        sender_iban: type('string').describe('The IBAN of the sender.'),
        'sender_name?': type('string').describe('The name of the sender.'),
        counterparty_iban: type('string').describe('The IBAN of the counterparty.'),
        counterparty_name: type('string').describe('The name of the counterparty.'),
        description: type('string').describe('Description of the payment.'),
        amount: AmountSchema,
        'status?': type('string').describe(
          'The new status of the Draft Payment. Can only be set to REJECTED or CANCELLED by update.',
        ),
      }),
    )
    .output(PaymentServiceProviderDraftPaymentUpdateSchema),
  getUserUserIDPaymentServiceProviderIssuerTransaction: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/payment-service-provider-issuer-transaction',
      tags: ['payment-service-provider-issuer-transaction'],
      description: 'The endpoint for payment service provider issuer transactions',
      successDescription: 'The endpoint for payment service provider issuer transactions',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(PaymentServiceProviderIssuerTransactionListingSchema).array()),
  postUserUserIDPaymentServiceProviderIssuerTransaction: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/payment-service-provider-issuer-transaction',
      tags: ['payment-service-provider-issuer-transaction'],
      description: 'The endpoint for payment service provider issuer transactions',
      successDescription: 'The endpoint for payment service provider issuer transactions',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        counterparty_alias: PointerSchema,
        amount: AmountSchema,
        description: type('string').describe(
          'The description of this transaction, to be shown to the user and to the counter party.',
        ),
        url_redirect: type('string').describe(
          'The url to which the user should be redirected once the transaction is accepted or rejected.',
        ),
        'time_expiry?': type('string').describe(
          'The (optional) expiration time of the transaction. Defaults to 10 minutes.',
        ),
        'status?': type('string').describe(
          'The status of the transaction. Can only be used for cancelling the transaction.',
        ),
      }),
    )
    .output(PaymentServiceProviderIssuerTransactionCreateSchema),
  getUserUserIDPaymentServiceProviderIssuerTransactionItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/payment-service-provider-issuer-transaction/{itemId}',
      tags: ['payment-service-provider-issuer-transaction'],
      description: 'The endpoint for payment service provider issuer transactions',
      successDescription: 'The endpoint for payment service provider issuer transactions',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaymentServiceProviderIssuerTransactionReadSchema),
  putUserUserIDPaymentServiceProviderIssuerTransactionItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/payment-service-provider-issuer-transaction/{itemId}',
      tags: ['payment-service-provider-issuer-transaction'],
      description: 'The endpoint for payment service provider issuer transactions',
      successDescription: 'The endpoint for payment service provider issuer transactions',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        counterparty_alias: PointerSchema,
        amount: AmountSchema,
        description: type('string').describe(
          'The description of this transaction, to be shown to the user and to the counter party.',
        ),
        url_redirect: type('string').describe(
          'The url to which the user should be redirected once the transaction is accepted or rejected.',
        ),
        'time_expiry?': type('string').describe(
          'The (optional) expiration time of the transaction. Defaults to 10 minutes.',
        ),
        'status?': type('string').describe(
          'The status of the transaction. Can only be used for cancelling the transaction.',
        ),
      }),
    )
    .output(PaymentServiceProviderIssuerTransactionUpdateSchema),
  getUserUserIDInvoiceInvoiceIDPdfContent: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/invoice/{invoiceID}/pdf-content',
      tags: ['pdf-content'],
      description: 'Get a PDF export of an invoice.',
      successDescription: 'Get a PDF export of an invoice.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        invoiceID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(InvoiceExportPdfContentListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name_on_card?': type('string').describe(
          "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
        ),
        'preferred_name_on_card?': type('string').describe(
          "The user's preferred name that can be put on the card.",
        ),
        'pin_code_assignment?': type(CardPinAssignmentSchema)
          .array()
          .describe('Array of Types, PINs, account IDs assigned to the card.'),
        'second_line?': type('string').describe('The second line on the card.'),
      }),
    )
    .output(CardReplaceCreateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(RequestInquiryListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'amount_inquired?': AmountSchema,
        'counterparty_alias?': LabelMonetaryAccountSchema,
        'description?': type('string').describe('The description of the inquiry.'),
        'attachment?': type(BunqIdSchema)
          .array()
          .describe('The attachments attached to the payment.'),
        'merchant_reference?': type('string').describe(
          "The client's custom reference that was attached to the request and the mutation.",
        ),
        'status?': type('string').describe('The status of the request.'),
        'minimum_age?': type('number.integer').describe(
          'The minimum age the user accepting the RequestInquiry must have.',
        ),
        'require_address?': type('string').describe(
          'Whether or not an address must be provided on accept.',
        ),
        'want_tip?': type('boolean').describe(
          '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
        ),
        'allow_amount_lower?': type('boolean').describe(
          '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
        ),
        'allow_amount_higher?': type('boolean').describe(
          '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
        ),
        allow_bunqme: type('boolean').describe(
          'Whether or not sending a bunq.me request is allowed.',
        ),
        'redirect_url?': type('string').describe(
          'The URL which the user is sent to after accepting or rejecting the Request.',
        ),
        'event_id?': type('number.integer').describe(
          "The ID of the associated event if the request was made using 'split the bill'.",
        ),
        'id?': type('number.integer').describe('The id of the created RequestInquiry.'),
        'created?': type('string').describe("The timestamp of the payment request's creation."),
        'updated?': type('string').describe("The timestamp of the payment request's last update."),
        'time_responded?': type('string').describe(
          'The timestamp of when the payment request was responded to.',
        ),
        'time_expiry?': type('string').describe(
          'The timestamp of when the payment request expired.',
        ),
        'monetary_account_id?': type('number.integer').describe(
          'The id of the monetary account the request response applies to.',
        ),
        'amount_responded?': AmountSchema,
        'user_alias_created?': LabelUserSchema,
        'user_alias_revoked?': LabelUserSchema,
        'batch_id?': type('number.integer').describe(
          'The id of the batch if the request was part of a batch.',
        ),
        'scheduled_id?': type('number.integer').describe(
          'The id of the scheduled job if the request was scheduled.',
        ),
        'bunqme_share_url?': type('string').describe('The url that points to the bunq.me request.'),
        'address_shipping?': AddressSchema,
        'address_billing?': AddressSchema,
        'geolocation?': GeolocationSchema,
        'reference_split_the_bill?': RequestReferenceSplitTheBillAnchorObjectSchema,
      }),
    )
    .output(RequestInquiryCreateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'amount_inquired?': AmountSchema,
        'counterparty_alias?': LabelMonetaryAccountSchema,
        'description?': type('string').describe('The description of the inquiry.'),
        'attachment?': type(BunqIdSchema)
          .array()
          .describe('The attachments attached to the payment.'),
        'merchant_reference?': type('string').describe(
          "The client's custom reference that was attached to the request and the mutation.",
        ),
        'status?': type('string').describe('The status of the request.'),
        'minimum_age?': type('number.integer').describe(
          'The minimum age the user accepting the RequestInquiry must have.',
        ),
        'require_address?': type('string').describe(
          'Whether or not an address must be provided on accept.',
        ),
        'want_tip?': type('boolean').describe(
          '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
        ),
        'allow_amount_lower?': type('boolean').describe(
          '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
        ),
        'allow_amount_higher?': type('boolean').describe(
          '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
        ),
        allow_bunqme: type('boolean').describe(
          'Whether or not sending a bunq.me request is allowed.',
        ),
        'redirect_url?': type('string').describe(
          'The URL which the user is sent to after accepting or rejecting the Request.',
        ),
        'event_id?': type('number.integer').describe(
          "The ID of the associated event if the request was made using 'split the bill'.",
        ),
        'id?': type('number.integer').describe('The id of the created RequestInquiry.'),
        'created?': type('string').describe("The timestamp of the payment request's creation."),
        'updated?': type('string').describe("The timestamp of the payment request's last update."),
        'time_responded?': type('string').describe(
          'The timestamp of when the payment request was responded to.',
        ),
        'time_expiry?': type('string').describe(
          'The timestamp of when the payment request expired.',
        ),
        'monetary_account_id?': type('number.integer').describe(
          'The id of the monetary account the request response applies to.',
        ),
        'amount_responded?': AmountSchema,
        'user_alias_created?': LabelUserSchema,
        'user_alias_revoked?': LabelUserSchema,
        'batch_id?': type('number.integer').describe(
          'The id of the batch if the request was part of a batch.',
        ),
        'scheduled_id?': type('number.integer').describe(
          'The id of the scheduled job if the request was scheduled.',
        ),
        'bunqme_share_url?': type('string').describe('The url that points to the bunq.me request.'),
        'address_shipping?': AddressSchema,
        'address_billing?': AddressSchema,
        'geolocation?': GeolocationSchema,
        'reference_split_the_bill?': RequestReferenceSplitTheBillAnchorObjectSchema,
      }),
    )
    .output(RequestInquiryUpdateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(RequestInquiryBatchListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request_inquiries?': type(RequestInquirySchema)
          .array()
          .describe('The list of requests that were made.'),
        'status?': type('string').describe('The status of the request.'),
        'total_amount_inquired?': AmountSchema,
        'event_id?': type('number.integer').describe(
          "The ID of the associated event if the request batch was made using 'split the bill'.",
        ),
        'reference_split_the_bill?': RequestReferenceSplitTheBillAnchorObjectSchema,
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request_inquiries?': type(RequestInquirySchema)
          .array()
          .describe('The list of requests that were made.'),
        'status?': type('string').describe('The status of the request.'),
        'total_amount_inquired?': AmountSchema,
        'event_id?': type('number.integer').describe(
          "The ID of the associated event if the request batch was made using 'split the bill'.",
        ),
        'reference_split_the_bill?': RequestReferenceSplitTheBillAnchorObjectSchema,
      }),
    )
    .output(RequestInquiryBatchUpdateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'amount_responded?': AmountSchema,
        'status?': type('string').describe(
          'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
        ),
        'address_shipping?': AddressSchema,
        'address_billing?': AddressSchema,
        'currency_conversion_quote_id?': type('number.integer').describe(
          'When the request is accepted on a monetary account with a different currency, a quote is expected to convert.',
        ),
        'id?': type('number.integer').describe('The id of the Request Response.'),
        'created?': type('string').describe('The timestamp when the Request Response was created.'),
        'updated?': type('string').describe(
          'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
        ),
        'time_responded?': type('string').describe(
          'The timestamp of when the RequestResponse was responded to.',
        ),
        'time_expiry?': type('string').describe(
          'The timestamp of when the RequestResponse expired or will expire.',
        ),
        'time_refund_requested?': type('string').describe(
          'The timestamp of when a refund request for the RequestResponse was claimed.',
        ),
        'time_refunded?': type('string').describe(
          'The timestamp of when the RequestResponse was refunded.',
        ),
        'user_refund_requested?': LabelUserSchema,
        'monetary_account_id?': type('number.integer').describe(
          'The id of the MonetaryAccount the RequestResponse was received on.',
        ),
        'amount_inquired?': AmountSchema,
        'description?': type('string').describe(
          'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
        ),
        'alias?': LabelMonetaryAccountSchema,
        'counterparty_alias?': LabelMonetaryAccountSchema,
        'attachment?': type(AttachmentSchema)
          .array()
          .describe('The Attachments attached to the RequestResponse.'),
        'minimum_age?': type('number.integer').describe(
          'The minimum age the user accepting the RequestResponse must have.',
        ),
        'require_address?': type('string').describe(
          'Whether or not an address must be provided on accept.',
        ),
        'geolocation?': GeolocationSchema,
        'type?': type('string').describe(
          'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
        ),
        'sub_type?': type('string').describe(
          'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
        ),
        'redirect_url?': type('string').describe(
          'The URL which the user is sent to after accepting or rejecting the Request.',
        ),
        'credit_scheme_identifier?': type('string').describe(
          'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
        ),
        'mandate_identifier?': type('string').describe(
          'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
        ),
        'registration_action?': type('string').describe(
          'Recommended registration action after IdealIssuerTransaction from iDEAL issuer transaction.',
        ),
        'eligible_whitelist_id?': type('number.integer').describe(
          'The whitelist id for this action or null.',
        ),
        'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
          .array()
          .describe(
            'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
          ),
        'event_id?': type('number.integer').describe('The ID of the latest event for the request.'),
        'monetary_account_preferred_id?': type('number.integer').describe(
          'The ID of the monetary account this user prefers to pay the request from.',
        ),
      }),
    )
    .output(RequestResponseUpdateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(RequestResponseListingSchema).array()),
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
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{itemId}',
      tags: ['schedule'],
      description: 'Get a specific schedule definition for a given monetary account.',
      successDescription: 'view for reading the scheduled definitions.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ScheduleReadSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ScheduleListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ScheduleUserListingSchema).array()),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{itemId}',
      tags: ['schedule-instance'],
      description: 'view for reading, updating and listing the scheduled instance.',
      successDescription: 'view for reading, updating and listing the scheduled instance.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'state?': type('string').describe(
          'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
        ),
        'time_start?': type('string').describe('The schedule start time (UTC).'),
        'time_end?': type('string').describe('The schedule end time (UTC).'),
        'error_message?': type(ErrorSchema)
          .array()
          .describe(
            'The message when the scheduled instance has run and failed due to user error.',
          ),
        'scheduled_object?': ScheduleAnchorObjectSchema,
        'result_object?': ScheduleInstanceAnchorObjectSchema,
        'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
          .array()
          .describe(
            'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
          ),
      }),
    )
    .output(ScheduleInstanceUpdateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstance: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance',
      tags: ['schedule-instance'],
      description: 'view for reading, updating and listing the scheduled instance.',
      successDescription: 'view for reading, updating and listing the scheduled instance.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ScheduleInstanceListingSchema).array()),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePayment: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment',
      tags: ['schedule-payment'],
      description: 'Endpoint for schedule payments.',
      successDescription: 'Endpoint for schedule payments.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(SchedulePaymentListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePayment: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment',
      tags: ['schedule-payment'],
      description: 'Endpoint for schedule payments.',
      successDescription: 'Endpoint for schedule payments.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment?': SchedulePaymentEntrySchema,
        'schedule?': ScheduleSchema,
        'purpose?': type('string').describe('The schedule purpose.'),
        'status?': type('string').describe(
          'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
        ),
      }),
    )
    .output(SchedulePaymentCreateSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{itemId}',
      tags: ['schedule-payment'],
      description: 'Endpoint for schedule payments.',
      successDescription: 'Endpoint for schedule payments.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment?': SchedulePaymentEntrySchema,
        'schedule?': ScheduleSchema,
        'purpose?': type('string').describe('The schedule purpose.'),
        'status?': type('string').describe(
          'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SchedulePaymentDeleteSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{itemId}',
      tags: ['schedule-payment-batch'],
      description: 'Endpoint for schedule payment batches.',
      successDescription: 'Endpoint for schedule payment batches.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payments?': type(SchedulePaymentEntrySchema).array().describe('The payment details.'),
        'schedule?': ScheduleSchema,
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SchedulePaymentBatchDeleteSchema),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatch: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch',
      tags: ['schedule-payment-batch'],
      description: 'Endpoint for schedule payment batches.',
      successDescription: 'Endpoint for schedule payment batches.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payments?': type(SchedulePaymentEntrySchema).array().describe('The payment details.'),
        'schedule?': ScheduleSchema,
      }),
    )
    .output(SchedulePaymentBatchCreateSchema),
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
      type({
        installationID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(InstallationServerPublicKeyListingSchema).array()),
  deleteSessionItemId: oc
    .route({
      method: 'DELETE',
      path: '/session/{itemId}',
      tags: ['session'],
      description: 'Deletes the current session.',
      successDescription: 'Endpoint for operations over the current session.',
    })
    .input(
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SessionDeleteSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ShareInviteMonetaryAccountInquiryListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'counter_user_alias?': LabelUserSchema,
        'access_type?': type('string').describe('Type of access that is in place.'),
        'draft_share_invite_bank_id?': type('number.integer').describe(
          'DEPRECATED: USE `access_type` INSTEAD | The id of the draft share invite bank.',
        ),
        'share_detail?': ShareDetailSchema,
        'status?': type('string').describe(
          'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
        ),
        'relationship?': type('string').describe(
          'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
        ),
        'share_type?': type('string').describe(
          'DEPRECATED: USE `access_type` INSTEAD | The share type, either STANDARD or MUTUAL.',
        ),
        'start_date?': type('string').describe(
          'DEPRECATED: USE `access_type` INSTEAD | The start date of this share.',
        ),
        'end_date?': type('string').describe(
          'DEPRECATED: USE `access_type` INSTEAD | The expiration date of this share.',
        ),
        'alias?': LabelMonetaryAccountSchema,
        'user_alias_created?': LabelUserSchema,
        'user_alias_revoked?': LabelUserSchema,
        'monetary_account_id?': type('number.integer').describe(
          'The id of the monetary account the share applies to.',
        ),
        'id?': type('number.integer').describe('The id of the newly created share invite.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'counter_user_alias?': LabelUserSchema,
        'access_type?': type('string').describe('Type of access that is in place.'),
        'draft_share_invite_bank_id?': type('number.integer').describe(
          'DEPRECATED: USE `access_type` INSTEAD | The id of the draft share invite bank.',
        ),
        'share_detail?': ShareDetailSchema,
        'status?': type('string').describe(
          'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
        ),
        'relationship?': type('string').describe(
          'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
        ),
        'share_type?': type('string').describe(
          'DEPRECATED: USE `access_type` INSTEAD | The share type, either STANDARD or MUTUAL.',
        ),
        'start_date?': type('string').describe(
          'DEPRECATED: USE `access_type` INSTEAD | The start date of this share.',
        ),
        'end_date?': type('string').describe(
          'DEPRECATED: USE `access_type` INSTEAD | The expiration date of this share.',
        ),
        'alias?': LabelMonetaryAccountSchema,
        'user_alias_created?': LabelUserSchema,
        'user_alias_revoked?': LabelUserSchema,
        'monetary_account_id?': type('number.integer').describe(
          'The id of the monetary account the share applies to.',
        ),
        'id?': type('number.integer').describe('The id of the newly created share invite.'),
      }),
    )
    .output(ShareInviteMonetaryAccountInquiryUpdateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': type('string').describe(
          'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
        ),
        'card_id?': type('number.integer').describe(
          'The card to link to the shared monetary account. Used only if share_detail is ShareDetailCardPayment.',
        ),
        'id?': type('number.integer').describe('The id of the ShareInviteBankResponse.'),
        'created?': type('string').describe(
          'The timestamp of the ShareInviteBankResponse creation.',
        ),
        'updated?': type('string').describe(
          'The timestamp of the ShareInviteBankResponse last update.',
        ),
        'counter_alias?': LabelMonetaryAccountSchema,
        'user_alias_cancelled?': LabelUserSchema,
        'monetary_account_id?': type('number.integer').describe(
          'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
        ),
        'draft_share_invite_bank_id?': type('number.integer').describe(
          'The id of the draft share invite bank.',
        ),
        'share_detail?': ShareDetailSchema,
        'access_type?': type('string').describe(
          'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
        ),
        'relation_user?': RelationUserSchema,
        'share_type?': type('string').describe('The share type, either STANDARD or MUTUAL.'),
        'start_date?': type('string').describe('The start date of this share.'),
        'end_date?': type('string').describe('The expiration date of this share.'),
        'description?': type('string').describe(
          'The description of this share. It is basically the monetary account description.',
        ),
      }),
    )
    .output(ShareInviteMonetaryAccountResponseUpdateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ShareInviteMonetaryAccountResponseListingSchema).array()),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction/{itemId}',
      tags: ['sofort-merchant-transaction'],
      description: 'View for requesting Sofort transactions and polling their status.',
      successDescription: 'View for requesting Sofort transactions and polling their status.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SofortMerchantTransactionReadSchema),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransaction: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction',
      tags: ['sofort-merchant-transaction'],
      description: 'View for requesting Sofort transactions and polling their status.',
      successDescription: 'View for requesting Sofort transactions and polling their status.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(SofortMerchantTransactionListingSchema).array()),
  postUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatement: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/event/{eventID}/statement',
      tags: ['statement'],
      description: 'Used to create a statement export of a single payment.',
      successDescription: 'Used to create a statement export of a single payment.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        eventID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        eventID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ExportStatementPaymentReadSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(BankSwitchServiceNetherlandsIncomingPaymentReadSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        token: type('string').describe('The token passed from a site or read from a QR code.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        token: type('string').describe('The token passed from a site or read from a QR code.'),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(TransferwiseCurrencyListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        currency_source: type('string').describe('The source currency.'),
        currency_target: type('string').describe('The target currency.'),
        'amount_source?': AmountSchema,
        'amount_target?': AmountSchema,
        'id?': type('number.integer').describe('The id of the quote.'),
        'created?': type('string').describe("The timestamp of the quote's creation."),
        'updated?': type('string').describe("The timestamp of the quote's last update."),
        'time_expiry?': type('string').describe('The expiration timestamp of the quote.'),
        'quote_id?': type('string').describe('The quote id Transferwise needs.'),
        'amount_fee?': AmountSchema,
        'rate?': type('string').describe('The rate.'),
        'time_delivery_estimate?': type('string').describe('The estimated delivery time.'),
      }),
    )
    .output(TransferwiseQuoteCreateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(TransferwiseQuoteReadSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        currency_source: type('string').describe('The source currency.'),
        currency_target: type('string').describe('The target currency.'),
        'amount_source?': AmountSchema,
        'amount_target?': AmountSchema,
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(TransferwiseQuoteTemporaryReadSchema),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipient: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-recipient',
      tags: ['transferwise-recipient'],
      description: 'Used to manage recipient accounts with Transferwise.',
      successDescription: 'Used to manage recipient accounts with Transferwise.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(TransferwiseAccountQuoteListingSchema).array()),
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipient: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-recipient',
      tags: ['transferwise-recipient'],
      description: 'Used to manage recipient accounts with Transferwise.',
      successDescription: 'Used to manage recipient accounts with Transferwise.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'country?': type('string').describe('The country of the receiving account.'),
        name_account_holder: type('string').describe('The name of the account holder.'),
        type: type('string').describe(
          'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
        ),
        'detail?': type(TransferwiseRequirementFieldSchema)
          .array()
          .describe(
            'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
          ),
      }),
    )
    .output(TransferwiseAccountQuoteCreateSchema),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-recipient/{itemId}',
      tags: ['transferwise-recipient'],
      description: 'Used to manage recipient accounts with Transferwise.',
      successDescription: 'Used to manage recipient accounts with Transferwise.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(TransferwiseAccountQuoteDeleteSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(TransferwiseAccountRequirementListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'country?': type('string').describe('The country of the receiving account.'),
        name_account_holder: type('string').describe('The name of the account holder.'),
        type: type('string').describe(
          'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
        ),
        'detail?': type(TransferwiseRequirementFieldSchema)
          .array()
          .describe(
            'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
          ),
      }),
    )
    .output(TransferwiseAccountRequirementCreateSchema),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransfer: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-transfer',
      tags: ['transferwise-transfer'],
      description: 'Used to create Transferwise payments.',
      successDescription: 'Used to create Transferwise payments.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(TransferwiseTransferListingSchema).array()),
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransfer: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-transfer',
      tags: ['transferwise-transfer'],
      description: 'Used to create Transferwise payments.',
      successDescription: 'Used to create Transferwise payments.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        monetary_account_id: type('string').describe(
          'The id of the monetary account the payment should be made from.',
        ),
        recipient_id: type('string').describe('The id of the target account.'),
        'alias?': LabelMonetaryAccountSchema,
        'counterparty_alias?': LabelMonetaryAccountSchema,
        'status?': type('string').describe('The status.'),
        'sub_status?': type('string').describe('The subStatus.'),
        'status_transferwise?': type('string').describe('The status as Transferwise reports it.'),
        'status_transferwise_issue?': type('string').describe(
          'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
        ),
        'amount_source?': AmountSchema,
        'amount_target?': AmountSchema,
        'rate?': type('string').describe('The rate of the payment.'),
        'reference?': type('string').describe('The reference of the payment.'),
        'pay_in_reference?': type('string').describe('The Pay-In reference of the payment.'),
        'time_delivery_estimate?': type('string').describe('The estimated delivery time.'),
        'quote?': TransferwiseQuoteSchema,
      }),
    )
    .output(TransferwiseTransferCreateSchema),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-transfer/{itemId}',
      tags: ['transferwise-transfer'],
      description: 'Used to create Transferwise payments.',
      successDescription: 'Used to create Transferwise payments.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(TransferwiseTransferReadSchema),
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferRequirement: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-transfer-requirement',
      tags: ['transferwise-transfer-requirement'],
      description: 'Used to determine the account requirements for Transferwise transfers.',
      successDescription: 'Used to determine the account requirements for Transferwise transfers.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        recipient_id: type('string').describe('The id of the target account.'),
        'detail?': type(TransferwiseRequirementFieldSchema)
          .array()
          .describe(
            'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
          ),
      }),
    )
    .output(TransferwiseTransferRequirementCreateSchema),
  getUserUserIDTransferwiseUser: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/transferwise-user',
      tags: ['transferwise-user'],
      description: 'Used to manage Transferwise users.',
      successDescription: 'Used to manage Transferwise users.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(TransferwiseUserListingSchema).array()),
  postUserUserIDTransferwiseUser: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/transferwise-user',
      tags: ['transferwise-user'],
      description: 'Used to manage Transferwise users.',
      successDescription: 'Used to manage Transferwise users.',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'oauth_code?': type('string').describe(
          "The OAuth code returned by Transferwise we should be using to gain access to the user's Transferwise account.",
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(TreeProgressListingSchema).array()),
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
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(UserReadSchema),
  getUser: oc
    .route({
      method: 'GET',
      path: '/user',
      tags: ['user'],
      description: 'Get a collection of all available users.',
      successDescription:
        'Using this call you can retrieve information of the user you are logged in as. This includes your user id, which is referred to in endpoints.',
    })
    .output(type(UserListingSchema).array()),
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
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').describe('The company name.'),
        'public_nick_name?': type('string').describe("The company's public nick name."),
        'avatar_uuid?': type('string').describe("The public UUID of the company's avatar."),
        'address_main?': AddressSchema,
        'address_postal?': AddressSchema,
        'language?': type('string').describe(
          "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        ),
        'region?': type('string').describe(
          "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        ),
        'country?': type('string').describe('The country as an ISO 3166-1 alpha-2 country code.'),
        'ubo?': type(UboSchema)
          .array()
          .describe(
            "The names of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
          ),
        'chamber_of_commerce_number?': type('string').describe(
          "The company's chamber of commerce number.",
        ),
        'legal_form?': type('string').describe("The company's legal form."),
        'status?': type('string').describe('The user status. Can be: ACTIVE, SIGNUP, RECOVERY.'),
        'sub_status?': type('string').describe(
          'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
        ),
        'session_timeout?': type('number.integer').describe(
          'The setting for the session timeout of the company in seconds.',
        ),
        'daily_limit_without_confirmation_login?': AmountSchema,
        'id?': type('number.integer').describe('The id of the modified company.'),
        'created?': type('string').describe("The timestamp of the company object's creation."),
        'updated?': type('string').describe("The timestamp of the company object's last update."),
        'public_uuid?': type('string').describe("The company's public UUID."),
        'display_name?': type('string').describe("The company's display name."),
        'alias?': type(PointerSchema).array().describe('The aliases of the account.'),
        'type_of_business_entity?': type('string').describe('The type of business entity.'),
        'sector_of_industry?': type('string').describe('The sector of industry.'),
        'counter_bank_iban?': type('string').describe(
          "The company's other bank account IBAN, through which we verify it.",
        ),
        'avatar?': AvatarSchema,
        'address_shipping?': AddressSchema,
        'version_terms_of_service?': type('string').describe(
          'The version of the terms of service accepted by the user.',
        ),
        'directors?': type(LabelUserSchema)
          .array()
          .describe("The existing bunq aliases for the company's directors."),
        'notification_filters?': type(NotificationFilterSchema)
          .array()
          .describe(
            'The types of notifications that will result in a push notification or URL callback for this UserCompany.',
          ),
        'customer?': CustomerSchema,
        'customer_limit?': CustomerLimitSchema,
        'billing_contract?': type(BillingContractSubscriptionSchema)
          .array()
          .describe('The subscription of the company.'),
        'deny_reason?': type('string').describe('The user deny reason.'),
        'relations?': type(RelationUserSchema).array().describe('The relations for this user.'),
        'tax_resident?': type(TaxResidentSchema)
          .array()
          .describe("The user's tax residence numbers for different countries."),
      }),
    )
    .output(UserCompanyUpdateSchema),
  getUserPaymentServiceProviderItemId: oc
    .route({
      method: 'GET',
      path: '/user-payment-service-provider/{itemId}',
      tags: ['user-payment-service-provider'],
      description: 'Used to view UserPaymentServiceProvider for session creation.',
      successDescription: 'Used to view UserPaymentServiceProvider for session creation.',
    })
    .input(
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'subscription_type?': type('string').describe(
          'The subscription type the user should start on.',
        ),
        'first_name?': type('string').describe("The person's first name."),
        'middle_name?': type('string').describe("The person's middle name."),
        'last_name?': type('string').describe("The person's last name."),
        'public_nick_name?': type('string').describe('The public nick name for the person.'),
        'address_main?': AddressSchema,
        'address_postal?': AddressSchema,
        'avatar_uuid?': type('string').describe("The public UUID of the user's avatar."),
        'tax_resident?': type(TaxResidentSchema)
          .array()
          .describe("The user's tax residence numbers for different countries."),
        'document_type?': type('string').describe(
          'The type of identification document the person registered with.',
        ),
        'document_number?': type('string').describe(
          'The identification document number the person registered with.',
        ),
        'document_country_of_issuance?': type('string').describe(
          'The country which issued the identification document the person registered with.',
        ),
        'document_front_attachment_id?': type('number.integer').describe(
          'The reference to the uploaded picture/scan of the front side of the identification document.',
        ),
        'document_back_attachment_id?': type('number.integer').describe(
          'The reference to the uploaded picture/scan of the back side of the identification document.',
        ),
        'date_of_birth?': type('string').describe(
          "The person's date of birth. Accepts ISO8601 date formats.",
        ),
        'nationality?': type('string').describe(
          "The person's nationality. Formatted as a SO 3166-1 alpha-2 country code.",
        ),
        'all_nationality?': type('string[]').describe("All of the person's nationalities."),
        'language?': type('string').describe(
          "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        ),
        'region?': type('string').describe(
          "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        ),
        'gender?': type('string').describe("The person's gender. Can be MALE, FEMALE or UNKNOWN."),
        'status?': type('string').describe(
          'The user status. The user status. Can be: ACTIVE, BLOCKED, SIGNUP, RECOVERY, DENIED or ABORTED.',
        ),
        'sub_status?': type('string').describe(
          'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
        ),
        'legal_guardian_alias?': PointerSchema,
        'session_timeout?': type('number.integer').describe(
          'The setting for the session timeout of the user in seconds.',
        ),
        'daily_limit_without_confirmation_login?': AmountSchema,
        'display_name?': type('string').describe('The display name for the person.'),
        'signup_track_type?': type('string').describe(
          'The type of signup track the user is following.',
        ),
        'id?': type('number.integer').describe('The id of the modified person object.'),
        'created?': type('string').describe("The timestamp of the person object's creation."),
        'updated?': type('string').describe("The timestamp of the person object's last update."),
        'public_uuid?': type('string').describe("The person's public UUID."),
        'legal_name?': type('string').describe("The person's legal name."),
        'alias?': type(PointerSchema).array().describe('The aliases of the user.'),
        'address_shipping?': AddressSchema,
        'place_of_birth?': type('string').describe("The person's place of birth."),
        'country_of_birth?': type('string').describe(
          "The person's country of birth. Formatted as a SO 3166-1 alpha-2 country code.",
        ),
        'avatar?': AvatarSchema,
        'version_terms_of_service?': type('string').describe(
          'The version of the terms of service accepted by the user.',
        ),
        'notification_filters?': type(NotificationFilterSchema)
          .array()
          .describe(
            'The types of notifications that will result in a push notification or URL callback for this UserPerson.',
          ),
        'relations?': type(RelationUserSchema).array().describe('The relations for this user.'),
      }),
    )
    .output(UserPersonUpdateSchema),
  getUserUserIDWhitelistSddItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/whitelist-sdd/{itemId}',
      tags: ['whitelist-sdd'],
      description: 'Get a specific recurring SDD whitelist entry.',
      successDescription: 'Depreciated route, replaced with whitelist-sdd-recurring',
    })
    .input(
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(WhitelistSddReadSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(WhitelistSddListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(WhitelistSddMonetaryAccountPayingReadSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(WhitelistSddMonetaryAccountPayingListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        monetary_account_paying_id: type('number.integer').describe(
          'ID of the monetary account of which you want to pay from.',
        ),
        request_id: type('number.integer').describe(
          'ID of the request for which you want to whitelist the originating SDD.',
        ),
        'maximum_amount_per_month?': AmountSchema,
        'maximum_amount_per_payment?': AmountSchema,
        'routing_type?': type('string').describe(
          'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(WhitelistSddOneOffDeleteSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(WhitelistSddOneOffListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        monetary_account_paying_id: type('number.integer').describe(
          'ID of the monetary account of which you want to pay from.',
        ),
        request_id: type('number.integer').describe(
          'ID of the request for which you want to whitelist the originating SDD.',
        ),
        'maximum_amount_per_month?': AmountSchema,
        'maximum_amount_per_payment?': AmountSchema,
        'routing_type?': type('string').describe(
          'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
        ),
      }),
    )
    .output(WhitelistSddOneOffCreateSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        monetary_account_paying_id: type('number.integer').describe(
          'ID of the monetary account of which you want to pay from.',
        ),
        request_id: type('number.integer').describe(
          'ID of the request for which you want to whitelist the originating SDD.',
        ),
        'maximum_amount_per_month?': AmountSchema,
        'maximum_amount_per_payment?': AmountSchema,
        'routing_type?': type('string').describe(
          'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(WhitelistSddRecurringDeleteSchema),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(WhitelistSddRecurringListingSchema).array()),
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
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        monetary_account_paying_id: type('number.integer').describe(
          'ID of the monetary account of which you want to pay from.',
        ),
        request_id: type('number.integer').describe(
          'ID of the request for which you want to whitelist the originating SDD.',
        ),
        'maximum_amount_per_month?': AmountSchema,
        'maximum_amount_per_payment?': AmountSchema,
        'routing_type?': type('string').describe(
          'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
        ),
      }),
    )
    .output(WhitelistSddRecurringCreateSchema),
}
