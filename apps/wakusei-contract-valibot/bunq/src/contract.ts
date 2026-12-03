import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .output(v.array(AdditionalTransactionInformationCategoryListingSchema)),
  postUserUserIDAdditionalTransactionInformationCategoryUserDefined: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/additional-transaction-information-category-user-defined',
      tags: ['additional-transaction-information-category-user-defined'],
      description: 'Manage user-defined categories.',
      successDescription: 'Manage user-defined categories.',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        category: v.optional(
          v.pipe(
            v.string(),
            v.description('The category.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        status: v.pipe(
          v.string(),
          v.description(
            'Whether this category is active. Only relevant for user-defined categories.',
          ),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the category.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        color: v.optional(
          v.pipe(
            v.string(),
            v.description('The color of the category.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.string(),
            v.description('The icon of the category.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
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
        event_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The ID of the related event if the bunqMeTab made by 'split' functionality.",
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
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
        event_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The ID of the related event if the bunqMeTab made by 'split' functionality.",
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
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
        pin_code: v.optional(
          v.pipe(
            v.string(),
            v.description('The plaintext pin code. Requests require encryption to be enabled.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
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
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN or CANCELLED, and can only be set to LOST/STOLEN/CANCELLED when order status is ACCEPTED_FOR_PRODUCTION/DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Can only be set to DEACTIVATED after initial activation, i.e. order_status is DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Mind that all the possible choices (apart from ACTIVE and DEACTIVATED) are permanent and cannot be changed after.',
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
        monetary_account_id_fallback: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        preferred_name_on_card: v.optional(
          v.pipe(
            v.string(),
            v.description("The user's preferred name as it will be on the card."),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        second_line: v.optional(
          v.pipe(
            v.string(),
            v.description('The second line of text on the card'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        cancellation_reason: v.optional(
          v.pipe(
            v.string(),
            v.description('The reason for card cancellation.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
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
        first_line: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The first line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        second_line: v.pipe(
          v.string(),
          v.description(
            'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
          ),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        name_on_card: v.pipe(
          v.string(),
          v.description(
            "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
          ),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        preferred_name_on_card: v.optional(
          v.pipe(
            v.string(),
            v.description("The user's preferred name that can be put on the card."),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        alias: v.optional(PointerSchema),
        type: v.pipe(
          v.string(),
          v.description('The type of card to order. Can be MASTERCARD.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        product_type: v.pipe(
          v.string(),
          v.description('The product type of the card to order.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        pin_code_assignment: v.optional(
          v.pipe(
            v.array(CardPinAssignmentSchema),
            v.description('Array of Types, PINs, account IDs assigned to the card.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        monetary_account_id_fallback: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        order_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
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
        second_line: v.pipe(
          v.string(),
          v.description(
            'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
          ),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        name_on_card: v.pipe(
          v.string(),
          v.description(
            "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
          ),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        preferred_name_on_card: v.optional(
          v.pipe(
            v.string(),
            v.description("The user's preferred name that can be put on the card."),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        alias: v.optional(PointerSchema),
        type: v.pipe(
          v.string(),
          v.description('The type of card to order. Can be MAESTRO or MASTERCARD.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        product_type: v.pipe(
          v.string(),
          v.description('The product type of the card to order.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        pin_code_assignment: v.optional(
          v.pipe(
            v.array(CardPinAssignmentSchema),
            v.description('Array of Types, PINs, account IDs assigned to the card.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        monetary_account_id_fallback: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        order_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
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
        name: v.pipe(
          v.string(),
          v.description('The company name.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        address_main: AddressSchema,
        address_postal: AddressSchema,
        country: v.pipe(
          v.string(),
          v.description('The country where the company is registered.'),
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
        chamber_of_commerce_number: v.optional(
          v.pipe(
            v.string(),
            v.description("The company's chamber of commerce number."),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        legal_form: v.pipe(
          v.string(),
          v.description("The company's legal form."),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        subscription_type: v.pipe(
          v.string(),
          v.description('The subscription type for the company.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The public UUID of the company's avatar."),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        vat_number: v.optional(CompanyVatNumberSchema),
        vat_numbers: v.optional(
          v.pipe(
            v.array(CompanyVatNumberSchema),
            v.description('All the vat numbers of the company'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        signup_track_type: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of signup track the user is following.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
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
        name: v.pipe(
          v.string(),
          v.description('The company name.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        address_main: AddressSchema,
        address_postal: AddressSchema,
        country: v.pipe(
          v.string(),
          v.description('The country where the company is registered.'),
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
        chamber_of_commerce_number: v.optional(
          v.pipe(
            v.string(),
            v.description("The company's chamber of commerce number."),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        legal_form: v.pipe(
          v.string(),
          v.description("The company's legal form."),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        subscription_type: v.pipe(
          v.string(),
          v.description('The subscription type for the company.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The public UUID of the company's avatar."),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        vat_number: v.optional(CompanyVatNumberSchema),
        vat_numbers: v.optional(
          v.pipe(
            v.array(CompanyVatNumberSchema),
            v.description('All the vat numbers of the company'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        signup_track_type: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of signup track the user is following.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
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
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
        name: v.pipe(
          v.string(),
          v.description('The name of the beneficiary.'),
          v.metadata({ readOnly: false, writeOnly: false }),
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
        payment_type: v.pipe(
          v.string(),
          v.description('The payment type this requirement is for.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        legal_entity_type: v.pipe(
          v.string(),
          v.description('The legal entity type of the beneficiary.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        all_field: v.pipe(
          v.array(v.string()),
          v.description(
            'All fields that were required by CurrencyCloud. Obtained through the CurrencyCloudBeneficiaryRequirement listing.',
          ),
          v.metadata({ readOnly: false, writeOnly: true }),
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
        order_type: v.pipe(
          v.string(),
          v.description('The type of the quote, SELL or BUY.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        counterparty_alias: PointerSchema,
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
        order_type: v.pipe(
          v.string(),
          v.description('The type of the quote, SELL or BUY.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        counterparty_alias: PointerSchema,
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
        statement_format: v.pipe(
          v.string(),
          v.description('The format type of statement. Allowed values: MT940, CSV, PDF.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        date_start: v.pipe(
          v.string(),
          v.description('The start date for making statements.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        date_end: v.pipe(
          v.string(),
          v.description('The end date for making statements.'),
          v.metadata({ readOnly: false, writeOnly: false }),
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
        include_attachment: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Only for PDF exports. Includes attachments to mutations in the export, such as scanned receipts.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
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
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the DraftPayment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        entries: v.pipe(
          v.array(DraftPaymentEntrySchema),
          v.description(
            'The list of entries in the DraftPayment. Each entry will result in a payment when the DraftPayment is accepted.',
          ),
          v.metadata({ readOnly: false, writeOnly: false }),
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
        number_of_required_accepts: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The number of accepts that are required for the draft payment to receive status ACCEPTED. Currently only 1 is valid.',
          ),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        schedule: v.optional(ScheduleSchema),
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
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the DraftPayment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        entries: v.pipe(
          v.array(DraftPaymentEntrySchema),
          v.description(
            'The list of entries in the DraftPayment. Each entry will result in a payment when the DraftPayment is accepted.',
          ),
          v.metadata({ readOnly: false, writeOnly: false }),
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
        number_of_required_accepts: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The number of accepts that are required for the draft payment to receive status ACCEPTED. Currently only 1 is valid.',
          ),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        schedule: v.optional(ScheduleSchema),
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
        date_start: v.pipe(
          v.string(),
          v.description('The start date for making statements.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        date_end: v.pipe(
          v.string(),
          v.description('The end date for making statements.'),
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
        date_start: v.pipe(
          v.string(),
          v.description('The start date for making statements.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        date_end: v.pipe(
          v.string(),
          v.description('The end date for making statements.'),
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
  getHealthCheck: oc
    .route({
      method: 'GET',
      path: '/health-check',
      tags: ['health-check'],
      description: 'Basic health check for uptime and instance health monitoring.',
      successDescription: 'Basic health check for uptime and instance health monitoring.',
    })
    .output(v.array(HealthCheckListingSchema)),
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
        amount_requested: v.optional(AmountSchema),
        issuer: v.optional(
          v.pipe(
            v.string(),
            v.description('The BIC of the issuer.'),
            v.metadata({ readOnly: false, writeOnly: false }),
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
        alias: v.optional(LabelMonetaryAccountSchema),
        counterparty_alias: v.optional(LabelMonetaryAccountSchema),
        amount_guaranteed: v.optional(AmountSchema),
        expiration: v.optional(
          v.pipe(
            v.string(),
            v.description('When the transaction will expire.'),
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
        issuer_authentication_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL to visit to '),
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
  getUserUserIDInvoiceInvoiceIDInvoiceExportItemId: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/invoice/{invoiceID}/invoice-export/{itemId}',
      tags: ['invoice-export'],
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
        currency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        daily_limit: v.optional(AmountSchema),
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description('The UUID of the Avatar of the MonetaryAccountBank.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        sub_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason_description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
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
        setting: v.optional(MonetaryAccountSettingSchema),
        country_iban: v.optional(
          v.pipe(
            v.string(),
            v.description('The country of the monetary account IBAN.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the MonetaryAccountBank.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the MonetaryAccountBank's creation."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the MonetaryAccountBank's last update."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        avatar: v.optional(AvatarSchema),
        overdraft_limit: v.optional(AmountSchema),
        balance: v.optional(AmountSchema),
        alias: v.optional(
          v.pipe(
            v.array(PointerSchema),
            v.description('The Aliases for the MonetaryAccountBank.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        public_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The MonetaryAccountBank's public UUID."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the User who owns the MonetaryAccountBank.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        monetary_account_profile: v.optional(MonetaryAccountProfileSchema),
        all_auto_save_id: v.optional(
          v.pipe(
            v.array(BunqIdSchema),
            v.description('The ids of the AutoSave.'),
            v.metadata({ readOnly: true, writeOnly: false }),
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
        currency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        daily_limit: v.optional(AmountSchema),
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description('The UUID of the Avatar of the MonetaryAccountBank.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        sub_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason_description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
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
        setting: v.optional(MonetaryAccountSettingSchema),
        country_iban: v.optional(
          v.pipe(
            v.string(),
            v.description('The country of the monetary account IBAN.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the MonetaryAccountBank.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the MonetaryAccountBank's creation."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the MonetaryAccountBank's last update."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        avatar: v.optional(AvatarSchema),
        overdraft_limit: v.optional(AmountSchema),
        balance: v.optional(AmountSchema),
        alias: v.optional(
          v.pipe(
            v.array(PointerSchema),
            v.description('The Aliases for the MonetaryAccountBank.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        public_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The MonetaryAccountBank's public UUID."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the User who owns the MonetaryAccountBank.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        monetary_account_profile: v.optional(MonetaryAccountProfileSchema),
        all_auto_save_id: v.optional(
          v.pipe(
            v.array(BunqIdSchema),
            v.description('The ids of the AutoSave.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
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
    .output(MonetaryAccountCardReadSchema),
  putUserUserIDMonetaryAccountCardItemId: oc
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account-card/{itemId}',
      tags: ['monetary-account-card'],
      description: 'Update a specific existing MonetaryAccountCard.',
    })
    .input(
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
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the MonetaryAccountCard.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the MonetaryAccountCard's creation."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the MonetaryAccountCard's last update."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        currency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The currency of the MonetaryAccountCard as an ISO 4217 formatted currency code.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The description of the MonetaryAccountCard. Defaults to 'prepaid credit card'.",
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        daily_limit: v.optional(AmountSchema),
        overdraft_limit: v.optional(AmountSchema),
        balance: v.optional(AmountSchema),
        balance_real: v.optional(AmountSchema),
        alias: v.optional(
          v.pipe(
            v.array(PointerSchema),
            v.description('The Aliases for the MonetaryAccountCard.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        public_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The MonetaryAccountCard's public UUID."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the MonetaryAccountCard.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        sub_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The sub-status of the MonetaryAccountCard providing extra information regarding the status.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the User who owns the MonetaryAccountCard.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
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
    .output(v.array(MonetaryAccountCardListingSchema)),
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
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        currency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        service: v.optional(
          v.pipe(
            v.string(),
            v.description('The external service the Monetary Account is connected with.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        daily_limit: v.optional(AmountSchema),
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description('The UUID of the Avatar of the MonetaryAccountExternal.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        sub_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason_description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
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
        setting: v.optional(MonetaryAccountSettingSchema),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the MonetaryAccountExternal.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the MonetaryAccountExternal's creation."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the MonetaryAccountExternal's last update."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        avatar: v.optional(AvatarSchema),
        overdraft_limit: v.optional(AmountSchema),
        balance: v.optional(AmountSchema),
        alias: v.optional(
          v.pipe(
            v.array(PointerSchema),
            v.description('The Aliases for the MonetaryAccountExternal.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        public_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The MonetaryAccountExternal's public UUID."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the User who owns the MonetaryAccountExternal.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        monetary_account_profile: v.optional(MonetaryAccountProfileSchema),
        all_auto_save_id: v.optional(
          v.pipe(
            v.array(BunqIdSchema),
            v.description('The ids of the AutoSave.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        open_banking_account: v.optional(OpenBankingAccountSchema),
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
        currency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        service: v.optional(
          v.pipe(
            v.string(),
            v.description('The external service the Monetary Account is connected with.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        daily_limit: v.optional(AmountSchema),
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description('The UUID of the Avatar of the MonetaryAccountExternal.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        sub_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason_description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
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
        setting: v.optional(MonetaryAccountSettingSchema),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the MonetaryAccountExternal.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the MonetaryAccountExternal's creation."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the MonetaryAccountExternal's last update."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        avatar: v.optional(AvatarSchema),
        overdraft_limit: v.optional(AmountSchema),
        balance: v.optional(AmountSchema),
        alias: v.optional(
          v.pipe(
            v.array(PointerSchema),
            v.description('The Aliases for the MonetaryAccountExternal.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        public_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The MonetaryAccountExternal's public UUID."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the User who owns the MonetaryAccountExternal.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        monetary_account_profile: v.optional(MonetaryAccountProfileSchema),
        all_auto_save_id: v.optional(
          v.pipe(
            v.array(BunqIdSchema),
            v.description('The ids of the AutoSave.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        open_banking_account: v.optional(OpenBankingAccountSchema),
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
    .output(v.array(MonetaryAccountExternalSavingsListingSchema)),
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
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        currency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The currency of the MonetaryAccountExternalSavings as an ISO 4217 formatted currency code.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        service: v.pipe(
          v.string(),
          v.description('The service the MonetaryAccountExternalSavings is connected with.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The description of the MonetaryAccountExternalSavings. Defaults to 'bunq account'.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        daily_limit: v.optional(AmountSchema),
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description('The UUID of the Avatar of the MonetaryAccountExternalSavings.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the MonetaryAccountExternalSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        sub_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The sub-status of the MonetaryAccountExternalSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings, can only be OTHER.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason_description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings. Can be any user provided message.',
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
        setting: v.optional(MonetaryAccountSettingSchema),
        savings_goal: v.optional(AmountSchema),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the MonetaryAccountExternalSavings.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the MonetaryAccountExternalSavings's creation."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the MonetaryAccountExternalSavings's last update."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        avatar: v.optional(AvatarSchema),
        balance: v.optional(AmountSchema),
        alias: v.optional(
          v.pipe(
            v.array(PointerSchema),
            v.description('The Aliases for the MonetaryAccountExternalSavings.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        public_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The MonetaryAccountExternalSavings's public UUID."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the User who owns the MonetaryAccountExternalSavings.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        monetary_account_profile: v.optional(MonetaryAccountProfileSchema),
        all_auto_save_id: v.optional(
          v.pipe(
            v.array(BunqIdSchema),
            v.description('The ids of the AutoSave.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        savings_goal_progress: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The progress in percentages for the Savings Goal set for this MonetaryAccountExternalSavings.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        number_of_payment_remaining: v.optional(
          v.pipe(
            v.string(),
            v.description('The number of payments that can be made from this savings account'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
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
        currency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The currency of the MonetaryAccountExternalSavings as an ISO 4217 formatted currency code.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        service: v.pipe(
          v.string(),
          v.description('The service the MonetaryAccountExternalSavings is connected with.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The description of the MonetaryAccountExternalSavings. Defaults to 'bunq account'.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        daily_limit: v.optional(AmountSchema),
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description('The UUID of the Avatar of the MonetaryAccountExternalSavings.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the MonetaryAccountExternalSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        sub_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The sub-status of the MonetaryAccountExternalSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings, can only be OTHER.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason_description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings. Can be any user provided message.',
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
        setting: v.optional(MonetaryAccountSettingSchema),
        savings_goal: v.optional(AmountSchema),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the MonetaryAccountExternalSavings.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the MonetaryAccountExternalSavings's creation."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the MonetaryAccountExternalSavings's last update."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        avatar: v.optional(AvatarSchema),
        balance: v.optional(AmountSchema),
        alias: v.optional(
          v.pipe(
            v.array(PointerSchema),
            v.description('The Aliases for the MonetaryAccountExternalSavings.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        public_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The MonetaryAccountExternalSavings's public UUID."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the User who owns the MonetaryAccountExternalSavings.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        monetary_account_profile: v.optional(MonetaryAccountProfileSchema),
        all_auto_save_id: v.optional(
          v.pipe(
            v.array(BunqIdSchema),
            v.description('The ids of the AutoSave.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        savings_goal_progress: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The progress in percentages for the Savings Goal set for this MonetaryAccountExternalSavings.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        number_of_payment_remaining: v.optional(
          v.pipe(
            v.string(),
            v.description('The number of payments that can be made from this savings account'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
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
        currency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        daily_limit: v.optional(AmountSchema),
        overdraft_limit: v.optional(AmountSchema),
        alias: v.optional(
          v.pipe(
            v.array(PointerSchema),
            v.description('The Aliases for the MonetaryAccountJoint.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description('The UUID of the Avatar of the MonetaryAccountJoint.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        sub_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason_description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        all_co_owner: v.optional(
          v.pipe(
            v.array(CoOwnerSchema),
            v.description('The users the account will be joint with.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        setting: v.optional(MonetaryAccountSettingSchema),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the MonetaryAccountJoint.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the MonetaryAccountJoint's creation."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the MonetaryAccountJoint's last update."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        avatar: v.optional(AvatarSchema),
        balance: v.optional(AmountSchema),
        public_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The MonetaryAccountJoint's public UUID."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the User who owns the MonetaryAccountJoint.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        monetary_account_profile: v.optional(MonetaryAccountProfileSchema),
        all_auto_save_id: v.optional(
          v.pipe(
            v.array(BunqIdSchema),
            v.description('The ids of the AutoSave.'),
            v.metadata({ readOnly: true, writeOnly: false }),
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
        currency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        daily_limit: v.optional(AmountSchema),
        overdraft_limit: v.optional(AmountSchema),
        alias: v.optional(
          v.pipe(
            v.array(PointerSchema),
            v.description('The Aliases for the MonetaryAccountJoint.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description('The UUID of the Avatar of the MonetaryAccountJoint.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        sub_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason_description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        all_co_owner: v.optional(
          v.pipe(
            v.array(CoOwnerSchema),
            v.description('The users the account will be joint with.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        setting: v.optional(MonetaryAccountSettingSchema),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the MonetaryAccountJoint.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the MonetaryAccountJoint's creation."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the MonetaryAccountJoint's last update."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        avatar: v.optional(AvatarSchema),
        balance: v.optional(AmountSchema),
        public_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The MonetaryAccountJoint's public UUID."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the User who owns the MonetaryAccountJoint.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        monetary_account_profile: v.optional(MonetaryAccountProfileSchema),
        all_auto_save_id: v.optional(
          v.pipe(
            v.array(BunqIdSchema),
            v.description('The ids of the AutoSave.'),
            v.metadata({ readOnly: true, writeOnly: false }),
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
        currency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        daily_limit: v.optional(AmountSchema),
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description('The UUID of the Avatar of the MonetaryAccountSavings.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        sub_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason_description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        all_co_owner: v.optional(
          v.pipe(
            v.array(CoOwnerSchema),
            v.description('The users the account will be joint with.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        setting: v.optional(MonetaryAccountSettingSchema),
        savings_goal: v.optional(AmountSchema),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the MonetaryAccountSavings.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the MonetaryAccountSavings's creation."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the MonetaryAccountSavings's last update."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        avatar: v.optional(AvatarSchema),
        balance: v.optional(AmountSchema),
        alias: v.optional(
          v.pipe(
            v.array(PointerSchema),
            v.description('The Aliases for the MonetaryAccountSavings.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        public_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The MonetaryAccountSavings's public UUID."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the User who owns the MonetaryAccountSavings.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        monetary_account_profile: v.optional(MonetaryAccountProfileSchema),
        savings_goal_progress: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        number_of_payment_remaining: v.optional(
          v.pipe(
            v.string(),
            v.description('The number of payments that can be made from this savings account'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        all_auto_save_id: v.optional(
          v.pipe(
            v.array(BunqIdSchema),
            v.description('The ids of the AutoSave.'),
            v.metadata({ readOnly: true, writeOnly: false }),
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
        currency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        daily_limit: v.optional(AmountSchema),
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description('The UUID of the Avatar of the MonetaryAccountSavings.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        sub_status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        reason_description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        all_co_owner: v.optional(
          v.pipe(
            v.array(CoOwnerSchema),
            v.description('The users the account will be joint with.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        setting: v.optional(MonetaryAccountSettingSchema),
        savings_goal: v.optional(AmountSchema),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the MonetaryAccountSavings.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the MonetaryAccountSavings's creation."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the MonetaryAccountSavings's last update."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        avatar: v.optional(AvatarSchema),
        balance: v.optional(AmountSchema),
        alias: v.optional(
          v.pipe(
            v.array(PointerSchema),
            v.description('The Aliases for the MonetaryAccountSavings.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        public_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The MonetaryAccountSavings's public UUID."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the User who owns the MonetaryAccountSavings.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        monetary_account_profile: v.optional(MonetaryAccountProfileSchema),
        savings_goal_progress: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        number_of_payment_remaining: v.optional(
          v.pipe(
            v.string(),
            v.description('The number of payments that can be made from this savings account'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        all_auto_save_id: v.optional(
          v.pipe(
            v.array(BunqIdSchema),
            v.description('The ids of the AutoSave.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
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
          'adyen-card-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(v.array(NoteAttachmentAdyenCardTransactionListingSchema)),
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
          'adyen-card-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
          'adyen-card-transactionID': v.pipe(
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
          'adyen-card-transactionID': v.pipe(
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
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
          'adyen-card-transactionID': v.pipe(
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
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of the attachment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        attachment_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The reference to the uploaded file to attach to this note.'),
          v.metadata({ readOnly: false, writeOnly: true }),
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
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of the attachment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        attachment_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The reference to the uploaded file to attach to this note.'),
          v.metadata({ readOnly: false, writeOnly: true }),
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
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
        description: v.pipe(
          v.string(),
          v.description('Optional description of the attachment.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        attachment_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The reference to the uploaded file to attach to this note.'),
          v.metadata({ readOnly: false, writeOnly: true }),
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
          description: v.pipe(
            v.string(),
            v.description('Optional description of the attachment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
          'open-banking-merchant-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(v.array(NoteAttachmentOpenBankingMerchantTransactionListingSchema)),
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
          'open-banking-merchant-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
          'open-banking-merchant-transactionID': v.pipe(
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
          'open-banking-merchant-transactionID': v.pipe(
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
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
          'open-banking-merchant-transactionID': v.pipe(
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
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of the attachment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        attachment_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The reference to the uploaded file to attach to this note.'),
          v.metadata({ readOnly: false, writeOnly: true }),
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
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of the attachment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        attachment_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The reference to the uploaded file to attach to this note.'),
          v.metadata({ readOnly: false, writeOnly: true }),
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
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteAttachment: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-delayed/{payment-delayedID}/note-attachment',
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
        'payment-delayedID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(NoteAttachmentPaymentDelayedListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteAttachment: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-delayed/{payment-delayedID}/note-attachment',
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
        'payment-delayedID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of the attachment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        attachment_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The reference to the uploaded file to attach to this note.'),
          v.metadata({ readOnly: false, writeOnly: true }),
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
          'payment-delayedID': v.pipe(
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
          'payment-delayedID': v.pipe(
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
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
          'payment-delayedID': v.pipe(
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
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of the attachment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        attachment_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The reference to the uploaded file to attach to this note.'),
          v.metadata({ readOnly: false, writeOnly: true }),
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
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of the attachment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        attachment_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The reference to the uploaded file to attach to this note.'),
          v.metadata({ readOnly: false, writeOnly: true }),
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
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of the attachment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        attachment_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The reference to the uploaded file to attach to this note.'),
          v.metadata({ readOnly: false, writeOnly: true }),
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
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of the attachment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        attachment_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The reference to the uploaded file to attach to this note.'),
          v.metadata({ readOnly: false, writeOnly: true }),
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
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of the attachment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        attachment_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The reference to the uploaded file to attach to this note.'),
          v.metadata({ readOnly: false, writeOnly: true }),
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
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
          'schedule-request-inquiry-batchID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(v.array(NoteAttachmentScheduleRequestBatchListingSchema)),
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
          'schedule-request-inquiry-batchID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
          'schedule-request-inquiry-batchID': v.pipe(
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
          'schedule-request-inquiry-batchID': v.pipe(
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
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
          'schedule-request-inquiry-batchID': v.pipe(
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
          'schedule-request-inquiryID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(v.array(NoteAttachmentScheduleRequestListingSchema)),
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
          'schedule-request-inquiryID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
          'schedule-request-inquiryID': v.pipe(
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
          'schedule-request-inquiryID': v.pipe(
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
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
          'schedule-request-inquiryID': v.pipe(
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
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional description of the attachment.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
          attachment_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The reference to the uploaded file to attach to this note.'),
            v.metadata({ readOnly: false, writeOnly: true }),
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
          'adyen-card-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(v.array(NoteTextAdyenCardTransactionListingSchema)),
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
          'adyen-card-transactionID': v.pipe(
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
          'adyen-card-transactionID': v.pipe(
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
          'adyen-card-transactionID': v.pipe(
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
          'adyen-card-transactionID': v.pipe(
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
          'open-banking-merchant-transactionID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(v.array(NoteTextOpenBankingMerchantTransactionListingSchema)),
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
          'open-banking-merchant-transactionID': v.pipe(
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
          'open-banking-merchant-transactionID': v.pipe(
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
          'open-banking-merchant-transactionID': v.pipe(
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
          'open-banking-merchant-transactionID': v.pipe(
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
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteText: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-delayed/{payment-delayedID}/note-text',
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
        'payment-delayedID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(NoteTextPaymentDelayedListingSchema)),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteText: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-delayed/{payment-delayedID}/note-text',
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
        'payment-delayedID': v.pipe(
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
        'payment-delayedID': v.pipe(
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
        'payment-delayedID': v.pipe(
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
        'payment-delayedID': v.pipe(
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
          'schedule-request-inquiry-batchID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(v.array(NoteTextScheduleRequestBatchListingSchema)),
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
          'schedule-request-inquiry-batchID': v.pipe(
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
          'schedule-request-inquiry-batchID': v.pipe(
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
          'schedule-request-inquiry-batchID': v.pipe(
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
          'schedule-request-inquiry-batchID': v.pipe(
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
          'schedule-request-inquiryID': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(v.array(NoteTextScheduleRequestListingSchema)),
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
          'schedule-request-inquiryID': v.pipe(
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
          'schedule-request-inquiryID': v.pipe(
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
          'schedule-request-inquiryID': v.pipe(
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
          'schedule-request-inquiryID': v.pipe(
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
  getUserUserIDNotificationFilterFailure: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/notification-filter-failure',
      tags: ['notification-filter-failure'],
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
    .output(v.array(NotificationFilterFailureListingSchema)),
  postUserUserIDNotificationFilterFailure: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/notification-filter-failure',
      tags: ['notification-filter-failure'],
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
        notification_filter_failed_ids: v.pipe(
          v.string(),
          v.description('The IDs to retry.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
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
        amount: v.optional(AmountSchema),
        counterparty_alias: v.optional(LabelMonetaryAccountSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        attachment: v.optional(
          v.pipe(
            v.array(AttachmentMonetaryAccountPaymentSchema),
            v.description('The Attachments attached to the Payment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        merchant_reference: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional data included with the Payment specific to the merchant.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        allow_bunqto: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether or not sending a bunq.to payment is allowed.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the created Payment.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description('The timestamp when the Payment was done.'),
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
        monetary_account_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        alias: v.optional(LabelMonetaryAccountSchema),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
            ),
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
        payment_arrival_expected: v.optional(PaymentArrivalExpectedSchema),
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
        bunqto_share_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the bunq.to payment.'),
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
        bunqto_time_responded: v.optional(
          v.pipe(
            v.string(),
            v.description('The timestamp of when the bunq.to payment was responded to.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        batch_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the PaymentBatch if this Payment was part of one.'),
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
        address_shipping: v.optional(AddressSchema),
        address_billing: v.optional(AddressSchema),
        geolocation: v.optional(GeolocationSchema),
        request_reference_split_the_bill: v.optional(
          v.pipe(
            v.array(RequestInquiryReferenceSchema),
            v.description(
              'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        balance_after_mutation: v.optional(AmountSchema),
        payment_auto_allocate_instance: v.optional(PaymentAutoAllocateInstanceSchema),
        payment_suspended_outgoing: v.optional(PaymentSuspendedOutgoingSchema),
        payment_fee: v.optional(PaymentFeeSchema),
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
        definition: v.pipe(
          v.array(PaymentAutoAllocateDefinitionSchema),
          v.description('The definition of how the money should be allocated.'),
          v.metadata({ readOnly: false, writeOnly: true }),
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
        definition: v.pipe(
          v.array(PaymentAutoAllocateDefinitionSchema),
          v.description('The definition of how the money should be allocated.'),
          v.metadata({ readOnly: false, writeOnly: true }),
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
        amount: AmountSchema,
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
        amount: AmountSchema,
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
  getUserUserIDPaymentServiceProviderIssuerTransaction: oc
    .route({
      method: 'GET',
      path: '/user/{userID}/payment-service-provider-issuer-transaction',
      tags: ['payment-service-provider-issuer-transaction'],
      description: 'The endpoint for payment service provider issuer transactions',
      successDescription: 'The endpoint for payment service provider issuer transactions',
    })
    .input(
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
    .output(v.array(PaymentServiceProviderIssuerTransactionListingSchema)),
  postUserUserIDPaymentServiceProviderIssuerTransaction: oc
    .route({
      method: 'POST',
      path: '/user/{userID}/payment-service-provider-issuer-transaction',
      tags: ['payment-service-provider-issuer-transaction'],
      description: 'The endpoint for payment service provider issuer transactions',
      successDescription: 'The endpoint for payment service provider issuer transactions',
    })
    .input(
      v.object({
        userID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        counterparty_alias: PointerSchema,
        amount: AmountSchema,
        description: v.pipe(
          v.string(),
          v.description(
            'The description of this transaction, to be shown to the user and to the counter party.',
          ),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        url_redirect: v.pipe(
          v.string(),
          v.description(
            'The url to which the user should be redirected once the transaction is accepted or rejected.',
          ),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        time_expiry: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The (optional) expiration time of the transaction. Defaults to 10 minutes.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the transaction. Can only be used for cancelling the transaction.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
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
        counterparty_alias: PointerSchema,
        amount: AmountSchema,
        description: v.pipe(
          v.string(),
          v.description(
            'The description of this transaction, to be shown to the user and to the counter party.',
          ),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        url_redirect: v.pipe(
          v.string(),
          v.description(
            'The url to which the user should be redirected once the transaction is accepted or rejected.',
          ),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
        time_expiry: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The (optional) expiration time of the transaction. Defaults to 10 minutes.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the transaction. Can only be used for cancelling the transaction.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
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
        preferred_name_on_card: v.optional(
          v.pipe(
            v.string(),
            v.description("The user's preferred name that can be put on the card."),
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
        amount_inquired: v.optional(AmountSchema),
        counterparty_alias: v.optional(LabelMonetaryAccountSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the inquiry.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        attachment: v.optional(
          v.pipe(
            v.array(BunqIdSchema),
            v.description('The attachments attached to the payment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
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
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the request.'),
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
        require_address: v.optional(
          v.pipe(
            v.string(),
            v.description('Whether or not an address must be provided on accept.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        want_tip: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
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
        allow_amount_higher: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        allow_bunqme: v.pipe(
          v.boolean(),
          v.description('Whether or not sending a bunq.me request is allowed.'),
          v.metadata({ readOnly: false, writeOnly: true }),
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
        event_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The ID of the associated event if the request was made using 'split the bill'.",
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the created RequestInquiry.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the payment request's creation."),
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
        time_responded: v.optional(
          v.pipe(
            v.string(),
            v.description('The timestamp of when the payment request was responded to.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        time_expiry: v.optional(
          v.pipe(
            v.string(),
            v.description('The timestamp of when the payment request expired.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        monetary_account_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the monetary account the request response applies to.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        amount_responded: v.optional(AmountSchema),
        user_alias_created: v.optional(LabelUserSchema),
        user_alias_revoked: v.optional(LabelUserSchema),
        batch_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the batch if the request was part of a batch.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        scheduled_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the scheduled job if the request was scheduled.'),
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
        address_shipping: v.optional(AddressSchema),
        address_billing: v.optional(AddressSchema),
        geolocation: v.optional(GeolocationSchema),
        reference_split_the_bill: v.optional(RequestReferenceSplitTheBillAnchorObjectSchema),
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
        amount_inquired: v.optional(AmountSchema),
        counterparty_alias: v.optional(LabelMonetaryAccountSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the inquiry.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        attachment: v.optional(
          v.pipe(
            v.array(BunqIdSchema),
            v.description('The attachments attached to the payment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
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
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the request.'),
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
        require_address: v.optional(
          v.pipe(
            v.string(),
            v.description('Whether or not an address must be provided on accept.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        want_tip: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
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
        allow_amount_higher: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        allow_bunqme: v.pipe(
          v.boolean(),
          v.description('Whether or not sending a bunq.me request is allowed.'),
          v.metadata({ readOnly: false, writeOnly: true }),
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
        event_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The ID of the associated event if the request was made using 'split the bill'.",
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the created RequestInquiry.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the payment request's creation."),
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
        time_responded: v.optional(
          v.pipe(
            v.string(),
            v.description('The timestamp of when the payment request was responded to.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        time_expiry: v.optional(
          v.pipe(
            v.string(),
            v.description('The timestamp of when the payment request expired.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        monetary_account_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the monetary account the request response applies to.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        amount_responded: v.optional(AmountSchema),
        user_alias_created: v.optional(LabelUserSchema),
        user_alias_revoked: v.optional(LabelUserSchema),
        batch_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the batch if the request was part of a batch.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        scheduled_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the scheduled job if the request was scheduled.'),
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
        address_shipping: v.optional(AddressSchema),
        address_billing: v.optional(AddressSchema),
        geolocation: v.optional(GeolocationSchema),
        reference_split_the_bill: v.optional(RequestReferenceSplitTheBillAnchorObjectSchema),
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
        amount_responded: v.optional(AmountSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        address_shipping: v.optional(AddressSchema),
        address_billing: v.optional(AddressSchema),
        currency_conversion_quote_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the request is accepted on a monetary account with a different currency, a quote is expected to convert.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the Request Response.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description('The timestamp when the Request Response was created.'),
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
        time_responded: v.optional(
          v.pipe(
            v.string(),
            v.description('The timestamp of when the RequestResponse was responded to.'),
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
        user_refund_requested: v.optional(LabelUserSchema),
        monetary_account_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the MonetaryAccount the RequestResponse was received on.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        amount_inquired: v.optional(AmountSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        alias: v.optional(LabelMonetaryAccountSchema),
        counterparty_alias: v.optional(LabelMonetaryAccountSchema),
        attachment: v.optional(
          v.pipe(
            v.array(AttachmentSchema),
            v.description('The Attachments attached to the RequestResponse.'),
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
        require_address: v.optional(
          v.pipe(
            v.string(),
            v.description('Whether or not an address must be provided on accept.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        geolocation: v.optional(GeolocationSchema),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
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
        redirect_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL which the user is sent to after accepting or rejecting the Request.',
            ),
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
        mandate_identifier: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        registration_action: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Recommended registration action after IdealIssuerTransaction from iDEAL issuer transaction.',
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
        request_reference_split_the_bill: v.optional(
          v.pipe(
            v.array(RequestInquiryReferenceSchema),
            v.description(
              'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
            ),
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
        monetary_account_preferred_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The ID of the monetary account this user prefers to pay the request from.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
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
        state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        time_start: v.optional(
          v.pipe(
            v.string(),
            v.description('The schedule start time (UTC).'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        time_end: v.optional(
          v.pipe(
            v.string(),
            v.description('The schedule end time (UTC).'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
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
        scheduled_object: v.optional(ScheduleAnchorObjectSchema),
        result_object: v.optional(ScheduleInstanceAnchorObjectSchema),
        request_reference_split_the_bill: v.optional(
          v.pipe(
            v.array(RequestInquiryReferenceSchema),
            v.description(
              'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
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
        purpose: v.optional(
          v.pipe(
            v.string(),
            v.description('The schedule purpose.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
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
        purpose: v.optional(
          v.pipe(
            v.string(),
            v.description('The schedule purpose.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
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
        counter_user_alias: v.optional(LabelUserSchema),
        access_type: v.optional(
          v.pipe(
            v.string(),
            v.description('Type of access that is in place.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        draft_share_invite_bank_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'DEPRECATED: USE `access_type` INSTEAD | The id of the draft share invite bank.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        share_detail: v.optional(ShareDetailSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        relationship: v.optional(
          v.pipe(
            v.string(),
            v.description('The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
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
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'DEPRECATED: USE `access_type` INSTEAD | The expiration date of this share.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        alias: v.optional(LabelMonetaryAccountSchema),
        user_alias_created: v.optional(LabelUserSchema),
        user_alias_revoked: v.optional(LabelUserSchema),
        monetary_account_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the monetary account the share applies to.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the newly created share invite.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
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
        counter_user_alias: v.optional(LabelUserSchema),
        access_type: v.optional(
          v.pipe(
            v.string(),
            v.description('Type of access that is in place.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        draft_share_invite_bank_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'DEPRECATED: USE `access_type` INSTEAD | The id of the draft share invite bank.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        share_detail: v.optional(ShareDetailSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        relationship: v.optional(
          v.pipe(
            v.string(),
            v.description('The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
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
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'DEPRECATED: USE `access_type` INSTEAD | The expiration date of this share.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        alias: v.optional(LabelMonetaryAccountSchema),
        user_alias_created: v.optional(LabelUserSchema),
        user_alias_revoked: v.optional(LabelUserSchema),
        monetary_account_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the monetary account the share applies to.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the newly created share invite.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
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
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
            v.metadata({ readOnly: false, writeOnly: false }),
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
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the ShareInviteBankResponse.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description('The timestamp of the ShareInviteBankResponse creation.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description('The timestamp of the ShareInviteBankResponse last update.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        counter_alias: v.optional(LabelMonetaryAccountSchema),
        user_alias_cancelled: v.optional(LabelUserSchema),
        monetary_account_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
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
        share_detail: v.optional(ShareDetailSchema),
        access_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        relation_user: v.optional(RelationUserSchema),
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
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The expiration date of this share.'),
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
        amount_source: v.optional(AmountSchema),
        amount_target: v.optional(AmountSchema),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the quote.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the quote's creation."),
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
        time_expiry: v.optional(
          v.pipe(
            v.string(),
            v.description('The expiration timestamp of the quote.'),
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
        amount_fee: v.optional(AmountSchema),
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
        amount_source: v.optional(AmountSchema),
        amount_target: v.optional(AmountSchema),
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
        detail: v.optional(
          v.pipe(
            v.array(TransferwiseRequirementFieldSchema),
            v.description(
              'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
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
        detail: v.optional(
          v.pipe(
            v.array(TransferwiseRequirementFieldSchema),
            v.description(
              'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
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
        monetary_account_id: v.pipe(
          v.string(),
          v.description('The id of the monetary account the payment should be made from.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        recipient_id: v.pipe(
          v.string(),
          v.description('The id of the target account.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        alias: v.optional(LabelMonetaryAccountSchema),
        counterparty_alias: v.optional(LabelMonetaryAccountSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status.'),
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
        amount_source: v.optional(AmountSchema),
        amount_target: v.optional(AmountSchema),
        rate: v.optional(
          v.pipe(
            v.string(),
            v.description('The rate of the payment.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.string(),
            v.description('The reference of the payment.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        pay_in_reference: v.optional(
          v.pipe(
            v.string(),
            v.description('The Pay-In reference of the payment.'),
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
        quote: v.optional(TransferwiseQuoteSchema),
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
        recipient_id: v.pipe(
          v.string(),
          v.description('The id of the target account.'),
          v.metadata({ readOnly: false, writeOnly: true }),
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
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The company name.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        public_nick_name: v.optional(
          v.pipe(
            v.string(),
            v.description("The company's public nick name."),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The public UUID of the company's avatar."),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        address_main: v.optional(AddressSchema),
        address_postal: v.optional(AddressSchema),
        language: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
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
        country: v.optional(
          v.pipe(
            v.string(),
            v.description('The country as an ISO 3166-1 alpha-2 country code.'),
            v.metadata({ readOnly: false, writeOnly: false }),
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
        chamber_of_commerce_number: v.optional(
          v.pipe(
            v.string(),
            v.description("The company's chamber of commerce number."),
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
        session_timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The setting for the session timeout of the company in seconds.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        daily_limit_without_confirmation_login: v.optional(AmountSchema),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the modified company.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the company object's creation."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the company object's last update."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        public_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The company's public UUID."),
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
        alias: v.optional(
          v.pipe(
            v.array(PointerSchema),
            v.description('The aliases of the account.'),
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
        sector_of_industry: v.optional(
          v.pipe(
            v.string(),
            v.description('The sector of industry.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        counter_bank_iban: v.optional(
          v.pipe(
            v.string(),
            v.description("The company's other bank account IBAN, through which we verify it."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        avatar: v.optional(AvatarSchema),
        address_shipping: v.optional(AddressSchema),
        version_terms_of_service: v.optional(
          v.pipe(
            v.string(),
            v.description('The version of the terms of service accepted by the user.'),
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
        notification_filters: v.optional(
          v.pipe(
            v.array(NotificationFilterSchema),
            v.description(
              'The types of notifications that will result in a push notification or URL callback for this UserCompany.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        customer: v.optional(CustomerSchema),
        customer_limit: v.optional(CustomerLimitSchema),
        billing_contract: v.optional(
          v.pipe(
            v.array(BillingContractSubscriptionSchema),
            v.description('The subscription of the company.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        deny_reason: v.optional(
          v.pipe(
            v.string(),
            v.description('The user deny reason.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        relations: v.optional(
          v.pipe(
            v.array(RelationUserSchema),
            v.description('The relations for this user.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        tax_resident: v.optional(
          v.pipe(
            v.array(TaxResidentSchema),
            v.description("The user's tax residence numbers for different countries."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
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
        subscription_type: v.optional(
          v.pipe(
            v.string(),
            v.description('The subscription type the user should start on.'),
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
        middle_name: v.optional(
          v.pipe(
            v.string(),
            v.description("The person's middle name."),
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
        public_nick_name: v.optional(
          v.pipe(
            v.string(),
            v.description('The public nick name for the person.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        address_main: v.optional(AddressSchema),
        address_postal: v.optional(AddressSchema),
        avatar_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The public UUID of the user's avatar."),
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
        document_type: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of identification document the person registered with.'),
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
        document_back_attachment_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The reference to the uploaded picture/scan of the back side of the identification document.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        date_of_birth: v.optional(
          v.pipe(
            v.string(),
            v.description("The person's date of birth. Accepts ISO8601 date formats."),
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
        all_nationality: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description("All of the person's nationalities."),
            v.metadata({ readOnly: false, writeOnly: false }),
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
        region: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
            ),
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
        legal_guardian_alias: v.optional(PointerSchema),
        session_timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The setting for the session timeout of the user in seconds.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        daily_limit_without_confirmation_login: v.optional(AmountSchema),
        display_name: v.optional(
          v.pipe(
            v.string(),
            v.description('The display name for the person.'),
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
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the modified person object.'),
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
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description("The timestamp of the person object's last update."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        public_uuid: v.optional(
          v.pipe(
            v.string(),
            v.description("The person's public UUID."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        legal_name: v.optional(
          v.pipe(
            v.string(),
            v.description("The person's legal name."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        alias: v.optional(
          v.pipe(
            v.array(PointerSchema),
            v.description('The aliases of the user.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        address_shipping: v.optional(AddressSchema),
        place_of_birth: v.optional(
          v.pipe(
            v.string(),
            v.description("The person's place of birth."),
            v.metadata({ readOnly: true, writeOnly: false }),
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
        avatar: v.optional(AvatarSchema),
        version_terms_of_service: v.optional(
          v.pipe(
            v.string(),
            v.description('The version of the terms of service accepted by the user.'),
            v.metadata({ readOnly: true, writeOnly: false }),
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
        relations: v.optional(
          v.pipe(
            v.array(RelationUserSchema),
            v.description('The relations for this user.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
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
        maximum_amount_per_month: v.optional(AmountSchema),
        maximum_amount_per_payment: v.optional(AmountSchema),
        routing_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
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
        maximum_amount_per_month: v.optional(AmountSchema),
        maximum_amount_per_payment: v.optional(AmountSchema),
        routing_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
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
        maximum_amount_per_month: v.optional(AmountSchema),
        maximum_amount_per_payment: v.optional(AmountSchema),
        routing_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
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
        maximum_amount_per_month: v.optional(AmountSchema),
        maximum_amount_per_payment: v.optional(AmountSchema),
        routing_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(WhitelistSddRecurringCreateSchema),
}
