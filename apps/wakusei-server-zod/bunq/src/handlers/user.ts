import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AdditionalTransactionInformationCategoryListingSchema,
  AdditionalTransactionInformationCategoryUserDefinedCreateSchema,
  AddressSchema,
  AmountSchema,
  AttachmentConversationContentListingSchema,
  AttachmentMonetaryAccountContentListingSchema,
  AttachmentMonetaryAccountCreateSchema,
  AttachmentMonetaryAccountPaymentSchema,
  AttachmentSchema,
  AttachmentUserContentListingSchema,
  AttachmentUserReadSchema,
  AvatarSchema,
  BankSwitchServiceNetherlandsIncomingPaymentReadSchema,
  BillingContractSubscriptionListingSchema,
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
  UserCredentialPasswordIpListingSchema,
  UserCredentialPasswordIpReadSchema,
  UserLegalNameListingSchema,
  UserListingSchema,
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
} from '../components'

export const getUserUserIDAdditionalTransactionInformationCategory = os
  .route({
    method: 'GET',
    path: '/user/{userID}/additional-transaction-information-category',
    tags: ['additional-transaction-information-category'],
    description: 'Get the available categories.',
    successDescription: 'Get the available categories.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(AdditionalTransactionInformationCategoryListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDAdditionalTransactionInformationCategoryUserDefined = os
  .route({
    method: 'POST',
    path: '/user/{userID}/additional-transaction-information-category-user-defined',
    tags: ['additional-transaction-information-category-user-defined'],
    description: 'Manage user-defined categories.',
    successDescription: 'Manage user-defined categories.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      category: z
        .string()
        .meta({ description: 'The category.', readOnly: false, writeOnly: true })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description:
            'Whether this category is active. Only relevant for user-defined categories.',
          readOnly: false,
          writeOnly: true,
        }),
      description: z
        .string()
        .meta({ description: 'The description of the category.', readOnly: false, writeOnly: true })
        .exactOptional(),
      color: z
        .string()
        .meta({ description: 'The color of the category.', readOnly: false, writeOnly: true })
        .exactOptional(),
      icon: z
        .string()
        .meta({ description: 'The icon of the category.', readOnly: false, writeOnly: true })
        .exactOptional(),
    }),
  )
  .output(AdditionalTransactionInformationCategoryUserDefinedCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDAttachment = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(AttachmentMonetaryAccountCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDAttachmentItemId = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(AttachmentUserReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDBillingContractSubscription = os
  .route({
    method: 'GET',
    path: '/user/{userID}/billing-contract-subscription',
    tags: ['billing-contract-subscription'],
    description: 'Get all subscription billing contract for the authenticated user.',
    successDescription: 'Show the subscription billing contract for the authenticated user.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(BillingContractSubscriptionListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDBunqmeFundraiserProfileItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/bunqme-fundraiser-profile/{itemId}',
    tags: ['bunqme-fundraiser-profile'],
    description: 'bunq.me public profile of the user.',
    successDescription: 'bunq.me public profile of the user.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(BunqMeFundraiserProfileUserReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDBunqmeFundraiserProfile = os
  .route({
    method: 'GET',
    path: '/user/{userID}/bunqme-fundraiser-profile',
    tags: ['bunqme-fundraiser-profile'],
    description: 'bunq.me public profile of the user.',
    successDescription: 'bunq.me public profile of the user.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(BunqMeFundraiserProfileUserListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-fundraiser-result/{itemId}',
    tags: ['bunqme-fundraiser-result'],
    description: 'bunq.me fundraiser result containing all payments.',
    successDescription: 'bunq.me fundraiser result containing all payments.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(BunqMeFundraiserResultReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTab = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(BunqMeTabListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTab = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      bunqme_tab_entry: BunqMeTabEntrySchema,
      status: z
        .string()
        .meta({
          description:
            'The status of the bunq.me. Ignored in POST requests but can be used for cancelling the bunq.me by setting status as CANCELLED with a PUT request.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      event_id: z
        .int()
        .meta({
          description:
            "The ID of the related event if the bunqMeTab made by 'split' functionality.",
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(BunqMeTabCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabItemId = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(BunqMeTabReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabItemId = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      bunqme_tab_entry: BunqMeTabEntrySchema,
      status: z
        .string()
        .meta({
          description:
            'The status of the bunq.me. Ignored in POST requests but can be used for cancelling the bunq.me by setting status as CANCELLED with a PUT request.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      event_id: z
        .int()
        .meta({
          description:
            "The ID of the related event if the bunqMeTab made by 'split' functionality.",
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(BunqMeTabUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabResultResponseItemId = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(BunqMeTabResultResponseReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDOauthClientOauthClientIDCallbackUrlItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/oauth-client/{oauth-clientID}/callback-url/{itemId}',
    tags: ['callback-url'],
    description: 'Used for managing OAuth Client Callback URLs.',
    successDescription: 'Used for managing OAuth Client Callback URLs.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'oauth-clientID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(OauthCallbackUrlReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDOauthClientOauthClientIDCallbackUrlItemId = os
  .route({
    method: 'PUT',
    path: '/user/{userID}/oauth-client/{oauth-clientID}/callback-url/{itemId}',
    tags: ['callback-url'],
    description: 'Used for managing OAuth Client Callback URLs.',
    successDescription: 'Used for managing OAuth Client Callback URLs.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'oauth-clientID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      url: z
        .string()
        .meta({ description: 'The URL for this callback.', readOnly: false, writeOnly: false }),
    }),
  )
  .output(OauthCallbackUrlUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDOauthClientOauthClientIDCallbackUrlItemId = os
  .route({
    method: 'DELETE',
    path: '/user/{userID}/oauth-client/{oauth-clientID}/callback-url/{itemId}',
    tags: ['callback-url'],
    description: 'Used for managing OAuth Client Callback URLs.',
    successDescription: 'Used for managing OAuth Client Callback URLs.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'oauth-clientID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(OauthCallbackUrlDeleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDOauthClientOauthClientIDCallbackUrl = os
  .route({
    method: 'GET',
    path: '/user/{userID}/oauth-client/{oauth-clientID}/callback-url',
    tags: ['callback-url'],
    description: 'Used for managing OAuth Client Callback URLs.',
    successDescription: 'Used for managing OAuth Client Callback URLs.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'oauth-clientID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(OauthCallbackUrlListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDOauthClientOauthClientIDCallbackUrl = os
  .route({
    method: 'POST',
    path: '/user/{userID}/oauth-client/{oauth-clientID}/callback-url',
    tags: ['callback-url'],
    description: 'Used for managing OAuth Client Callback URLs.',
    successDescription: 'Used for managing OAuth Client Callback URLs.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'oauth-clientID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      url: z
        .string()
        .meta({ description: 'The URL for this callback.', readOnly: false, writeOnly: false }),
    }),
  )
  .output(OauthCallbackUrlCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDCardItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/card/{itemId}',
    tags: ['card'],
    description: 'Return the details of a specific card.',
    successDescription: 'Endpoint for retrieving details for the cards the user has access to.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(CardReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDCardItemId = os
  .route({
    method: 'PUT',
    path: '/user/{userID}/card/{itemId}',
    tags: ['card'],
    description:
      'Update the card details. Allow to change pin code, status, limits, country permissions and the monetary account connected to the card. When the card has been received, it can be also activated through this endpoint.',
    successDescription: 'Endpoint for retrieving details for the cards the user has access to.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      pin_code: z
        .string()
        .meta({
          description: 'The plaintext pin code. Requests require encryption to be enabled.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      activation_code: z
        .string()
        .meta({
          description:
            'DEPRECATED: Activate a card by setting status to ACTIVE when the order_status is ACCEPTED_FOR_PRODUCTION.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description:
            'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN or CANCELLED, and can only be set to LOST/STOLEN/CANCELLED when order status is ACCEPTED_FOR_PRODUCTION/DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Can only be set to DEACTIVATED after initial activation, i.e. order_status is DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Mind that all the possible choices (apart from ACTIVE and DEACTIVATED) are permanent and cannot be changed after.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      order_status: z
        .string()
        .meta({
          description:
            'The order status to set for the card. Set to CARD_REQUEST_PENDING to get a virtual card produced.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      card_limit: AmountSchema.exactOptional(),
      card_limit_atm: AmountSchema.exactOptional(),
      country_permission: z
        .array(CardCountryPermissionSchema)
        .meta({
          description: 'The countries for which to grant (temporary) permissions to use the card.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      pin_code_assignment: z
        .array(CardPinAssignmentSchema)
        .meta({
          description: 'Array of Types, PINs, account IDs assigned to the card.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      primary_account_numbers: z
        .array(CardPrimaryAccountNumberSchema)
        .meta({
          description: 'Array of PANs and their attributes.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      monetary_account_id_fallback: z
        .int()
        .meta({
          description:
            'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      preferred_name_on_card: z
        .string()
        .meta({
          description: "The user's preferred name as it will be on the card.",
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      second_line: z
        .string()
        .meta({
          description: 'The second line of text on the card',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      cancellation_reason: z
        .string()
        .meta({
          description: 'The reason for card cancellation.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(CardUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDCard = os
  .route({
    method: 'GET',
    path: '/user/{userID}/card',
    tags: ['card'],
    description: 'Return all the cards available to the user.',
    successDescription: 'Endpoint for retrieving details for the cards the user has access to.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(CardListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDCardBatch = os
  .route({
    method: 'POST',
    path: '/user/{userID}/card-batch',
    tags: ['card-batch'],
    description: 'Used to update multiple cards in a batch.',
    successDescription: 'Used to update multiple cards in a batch.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cards: z
        .array(CardBatchEntrySchema)
        .meta({
          description: 'The cards that need to be updated.',
          readOnly: false,
          writeOnly: true,
        }),
    }),
  )
  .output(CardBatchCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDCardBatchReplace = os
  .route({
    method: 'POST',
    path: '/user/{userID}/card-batch-replace',
    tags: ['card-batch-replace'],
    description: 'Used to replace multiple cards in a batch.',
    successDescription: 'Used to replace multiple cards in a batch.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cards: z
        .array(CardBatchReplaceEntrySchema)
        .meta({
          description: 'The cards that need to be replaced.',
          readOnly: false,
          writeOnly: true,
        }),
    }),
  )
  .output(CardBatchReplaceCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDCardCredit = os
  .route({
    method: 'POST',
    path: '/user/{userID}/card-credit',
    tags: ['card-credit'],
    description: 'Create a new credit card request.',
    successDescription:
      'With bunq it is possible to order credit cards that can then be connected with each one of the monetary accounts the user has access to (including connected accounts).',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      first_line: z
        .string()
        .meta({
          description:
            'The first line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      second_line: z
        .string()
        .meta({
          description:
            'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
          readOnly: false,
          writeOnly: true,
        }),
      name_on_card: z
        .string()
        .meta({
          description:
            "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
          readOnly: false,
          writeOnly: true,
        }),
      preferred_name_on_card: z
        .string()
        .meta({
          description: "The user's preferred name that can be put on the card.",
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      alias: PointerSchema.exactOptional(),
      type: z
        .string()
        .meta({
          description: 'The type of card to order. Can be MASTERCARD.',
          readOnly: false,
          writeOnly: true,
        }),
      product_type: z
        .string()
        .meta({
          description: 'The product type of the card to order.',
          readOnly: false,
          writeOnly: true,
        }),
      pin_code_assignment: z
        .array(CardPinAssignmentSchema)
        .meta({
          description: 'Array of Types, PINs, account IDs assigned to the card.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      monetary_account_id_fallback: z
        .int()
        .meta({
          description:
            'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      order_status: z
        .string()
        .meta({
          description:
            'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(CardCreditCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDCardDebit = os
  .route({
    method: 'POST',
    path: '/user/{userID}/card-debit',
    tags: ['card-debit'],
    description: 'Create a new debit card request.',
    successDescription:
      'With bunq it is possible to order debit cards that can then be connected with each one of the monetary accounts the user has access to (including connected accounts).',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      second_line: z
        .string()
        .meta({
          description:
            'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
          readOnly: false,
          writeOnly: true,
        }),
      name_on_card: z
        .string()
        .meta({
          description:
            "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
          readOnly: false,
          writeOnly: true,
        }),
      preferred_name_on_card: z
        .string()
        .meta({
          description: "The user's preferred name that can be put on the card.",
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      alias: PointerSchema.exactOptional(),
      type: z
        .string()
        .meta({
          description: 'The type of card to order. Can be MAESTRO or MASTERCARD.',
          readOnly: false,
          writeOnly: true,
        }),
      product_type: z
        .string()
        .meta({
          description: 'The product type of the card to order.',
          readOnly: false,
          writeOnly: true,
        }),
      pin_code_assignment: z
        .array(CardPinAssignmentSchema)
        .meta({
          description: 'Array of Types, PINs, account IDs assigned to the card.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      monetary_account_id_fallback: z
        .int()
        .meta({
          description:
            'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      order_status: z
        .string()
        .meta({
          description:
            'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(CardDebitCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDCardName = os
  .route({
    method: 'GET',
    path: '/user/{userID}/card-name',
    tags: ['card-name'],
    description: 'Return all the accepted card names for a specific user.',
    successDescription:
      'Endpoint for getting all the accepted card names for a user. As bunq do not allow total freedom in choosing the name that is going to be printed on the card, the following formats are accepted: Name Surname, N. Surname, N Surname or Surname.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(CardNameListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDCertificatePinned = os
  .route({
    method: 'GET',
    path: '/user/{userID}/certificate-pinned',
    tags: ['certificate-pinned'],
    description: 'List all the pinned certificate chain for the given user.',
    successDescription:
      'This endpoint allow you to pin the certificate chains to your account. These certificate chains are used for SSL validation whenever a callback is initiated to one of your https callback urls.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(CertificatePinnedListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDCertificatePinned = os
  .route({
    method: 'POST',
    path: '/user/{userID}/certificate-pinned',
    tags: ['certificate-pinned'],
    description: 'Pin the certificate chain.',
    successDescription:
      'This endpoint allow you to pin the certificate chains to your account. These certificate chains are used for SSL validation whenever a callback is initiated to one of your https callback urls.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      certificate_chain: z
        .array(CertificateSchema)
        .meta({
          description: 'The certificate chain in .PEM format.',
          readOnly: false,
          writeOnly: false,
        }),
    }),
  )
  .output(CertificatePinnedCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDCertificatePinnedItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/certificate-pinned/{itemId}',
    tags: ['certificate-pinned'],
    description: 'Get the pinned certificate chain with the specified ID.',
    successDescription:
      'This endpoint allow you to pin the certificate chains to your account. These certificate chains are used for SSL validation whenever a callback is initiated to one of your https callback urls.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(CertificatePinnedReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDCertificatePinnedItemId = os
  .route({
    method: 'DELETE',
    path: '/user/{userID}/certificate-pinned/{itemId}',
    tags: ['certificate-pinned'],
    description: 'Remove the pinned certificate chain with the specific ID.',
    successDescription:
      'This endpoint allow you to pin the certificate chains to your account. These certificate chains are used for SSL validation whenever a callback is initiated to one of your https callback urls.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(CertificatePinnedDeleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDChallengeRequestItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/challenge-request/{itemId}',
    tags: ['challenge-request'],
    description: 'Endpoint for apps to fetch a challenge request.',
    successDescription: 'Endpoint for apps to fetch a challenge request.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(MasterCardIdentityCheckChallengeRequestUserReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDChallengeRequestItemId = os
  .route({
    method: 'PUT',
    path: '/user/{userID}/challenge-request/{itemId}',
    tags: ['challenge-request'],
    description: 'Endpoint for apps to fetch a challenge request.',
    successDescription: 'Endpoint for apps to fetch a challenge request.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      status: z
        .string()
        .meta({
          description:
            'The status of the identity check. Can be ACCEPTED_PENDING_RESPONSE or REJECTED_PENDING_RESPONSE.',
          readOnly: false,
          writeOnly: false,
        }),
    }),
  )
  .output(MasterCardIdentityCheckChallengeRequestUserUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDCompany = os
  .route({
    method: 'GET',
    path: '/user/{userID}/company',
    tags: ['company'],
    description: 'Create and manage companies.',
    successDescription: 'Create and manage companies.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(CompanyListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDCompany = os
  .route({
    method: 'POST',
    path: '/user/{userID}/company',
    tags: ['company'],
    description: 'Create and manage companies.',
    successDescription: 'Create and manage companies.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().meta({ description: 'The company name.', readOnly: false, writeOnly: true }),
      address_main: AddressSchema,
      address_postal: AddressSchema,
      country: z
        .string()
        .meta({
          description: 'The country where the company is registered.',
          readOnly: false,
          writeOnly: true,
        }),
      ubo: z
        .array(UboSchema)
        .meta({
          description:
            "The names and birth dates of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      chamber_of_commerce_number: z
        .string()
        .meta({
          description: "The company's chamber of commerce number.",
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      legal_form: z
        .string()
        .meta({ description: "The company's legal form.", readOnly: false, writeOnly: true }),
      subscription_type: z
        .string()
        .meta({
          description: 'The subscription type for the company.',
          readOnly: false,
          writeOnly: true,
        }),
      avatar_uuid: z
        .string()
        .meta({
          description: "The public UUID of the company's avatar.",
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      vat_number: CompanyVatNumberSchema.exactOptional(),
      vat_numbers: z
        .array(CompanyVatNumberSchema)
        .meta({
          description: 'All the vat numbers of the company',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      signup_track_type: z
        .string()
        .meta({
          description: 'The type of signup track the user is following.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(CompanyCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDCompanyItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/company/{itemId}',
    tags: ['company'],
    description: 'Create and manage companies.',
    successDescription: 'Create and manage companies.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(CompanyReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDCompanyItemId = os
  .route({
    method: 'PUT',
    path: '/user/{userID}/company/{itemId}',
    tags: ['company'],
    description: 'Create and manage companies.',
    successDescription: 'Create and manage companies.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().meta({ description: 'The company name.', readOnly: false, writeOnly: true }),
      address_main: AddressSchema,
      address_postal: AddressSchema,
      country: z
        .string()
        .meta({
          description: 'The country where the company is registered.',
          readOnly: false,
          writeOnly: true,
        }),
      ubo: z
        .array(UboSchema)
        .meta({
          description:
            "The names and birth dates of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      chamber_of_commerce_number: z
        .string()
        .meta({
          description: "The company's chamber of commerce number.",
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      legal_form: z
        .string()
        .meta({ description: "The company's legal form.", readOnly: false, writeOnly: true }),
      subscription_type: z
        .string()
        .meta({
          description: 'The subscription type for the company.',
          readOnly: false,
          writeOnly: true,
        }),
      avatar_uuid: z
        .string()
        .meta({
          description: "The public UUID of the company's avatar.",
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      vat_number: CompanyVatNumberSchema.exactOptional(),
      vat_numbers: z
        .array(CompanyVatNumberSchema)
        .meta({
          description: 'All the vat numbers of the company',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      signup_track_type: z
        .string()
        .meta({
          description: 'The type of signup track the user is following.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(CompanyUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDConfirmationOfFunds = os
  .route({
    method: 'POST',
    path: '/user/{userID}/confirmation-of-funds',
    tags: ['confirmation-of-funds'],
    description: 'Used to confirm availability of funds on an account.',
    successDescription: 'Used to confirm availability of funds on an account.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      pointer_iban: PointerSchema,
      amount: AmountSchema,
    }),
  )
  .output(ConfirmationOfFundsCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDChatConversationChatConversationIDAttachmentAttachmentIDContent = os
  .route({
    method: 'GET',
    path: '/user/{userID}/chat-conversation/{chat-conversationID}/attachment/{attachmentID}/content',
    tags: ['content'],
    description: 'Get the raw content of a specific attachment.',
    successDescription:
      'Fetch the raw content of an attachment with given ID. The raw content is the base64 of a file, without any JSON wrapping.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'chat-conversationID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      attachmentID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(AttachmentConversationContentListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDAttachmentAttachmentIDContent = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/attachment/{attachmentID}/content',
    tags: ['content'],
    description: 'Get the raw content of a specific attachment.',
    successDescription:
      'Fetch the raw content of a monetary account attachment with given ID. The raw content is the binary representation of a file, without any JSON wrapping.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      attachmentID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(AttachmentMonetaryAccountContentListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDAttachmentAttachmentIDContent = os
  .route({
    method: 'GET',
    path: '/user/{userID}/attachment/{attachmentID}/content',
    tags: ['content'],
    description: 'Get the raw content of a specific attachment.',
    successDescription:
      'Fetch the raw content of a user attachment with given ID. The raw content is the binary representation of a file, without any JSON wrapping.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      attachmentID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(AttachmentUserContentListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDExportAnnualOverviewExportAnnualOverviewIDContent = os
  .route({
    method: 'GET',
    path: '/user/{userID}/export-annual-overview/{export-annual-overviewID}/content',
    tags: ['content'],
    description: 'Used to retrieve the raw content of an annual overview.',
    successDescription:
      "Fetch the raw content of an annual overview. The annual overview is always in PDF format. Doc won't display the response of a request to get the content of an annual overview.",
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'export-annual-overviewID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(ExportAnnualOverviewContentListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDExportRibExportRibIDContent = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/export-rib/{export-ribID}/content',
    tags: ['content'],
    description: 'Used to retrieve the raw content of an RIB.',
    successDescription: 'Fetch the raw content of an RIB. The RIB is always in PDF format.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'export-ribID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(ExportRibContentListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDCardCardIDExportStatementCardExportStatementCardIDContent = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cardID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'export-statement-cardID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(ExportStatementCardContentListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementCustomerStatementIDContent =
  os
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
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'customer-statementID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(ExportStatementContentListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatementStatementIDContent =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/event/{eventID}/statement/{statementID}/content',
      tags: ['content'],
      description: 'Fetch the raw content of a payment statement export.',
      successDescription: 'Fetch the raw content of a payment statement export.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        eventID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        statementID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(ExportStatementPaymentContentListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDCredentialPasswordIpItemId = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(UserCredentialPasswordIpReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDCredentialPasswordIp = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UserCredentialPasswordIpListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDCurrencyCloudBeneficiary = os
  .route({
    method: 'GET',
    path: '/user/{userID}/currency-cloud-beneficiary',
    tags: ['currency-cloud-beneficiary'],
    description: 'Endpoint to manage CurrencyCloud beneficiaries.',
    successDescription: 'Endpoint to manage CurrencyCloud beneficiaries.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(CurrencyCloudBeneficiaryListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDCurrencyCloudBeneficiary = os
  .route({
    method: 'POST',
    path: '/user/{userID}/currency-cloud-beneficiary',
    tags: ['currency-cloud-beneficiary'],
    description: 'Endpoint to manage CurrencyCloud beneficiaries.',
    successDescription: 'Endpoint to manage CurrencyCloud beneficiaries.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z
        .string()
        .meta({ description: 'The name of the beneficiary.', readOnly: false, writeOnly: false }),
      country: z
        .string()
        .meta({ description: 'The country of the beneficiary.', readOnly: false, writeOnly: true }),
      currency: z
        .string()
        .meta({
          description: 'The currency of the beneficiary.',
          readOnly: false,
          writeOnly: false,
        }),
      payment_type: z
        .string()
        .meta({
          description: 'The payment type this requirement is for.',
          readOnly: false,
          writeOnly: true,
        }),
      legal_entity_type: z
        .string()
        .meta({
          description: 'The legal entity type of the beneficiary.',
          readOnly: false,
          writeOnly: true,
        }),
      all_field: z
        .array(z.string())
        .meta({
          description:
            'All fields that were required by CurrencyCloud. Obtained through the CurrencyCloudBeneficiaryRequirement listing.',
          readOnly: false,
          writeOnly: true,
        }),
    }),
  )
  .output(CurrencyCloudBeneficiaryCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDCurrencyCloudBeneficiaryItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/currency-cloud-beneficiary/{itemId}',
    tags: ['currency-cloud-beneficiary'],
    description: 'Endpoint to manage CurrencyCloud beneficiaries.',
    successDescription: 'Endpoint to manage CurrencyCloud beneficiaries.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(CurrencyCloudBeneficiaryReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDCurrencyCloudBeneficiaryRequirement = os
  .route({
    method: 'GET',
    path: '/user/{userID}/currency-cloud-beneficiary-requirement',
    tags: ['currency-cloud-beneficiary-requirement'],
    description: 'Endpoint to list requirements for CurrencyCloud beneficiaries.',
    successDescription: 'Endpoint to list requirements for CurrencyCloud beneficiaries.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(CurrencyCloudBeneficiaryRequirementListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDCurrencyCloudPaymentQuote = os
  .route({
    method: 'POST',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/currency-cloud-payment-quote',
    tags: ['currency-cloud-payment-quote'],
    description: 'Endpoint for managing currency conversions.',
    successDescription: 'Endpoint for managing currency conversions.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      pointers: z
        .array(PointerSchema)
        .meta({
          description: 'The points we want to know the fees for.',
          readOnly: false,
          writeOnly: true,
        }),
    }),
  )
  .output(CurrencyCloudPaymentQuoteCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversion = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/currency-conversion',
    tags: ['currency-conversion'],
    description: 'Endpoint for managing currency conversions.',
    successDescription: 'Endpoint for managing currency conversions.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(CurrencyConversionListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/currency-conversion/{itemId}',
    tags: ['currency-conversion'],
    description: 'Endpoint for managing currency conversions.',
    successDescription: 'Endpoint for managing currency conversions.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(CurrencyConversionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuote = os
  .route({
    method: 'POST',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/currency-conversion-quote',
    tags: ['currency-conversion-quote'],
    description: 'Endpoint to create a quote for currency conversions.',
    successDescription: 'Endpoint to create a quote for currency conversions.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      amount: AmountSchema,
      currency_source: z
        .string()
        .meta({ description: 'The currency we are converting.', readOnly: false, writeOnly: true }),
      currency_target: z
        .string()
        .meta({
          description: 'The currency we are converting towards.',
          readOnly: false,
          writeOnly: true,
        }),
      order_type: z
        .string()
        .meta({
          description: 'The type of the quote, SELL or BUY.',
          readOnly: false,
          writeOnly: true,
        }),
      counterparty_alias: PointerSchema,
      status: z
        .string()
        .meta({ description: 'The status of the quote.', readOnly: false, writeOnly: false })
        .exactOptional(),
    }),
  )
  .output(CurrencyConversionQuoteCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuoteItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/currency-conversion-quote/{itemId}',
    tags: ['currency-conversion-quote'],
    description: 'Endpoint to create a quote for currency conversions.',
    successDescription: 'Endpoint to create a quote for currency conversions.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(CurrencyConversionQuoteReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuoteItemId = os
  .route({
    method: 'PUT',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/currency-conversion-quote/{itemId}',
    tags: ['currency-conversion-quote'],
    description: 'Endpoint to create a quote for currency conversions.',
    successDescription: 'Endpoint to create a quote for currency conversions.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      amount: AmountSchema,
      currency_source: z
        .string()
        .meta({ description: 'The currency we are converting.', readOnly: false, writeOnly: true }),
      currency_target: z
        .string()
        .meta({
          description: 'The currency we are converting towards.',
          readOnly: false,
          writeOnly: true,
        }),
      order_type: z
        .string()
        .meta({
          description: 'The type of the quote, SELL or BUY.',
          readOnly: false,
          writeOnly: true,
        }),
      counterparty_alias: PointerSchema,
      status: z
        .string()
        .meta({ description: 'The status of the quote.', readOnly: false, writeOnly: false })
        .exactOptional(),
    }),
  )
  .output(CurrencyConversionQuoteUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatement = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(ExportStatementListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatement = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      statement_format: z
        .string()
        .meta({
          description: 'The format type of statement. Allowed values: MT940, CSV, PDF.',
          readOnly: false,
          writeOnly: false,
        }),
      date_start: z
        .string()
        .meta({
          description: 'The start date for making statements.',
          readOnly: false,
          writeOnly: false,
        }),
      date_end: z
        .string()
        .meta({
          description: 'The end date for making statements.',
          readOnly: false,
          writeOnly: false,
        }),
      regional_format: z
        .string()
        .meta({
          description:
            'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      include_attachment: z
        .boolean()
        .meta({
          description:
            'Only for PDF exports. Includes attachments to mutations in the export, such as scanned receipts.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(ExportStatementCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementItemId = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ExportStatementReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementItemId = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ExportStatementDeleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDDefinition =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-auto-allocate/{payment-auto-allocateID}/definition',
      tags: ['definition'],
      description: 'List all the definitions in a payment auto allocate.',
      successDescription: 'List all the definitions in a payment auto allocate.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'payment-auto-allocateID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(PaymentAutoAllocateDefinitionListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDDraftPayment = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment',
    tags: ['draft-payment'],
    description: 'Get a listing of all DraftPayments from a given MonetaryAccount.',
    successDescription:
      'A DraftPayment is like a regular Payment, but it needs to be accepted by the sending party before the actual Payment is done.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(DraftPaymentListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDDraftPayment = os
  .route({
    method: 'POST',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment',
    tags: ['draft-payment'],
    description: 'Create a new DraftPayment.',
    successDescription:
      'A DraftPayment is like a regular Payment, but it needs to be accepted by the sending party before the actual Payment is done.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      status: z
        .string()
        .meta({ description: 'The status of the DraftPayment.', readOnly: false, writeOnly: false })
        .exactOptional(),
      entries: z
        .array(DraftPaymentEntrySchema)
        .meta({
          description:
            'The list of entries in the DraftPayment. Each entry will result in a payment when the DraftPayment is accepted.',
          readOnly: false,
          writeOnly: false,
        }),
      previous_updated_timestamp: z
        .string()
        .meta({
          description:
            'The last updated_timestamp that you received for this DraftPayment. This needs to be provided to prevent race conditions.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      number_of_required_accepts: z
        .int()
        .meta({
          description:
            'The number of accepts that are required for the draft payment to receive status ACCEPTED. Currently only 1 is valid.',
          readOnly: false,
          writeOnly: true,
        }),
      schedule: ScheduleSchema.exactOptional(),
    }),
  )
  .output(DraftPaymentCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{itemId}',
    tags: ['draft-payment'],
    description: 'Get a specific DraftPayment.',
    successDescription:
      'A DraftPayment is like a regular Payment, but it needs to be accepted by the sending party before the actual Payment is done.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(DraftPaymentReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentItemId = os
  .route({
    method: 'PUT',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{itemId}',
    tags: ['draft-payment'],
    description: 'Update a DraftPayment.',
    successDescription:
      'A DraftPayment is like a regular Payment, but it needs to be accepted by the sending party before the actual Payment is done.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      status: z
        .string()
        .meta({ description: 'The status of the DraftPayment.', readOnly: false, writeOnly: false })
        .exactOptional(),
      entries: z
        .array(DraftPaymentEntrySchema)
        .meta({
          description:
            'The list of entries in the DraftPayment. Each entry will result in a payment when the DraftPayment is accepted.',
          readOnly: false,
          writeOnly: false,
        }),
      previous_updated_timestamp: z
        .string()
        .meta({
          description:
            'The last updated_timestamp that you received for this DraftPayment. This needs to be provided to prevent race conditions.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      number_of_required_accepts: z
        .int()
        .meta({
          description:
            'The number of accepts that are required for the draft payment to receive status ACCEPTED. Currently only 1 is valid.',
          readOnly: false,
          writeOnly: true,
        }),
      schedule: ScheduleSchema.exactOptional(),
    }),
  )
  .output(DraftPaymentUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDEventItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/event/{itemId}',
    tags: ['event'],
    description: 'Get a specific event for a given user.',
    successDescription:
      "Used to view events. Events are automatically created and contain information about everything that happens to your bunq account. In the bunq app events are shown in your 'overview'. Examples of when events are created or modified: payment sent, payment received, request for payment received or connect invite received.",
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(EventReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDEvent = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(EventListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDExportAnnualOverview = os
  .route({
    method: 'GET',
    path: '/user/{userID}/export-annual-overview',
    tags: ['export-annual-overview'],
    description: 'List all the annual overviews for a user.',
    successDescription:
      "Used to create new and read existing annual overviews of all the user's monetary accounts. Once created, annual overviews can be downloaded in PDF format via the 'export-annual-overview/{id}/content' endpoint.",
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(ExportAnnualOverviewListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDExportAnnualOverview = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      year: z
        .int()
        .meta({
          description: 'The year for which the overview is.',
          readOnly: false,
          writeOnly: false,
        }),
    }),
  )
  .output(ExportAnnualOverviewCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDExportAnnualOverviewItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/export-annual-overview/{itemId}',
    tags: ['export-annual-overview'],
    description: 'Get an annual overview for a user by its id.',
    successDescription:
      "Used to create new and read existing annual overviews of all the user's monetary accounts. Once created, annual overviews can be downloaded in PDF format via the 'export-annual-overview/{id}/content' endpoint.",
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ExportAnnualOverviewReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDExportAnnualOverviewItemId = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ExportAnnualOverviewDeleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDExportRib = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/export-rib',
    tags: ['export-rib'],
    description: 'List all the RIBs for a monetary account.',
    successDescription: 'Used to create new and read existing RIBs of a monetary account',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(ExportRibListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDExportRib = os
  .route({
    method: 'POST',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/export-rib',
    tags: ['export-rib'],
    description: 'Create a new RIB.',
    successDescription: 'Used to create new and read existing RIBs of a monetary account',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ExportRibCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDExportRibItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/export-rib/{itemId}',
    tags: ['export-rib'],
    description: 'Get a RIB for a monetary account by its id.',
    successDescription: 'Used to create new and read existing RIBs of a monetary account',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ExportRibReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDExportRibItemId = os
  .route({
    method: 'DELETE',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/export-rib/{itemId}',
    tags: ['export-rib'],
    description: 'Used to create new and read existing RIBs of a monetary account',
    successDescription: 'Used to create new and read existing RIBs of a monetary account',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ExportRibDeleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDCardCardIDExportStatementCardItemId = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cardID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ExportStatementCardReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDCardCardIDExportStatementCard = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cardID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(ExportStatementCardListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDCardCardIDExportStatementCardCsv = os
  .route({
    method: 'GET',
    path: '/user/{userID}/card/{cardID}/export-statement-card-csv',
    tags: ['export-statement-card-csv'],
    description: 'Used to serialize ExportStatementCardCsv',
    successDescription: 'Used to serialize ExportStatementCardCsv',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cardID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(ExportStatementCardCsvListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDCardCardIDExportStatementCardCsv = os
  .route({
    method: 'POST',
    path: '/user/{userID}/card/{cardID}/export-statement-card-csv',
    tags: ['export-statement-card-csv'],
    description: 'Used to serialize ExportStatementCardCsv',
    successDescription: 'Used to serialize ExportStatementCardCsv',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cardID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      date_start: z
        .string()
        .meta({
          description: 'The start date for making statements.',
          readOnly: false,
          writeOnly: false,
        }),
      date_end: z
        .string()
        .meta({
          description: 'The end date for making statements.',
          readOnly: false,
          writeOnly: false,
        }),
      regional_format: z
        .string()
        .meta({
          description:
            'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
          readOnly: false,
          writeOnly: false,
        }),
    }),
  )
  .output(ExportStatementCardCsvCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDCardCardIDExportStatementCardCsvItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/card/{cardID}/export-statement-card-csv/{itemId}',
    tags: ['export-statement-card-csv'],
    description: 'Used to serialize ExportStatementCardCsv',
    successDescription: 'Used to serialize ExportStatementCardCsv',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cardID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ExportStatementCardCsvReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDCardCardIDExportStatementCardCsvItemId = os
  .route({
    method: 'DELETE',
    path: '/user/{userID}/card/{cardID}/export-statement-card-csv/{itemId}',
    tags: ['export-statement-card-csv'],
    description: 'Used to serialize ExportStatementCardCsv',
    successDescription: 'Used to serialize ExportStatementCardCsv',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cardID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ExportStatementCardCsvDeleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDCardCardIDExportStatementCardPdf = os
  .route({
    method: 'GET',
    path: '/user/{userID}/card/{cardID}/export-statement-card-pdf',
    tags: ['export-statement-card-pdf'],
    description: 'Used to serialize ExportStatementCardPdf',
    successDescription: 'Used to serialize ExportStatementCardPdf',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cardID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(ExportStatementCardPdfListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDCardCardIDExportStatementCardPdf = os
  .route({
    method: 'POST',
    path: '/user/{userID}/card/{cardID}/export-statement-card-pdf',
    tags: ['export-statement-card-pdf'],
    description: 'Used to serialize ExportStatementCardPdf',
    successDescription: 'Used to serialize ExportStatementCardPdf',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cardID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      date_start: z
        .string()
        .meta({
          description: 'The start date for making statements.',
          readOnly: false,
          writeOnly: false,
        }),
      date_end: z
        .string()
        .meta({
          description: 'The end date for making statements.',
          readOnly: false,
          writeOnly: false,
        }),
    }),
  )
  .output(ExportStatementCardPdfCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDCardCardIDExportStatementCardPdfItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/card/{cardID}/export-statement-card-pdf/{itemId}',
    tags: ['export-statement-card-pdf'],
    description: 'Used to serialize ExportStatementCardPdf',
    successDescription: 'Used to serialize ExportStatementCardPdf',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cardID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ExportStatementCardPdfReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDCardCardIDExportStatementCardPdfItemId = os
  .route({
    method: 'DELETE',
    path: '/user/{userID}/card/{cardID}/export-statement-card-pdf/{itemId}',
    tags: ['export-statement-card-pdf'],
    description: 'Used to serialize ExportStatementCardPdf',
    successDescription: 'Used to serialize ExportStatementCardPdf',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cardID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ExportStatementCardPdfDeleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDFeatureAnnouncementItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/feature-announcement/{itemId}',
    tags: ['feature-announcement'],
    description: 'view for updating the feature display.',
    successDescription: 'view for updating the feature display.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(FeatureAnnouncementReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDCardCardIDGeneratedCvc2 = os
  .route({
    method: 'GET',
    path: '/user/{userID}/card/{cardID}/generated-cvc2',
    tags: ['generated-cvc2'],
    description: 'Get all generated CVC2 codes for a card.',
    successDescription: 'Endpoint for generating and retrieving a new CVC2 code.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cardID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(CardGeneratedCvc2ListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDCardCardIDGeneratedCvc2 = os
  .route({
    method: 'POST',
    path: '/user/{userID}/card/{cardID}/generated-cvc2',
    tags: ['generated-cvc2'],
    description: 'Generate a new CVC2 code for a card.',
    successDescription: 'Endpoint for generating and retrieving a new CVC2 code.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cardID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      type: z
        .string()
        .meta({
          description: 'The type of generated cvc2. Can be STATIC or GENERATED.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(CardGeneratedCvc2CreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDCardCardIDGeneratedCvc2ItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/card/{cardID}/generated-cvc2/{itemId}',
    tags: ['generated-cvc2'],
    description: 'Get the details for a specific generated CVC2 code.',
    successDescription: 'Endpoint for generating and retrieving a new CVC2 code.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cardID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(CardGeneratedCvc2ReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDCardCardIDGeneratedCvc2ItemId = os
  .route({
    method: 'PUT',
    path: '/user/{userID}/card/{cardID}/generated-cvc2/{itemId}',
    tags: ['generated-cvc2'],
    description: 'Endpoint for generating and retrieving a new CVC2 code.',
    successDescription: 'Endpoint for generating and retrieving a new CVC2 code.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cardID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      type: z
        .string()
        .meta({
          description: 'The type of generated cvc2. Can be STATIC or GENERATED.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(CardGeneratedCvc2UpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransaction = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction',
    tags: ['ideal-merchant-transaction'],
    description: 'View for requesting iDEAL transactions and polling their status.',
    successDescription: 'View for requesting iDEAL transactions and polling their status.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(IdealMerchantTransactionListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransaction = os
  .route({
    method: 'POST',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction',
    tags: ['ideal-merchant-transaction'],
    description: 'View for requesting iDEAL transactions and polling their status.',
    successDescription: 'View for requesting iDEAL transactions and polling their status.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      amount_requested: AmountSchema.exactOptional(),
      issuer: z
        .string()
        .meta({ description: 'The BIC of the issuer.', readOnly: false, writeOnly: false })
        .exactOptional(),
      monetary_account_id: z
        .int()
        .meta({
          description: 'The id of the monetary account this ideal merchant transaction links to.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      alias: LabelMonetaryAccountSchema.exactOptional(),
      counterparty_alias: LabelMonetaryAccountSchema.exactOptional(),
      amount_guaranteed: AmountSchema.exactOptional(),
      expiration: z
        .string()
        .meta({
          description: 'When the transaction will expire.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      issuer_name: z
        .string()
        .meta({ description: 'The Name of the issuer.', readOnly: true, writeOnly: false })
        .exactOptional(),
      issuer_authentication_url: z
        .string()
        .meta({ description: 'The URL to visit to ', readOnly: true, writeOnly: false })
        .exactOptional(),
      purchase_identifier: z
        .string()
        .meta({
          description: "The 'purchase ID' of the iDEAL transaction.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      status: z
        .string()
        .meta({ description: 'The status of the transaction.', readOnly: true, writeOnly: false })
        .exactOptional(),
      status_timestamp: z
        .string()
        .meta({
          description: 'When the status was last updated.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      transaction_identifier: z
        .string()
        .meta({
          description: "The 'transaction ID' of the iDEAL transaction.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(IdealMerchantTransactionCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction/{itemId}',
    tags: ['ideal-merchant-transaction'],
    description: 'View for requesting iDEAL transactions and polling their status.',
    successDescription: 'View for requesting iDEAL transactions and polling their status.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(IdealMerchantTransactionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDInsightPreferenceDate = os
  .route({
    method: 'GET',
    path: '/user/{userID}/insight-preference-date',
    tags: ['insight-preference-date'],
    description: 'Used to allow users to set insight/budget preferences.',
    successDescription: 'Used to allow users to set insight/budget preferences.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(InsightPreferenceDateListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDInsights = os
  .route({
    method: 'GET',
    path: '/user/{userID}/insights',
    tags: ['insights'],
    description: 'Used to get insights about transactions between given time range.',
    successDescription: 'Used to get insights about transactions between given time range.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(InsightListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDInsightsSearch = os
  .route({
    method: 'GET',
    path: '/user/{userID}/insights-search',
    tags: ['insights-search'],
    description: 'Used to get events based on time and insight category.',
    successDescription: 'Used to get events based on time and insight category.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(InsightEventListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDInstance =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-auto-allocate/{payment-auto-allocateID}/instance',
      tags: ['instance'],
      description: 'List all the times a users payment was automatically allocated.',
      successDescription: 'List all the times a users payment was automatically allocated.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'payment-auto-allocateID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(PaymentAutoAllocateInstanceListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDInstanceItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-auto-allocate/{payment-auto-allocateID}/instance/{itemId}',
      tags: ['instance'],
      description: 'List all the times a users payment was automatically allocated.',
      successDescription: 'List all the times a users payment was automatically allocated.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'payment-auto-allocateID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(PaymentAutoAllocateInstanceReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDInvoice = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/invoice',
    tags: ['invoice'],
    description: 'Used to view a bunq invoice.',
    successDescription: 'Used to view a bunq invoice.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(InvoiceListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDInvoiceItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/invoice/{itemId}',
    tags: ['invoice'],
    description: 'Used to view a bunq invoice.',
    successDescription: 'Used to view a bunq invoice.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(InvoiceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDInvoice = os
  .route({
    method: 'GET',
    path: '/user/{userID}/invoice',
    tags: ['invoice'],
    description: 'Used to list bunq invoices by user.',
    successDescription: 'Used to list bunq invoices by user.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(InvoiceByUserListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDInvoiceItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/invoice/{itemId}',
    tags: ['invoice'],
    description: 'Used to list bunq invoices by user.',
    successDescription: 'Used to list bunq invoices by user.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(InvoiceByUserReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDInvoiceInvoiceIDInvoiceExportItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/invoice/{invoiceID}/invoice-export/{itemId}',
    tags: ['invoice-export'],
    description: 'Get a PDF export of an invoice.',
    successDescription: 'Get a PDF export of an invoice.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      invoiceID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(InvoiceExportPdfReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDInvoiceInvoiceIDInvoiceExportItemId = os
  .route({
    method: 'PUT',
    path: '/user/{userID}/invoice/{invoiceID}/invoice-export/{itemId}',
    tags: ['invoice-export'],
    description: 'Get a PDF export of an invoice.',
    successDescription: 'Get a PDF export of an invoice.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      invoiceID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(InvoiceExportPdfUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDInvoiceInvoiceIDInvoiceExportItemId = os
  .route({
    method: 'DELETE',
    path: '/user/{userID}/invoice/{invoiceID}/invoice-export/{itemId}',
    tags: ['invoice-export'],
    description: 'Get a PDF export of an invoice.',
    successDescription: 'Get a PDF export of an invoice.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      invoiceID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(InvoiceExportPdfDeleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDInvoiceInvoiceIDInvoiceExport = os
  .route({
    method: 'POST',
    path: '/user/{userID}/invoice/{invoiceID}/invoice-export',
    tags: ['invoice-export'],
    description: 'Get a PDF export of an invoice.',
    successDescription: 'Get a PDF export of an invoice.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      invoiceID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(InvoiceExportPdfCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDCredentialPasswordIpCredentialPasswordIpIDIpItemId = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'credential-password-ipID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(PermittedIpReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDCredentialPasswordIpCredentialPasswordIpIDIpItemId = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'credential-password-ipID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      ip: z.string().meta({ description: 'The IP address.', readOnly: false, writeOnly: false }),
      status: z
        .string()
        .meta({
          description:
            'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(PermittedIpUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDCredentialPasswordIpCredentialPasswordIpIDIp = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'credential-password-ipID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(PermittedIpListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDCredentialPasswordIpCredentialPasswordIpIDIp = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'credential-password-ipID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      ip: z.string().meta({ description: 'The IP address.', readOnly: false, writeOnly: false }),
      status: z
        .string()
        .meta({
          description:
            'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(PermittedIpCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDLegalName = os
  .route({
    method: 'GET',
    path: '/user/{userID}/legal-name',
    tags: ['legal-name'],
    description: 'Endpoint for getting available legal names that can be used by the user.',
    successDescription: 'Endpoint for getting available legal names that can be used by the user.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UserLegalNameListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDLimit = os
  .route({
    method: 'GET',
    path: '/user/{userID}/limit',
    tags: ['limit'],
    description: 'Get all limits for the authenticated user.',
    successDescription: 'Show the limits for the authenticated user.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(CustomerLimitListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{itemId}',
    tags: ['mastercard-action'],
    description: 'MasterCard transaction view.',
    successDescription: 'MasterCard transaction view.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(MasterCardActionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDMastercardAction = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action',
    tags: ['mastercard-action'],
    description: 'MasterCard transaction view.',
    successDescription: 'MasterCard transaction view.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(MasterCardActionListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{itemId}',
    tags: ['monetary-account'],
    description: 'Get a specific MonetaryAccount.',
    successDescription:
      'Used to show the MonetaryAccounts that you can access. Currently the only MonetaryAccount type is MonetaryAccountBank. See also: monetary-account-bank.<br/><br/>Notification filters can be set on a monetary account level to receive callbacks. For more information check the <a href="/api/2/page/callbacks">dedicated callbacks page</a>.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(MonetaryAccountReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccount = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account',
    tags: ['monetary-account'],
    description: 'Get a collection of all your MonetaryAccounts.',
    successDescription:
      'Used to show the MonetaryAccounts that you can access. Currently the only MonetaryAccount type is MonetaryAccountBank. See also: monetary-account-bank.<br/><br/>Notification filters can be set on a monetary account level to receive callbacks. For more information check the <a href="/api/2/page/callbacks">dedicated callbacks page</a>.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(MonetaryAccountListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountBank = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account-bank',
    tags: ['monetary-account-bank'],
    description: 'Gets a listing of all MonetaryAccountBanks of a given user.',
    successDescription:
      'With MonetaryAccountBank you can create a new bank account, retrieve information regarding your existing MonetaryAccountBanks and update specific fields of an existing MonetaryAccountBank. Examples of fields that can be updated are the description, the daily limit and the avatar of the account.<br/><br/>Notification filters can be set on a monetary account level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(MonetaryAccountBankListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountBank = os
  .route({
    method: 'POST',
    path: '/user/{userID}/monetary-account-bank',
    tags: ['monetary-account-bank'],
    description: 'Create new MonetaryAccountBank.',
    successDescription:
      'With MonetaryAccountBank you can create a new bank account, retrieve information regarding your existing MonetaryAccountBanks and update specific fields of an existing MonetaryAccountBank. Examples of fields that can be updated are the description, the daily limit and the avatar of the account.<br/><br/>Notification filters can be set on a monetary account level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      currency: z
        .string()
        .meta({
          description:
            'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description: "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      daily_limit: AmountSchema.exactOptional(),
      avatar_uuid: z
        .string()
        .meta({
          description: 'The UUID of the Avatar of the MonetaryAccountBank.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description:
            'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      sub_status: z
        .string()
        .meta({
          description:
            'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      reason: z
        .string()
        .meta({
          description:
            'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      reason_description: z
        .string()
        .meta({
          description:
            'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      display_name: z
        .string()
        .meta({
          description: 'The legal name of the user / company using this monetary account.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      setting: MonetaryAccountSettingSchema.exactOptional(),
      country_iban: z
        .string()
        .meta({
          description: 'The country of the monetary account IBAN.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      id: z
        .int()
        .meta({
          description: 'The id of the MonetaryAccountBank.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      created: z
        .string()
        .meta({
          description: "The timestamp of the MonetaryAccountBank's creation.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      updated: z
        .string()
        .meta({
          description: "The timestamp of the MonetaryAccountBank's last update.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      avatar: AvatarSchema.exactOptional(),
      overdraft_limit: AmountSchema.exactOptional(),
      balance: AmountSchema.exactOptional(),
      alias: z
        .array(PointerSchema)
        .meta({
          description: 'The Aliases for the MonetaryAccountBank.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      public_uuid: z
        .string()
        .meta({
          description: "The MonetaryAccountBank's public UUID.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      user_id: z
        .int()
        .meta({
          description: 'The id of the User who owns the MonetaryAccountBank.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      monetary_account_profile: MonetaryAccountProfileSchema.exactOptional(),
      all_auto_save_id: z
        .array(BunqIdSchema)
        .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
        .exactOptional(),
    }),
  )
  .output(MonetaryAccountBankCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountBankItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account-bank/{itemId}',
    tags: ['monetary-account-bank'],
    description: 'Get a specific MonetaryAccountBank.',
    successDescription:
      'With MonetaryAccountBank you can create a new bank account, retrieve information regarding your existing MonetaryAccountBanks and update specific fields of an existing MonetaryAccountBank. Examples of fields that can be updated are the description, the daily limit and the avatar of the account.<br/><br/>Notification filters can be set on a monetary account level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(MonetaryAccountBankReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountBankItemId = os
  .route({
    method: 'PUT',
    path: '/user/{userID}/monetary-account-bank/{itemId}',
    tags: ['monetary-account-bank'],
    description: 'Update a specific existing MonetaryAccountBank.',
    successDescription:
      'With MonetaryAccountBank you can create a new bank account, retrieve information regarding your existing MonetaryAccountBanks and update specific fields of an existing MonetaryAccountBank. Examples of fields that can be updated are the description, the daily limit and the avatar of the account.<br/><br/>Notification filters can be set on a monetary account level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      currency: z
        .string()
        .meta({
          description:
            'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description: "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      daily_limit: AmountSchema.exactOptional(),
      avatar_uuid: z
        .string()
        .meta({
          description: 'The UUID of the Avatar of the MonetaryAccountBank.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description:
            'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      sub_status: z
        .string()
        .meta({
          description:
            'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      reason: z
        .string()
        .meta({
          description:
            'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      reason_description: z
        .string()
        .meta({
          description:
            'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      display_name: z
        .string()
        .meta({
          description: 'The legal name of the user / company using this monetary account.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      setting: MonetaryAccountSettingSchema.exactOptional(),
      country_iban: z
        .string()
        .meta({
          description: 'The country of the monetary account IBAN.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      id: z
        .int()
        .meta({
          description: 'The id of the MonetaryAccountBank.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      created: z
        .string()
        .meta({
          description: "The timestamp of the MonetaryAccountBank's creation.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      updated: z
        .string()
        .meta({
          description: "The timestamp of the MonetaryAccountBank's last update.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      avatar: AvatarSchema.exactOptional(),
      overdraft_limit: AmountSchema.exactOptional(),
      balance: AmountSchema.exactOptional(),
      alias: z
        .array(PointerSchema)
        .meta({
          description: 'The Aliases for the MonetaryAccountBank.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      public_uuid: z
        .string()
        .meta({
          description: "The MonetaryAccountBank's public UUID.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      user_id: z
        .int()
        .meta({
          description: 'The id of the User who owns the MonetaryAccountBank.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      monetary_account_profile: MonetaryAccountProfileSchema.exactOptional(),
      all_auto_save_id: z
        .array(BunqIdSchema)
        .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
        .exactOptional(),
    }),
  )
  .output(MonetaryAccountBankUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountCardItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account-card/{itemId}',
    tags: ['monetary-account-card'],
    description: 'Get a specific MonetaryAccountCard.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(MonetaryAccountCardReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountCardItemId = os
  .route({
    method: 'PUT',
    path: '/user/{userID}/monetary-account-card/{itemId}',
    tags: ['monetary-account-card'],
    description: 'Update a specific existing MonetaryAccountCard.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id: z
        .int()
        .meta({
          description: 'The id of the MonetaryAccountCard.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      created: z
        .string()
        .meta({
          description: "The timestamp of the MonetaryAccountCard's creation.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      updated: z
        .string()
        .meta({
          description: "The timestamp of the MonetaryAccountCard's last update.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      currency: z
        .string()
        .meta({
          description:
            'The currency of the MonetaryAccountCard as an ISO 4217 formatted currency code.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description:
            "The description of the MonetaryAccountCard. Defaults to 'prepaid credit card'.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      daily_limit: AmountSchema.exactOptional(),
      overdraft_limit: AmountSchema.exactOptional(),
      balance: AmountSchema.exactOptional(),
      balance_real: AmountSchema.exactOptional(),
      alias: z
        .array(PointerSchema)
        .meta({
          description: 'The Aliases for the MonetaryAccountCard.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      public_uuid: z
        .string()
        .meta({
          description: "The MonetaryAccountCard's public UUID.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description: 'The status of the MonetaryAccountCard.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      sub_status: z
        .string()
        .meta({
          description:
            'The sub-status of the MonetaryAccountCard providing extra information regarding the status.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      user_id: z
        .int()
        .meta({
          description: 'The id of the User who owns the MonetaryAccountCard.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(MonetaryAccountCardUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountCard = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account-card',
    tags: ['monetary-account-card'],
    description: 'Gets a listing of all MonetaryAccountCard of a given user.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(MonetaryAccountCardListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountExternal = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(MonetaryAccountExternalListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountExternal = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      currency: z
        .string()
        .meta({
          description:
            'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      service: z
        .string()
        .meta({
          description: 'The external service the Monetary Account is connected with.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description:
            "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      daily_limit: AmountSchema.exactOptional(),
      avatar_uuid: z
        .string()
        .meta({
          description: 'The UUID of the Avatar of the MonetaryAccountExternal.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description:
            'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      sub_status: z
        .string()
        .meta({
          description:
            'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      reason: z
        .string()
        .meta({
          description:
            'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      reason_description: z
        .string()
        .meta({
          description:
            'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      display_name: z
        .string()
        .meta({
          description: 'The legal name of the user / company using this monetary account.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      setting: MonetaryAccountSettingSchema.exactOptional(),
      id: z
        .int()
        .meta({
          description: 'The id of the MonetaryAccountExternal.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      created: z
        .string()
        .meta({
          description: "The timestamp of the MonetaryAccountExternal's creation.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      updated: z
        .string()
        .meta({
          description: "The timestamp of the MonetaryAccountExternal's last update.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      avatar: AvatarSchema.exactOptional(),
      overdraft_limit: AmountSchema.exactOptional(),
      balance: AmountSchema.exactOptional(),
      alias: z
        .array(PointerSchema)
        .meta({
          description: 'The Aliases for the MonetaryAccountExternal.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      public_uuid: z
        .string()
        .meta({
          description: "The MonetaryAccountExternal's public UUID.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      user_id: z
        .int()
        .meta({
          description: 'The id of the User who owns the MonetaryAccountExternal.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      monetary_account_profile: MonetaryAccountProfileSchema.exactOptional(),
      all_auto_save_id: z
        .array(BunqIdSchema)
        .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
        .exactOptional(),
      open_banking_account: OpenBankingAccountSchema.exactOptional(),
    }),
  )
  .output(MonetaryAccountExternalCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountExternalItemId = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(MonetaryAccountExternalReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountExternalItemId = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      currency: z
        .string()
        .meta({
          description:
            'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      service: z
        .string()
        .meta({
          description: 'The external service the Monetary Account is connected with.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description:
            "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      daily_limit: AmountSchema.exactOptional(),
      avatar_uuid: z
        .string()
        .meta({
          description: 'The UUID of the Avatar of the MonetaryAccountExternal.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description:
            'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      sub_status: z
        .string()
        .meta({
          description:
            'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      reason: z
        .string()
        .meta({
          description:
            'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      reason_description: z
        .string()
        .meta({
          description:
            'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      display_name: z
        .string()
        .meta({
          description: 'The legal name of the user / company using this monetary account.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      setting: MonetaryAccountSettingSchema.exactOptional(),
      id: z
        .int()
        .meta({
          description: 'The id of the MonetaryAccountExternal.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      created: z
        .string()
        .meta({
          description: "The timestamp of the MonetaryAccountExternal's creation.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      updated: z
        .string()
        .meta({
          description: "The timestamp of the MonetaryAccountExternal's last update.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      avatar: AvatarSchema.exactOptional(),
      overdraft_limit: AmountSchema.exactOptional(),
      balance: AmountSchema.exactOptional(),
      alias: z
        .array(PointerSchema)
        .meta({
          description: 'The Aliases for the MonetaryAccountExternal.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      public_uuid: z
        .string()
        .meta({
          description: "The MonetaryAccountExternal's public UUID.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      user_id: z
        .int()
        .meta({
          description: 'The id of the User who owns the MonetaryAccountExternal.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      monetary_account_profile: MonetaryAccountProfileSchema.exactOptional(),
      all_auto_save_id: z
        .array(BunqIdSchema)
        .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
        .exactOptional(),
      open_banking_account: OpenBankingAccountSchema.exactOptional(),
    }),
  )
  .output(MonetaryAccountExternalUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountExternalSavings = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(MonetaryAccountExternalSavingsListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountExternalSavings = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      currency: z
        .string()
        .meta({
          description:
            'The currency of the MonetaryAccountExternalSavings as an ISO 4217 formatted currency code.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      service: z
        .string()
        .meta({
          description: 'The service the MonetaryAccountExternalSavings is connected with.',
          readOnly: false,
          writeOnly: true,
        }),
      description: z
        .string()
        .meta({
          description:
            "The description of the MonetaryAccountExternalSavings. Defaults to 'bunq account'.",
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      daily_limit: AmountSchema.exactOptional(),
      avatar_uuid: z
        .string()
        .meta({
          description: 'The UUID of the Avatar of the MonetaryAccountExternalSavings.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description:
            'The status of the MonetaryAccountExternalSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      sub_status: z
        .string()
        .meta({
          description:
            'The sub-status of the MonetaryAccountExternalSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      reason: z
        .string()
        .meta({
          description:
            'The reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings, can only be OTHER.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      reason_description: z
        .string()
        .meta({
          description:
            'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings. Can be any user provided message.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      display_name: z
        .string()
        .meta({
          description: 'The legal name of the user / company using this monetary account.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      setting: MonetaryAccountSettingSchema.exactOptional(),
      savings_goal: AmountSchema.exactOptional(),
      id: z
        .int()
        .meta({
          description: 'The id of the MonetaryAccountExternalSavings.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      created: z
        .string()
        .meta({
          description: "The timestamp of the MonetaryAccountExternalSavings's creation.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      updated: z
        .string()
        .meta({
          description: "The timestamp of the MonetaryAccountExternalSavings's last update.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      avatar: AvatarSchema.exactOptional(),
      balance: AmountSchema.exactOptional(),
      alias: z
        .array(PointerSchema)
        .meta({
          description: 'The Aliases for the MonetaryAccountExternalSavings.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      public_uuid: z
        .string()
        .meta({
          description: "The MonetaryAccountExternalSavings's public UUID.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      user_id: z
        .int()
        .meta({
          description: 'The id of the User who owns the MonetaryAccountExternalSavings.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      monetary_account_profile: MonetaryAccountProfileSchema.exactOptional(),
      all_auto_save_id: z
        .array(BunqIdSchema)
        .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
        .exactOptional(),
      savings_goal_progress: z
        .int()
        .meta({
          description:
            'The progress in percentages for the Savings Goal set for this MonetaryAccountExternalSavings.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      number_of_payment_remaining: z
        .string()
        .meta({
          description: 'The number of payments that can be made from this savings account',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(MonetaryAccountExternalSavingsCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountExternalSavingsItemId = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(MonetaryAccountExternalSavingsReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountExternalSavingsItemId = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      currency: z
        .string()
        .meta({
          description:
            'The currency of the MonetaryAccountExternalSavings as an ISO 4217 formatted currency code.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      service: z
        .string()
        .meta({
          description: 'The service the MonetaryAccountExternalSavings is connected with.',
          readOnly: false,
          writeOnly: true,
        }),
      description: z
        .string()
        .meta({
          description:
            "The description of the MonetaryAccountExternalSavings. Defaults to 'bunq account'.",
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      daily_limit: AmountSchema.exactOptional(),
      avatar_uuid: z
        .string()
        .meta({
          description: 'The UUID of the Avatar of the MonetaryAccountExternalSavings.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description:
            'The status of the MonetaryAccountExternalSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      sub_status: z
        .string()
        .meta({
          description:
            'The sub-status of the MonetaryAccountExternalSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      reason: z
        .string()
        .meta({
          description:
            'The reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings, can only be OTHER.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      reason_description: z
        .string()
        .meta({
          description:
            'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings. Can be any user provided message.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      display_name: z
        .string()
        .meta({
          description: 'The legal name of the user / company using this monetary account.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      setting: MonetaryAccountSettingSchema.exactOptional(),
      savings_goal: AmountSchema.exactOptional(),
      id: z
        .int()
        .meta({
          description: 'The id of the MonetaryAccountExternalSavings.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      created: z
        .string()
        .meta({
          description: "The timestamp of the MonetaryAccountExternalSavings's creation.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      updated: z
        .string()
        .meta({
          description: "The timestamp of the MonetaryAccountExternalSavings's last update.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      avatar: AvatarSchema.exactOptional(),
      balance: AmountSchema.exactOptional(),
      alias: z
        .array(PointerSchema)
        .meta({
          description: 'The Aliases for the MonetaryAccountExternalSavings.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      public_uuid: z
        .string()
        .meta({
          description: "The MonetaryAccountExternalSavings's public UUID.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      user_id: z
        .int()
        .meta({
          description: 'The id of the User who owns the MonetaryAccountExternalSavings.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      monetary_account_profile: MonetaryAccountProfileSchema.exactOptional(),
      all_auto_save_id: z
        .array(BunqIdSchema)
        .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
        .exactOptional(),
      savings_goal_progress: z
        .int()
        .meta({
          description:
            'The progress in percentages for the Savings Goal set for this MonetaryAccountExternalSavings.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      number_of_payment_remaining: z
        .string()
        .meta({
          description: 'The number of payments that can be made from this savings account',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(MonetaryAccountExternalSavingsUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountJoint = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account-joint',
    tags: ['monetary-account-joint'],
    description: 'The endpoint for joint monetary accounts.',
    successDescription: 'The endpoint for joint monetary accounts.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(MonetaryAccountJointListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountJoint = os
  .route({
    method: 'POST',
    path: '/user/{userID}/monetary-account-joint',
    tags: ['monetary-account-joint'],
    description: 'The endpoint for joint monetary accounts.',
    successDescription: 'The endpoint for joint monetary accounts.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      currency: z
        .string()
        .meta({
          description:
            'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description: "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      daily_limit: AmountSchema.exactOptional(),
      overdraft_limit: AmountSchema.exactOptional(),
      alias: z
        .array(PointerSchema)
        .meta({
          description: 'The Aliases for the MonetaryAccountJoint.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      avatar_uuid: z
        .string()
        .meta({
          description: 'The UUID of the Avatar of the MonetaryAccountJoint.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description:
            'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      sub_status: z
        .string()
        .meta({
          description:
            'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      reason: z
        .string()
        .meta({
          description:
            'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      reason_description: z
        .string()
        .meta({
          description:
            'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      all_co_owner: z
        .array(CoOwnerSchema)
        .meta({
          description: 'The users the account will be joint with.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      setting: MonetaryAccountSettingSchema.exactOptional(),
      id: z
        .int()
        .meta({
          description: 'The id of the MonetaryAccountJoint.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      created: z
        .string()
        .meta({
          description: "The timestamp of the MonetaryAccountJoint's creation.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      updated: z
        .string()
        .meta({
          description: "The timestamp of the MonetaryAccountJoint's last update.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      avatar: AvatarSchema.exactOptional(),
      balance: AmountSchema.exactOptional(),
      public_uuid: z
        .string()
        .meta({
          description: "The MonetaryAccountJoint's public UUID.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      user_id: z
        .int()
        .meta({
          description: 'The id of the User who owns the MonetaryAccountJoint.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      monetary_account_profile: MonetaryAccountProfileSchema.exactOptional(),
      all_auto_save_id: z
        .array(BunqIdSchema)
        .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
        .exactOptional(),
    }),
  )
  .output(MonetaryAccountJointCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountJointItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account-joint/{itemId}',
    tags: ['monetary-account-joint'],
    description: 'The endpoint for joint monetary accounts.',
    successDescription: 'The endpoint for joint monetary accounts.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(MonetaryAccountJointReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountJointItemId = os
  .route({
    method: 'PUT',
    path: '/user/{userID}/monetary-account-joint/{itemId}',
    tags: ['monetary-account-joint'],
    description: 'The endpoint for joint monetary accounts.',
    successDescription: 'The endpoint for joint monetary accounts.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      currency: z
        .string()
        .meta({
          description:
            'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description: "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      daily_limit: AmountSchema.exactOptional(),
      overdraft_limit: AmountSchema.exactOptional(),
      alias: z
        .array(PointerSchema)
        .meta({
          description: 'The Aliases for the MonetaryAccountJoint.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      avatar_uuid: z
        .string()
        .meta({
          description: 'The UUID of the Avatar of the MonetaryAccountJoint.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description:
            'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      sub_status: z
        .string()
        .meta({
          description:
            'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      reason: z
        .string()
        .meta({
          description:
            'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      reason_description: z
        .string()
        .meta({
          description:
            'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      all_co_owner: z
        .array(CoOwnerSchema)
        .meta({
          description: 'The users the account will be joint with.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      setting: MonetaryAccountSettingSchema.exactOptional(),
      id: z
        .int()
        .meta({
          description: 'The id of the MonetaryAccountJoint.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      created: z
        .string()
        .meta({
          description: "The timestamp of the MonetaryAccountJoint's creation.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      updated: z
        .string()
        .meta({
          description: "The timestamp of the MonetaryAccountJoint's last update.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      avatar: AvatarSchema.exactOptional(),
      balance: AmountSchema.exactOptional(),
      public_uuid: z
        .string()
        .meta({
          description: "The MonetaryAccountJoint's public UUID.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      user_id: z
        .int()
        .meta({
          description: 'The id of the User who owns the MonetaryAccountJoint.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      monetary_account_profile: MonetaryAccountProfileSchema.exactOptional(),
      all_auto_save_id: z
        .array(BunqIdSchema)
        .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
        .exactOptional(),
    }),
  )
  .output(MonetaryAccountJointUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountSavings = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account-savings',
    tags: ['monetary-account-savings'],
    description: 'Gets a listing of all MonetaryAccountSavingss of a given user.',
    successDescription: 'With MonetaryAccountSavings you can create a new savings account.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(MonetaryAccountSavingsListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountSavings = os
  .route({
    method: 'POST',
    path: '/user/{userID}/monetary-account-savings',
    tags: ['monetary-account-savings'],
    description: 'Create new MonetaryAccountSavings.',
    successDescription: 'With MonetaryAccountSavings you can create a new savings account.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      currency: z
        .string()
        .meta({
          description:
            'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description: "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      daily_limit: AmountSchema.exactOptional(),
      avatar_uuid: z
        .string()
        .meta({
          description: 'The UUID of the Avatar of the MonetaryAccountSavings.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description:
            'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      sub_status: z
        .string()
        .meta({
          description:
            'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      reason: z
        .string()
        .meta({
          description:
            'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      reason_description: z
        .string()
        .meta({
          description:
            'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      all_co_owner: z
        .array(CoOwnerSchema)
        .meta({
          description: 'The users the account will be joint with.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      setting: MonetaryAccountSettingSchema.exactOptional(),
      savings_goal: AmountSchema.exactOptional(),
      id: z
        .int()
        .meta({
          description: 'The id of the MonetaryAccountSavings.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      created: z
        .string()
        .meta({
          description: "The timestamp of the MonetaryAccountSavings's creation.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      updated: z
        .string()
        .meta({
          description: "The timestamp of the MonetaryAccountSavings's last update.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      avatar: AvatarSchema.exactOptional(),
      balance: AmountSchema.exactOptional(),
      alias: z
        .array(PointerSchema)
        .meta({
          description: 'The Aliases for the MonetaryAccountSavings.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      public_uuid: z
        .string()
        .meta({
          description: "The MonetaryAccountSavings's public UUID.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      user_id: z
        .int()
        .meta({
          description: 'The id of the User who owns the MonetaryAccountSavings.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      monetary_account_profile: MonetaryAccountProfileSchema.exactOptional(),
      savings_goal_progress: z
        .int()
        .meta({
          description:
            'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      number_of_payment_remaining: z
        .string()
        .meta({
          description: 'The number of payments that can be made from this savings account',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      all_auto_save_id: z
        .array(BunqIdSchema)
        .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
        .exactOptional(),
    }),
  )
  .output(MonetaryAccountSavingsCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountSavingsItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account-savings/{itemId}',
    tags: ['monetary-account-savings'],
    description: 'Get a specific MonetaryAccountSavings.',
    successDescription: 'With MonetaryAccountSavings you can create a new savings account.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(MonetaryAccountSavingsReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountSavingsItemId = os
  .route({
    method: 'PUT',
    path: '/user/{userID}/monetary-account-savings/{itemId}',
    tags: ['monetary-account-savings'],
    description: 'Update a specific existing MonetaryAccountSavings.',
    successDescription: 'With MonetaryAccountSavings you can create a new savings account.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      currency: z
        .string()
        .meta({
          description:
            'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description: "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      daily_limit: AmountSchema.exactOptional(),
      avatar_uuid: z
        .string()
        .meta({
          description: 'The UUID of the Avatar of the MonetaryAccountSavings.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description:
            'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      sub_status: z
        .string()
        .meta({
          description:
            'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      reason: z
        .string()
        .meta({
          description:
            'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      reason_description: z
        .string()
        .meta({
          description:
            'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      all_co_owner: z
        .array(CoOwnerSchema)
        .meta({
          description: 'The users the account will be joint with.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      setting: MonetaryAccountSettingSchema.exactOptional(),
      savings_goal: AmountSchema.exactOptional(),
      id: z
        .int()
        .meta({
          description: 'The id of the MonetaryAccountSavings.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      created: z
        .string()
        .meta({
          description: "The timestamp of the MonetaryAccountSavings's creation.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      updated: z
        .string()
        .meta({
          description: "The timestamp of the MonetaryAccountSavings's last update.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      avatar: AvatarSchema.exactOptional(),
      balance: AmountSchema.exactOptional(),
      alias: z
        .array(PointerSchema)
        .meta({
          description: 'The Aliases for the MonetaryAccountSavings.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      public_uuid: z
        .string()
        .meta({
          description: "The MonetaryAccountSavings's public UUID.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      user_id: z
        .int()
        .meta({
          description: 'The id of the User who owns the MonetaryAccountSavings.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      monetary_account_profile: MonetaryAccountProfileSchema.exactOptional(),
      savings_goal_progress: z
        .int()
        .meta({
          description:
            'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      number_of_payment_remaining: z
        .string()
        .meta({
          description: 'The number of payments that can be made from this savings account',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      all_auto_save_id: z
        .array(BunqIdSchema)
        .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
        .exactOptional(),
    }),
  )
  .output(MonetaryAccountSavingsUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteAttachment =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/adyen-card-transaction/{adyen-card-transactionID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'adyen-card-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteAttachmentAdyenCardTransactionListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteAttachment =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/adyen-card-transaction/{adyen-card-transactionID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'adyen-card-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentAdyenCardTransactionCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteAttachmentItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/adyen-card-transaction/{adyen-card-transactionID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'adyen-card-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentAdyenCardTransactionReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteAttachmentItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/adyen-card-transaction/{adyen-card-transactionID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'adyen-card-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentAdyenCardTransactionUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteAttachmentItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/adyen-card-transaction/{adyen-card-transactionID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'adyen-card-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentAdyenCardTransactionDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachment =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/switch-service-payment/{switch-service-paymentID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'switch-service-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachment =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/switch-service-payment/{switch-service-paymentID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'switch-service-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/switch-service-payment/{switch-service-paymentID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'switch-service-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/switch-service-payment/{switch-service-paymentID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'switch-service-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/switch-service-payment/{switch-service-paymentID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'switch-service-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachment =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-fundraiser-result/{bunqme-fundraiser-resultID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'bunqme-fundraiser-resultID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteAttachmentBunqMeFundraiserResultListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachment =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-fundraiser-result/{bunqme-fundraiser-resultID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'bunqme-fundraiser-resultID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentBunqMeFundraiserResultCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-fundraiser-result/{bunqme-fundraiser-resultID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'bunqme-fundraiser-resultID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentBunqMeFundraiserResultReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-fundraiser-result/{bunqme-fundraiser-resultID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'bunqme-fundraiser-resultID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentBunqMeFundraiserResultUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-fundraiser-result/{bunqme-fundraiser-resultID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'bunqme-fundraiser-resultID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentBunqMeFundraiserResultDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachment =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{draft-paymentID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'draft-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteAttachmentDraftPaymentListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachment =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{draft-paymentID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'draft-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentDraftPaymentCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{draft-paymentID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'draft-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentDraftPaymentReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{draft-paymentID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'draft-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentDraftPaymentUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{draft-paymentID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'draft-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentDraftPaymentDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachment =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction/{ideal-merchant-transactionID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'ideal-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteAttachmentIdealMerchantTransactionListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachment =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction/{ideal-merchant-transactionID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'ideal-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentIdealMerchantTransactionCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction/{ideal-merchant-transactionID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'ideal-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentIdealMerchantTransactionReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction/{ideal-merchant-transactionID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'ideal-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentIdealMerchantTransactionUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction/{ideal-merchant-transactionID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'ideal-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentIdealMerchantTransactionDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachment =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'mastercard-actionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteAttachmentMasterCardActionListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachment =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'mastercard-actionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          }),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentMasterCardActionCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'mastercard-actionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentMasterCardActionReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'mastercard-actionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          }),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentMasterCardActionUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'mastercard-actionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentMasterCardActionDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteAttachment =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/open-banking-merchant-transaction/{open-banking-merchant-transactionID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'open-banking-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteAttachmentOpenBankingMerchantTransactionListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteAttachment =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/open-banking-merchant-transaction/{open-banking-merchant-transactionID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'open-banking-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentOpenBankingMerchantTransactionCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteAttachmentItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/open-banking-merchant-transaction/{open-banking-merchant-transactionID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'open-banking-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentOpenBankingMerchantTransactionReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteAttachmentItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/open-banking-merchant-transaction/{open-banking-merchant-transactionID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'open-banking-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentOpenBankingMerchantTransactionUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteAttachmentItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/open-banking-merchant-transaction/{open-banking-merchant-transactionID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'open-banking-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentOpenBankingMerchantTransactionDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachment =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{payment-batchID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'payment-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteAttachmentPaymentBatchListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachment =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{payment-batchID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'payment-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentPaymentBatchCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{payment-batchID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'payment-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentPaymentBatchReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{payment-batchID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'payment-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentPaymentBatchUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{payment-batchID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'payment-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentPaymentBatchDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteAttachment =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-delayed/{payment-delayedID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'payment-delayedID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteAttachmentPaymentDelayedListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteAttachment =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-delayed/{payment-delayedID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'payment-delayedID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentPaymentDelayedCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteAttachmentItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-delayed/{payment-delayedID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'payment-delayedID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentPaymentDelayedReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteAttachmentItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-delayed/{payment-delayedID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'payment-delayedID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentPaymentDelayedUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteAttachmentItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-delayed/{payment-delayedID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'payment-delayedID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentPaymentDelayedDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachment = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{paymentID}/note-attachment',
    tags: ['note-attachment'],
    description: 'Manage the notes for a given user.',
    successDescription: 'Used to manage attachment notes.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      paymentID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(NoteAttachmentPaymentListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachment = os
  .route({
    method: 'POST',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{paymentID}/note-attachment',
    tags: ['note-attachment'],
    description: 'Used to manage attachment notes.',
    successDescription: 'Used to manage attachment notes.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      paymentID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      description: z
        .string()
        .meta({
          description: 'Optional description of the attachment.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      attachment_id: z
        .int()
        .meta({
          description: 'The reference to the uploaded file to attach to this note.',
          readOnly: false,
          writeOnly: true,
        }),
    }),
  )
  .output(NoteAttachmentPaymentCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{paymentID}/note-attachment/{itemId}',
    tags: ['note-attachment'],
    description: 'Used to manage attachment notes.',
    successDescription: 'Used to manage attachment notes.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      paymentID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(NoteAttachmentPaymentReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemId = os
  .route({
    method: 'PUT',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{paymentID}/note-attachment/{itemId}',
    tags: ['note-attachment'],
    description: 'Used to manage attachment notes.',
    successDescription: 'Used to manage attachment notes.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      paymentID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      description: z
        .string()
        .meta({
          description: 'Optional description of the attachment.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      attachment_id: z
        .int()
        .meta({
          description: 'The reference to the uploaded file to attach to this note.',
          readOnly: false,
          writeOnly: true,
        }),
    }),
  )
  .output(NoteAttachmentPaymentUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{paymentID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        paymentID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentPaymentDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachment =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{request-inquiry-batchID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-inquiry-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteAttachmentRequestInquiryBatchListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachment =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{request-inquiry-batchID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-inquiry-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentRequestInquiryBatchCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{request-inquiry-batchID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-inquiry-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentRequestInquiryBatchReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{request-inquiry-batchID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-inquiry-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentRequestInquiryBatchUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{request-inquiry-batchID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-inquiry-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentRequestInquiryBatchDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachment =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{request-inquiryID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-inquiryID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteAttachmentRequestInquiryListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachment =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{request-inquiryID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-inquiryID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentRequestInquiryCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{request-inquiryID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-inquiryID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentRequestInquiryReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{request-inquiryID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-inquiryID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentRequestInquiryUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{request-inquiryID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-inquiryID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentRequestInquiryDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachment =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{request-responseID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-responseID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteAttachmentRequestResponseListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachment =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{request-responseID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-responseID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentRequestResponseCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{request-responseID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-responseID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentRequestResponseReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{request-responseID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-responseID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentRequestResponseUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{request-responseID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-responseID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentRequestResponseDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachment =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{schedule-instanceID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        scheduleID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-instanceID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteAttachmentScheduleInstanceListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachment =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{schedule-instanceID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        scheduleID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-instanceID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentScheduleInstanceCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{schedule-instanceID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        scheduleID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-instanceID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentScheduleInstanceReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{schedule-instanceID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        scheduleID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-instanceID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentScheduleInstanceUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{schedule-instanceID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        scheduleID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-instanceID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentScheduleInstanceDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachment =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{schedule-payment-batchID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-payment-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteAttachmentSchedulePaymentBatchListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachment =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{schedule-payment-batchID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-payment-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentSchedulePaymentBatchCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{schedule-payment-batchID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-payment-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentSchedulePaymentBatchReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{schedule-payment-batchID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-payment-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentSchedulePaymentBatchUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{schedule-payment-batchID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-payment-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentSchedulePaymentBatchDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachment =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{schedule-paymentID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteAttachmentSchedulePaymentListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachment =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{schedule-paymentID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentSchedulePaymentCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{schedule-paymentID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentSchedulePaymentReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{schedule-paymentID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentSchedulePaymentUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{schedule-paymentID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentSchedulePaymentDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteAttachment =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry-batch/{schedule-request-inquiry-batchID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a scheduled request.',
      successDescription: 'Used to manage attachment notes for a scheduled request.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-request-inquiry-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteAttachmentScheduleRequestBatchListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteAttachment =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry-batch/{schedule-request-inquiry-batchID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes for a scheduled request.',
      successDescription: 'Used to manage attachment notes for a scheduled request.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-request-inquiry-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentScheduleRequestBatchCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteAttachmentItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry-batch/{schedule-request-inquiry-batchID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes for a scheduled request.',
      successDescription: 'Used to manage attachment notes for a scheduled request.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-request-inquiry-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentScheduleRequestBatchReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteAttachmentItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry-batch/{schedule-request-inquiry-batchID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes for a scheduled request.',
      successDescription: 'Used to manage attachment notes for a scheduled request.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-request-inquiry-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentScheduleRequestBatchUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteAttachmentItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry-batch/{schedule-request-inquiry-batchID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes for a scheduled request.',
      successDescription: 'Used to manage attachment notes for a scheduled request.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-request-inquiry-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentScheduleRequestBatchDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteAttachment =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry/{schedule-request-inquiryID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a scheduled request.',
      successDescription: 'Used to manage attachment notes for a scheduled request.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-request-inquiryID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteAttachmentScheduleRequestListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteAttachment =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry/{schedule-request-inquiryID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes for a scheduled request.',
      successDescription: 'Used to manage attachment notes for a scheduled request.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-request-inquiryID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentScheduleRequestCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteAttachmentItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry/{schedule-request-inquiryID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes for a scheduled request.',
      successDescription: 'Used to manage attachment notes for a scheduled request.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-request-inquiryID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentScheduleRequestReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteAttachmentItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry/{schedule-request-inquiryID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes for a scheduled request.',
      successDescription: 'Used to manage attachment notes for a scheduled request.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-request-inquiryID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentScheduleRequestUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteAttachmentItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry/{schedule-request-inquiryID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes for a scheduled request.',
      successDescription: 'Used to manage attachment notes for a scheduled request.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-request-inquiryID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentScheduleRequestDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachment =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction/{sofort-merchant-transactionID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'sofort-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteAttachmentSofortMerchantTransactionListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachment =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction/{sofort-merchant-transactionID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'sofort-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentSofortMerchantTransactionCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction/{sofort-merchant-transactionID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'sofort-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentSofortMerchantTransactionReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction/{sofort-merchant-transactionID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'sofort-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentSofortMerchantTransactionUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction/{sofort-merchant-transactionID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'sofort-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentSofortMerchantTransactionDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachment =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/whitelist/{whitelistID}/whitelist-result/{whitelist-resultID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        whitelistID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'whitelist-resultID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteAttachmentWhitelistResultListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachment =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/whitelist/{whitelistID}/whitelist-result/{whitelist-resultID}/note-attachment',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        whitelistID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'whitelist-resultID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentWhitelistResultCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/whitelist/{whitelistID}/whitelist-result/{whitelist-resultID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        whitelistID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'whitelist-resultID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentWhitelistResultReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/whitelist/{whitelistID}/whitelist-result/{whitelist-resultID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        whitelistID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'whitelist-resultID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z
          .string()
          .meta({
            description: 'Optional description of the attachment.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        attachment_id: z
          .int()
          .meta({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
      }),
    )
    .output(NoteAttachmentWhitelistResultUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/whitelist/{whitelistID}/whitelist-result/{whitelist-resultID}/note-attachment/{itemId}',
      tags: ['note-attachment'],
      description: 'Used to manage attachment notes.',
      successDescription: 'Used to manage attachment notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        whitelistID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'whitelist-resultID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteAttachmentWhitelistResultDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteText =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/adyen-card-transaction/{adyen-card-transactionID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'adyen-card-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteTextAdyenCardTransactionListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteText =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/adyen-card-transaction/{adyen-card-transactionID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'adyen-card-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextAdyenCardTransactionCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteTextItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/adyen-card-transaction/{adyen-card-transactionID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'adyen-card-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextAdyenCardTransactionReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteTextItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/adyen-card-transaction/{adyen-card-transactionID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'adyen-card-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextAdyenCardTransactionUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteTextItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/adyen-card-transaction/{adyen-card-transactionID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'adyen-card-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextAdyenCardTransactionDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteText =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/switch-service-payment/{switch-service-paymentID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'switch-service-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteText =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/switch-service-payment/{switch-service-paymentID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'switch-service-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/switch-service-payment/{switch-service-paymentID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'switch-service-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/switch-service-payment/{switch-service-paymentID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'switch-service-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/switch-service-payment/{switch-service-paymentID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'switch-service-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteText =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-fundraiser-result/{bunqme-fundraiser-resultID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'bunqme-fundraiser-resultID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteTextBunqMeFundraiserResultListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteText =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-fundraiser-result/{bunqme-fundraiser-resultID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'bunqme-fundraiser-resultID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextBunqMeFundraiserResultCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-fundraiser-result/{bunqme-fundraiser-resultID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'bunqme-fundraiser-resultID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextBunqMeFundraiserResultReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-fundraiser-result/{bunqme-fundraiser-resultID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'bunqme-fundraiser-resultID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextBunqMeFundraiserResultUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/bunqme-fundraiser-result/{bunqme-fundraiser-resultID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'bunqme-fundraiser-resultID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextBunqMeFundraiserResultDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteText = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{draft-paymentID}/note-text',
    tags: ['note-text'],
    description: 'Manage the notes for a given user.',
    successDescription: 'Used to manage text notes.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'draft-paymentID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(NoteTextDraftPaymentListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteText = os
  .route({
    method: 'POST',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{draft-paymentID}/note-text',
    tags: ['note-text'],
    description: 'Used to manage text notes.',
    successDescription: 'Used to manage text notes.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'draft-paymentID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      content: z
        .string()
        .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
        .exactOptional(),
    }),
  )
  .output(NoteTextDraftPaymentCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{draft-paymentID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'draft-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextDraftPaymentReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{draft-paymentID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'draft-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextDraftPaymentUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/draft-payment/{draft-paymentID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'draft-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextDraftPaymentDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteText =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction/{ideal-merchant-transactionID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'ideal-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteTextIdealMerchantTransactionListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteText =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction/{ideal-merchant-transactionID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'ideal-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextIdealMerchantTransactionCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction/{ideal-merchant-transactionID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'ideal-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextIdealMerchantTransactionReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction/{ideal-merchant-transactionID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'ideal-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextIdealMerchantTransactionUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/ideal-merchant-transaction/{ideal-merchant-transactionID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'ideal-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextIdealMerchantTransactionDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteText =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'mastercard-actionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteTextMasterCardActionListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteText =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'mastercard-actionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextMasterCardActionCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'mastercard-actionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextMasterCardActionReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'mastercard-actionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextMasterCardActionUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'mastercard-actionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextMasterCardActionDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteText =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/open-banking-merchant-transaction/{open-banking-merchant-transactionID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'open-banking-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteTextOpenBankingMerchantTransactionListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteText =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/open-banking-merchant-transaction/{open-banking-merchant-transactionID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'open-banking-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextOpenBankingMerchantTransactionCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteTextItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/open-banking-merchant-transaction/{open-banking-merchant-transactionID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'open-banking-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextOpenBankingMerchantTransactionReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteTextItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/open-banking-merchant-transaction/{open-banking-merchant-transactionID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'open-banking-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextOpenBankingMerchantTransactionUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteTextItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/open-banking-merchant-transaction/{open-banking-merchant-transactionID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'open-banking-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextOpenBankingMerchantTransactionDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteText = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{payment-batchID}/note-text',
    tags: ['note-text'],
    description: 'Manage the notes for a given user.',
    successDescription: 'Used to manage text notes.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'payment-batchID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(NoteTextPaymentBatchListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteText = os
  .route({
    method: 'POST',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{payment-batchID}/note-text',
    tags: ['note-text'],
    description: 'Used to manage text notes.',
    successDescription: 'Used to manage text notes.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'payment-batchID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      content: z
        .string()
        .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
        .exactOptional(),
    }),
  )
  .output(NoteTextPaymentBatchCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{payment-batchID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'payment-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextPaymentBatchReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{payment-batchID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'payment-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextPaymentBatchUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{payment-batchID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'payment-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextPaymentBatchDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteText =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-delayed/{payment-delayedID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'payment-delayedID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteTextPaymentDelayedListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteText =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-delayed/{payment-delayedID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'payment-delayedID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextPaymentDelayedCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteTextItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-delayed/{payment-delayedID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'payment-delayedID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextPaymentDelayedReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteTextItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-delayed/{payment-delayedID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'payment-delayedID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextPaymentDelayedUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteTextItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-delayed/{payment-delayedID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'payment-delayedID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextPaymentDelayedDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteText = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{paymentID}/note-text',
    tags: ['note-text'],
    description: 'Manage the notes for a given user.',
    successDescription: 'Used to manage text notes.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      paymentID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(NoteTextPaymentListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteText = os
  .route({
    method: 'POST',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{paymentID}/note-text',
    tags: ['note-text'],
    description: 'Used to manage text notes.',
    successDescription: 'Used to manage text notes.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      paymentID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      content: z
        .string()
        .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
        .exactOptional(),
    }),
  )
  .output(NoteTextPaymentCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{paymentID}/note-text/{itemId}',
    tags: ['note-text'],
    description: 'Used to manage text notes.',
    successDescription: 'Used to manage text notes.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      paymentID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(NoteTextPaymentReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemId = os
  .route({
    method: 'PUT',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{paymentID}/note-text/{itemId}',
    tags: ['note-text'],
    description: 'Used to manage text notes.',
    successDescription: 'Used to manage text notes.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      paymentID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      content: z
        .string()
        .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
        .exactOptional(),
    }),
  )
  .output(NoteTextPaymentUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemId = os
  .route({
    method: 'DELETE',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{paymentID}/note-text/{itemId}',
    tags: ['note-text'],
    description: 'Used to manage text notes.',
    successDescription: 'Used to manage text notes.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      paymentID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(NoteTextPaymentDeleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteText =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{request-inquiry-batchID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-inquiry-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteTextRequestInquiryBatchListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteText =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{request-inquiry-batchID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-inquiry-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextRequestInquiryBatchCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{request-inquiry-batchID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-inquiry-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextRequestInquiryBatchReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{request-inquiry-batchID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-inquiry-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextRequestInquiryBatchUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{request-inquiry-batchID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-inquiry-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextRequestInquiryBatchDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteText =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{request-inquiryID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-inquiryID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteTextRequestInquiryListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteText =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{request-inquiryID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-inquiryID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextRequestInquiryCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{request-inquiryID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-inquiryID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextRequestInquiryReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{request-inquiryID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-inquiryID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextRequestInquiryUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{request-inquiryID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-inquiryID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextRequestInquiryDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteText =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{request-responseID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-responseID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteTextRequestResponseListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteText =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{request-responseID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-responseID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextRequestResponseCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{request-responseID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-responseID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextRequestResponseReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{request-responseID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-responseID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextRequestResponseUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{request-responseID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'request-responseID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextRequestResponseDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteText =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{schedule-instanceID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        scheduleID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-instanceID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteTextScheduleInstanceListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteText =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{schedule-instanceID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        scheduleID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-instanceID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextScheduleInstanceCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{schedule-instanceID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        scheduleID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-instanceID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextScheduleInstanceReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{schedule-instanceID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        scheduleID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-instanceID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextScheduleInstanceUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{schedule-instanceID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        scheduleID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-instanceID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextScheduleInstanceDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteText =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{schedule-payment-batchID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-payment-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteTextSchedulePaymentBatchListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteText =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{schedule-payment-batchID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-payment-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextSchedulePaymentBatchCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{schedule-payment-batchID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-payment-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextSchedulePaymentBatchReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{schedule-payment-batchID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-payment-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextSchedulePaymentBatchUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{schedule-payment-batchID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-payment-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextSchedulePaymentBatchDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteText =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{schedule-paymentID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteTextSchedulePaymentListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteText =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{schedule-paymentID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextSchedulePaymentCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{schedule-paymentID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextSchedulePaymentReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{schedule-paymentID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextSchedulePaymentUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{schedule-paymentID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-paymentID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextSchedulePaymentDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteText =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry-batch/{schedule-request-inquiry-batchID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given schedule request.',
      successDescription: 'Used to manage text notes for a scheduled request.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-request-inquiry-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteTextScheduleRequestBatchListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteText =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry-batch/{schedule-request-inquiry-batchID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes for a scheduled request.',
      successDescription: 'Used to manage text notes for a scheduled request.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-request-inquiry-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextScheduleRequestBatchCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteTextItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry-batch/{schedule-request-inquiry-batchID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes for a scheduled request.',
      successDescription: 'Used to manage text notes for a scheduled request.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-request-inquiry-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextScheduleRequestBatchReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteTextItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry-batch/{schedule-request-inquiry-batchID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes for a scheduled request.',
      successDescription: 'Used to manage text notes for a scheduled request.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-request-inquiry-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextScheduleRequestBatchUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteTextItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry-batch/{schedule-request-inquiry-batchID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes for a scheduled request.',
      successDescription: 'Used to manage text notes for a scheduled request.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-request-inquiry-batchID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextScheduleRequestBatchDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteText =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry/{schedule-request-inquiryID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given schedule request.',
      successDescription: 'Used to manage text notes for a scheduled request.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-request-inquiryID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteTextScheduleRequestListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteText =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry/{schedule-request-inquiryID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes for a scheduled request.',
      successDescription: 'Used to manage text notes for a scheduled request.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-request-inquiryID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextScheduleRequestCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteTextItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry/{schedule-request-inquiryID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes for a scheduled request.',
      successDescription: 'Used to manage text notes for a scheduled request.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-request-inquiryID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextScheduleRequestReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteTextItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry/{schedule-request-inquiryID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes for a scheduled request.',
      successDescription: 'Used to manage text notes for a scheduled request.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-request-inquiryID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextScheduleRequestUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteTextItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-request-inquiry/{schedule-request-inquiryID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes for a scheduled request.',
      successDescription: 'Used to manage text notes for a scheduled request.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'schedule-request-inquiryID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextScheduleRequestDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteText =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction/{sofort-merchant-transactionID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'sofort-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteTextSofortMerchantTransactionListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteText =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction/{sofort-merchant-transactionID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'sofort-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextSofortMerchantTransactionCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction/{sofort-merchant-transactionID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'sofort-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextSofortMerchantTransactionReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction/{sofort-merchant-transactionID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'sofort-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextSofortMerchantTransactionUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction/{sofort-merchant-transactionID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'sofort-merchant-transactionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextSofortMerchantTransactionDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteText =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/whitelist/{whitelistID}/whitelist-result/{whitelist-resultID}/note-text',
      tags: ['note-text'],
      description: 'Manage the notes for a given user.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        whitelistID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'whitelist-resultID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(NoteTextWhitelistResultListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteText =
  os
    .route({
      method: 'POST',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/whitelist/{whitelistID}/whitelist-result/{whitelist-resultID}/note-text',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        whitelistID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'whitelist-resultID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextWhitelistResultCreateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/whitelist/{whitelistID}/whitelist-result/{whitelist-resultID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        whitelistID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'whitelist-resultID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextWhitelistResultReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/whitelist/{whitelistID}/whitelist-result/{whitelist-resultID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        whitelistID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'whitelist-resultID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextWhitelistResultUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemId =
  os
    .route({
      method: 'DELETE',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/whitelist/{whitelistID}/whitelist-result/{whitelist-resultID}/note-text/{itemId}',
      tags: ['note-text'],
      description: 'Used to manage text notes.',
      successDescription: 'Used to manage text notes.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        whitelistID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'whitelist-resultID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(NoteTextWhitelistResultDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDNotificationFilterEmail = os
  .route({
    method: 'GET',
    path: '/user/{userID}/notification-filter-email',
    tags: ['notification-filter-email'],
    description: 'Manage the email notification filters for a user.',
    successDescription: 'Manage the email notification filters for a user.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(NotificationFilterEmailListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDNotificationFilterEmail = os
  .route({
    method: 'POST',
    path: '/user/{userID}/notification-filter-email',
    tags: ['notification-filter-email'],
    description: 'Manage the email notification filters for a user.',
    successDescription: 'Manage the email notification filters for a user.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      notification_filters: z
        .array(NotificationFilterEmailSchema)
        .meta({
          description:
            'The types of notifications that will result in a email notification for this user.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(NotificationFilterEmailCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDNotificationFilterFailure = os
  .route({
    method: 'GET',
    path: '/user/{userID}/notification-filter-failure',
    tags: ['notification-filter-failure'],
    description: 'Manage the url notification filters for a user.',
    successDescription: 'Manage the url notification filters for a user.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(NotificationFilterFailureListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDNotificationFilterFailure = os
  .route({
    method: 'POST',
    path: '/user/{userID}/notification-filter-failure',
    tags: ['notification-filter-failure'],
    description: 'Manage the url notification filters for a user.',
    successDescription: 'Manage the url notification filters for a user.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      notification_filter_failed_ids: z
        .string()
        .meta({ description: 'The IDs to retry.', readOnly: false, writeOnly: true }),
    }),
  )
  .output(NotificationFilterFailureCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDNotificationFilterPush = os
  .route({
    method: 'GET',
    path: '/user/{userID}/notification-filter-push',
    tags: ['notification-filter-push'],
    description: 'Manage the push notification filters for a user.',
    successDescription: 'Manage the push notification filters for a user.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(NotificationFilterPushListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDNotificationFilterPush = os
  .route({
    method: 'POST',
    path: '/user/{userID}/notification-filter-push',
    tags: ['notification-filter-push'],
    description: 'Manage the push notification filters for a user.',
    successDescription: 'Manage the push notification filters for a user.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      notification_filters: z
        .array(NotificationFilterPushSchema)
        .meta({
          description:
            'The types of notifications that will result in a push notification for this user.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(NotificationFilterPushCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDNotificationFilterUrl = os
  .route({
    method: 'GET',
    path: '/user/{userID}/notification-filter-url',
    tags: ['notification-filter-url'],
    description: 'Manage the url notification filters for a user.',
    successDescription: 'Manage the url notification filters for a user.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(NotificationFilterUrlListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDNotificationFilterUrl = os
  .route({
    method: 'POST',
    path: '/user/{userID}/notification-filter-url',
    tags: ['notification-filter-url'],
    description: 'Manage the url notification filters for a user.',
    successDescription: 'Manage the url notification filters for a user.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      notification_filters: z
        .array(NotificationFilterUrlSchema)
        .meta({
          description:
            'The types of notifications that will result in a url notification for this user.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(NotificationFilterUrlCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDNotificationFilterUrl = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/notification-filter-url',
    tags: ['notification-filter-url'],
    description: 'Manage the url notification filters for a user.',
    successDescription: 'Manage the url notification filters for a user.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(NotificationFilterUrlMonetaryAccountListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDNotificationFilterUrl = os
  .route({
    method: 'POST',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/notification-filter-url',
    tags: ['notification-filter-url'],
    description: 'Manage the url notification filters for a user.',
    successDescription: 'Manage the url notification filters for a user.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      notification_filters: z
        .array(NotificationFilterUrlSchema)
        .meta({
          description:
            'The types of notifications that will result in a url notification for this monetary account.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(NotificationFilterUrlMonetaryAccountCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDOauthClientItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/oauth-client/{itemId}',
    tags: ['oauth-client'],
    description: 'Used for managing OAuth Clients.',
    successDescription: 'Used for managing OAuth Clients.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(OauthClientReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDOauthClientItemId = os
  .route({
    method: 'PUT',
    path: '/user/{userID}/oauth-client/{itemId}',
    tags: ['oauth-client'],
    description: 'Used for managing OAuth Clients.',
    successDescription: 'Used for managing OAuth Clients.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      status: z
        .string()
        .meta({
          description: 'The status of the Oauth Client, can be ACTIVE or CANCELLED.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(OauthClientUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDOauthClient = os
  .route({
    method: 'GET',
    path: '/user/{userID}/oauth-client',
    tags: ['oauth-client'],
    description: 'Used for managing OAuth Clients.',
    successDescription: 'Used for managing OAuth Clients.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(OauthClientListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDOauthClient = os
  .route({
    method: 'POST',
    path: '/user/{userID}/oauth-client',
    tags: ['oauth-client'],
    description: 'Used for managing OAuth Clients.',
    successDescription: 'Used for managing OAuth Clients.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      status: z
        .string()
        .meta({
          description: 'The status of the Oauth Client, can be ACTIVE or CANCELLED.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(OauthClientCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPayment = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(PaymentListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDPayment = os
  .route({
    method: 'POST',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/payment',
    tags: ['payment'],
    description: 'Create a new Payment.',
    successDescription:
      'Using Payment, you can send payments to bunq and non-bunq users from your bunq MonetaryAccounts. This can be done using bunq Aliases or IBAN Aliases. When transferring money to other bunq MonetaryAccounts you can also refer to Attachments. These will be received by the counter-party as part of the Payment. You can also retrieve a single Payment or all executed Payments of a specific monetary account.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      amount: AmountSchema.exactOptional(),
      counterparty_alias: LabelMonetaryAccountSchema.exactOptional(),
      description: z
        .string()
        .meta({
          description:
            'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      attachment: z
        .array(AttachmentMonetaryAccountPaymentSchema)
        .meta({
          description: 'The Attachments attached to the Payment.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      merchant_reference: z
        .string()
        .meta({
          description: 'Optional data included with the Payment specific to the merchant.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      allow_bunqto: z
        .boolean()
        .meta({
          description: 'Whether or not sending a bunq.to payment is allowed.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      id: z
        .int()
        .meta({ description: 'The id of the created Payment.', readOnly: true, writeOnly: false })
        .exactOptional(),
      created: z
        .string()
        .meta({
          description: 'The timestamp when the Payment was done.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      updated: z
        .string()
        .meta({
          description:
            'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      monetary_account_id: z
        .int()
        .meta({
          description:
            'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      alias: LabelMonetaryAccountSchema.exactOptional(),
      type: z
        .string()
        .meta({
          description:
            'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      sub_type: z
        .string()
        .meta({
          description:
            'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      payment_arrival_expected: PaymentArrivalExpectedSchema.exactOptional(),
      bunqto_status: z
        .string()
        .meta({
          description: 'The status of the bunq.to payment.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      bunqto_sub_status: z
        .string()
        .meta({
          description: 'The sub status of the bunq.to payment.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      bunqto_share_url: z
        .string()
        .meta({
          description: 'The status of the bunq.to payment.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      bunqto_expiry: z
        .string()
        .meta({
          description: 'When bunq.to payment is about to expire.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      bunqto_time_responded: z
        .string()
        .meta({
          description: 'The timestamp of when the bunq.to payment was responded to.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      batch_id: z
        .int()
        .meta({
          description: 'The id of the PaymentBatch if this Payment was part of one.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      scheduled_id: z
        .int()
        .meta({
          description: 'The id of the JobScheduled if the Payment was scheduled.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      address_shipping: AddressSchema.exactOptional(),
      address_billing: AddressSchema.exactOptional(),
      geolocation: GeolocationSchema.exactOptional(),
      request_reference_split_the_bill: z
        .array(RequestInquiryReferenceSchema)
        .meta({
          description:
            'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      balance_after_mutation: AmountSchema.exactOptional(),
      payment_auto_allocate_instance: PaymentAutoAllocateInstanceSchema.exactOptional(),
      payment_suspended_outgoing: PaymentSuspendedOutgoingSchema.exactOptional(),
      payment_fee: PaymentFeeSchema.exactOptional(),
    }),
  )
  .output(PaymentCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/payment/{itemId}',
    tags: ['payment'],
    description: 'Get a specific previous Payment.',
    successDescription:
      'Using Payment, you can send payments to bunq and non-bunq users from your bunq MonetaryAccounts. This can be done using bunq Aliases or IBAN Aliases. When transferring money to other bunq MonetaryAccounts you can also refer to Attachments. These will be received by the counter-party as part of the Payment. You can also retrieve a single Payment or all executed Payments of a specific monetary account.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(PaymentReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDPayment =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/mastercard-action/{mastercard-actionID}/payment',
      tags: ['payment'],
      description: 'MasterCard transaction view.',
      successDescription: 'MasterCard transaction view.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'mastercard-actionID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(MasterCardPaymentListingSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocate = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-auto-allocate',
    tags: ['payment-auto-allocate'],
    description: 'Manage a users automatic payment auto allocated settings.',
    successDescription: 'Manage a users automatic payment auto allocated settings.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(PaymentAutoAllocateListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocate = os
  .route({
    method: 'POST',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-auto-allocate',
    tags: ['payment-auto-allocate'],
    description: 'Manage a users automatic payment auto allocated settings.',
    successDescription: 'Manage a users automatic payment auto allocated settings.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      payment_id: z
        .int()
        .meta({
          description:
            'The payment that should be used to define the triggers for the payment auto allocate.',
          readOnly: false,
          writeOnly: true,
        }),
      type: z
        .string()
        .meta({
          description: 'Whether a payment should be sorted ONCE or RECURRING.',
          readOnly: false,
          writeOnly: false,
        }),
      definition: z
        .array(PaymentAutoAllocateDefinitionSchema)
        .meta({
          description: 'The definition of how the money should be allocated.',
          readOnly: false,
          writeOnly: true,
        }),
    }),
  )
  .output(PaymentAutoAllocateCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-auto-allocate/{itemId}',
    tags: ['payment-auto-allocate'],
    description: 'Manage a users automatic payment auto allocated settings.',
    successDescription: 'Manage a users automatic payment auto allocated settings.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(PaymentAutoAllocateReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemId = os
  .route({
    method: 'PUT',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-auto-allocate/{itemId}',
    tags: ['payment-auto-allocate'],
    description: 'Manage a users automatic payment auto allocated settings.',
    successDescription: 'Manage a users automatic payment auto allocated settings.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      payment_id: z
        .int()
        .meta({
          description:
            'The payment that should be used to define the triggers for the payment auto allocate.',
          readOnly: false,
          writeOnly: true,
        }),
      type: z
        .string()
        .meta({
          description: 'Whether a payment should be sorted ONCE or RECURRING.',
          readOnly: false,
          writeOnly: false,
        }),
      definition: z
        .array(PaymentAutoAllocateDefinitionSchema)
        .meta({
          description: 'The definition of how the money should be allocated.',
          readOnly: false,
          writeOnly: true,
        }),
    }),
  )
  .output(PaymentAutoAllocateUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemId = os
  .route({
    method: 'DELETE',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-auto-allocate/{itemId}',
    tags: ['payment-auto-allocate'],
    description: 'Manage a users automatic payment auto allocated settings.',
    successDescription: 'Manage a users automatic payment auto allocated settings.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(PaymentAutoAllocateDeleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDPaymentAutoAllocate = os
  .route({
    method: 'GET',
    path: '/user/{userID}/payment-auto-allocate',
    tags: ['payment-auto-allocate'],
    description: 'List a users automatic payment auto allocated settings.',
    successDescription: 'List a users automatic payment auto allocated settings.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(PaymentAutoAllocateUserListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatch = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch',
    tags: ['payment-batch'],
    description: 'Return all the payment batches for a monetary account.',
    successDescription:
      'Create a payment batch, or show the payment batches of a monetary account.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(PaymentBatchListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatch = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      payments: PaymentBatchAnchoredPaymentSchema.exactOptional(),
    }),
  )
  .output(PaymentBatchCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/payment-batch/{itemId}',
    tags: ['payment-batch'],
    description: 'Return the details of a specific payment batch.',
    successDescription:
      'Create a payment batch, or show the payment batches of a monetary account.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(PaymentBatchReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchItemId = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      payments: PaymentBatchAnchoredPaymentSchema.exactOptional(),
    }),
  )
  .output(PaymentBatchUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDPaymentServiceProviderDraftPayment = os
  .route({
    method: 'GET',
    path: '/user/{userID}/payment-service-provider-draft-payment',
    tags: ['payment-service-provider-draft-payment'],
    description: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
    successDescription: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(PaymentServiceProviderDraftPaymentListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDPaymentServiceProviderDraftPayment = os
  .route({
    method: 'POST',
    path: '/user/{userID}/payment-service-provider-draft-payment',
    tags: ['payment-service-provider-draft-payment'],
    description: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
    successDescription: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      sender_iban: z
        .string()
        .meta({ description: 'The IBAN of the sender.', readOnly: false, writeOnly: false }),
      sender_name: z
        .string()
        .meta({ description: 'The name of the sender.', readOnly: false, writeOnly: true })
        .exactOptional(),
      counterparty_iban: z
        .string()
        .meta({ description: 'The IBAN of the counterparty.', readOnly: false, writeOnly: true }),
      counterparty_name: z
        .string()
        .meta({ description: 'The name of the counterparty.', readOnly: false, writeOnly: true }),
      description: z
        .string()
        .meta({ description: 'Description of the payment.', readOnly: false, writeOnly: true }),
      amount: AmountSchema,
      status: z
        .string()
        .meta({
          description:
            'The new status of the Draft Payment. Can only be set to REJECTED or CANCELLED by update.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(PaymentServiceProviderDraftPaymentCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDPaymentServiceProviderDraftPaymentItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/payment-service-provider-draft-payment/{itemId}',
    tags: ['payment-service-provider-draft-payment'],
    description: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
    successDescription: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(PaymentServiceProviderDraftPaymentReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDPaymentServiceProviderDraftPaymentItemId = os
  .route({
    method: 'PUT',
    path: '/user/{userID}/payment-service-provider-draft-payment/{itemId}',
    tags: ['payment-service-provider-draft-payment'],
    description: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
    successDescription: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      sender_iban: z
        .string()
        .meta({ description: 'The IBAN of the sender.', readOnly: false, writeOnly: false }),
      sender_name: z
        .string()
        .meta({ description: 'The name of the sender.', readOnly: false, writeOnly: true })
        .exactOptional(),
      counterparty_iban: z
        .string()
        .meta({ description: 'The IBAN of the counterparty.', readOnly: false, writeOnly: true }),
      counterparty_name: z
        .string()
        .meta({ description: 'The name of the counterparty.', readOnly: false, writeOnly: true }),
      description: z
        .string()
        .meta({ description: 'Description of the payment.', readOnly: false, writeOnly: true }),
      amount: AmountSchema,
      status: z
        .string()
        .meta({
          description:
            'The new status of the Draft Payment. Can only be set to REJECTED or CANCELLED by update.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(PaymentServiceProviderDraftPaymentUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDPaymentServiceProviderIssuerTransaction = os
  .route({
    method: 'GET',
    path: '/user/{userID}/payment-service-provider-issuer-transaction',
    tags: ['payment-service-provider-issuer-transaction'],
    description: 'The endpoint for payment service provider issuer transactions',
    successDescription: 'The endpoint for payment service provider issuer transactions',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(PaymentServiceProviderIssuerTransactionListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDPaymentServiceProviderIssuerTransaction = os
  .route({
    method: 'POST',
    path: '/user/{userID}/payment-service-provider-issuer-transaction',
    tags: ['payment-service-provider-issuer-transaction'],
    description: 'The endpoint for payment service provider issuer transactions',
    successDescription: 'The endpoint for payment service provider issuer transactions',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      counterparty_alias: PointerSchema,
      amount: AmountSchema,
      description: z
        .string()
        .meta({
          description:
            'The description of this transaction, to be shown to the user and to the counter party.',
          readOnly: false,
          writeOnly: false,
        }),
      url_redirect: z
        .string()
        .meta({
          description:
            'The url to which the user should be redirected once the transaction is accepted or rejected.',
          readOnly: false,
          writeOnly: false,
        }),
      time_expiry: z
        .string()
        .meta({
          description: 'The (optional) expiration time of the transaction. Defaults to 10 minutes.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description:
            'The status of the transaction. Can only be used for cancelling the transaction.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(PaymentServiceProviderIssuerTransactionCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDPaymentServiceProviderIssuerTransactionItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/payment-service-provider-issuer-transaction/{itemId}',
    tags: ['payment-service-provider-issuer-transaction'],
    description: 'The endpoint for payment service provider issuer transactions',
    successDescription: 'The endpoint for payment service provider issuer transactions',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(PaymentServiceProviderIssuerTransactionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDPaymentServiceProviderIssuerTransactionItemId = os
  .route({
    method: 'PUT',
    path: '/user/{userID}/payment-service-provider-issuer-transaction/{itemId}',
    tags: ['payment-service-provider-issuer-transaction'],
    description: 'The endpoint for payment service provider issuer transactions',
    successDescription: 'The endpoint for payment service provider issuer transactions',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      counterparty_alias: PointerSchema,
      amount: AmountSchema,
      description: z
        .string()
        .meta({
          description:
            'The description of this transaction, to be shown to the user and to the counter party.',
          readOnly: false,
          writeOnly: false,
        }),
      url_redirect: z
        .string()
        .meta({
          description:
            'The url to which the user should be redirected once the transaction is accepted or rejected.',
          readOnly: false,
          writeOnly: false,
        }),
      time_expiry: z
        .string()
        .meta({
          description: 'The (optional) expiration time of the transaction. Defaults to 10 minutes.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description:
            'The status of the transaction. Can only be used for cancelling the transaction.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(PaymentServiceProviderIssuerTransactionUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDInvoiceInvoiceIDPdfContent = os
  .route({
    method: 'GET',
    path: '/user/{userID}/invoice/{invoiceID}/pdf-content',
    tags: ['pdf-content'],
    description: 'Get a PDF export of an invoice.',
    successDescription: 'Get a PDF export of an invoice.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      invoiceID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(InvoiceExportPdfContentListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDCardCardIDReplace = os
  .route({
    method: 'POST',
    path: '/user/{userID}/card/{cardID}/replace',
    tags: ['replace'],
    description: 'Request a card replacement.',
    successDescription:
      'It is possible to order a card replacement with the bunq API.<br/><br/>You can order up to one free card replacement per year. Additional replacement requests will be billed.<br/><br/>The card replacement will have the same expiry date and the same pricing as the old card, but it will have a new card number. You can change the description and optional the PIN through the card replacement endpoint.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cardID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name_on_card: z
        .string()
        .meta({
          description:
            "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      preferred_name_on_card: z
        .string()
        .meta({
          description: "The user's preferred name that can be put on the card.",
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      pin_code_assignment: z
        .array(CardPinAssignmentSchema)
        .meta({
          description: 'Array of Types, PINs, account IDs assigned to the card.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      second_line: z
        .string()
        .meta({ description: 'The second line on the card.', readOnly: false, writeOnly: true })
        .exactOptional(),
    }),
  )
  .output(CardReplaceCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiry = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(RequestInquiryListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiry = os
  .route({
    method: 'POST',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry',
    tags: ['request-inquiry'],
    description: 'Create a new payment request.',
    successDescription:
      "RequestInquiry, aka 'RFP' (Request for Payment), is one of the innovative features that bunq offers. To request payment from another bunq account a new Request Inquiry is created. As with payments you can add attachments to a RFP. Requests for Payment are the foundation for a number of consumer features like 'Split the bill' and 'Request forwarding'. We invite you to invent your own based on the bunq api!",
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      amount_inquired: AmountSchema.exactOptional(),
      counterparty_alias: LabelMonetaryAccountSchema.exactOptional(),
      description: z
        .string()
        .meta({ description: 'The description of the inquiry.', readOnly: false, writeOnly: false })
        .exactOptional(),
      attachment: z
        .array(BunqIdSchema)
        .meta({
          description: 'The attachments attached to the payment.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      merchant_reference: z
        .string()
        .meta({
          description:
            "The client's custom reference that was attached to the request and the mutation.",
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      status: z
        .string()
        .meta({ description: 'The status of the request.', readOnly: false, writeOnly: false })
        .exactOptional(),
      minimum_age: z
        .int()
        .meta({
          description: 'The minimum age the user accepting the RequestInquiry must have.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      require_address: z
        .string()
        .meta({
          description: 'Whether or not an address must be provided on accept.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      want_tip: z
        .boolean()
        .meta({
          description:
            '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      allow_amount_lower: z
        .boolean()
        .meta({
          description:
            '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      allow_amount_higher: z
        .boolean()
        .meta({
          description:
            '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      allow_bunqme: z
        .boolean()
        .meta({
          description: 'Whether or not sending a bunq.me request is allowed.',
          readOnly: false,
          writeOnly: true,
        }),
      redirect_url: z
        .string()
        .meta({
          description:
            'The URL which the user is sent to after accepting or rejecting the Request.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      event_id: z
        .int()
        .meta({
          description:
            "The ID of the associated event if the request was made using 'split the bill'.",
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      id: z
        .int()
        .meta({
          description: 'The id of the created RequestInquiry.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      created: z
        .string()
        .meta({
          description: "The timestamp of the payment request's creation.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      updated: z
        .string()
        .meta({
          description: "The timestamp of the payment request's last update.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      time_responded: z
        .string()
        .meta({
          description: 'The timestamp of when the payment request was responded to.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      time_expiry: z
        .string()
        .meta({
          description: 'The timestamp of when the payment request expired.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      monetary_account_id: z
        .int()
        .meta({
          description: 'The id of the monetary account the request response applies to.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      amount_responded: AmountSchema.exactOptional(),
      user_alias_created: LabelUserSchema.exactOptional(),
      user_alias_revoked: LabelUserSchema.exactOptional(),
      batch_id: z
        .int()
        .meta({
          description: 'The id of the batch if the request was part of a batch.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      scheduled_id: z
        .int()
        .meta({
          description: 'The id of the scheduled job if the request was scheduled.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      bunqme_share_url: z
        .string()
        .meta({
          description: 'The url that points to the bunq.me request.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      address_shipping: AddressSchema.exactOptional(),
      address_billing: AddressSchema.exactOptional(),
      geolocation: GeolocationSchema.exactOptional(),
      reference_split_the_bill: RequestReferenceSplitTheBillAnchorObjectSchema.exactOptional(),
    }),
  )
  .output(RequestInquiryCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryItemId = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(RequestInquiryReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryItemId = os
  .route({
    method: 'PUT',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry/{itemId}',
    tags: ['request-inquiry'],
    description: 'Revoke a request for payment, by updating the status to REVOKED.',
    successDescription:
      "RequestInquiry, aka 'RFP' (Request for Payment), is one of the innovative features that bunq offers. To request payment from another bunq account a new Request Inquiry is created. As with payments you can add attachments to a RFP. Requests for Payment are the foundation for a number of consumer features like 'Split the bill' and 'Request forwarding'. We invite you to invent your own based on the bunq api!",
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      amount_inquired: AmountSchema.exactOptional(),
      counterparty_alias: LabelMonetaryAccountSchema.exactOptional(),
      description: z
        .string()
        .meta({ description: 'The description of the inquiry.', readOnly: false, writeOnly: false })
        .exactOptional(),
      attachment: z
        .array(BunqIdSchema)
        .meta({
          description: 'The attachments attached to the payment.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      merchant_reference: z
        .string()
        .meta({
          description:
            "The client's custom reference that was attached to the request and the mutation.",
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      status: z
        .string()
        .meta({ description: 'The status of the request.', readOnly: false, writeOnly: false })
        .exactOptional(),
      minimum_age: z
        .int()
        .meta({
          description: 'The minimum age the user accepting the RequestInquiry must have.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      require_address: z
        .string()
        .meta({
          description: 'Whether or not an address must be provided on accept.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      want_tip: z
        .boolean()
        .meta({
          description:
            '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      allow_amount_lower: z
        .boolean()
        .meta({
          description:
            '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      allow_amount_higher: z
        .boolean()
        .meta({
          description:
            '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      allow_bunqme: z
        .boolean()
        .meta({
          description: 'Whether or not sending a bunq.me request is allowed.',
          readOnly: false,
          writeOnly: true,
        }),
      redirect_url: z
        .string()
        .meta({
          description:
            'The URL which the user is sent to after accepting or rejecting the Request.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      event_id: z
        .int()
        .meta({
          description:
            "The ID of the associated event if the request was made using 'split the bill'.",
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      id: z
        .int()
        .meta({
          description: 'The id of the created RequestInquiry.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      created: z
        .string()
        .meta({
          description: "The timestamp of the payment request's creation.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      updated: z
        .string()
        .meta({
          description: "The timestamp of the payment request's last update.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      time_responded: z
        .string()
        .meta({
          description: 'The timestamp of when the payment request was responded to.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      time_expiry: z
        .string()
        .meta({
          description: 'The timestamp of when the payment request expired.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      monetary_account_id: z
        .int()
        .meta({
          description: 'The id of the monetary account the request response applies to.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      amount_responded: AmountSchema.exactOptional(),
      user_alias_created: LabelUserSchema.exactOptional(),
      user_alias_revoked: LabelUserSchema.exactOptional(),
      batch_id: z
        .int()
        .meta({
          description: 'The id of the batch if the request was part of a batch.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      scheduled_id: z
        .int()
        .meta({
          description: 'The id of the scheduled job if the request was scheduled.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      bunqme_share_url: z
        .string()
        .meta({
          description: 'The url that points to the bunq.me request.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      address_shipping: AddressSchema.exactOptional(),
      address_billing: AddressSchema.exactOptional(),
      geolocation: GeolocationSchema.exactOptional(),
      reference_split_the_bill: RequestReferenceSplitTheBillAnchorObjectSchema.exactOptional(),
    }),
  )
  .output(RequestInquiryUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatch = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch',
    tags: ['request-inquiry-batch'],
    description: 'Return all the request batches for a monetary account.',
    successDescription:
      'Create a batch of requests for payment, or show the request batches of a monetary account.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(RequestInquiryBatchListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatch = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      request_inquiries: z
        .array(RequestInquirySchema)
        .meta({
          description: 'The list of requests that were made.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      status: z
        .string()
        .meta({ description: 'The status of the request.', readOnly: false, writeOnly: true })
        .exactOptional(),
      total_amount_inquired: AmountSchema.exactOptional(),
      event_id: z
        .int()
        .meta({
          description:
            "The ID of the associated event if the request batch was made using 'split the bill'.",
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      reference_split_the_bill: RequestReferenceSplitTheBillAnchorObjectSchema.exactOptional(),
    }),
  )
  .output(RequestInquiryBatchCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{itemId}',
    tags: ['request-inquiry-batch'],
    description: 'Return the details of a specific request batch.',
    successDescription:
      'Create a batch of requests for payment, or show the request batches of a monetary account.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(RequestInquiryBatchReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchItemId = os
  .route({
    method: 'PUT',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/request-inquiry-batch/{itemId}',
    tags: ['request-inquiry-batch'],
    description: 'Revoke a request batch. The status of all the requests will be set to REVOKED.',
    successDescription:
      'Create a batch of requests for payment, or show the request batches of a monetary account.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      request_inquiries: z
        .array(RequestInquirySchema)
        .meta({
          description: 'The list of requests that were made.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      status: z
        .string()
        .meta({ description: 'The status of the request.', readOnly: false, writeOnly: true })
        .exactOptional(),
      total_amount_inquired: AmountSchema.exactOptional(),
      event_id: z
        .int()
        .meta({
          description:
            "The ID of the associated event if the request batch was made using 'split the bill'.",
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      reference_split_the_bill: RequestReferenceSplitTheBillAnchorObjectSchema.exactOptional(),
    }),
  )
  .output(RequestInquiryBatchUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{itemId}',
    tags: ['request-response'],
    description: 'Get the details for a specific existing RequestResponse.',
    successDescription:
      'A RequestResponse is what a user on the other side of a RequestInquiry gets when he is sent one. So a RequestInquiry is the initiator and visible for the user that sent it and that wants to receive the money. A RequestResponse is what the other side sees, i.e. the user that pays the money to accept the request. The content is almost identical.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(RequestResponseReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseItemId = os
  .route({
    method: 'PUT',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response/{itemId}',
    tags: ['request-response'],
    description: 'Update the status to accept or reject the RequestResponse.',
    successDescription:
      'A RequestResponse is what a user on the other side of a RequestInquiry gets when he is sent one. So a RequestInquiry is the initiator and visible for the user that sent it and that wants to receive the money. A RequestResponse is what the other side sees, i.e. the user that pays the money to accept the request. The content is almost identical.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      amount_responded: AmountSchema.exactOptional(),
      status: z
        .string()
        .meta({
          description:
            'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      address_shipping: AddressSchema.exactOptional(),
      address_billing: AddressSchema.exactOptional(),
      currency_conversion_quote_id: z
        .int()
        .meta({
          description:
            'When the request is accepted on a monetary account with a different currency, a quote is expected to convert.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      id: z
        .int()
        .meta({ description: 'The id of the Request Response.', readOnly: true, writeOnly: false })
        .exactOptional(),
      created: z
        .string()
        .meta({
          description: 'The timestamp when the Request Response was created.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      updated: z
        .string()
        .meta({
          description:
            'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      time_responded: z
        .string()
        .meta({
          description: 'The timestamp of when the RequestResponse was responded to.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      time_expiry: z
        .string()
        .meta({
          description: 'The timestamp of when the RequestResponse expired or will expire.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      time_refund_requested: z
        .string()
        .meta({
          description:
            'The timestamp of when a refund request for the RequestResponse was claimed.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      time_refunded: z
        .string()
        .meta({
          description: 'The timestamp of when the RequestResponse was refunded.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      user_refund_requested: LabelUserSchema.exactOptional(),
      monetary_account_id: z
        .int()
        .meta({
          description: 'The id of the MonetaryAccount the RequestResponse was received on.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      amount_inquired: AmountSchema.exactOptional(),
      description: z
        .string()
        .meta({
          description:
            'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      alias: LabelMonetaryAccountSchema.exactOptional(),
      counterparty_alias: LabelMonetaryAccountSchema.exactOptional(),
      attachment: z
        .array(AttachmentSchema)
        .meta({
          description: 'The Attachments attached to the RequestResponse.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      minimum_age: z
        .int()
        .meta({
          description: 'The minimum age the user accepting the RequestResponse must have.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      require_address: z
        .string()
        .meta({
          description: 'Whether or not an address must be provided on accept.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      geolocation: GeolocationSchema.exactOptional(),
      type: z
        .string()
        .meta({
          description:
            'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      sub_type: z
        .string()
        .meta({
          description:
            'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      redirect_url: z
        .string()
        .meta({
          description:
            'The URL which the user is sent to after accepting or rejecting the Request.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      credit_scheme_identifier: z
        .string()
        .meta({
          description:
            'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      mandate_identifier: z
        .string()
        .meta({
          description: 'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      registration_action: z
        .string()
        .meta({
          description:
            'Recommended registration action after IdealIssuerTransaction from iDEAL issuer transaction.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      eligible_whitelist_id: z
        .int()
        .meta({
          description: 'The whitelist id for this action or null.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      request_reference_split_the_bill: z
        .array(RequestInquiryReferenceSchema)
        .meta({
          description:
            'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      event_id: z
        .int()
        .meta({
          description: 'The ID of the latest event for the request.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      monetary_account_preferred_id: z
        .int()
        .meta({
          description: 'The ID of the monetary account this user prefers to pay the request from.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(RequestResponseUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponse = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/request-response',
    tags: ['request-response'],
    description: 'Get all RequestResponses for a MonetaryAccount.',
    successDescription:
      'A RequestResponse is what a user on the other side of a RequestInquiry gets when he is sent one. So a RequestInquiry is the initiator and visible for the user that sent it and that wants to receive the money. A RequestResponse is what the other side sees, i.e. the user that pays the money to accept the request. The content is almost identical.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(RequestResponseListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDScheduleItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{itemId}',
    tags: ['schedule'],
    description: 'Get a specific schedule definition for a given monetary account.',
    successDescription: 'view for reading the scheduled definitions.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ScheduleReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSchedule = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule',
    tags: ['schedule'],
    description:
      'Get a collection of scheduled definition for a given monetary account. You can add the parameter type to filter the response. When type={SCHEDULE_DEFINITION_PAYMENT,SCHEDULE_DEFINITION_PAYMENT_BATCH} is provided only schedule definition object that relate to these definitions are returned.',
    successDescription: 'view for reading the scheduled definitions.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(ScheduleListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDSchedule = os
  .route({
    method: 'GET',
    path: '/user/{userID}/schedule',
    tags: ['schedule'],
    description:
      'Get a collection of scheduled definition for all accessible monetary accounts of the user. You can add the parameter type to filter the response. When type={SCHEDULE_DEFINITION_PAYMENT,SCHEDULE_DEFINITION_PAYMENT_BATCH} is provided only schedule definition object that relate to these definitions are returned.',
    successDescription: 'view for reading the scheduled definitions.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(ScheduleUserListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceItemId =
  os
    .route({
      method: 'GET',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{itemId}',
      tags: ['schedule-instance'],
      description: 'view for reading, updating and listing the scheduled instance.',
      successDescription: 'view for reading, updating and listing the scheduled instance.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        scheduleID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ScheduleInstanceReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceItemId =
  os
    .route({
      method: 'PUT',
      path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance/{itemId}',
      tags: ['schedule-instance'],
      description: 'view for reading, updating and listing the scheduled instance.',
      successDescription: 'view for reading, updating and listing the scheduled instance.',
    })
    .input(
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        scheduleID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        state: z
          .string()
          .meta({
            description:
              'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        time_start: z
          .string()
          .meta({ description: 'The schedule start time (UTC).', readOnly: true, writeOnly: false })
          .exactOptional(),
        time_end: z
          .string()
          .meta({ description: 'The schedule end time (UTC).', readOnly: true, writeOnly: false })
          .exactOptional(),
        error_message: z
          .array(ErrorSchema)
          .meta({
            description:
              'The message when the scheduled instance has run and failed due to user error.',
            readOnly: true,
            writeOnly: false,
          })
          .exactOptional(),
        scheduled_object: ScheduleAnchorObjectSchema.exactOptional(),
        result_object: ScheduleInstanceAnchorObjectSchema.exactOptional(),
        request_reference_split_the_bill: z
          .array(RequestInquiryReferenceSchema)
          .meta({
            description:
              'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
            readOnly: true,
            writeOnly: false,
          })
          .exactOptional(),
      }),
    )
    .output(ScheduleInstanceUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstance = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule/{scheduleID}/schedule-instance',
    tags: ['schedule-instance'],
    description: 'view for reading, updating and listing the scheduled instance.',
    successDescription: 'view for reading, updating and listing the scheduled instance.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      scheduleID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(ScheduleInstanceListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePayment = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment',
    tags: ['schedule-payment'],
    description: 'Endpoint for schedule payments.',
    successDescription: 'Endpoint for schedule payments.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(SchedulePaymentListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePayment = os
  .route({
    method: 'POST',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment',
    tags: ['schedule-payment'],
    description: 'Endpoint for schedule payments.',
    successDescription: 'Endpoint for schedule payments.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      payment: SchedulePaymentEntrySchema.exactOptional(),
      schedule: ScheduleSchema.exactOptional(),
      purpose: z
        .string()
        .meta({ description: 'The schedule purpose.', readOnly: false, writeOnly: false })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(SchedulePaymentCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{itemId}',
    tags: ['schedule-payment'],
    description: 'Endpoint for schedule payments.',
    successDescription: 'Endpoint for schedule payments.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(SchedulePaymentReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemId = os
  .route({
    method: 'PUT',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{itemId}',
    tags: ['schedule-payment'],
    description: 'Endpoint for schedule payments.',
    successDescription: 'Endpoint for schedule payments.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      payment: SchedulePaymentEntrySchema.exactOptional(),
      schedule: ScheduleSchema.exactOptional(),
      purpose: z
        .string()
        .meta({ description: 'The schedule purpose.', readOnly: false, writeOnly: false })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(SchedulePaymentUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemId = os
  .route({
    method: 'DELETE',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment/{itemId}',
    tags: ['schedule-payment'],
    description: 'Endpoint for schedule payments.',
    successDescription: 'Endpoint for schedule payments.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(SchedulePaymentDeleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{itemId}',
    tags: ['schedule-payment-batch'],
    description: 'Endpoint for schedule payment batches.',
    successDescription: 'Endpoint for schedule payment batches.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(SchedulePaymentBatchReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemId = os
  .route({
    method: 'PUT',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{itemId}',
    tags: ['schedule-payment-batch'],
    description: 'Endpoint for schedule payment batches.',
    successDescription: 'Endpoint for schedule payment batches.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      payments: z
        .array(SchedulePaymentEntrySchema)
        .meta({ description: 'The payment details.', readOnly: false, writeOnly: false })
        .exactOptional(),
      schedule: ScheduleSchema.exactOptional(),
    }),
  )
  .output(SchedulePaymentBatchUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemId = os
  .route({
    method: 'DELETE',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch/{itemId}',
    tags: ['schedule-payment-batch'],
    description: 'Endpoint for schedule payment batches.',
    successDescription: 'Endpoint for schedule payment batches.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(SchedulePaymentBatchDeleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatch = os
  .route({
    method: 'POST',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/schedule-payment-batch',
    tags: ['schedule-payment-batch'],
    description: 'Endpoint for schedule payment batches.',
    successDescription: 'Endpoint for schedule payment batches.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      payments: z
        .array(SchedulePaymentEntrySchema)
        .meta({ description: 'The payment details.', readOnly: false, writeOnly: false })
        .exactOptional(),
      schedule: ScheduleSchema.exactOptional(),
    }),
  )
  .output(SchedulePaymentBatchCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiry = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(ShareInviteMonetaryAccountInquiryListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiry = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      counter_user_alias: LabelUserSchema.exactOptional(),
      access_type: z
        .string()
        .meta({
          description: 'Type of access that is in place.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      draft_share_invite_bank_id: z
        .int()
        .meta({
          description:
            'DEPRECATED: USE `access_type` INSTEAD | The id of the draft share invite bank.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      share_detail: ShareDetailSchema.exactOptional(),
      status: z
        .string()
        .meta({
          description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      relationship: z
        .string()
        .meta({
          description: 'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      share_type: z
        .string()
        .meta({
          description:
            'DEPRECATED: USE `access_type` INSTEAD | The share type, either STANDARD or MUTUAL.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      start_date: z
        .string()
        .meta({
          description: 'DEPRECATED: USE `access_type` INSTEAD | The start date of this share.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      end_date: z
        .string()
        .meta({
          description: 'DEPRECATED: USE `access_type` INSTEAD | The expiration date of this share.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      alias: LabelMonetaryAccountSchema.exactOptional(),
      user_alias_created: LabelUserSchema.exactOptional(),
      user_alias_revoked: LabelUserSchema.exactOptional(),
      monetary_account_id: z
        .int()
        .meta({
          description: 'The id of the monetary account the share applies to.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      id: z
        .int()
        .meta({
          description: 'The id of the newly created share invite.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(ShareInviteMonetaryAccountInquiryCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiryItemId =
  os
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
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ShareInviteMonetaryAccountInquiryReadSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiryItemId =
  os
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
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'monetary-accountID': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        itemId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        counter_user_alias: LabelUserSchema.exactOptional(),
        access_type: z
          .string()
          .meta({
            description: 'Type of access that is in place.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        draft_share_invite_bank_id: z
          .int()
          .meta({
            description:
              'DEPRECATED: USE `access_type` INSTEAD | The id of the draft share invite bank.',
            readOnly: false,
            writeOnly: true,
          })
          .exactOptional(),
        share_detail: ShareDetailSchema.exactOptional(),
        status: z
          .string()
          .meta({
            description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        relationship: z
          .string()
          .meta({
            description: 'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        share_type: z
          .string()
          .meta({
            description:
              'DEPRECATED: USE `access_type` INSTEAD | The share type, either STANDARD or MUTUAL.',
            readOnly: false,
            writeOnly: true,
          })
          .exactOptional(),
        start_date: z
          .string()
          .meta({
            description: 'DEPRECATED: USE `access_type` INSTEAD | The start date of this share.',
            readOnly: false,
            writeOnly: true,
          })
          .exactOptional(),
        end_date: z
          .string()
          .meta({
            description:
              'DEPRECATED: USE `access_type` INSTEAD | The expiration date of this share.',
            readOnly: false,
            writeOnly: true,
          })
          .exactOptional(),
        alias: LabelMonetaryAccountSchema.exactOptional(),
        user_alias_created: LabelUserSchema.exactOptional(),
        user_alias_revoked: LabelUserSchema.exactOptional(),
        monetary_account_id: z
          .int()
          .meta({
            description: 'The id of the monetary account the share applies to.',
            readOnly: true,
            writeOnly: false,
          })
          .exactOptional(),
        id: z
          .int()
          .meta({
            description: 'The id of the newly created share invite.',
            readOnly: true,
            writeOnly: false,
          })
          .exactOptional(),
      }),
    )
    .output(ShareInviteMonetaryAccountInquiryUpdateSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDShareInviteMonetaryAccountResponseItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/share-invite-monetary-account-response/{itemId}',
    tags: ['share-invite-monetary-account-response'],
    description: 'Return the details of a specific share a user was invited to.',
    successDescription:
      "Used to view or respond to shares a user was invited to. See 'share-invite-bank-inquiry' for more information about the inquiring endpoint.",
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ShareInviteMonetaryAccountResponseReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDShareInviteMonetaryAccountResponseItemId = os
  .route({
    method: 'PUT',
    path: '/user/{userID}/share-invite-monetary-account-response/{itemId}',
    tags: ['share-invite-monetary-account-response'],
    description: 'Accept or reject a share a user was invited to.',
    successDescription:
      "Used to view or respond to shares a user was invited to. See 'share-invite-bank-inquiry' for more information about the inquiring endpoint.",
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      status: z
        .string()
        .meta({
          description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      card_id: z
        .int()
        .meta({
          description:
            'The card to link to the shared monetary account. Used only if share_detail is ShareDetailCardPayment.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      id: z
        .int()
        .meta({
          description: 'The id of the ShareInviteBankResponse.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      created: z
        .string()
        .meta({
          description: 'The timestamp of the ShareInviteBankResponse creation.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      updated: z
        .string()
        .meta({
          description: 'The timestamp of the ShareInviteBankResponse last update.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      counter_alias: LabelMonetaryAccountSchema.exactOptional(),
      user_alias_cancelled: LabelUserSchema.exactOptional(),
      monetary_account_id: z
        .int()
        .meta({
          description:
            'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      draft_share_invite_bank_id: z
        .int()
        .meta({
          description: 'The id of the draft share invite bank.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      share_detail: ShareDetailSchema.exactOptional(),
      access_type: z
        .string()
        .meta({
          description:
            'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      relation_user: RelationUserSchema.exactOptional(),
      share_type: z
        .string()
        .meta({
          description: 'The share type, either STANDARD or MUTUAL.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      start_date: z
        .string()
        .meta({ description: 'The start date of this share.', readOnly: true, writeOnly: false })
        .exactOptional(),
      end_date: z
        .string()
        .meta({
          description: 'The expiration date of this share.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description:
            'The description of this share. It is basically the monetary account description.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(ShareInviteMonetaryAccountResponseUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDShareInviteMonetaryAccountResponse = os
  .route({
    method: 'GET',
    path: '/user/{userID}/share-invite-monetary-account-response',
    tags: ['share-invite-monetary-account-response'],
    description: 'Return all the shares a user was invited to.',
    successDescription:
      "Used to view or respond to shares a user was invited to. See 'share-invite-bank-inquiry' for more information about the inquiring endpoint.",
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(ShareInviteMonetaryAccountResponseListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction/{itemId}',
    tags: ['sofort-merchant-transaction'],
    description: 'View for requesting Sofort transactions and polling their status.',
    successDescription: 'View for requesting Sofort transactions and polling their status.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(SofortMerchantTransactionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransaction = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/sofort-merchant-transaction',
    tags: ['sofort-merchant-transaction'],
    description: 'View for requesting Sofort transactions and polling their status.',
    successDescription: 'View for requesting Sofort transactions and polling their status.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(SofortMerchantTransactionListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatement = os
  .route({
    method: 'POST',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/event/{eventID}/statement',
    tags: ['statement'],
    description: 'Used to create a statement export of a single payment.',
    successDescription: 'Used to create a statement export of a single payment.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      eventID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ExportStatementPaymentCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatementItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/event/{eventID}/statement/{itemId}',
    tags: ['statement'],
    description: 'Used to create a statement export of a single payment.',
    successDescription: 'Used to create a statement export of a single payment.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      eventID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ExportStatementPaymentReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentItemId = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(BankSwitchServiceNetherlandsIncomingPaymentReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDTokenQrRequestIdeal = os
  .route({
    method: 'POST',
    path: '/user/{userID}/token-qr-request-ideal',
    tags: ['token-qr-request-ideal'],
    description: 'Create a request from an ideal transaction.',
    successDescription:
      "Using this call you create a request for payment from an external token provided with an ideal transaction. Make sure your iDEAL payments are compliant with the iDEAL standards, by following the following manual: https:/www.bunq.com/terms-idealstandards. It's very important to keep these points in mind when you are using the endpoint to make iDEAL payments from your application.",
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      token: z
        .string()
        .meta({
          description: 'The token passed from a site or read from a QR code.',
          readOnly: false,
          writeOnly: true,
        }),
    }),
  )
  .output(TokenQrRequestIdealCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDTokenQrRequestSofort = os
  .route({
    method: 'POST',
    path: '/user/{userID}/token-qr-request-sofort',
    tags: ['token-qr-request-sofort'],
    description: 'Create a request from an SOFORT transaction.',
    successDescription:
      'Using this call you can create a SOFORT Request assigned to your User by providing the Token of the request.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      token: z
        .string()
        .meta({
          description: 'The token passed from a site or read from a QR code.',
          readOnly: false,
          writeOnly: true,
        }),
    }),
  )
  .output(TokenQrRequestSofortCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDTransferwiseCurrency = os
  .route({
    method: 'GET',
    path: '/user/{userID}/transferwise-currency',
    tags: ['transferwise-currency'],
    description: 'Used to get a list of supported currencies for Transferwise.',
    successDescription: 'Used to get a list of supported currencies for Transferwise.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(TransferwiseCurrencyListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDTransferwiseQuote = os
  .route({
    method: 'POST',
    path: '/user/{userID}/transferwise-quote',
    tags: ['transferwise-quote'],
    description: 'Used to get quotes from Transferwise. These can be used to initiate payments.',
    successDescription:
      'Used to get quotes from Transferwise. These can be used to initiate payments.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      currency_source: z
        .string()
        .meta({ description: 'The source currency.', readOnly: false, writeOnly: true }),
      currency_target: z
        .string()
        .meta({ description: 'The target currency.', readOnly: false, writeOnly: true }),
      amount_source: AmountSchema.exactOptional(),
      amount_target: AmountSchema.exactOptional(),
      id: z
        .int()
        .meta({ description: 'The id of the quote.', readOnly: true, writeOnly: false })
        .exactOptional(),
      created: z
        .string()
        .meta({
          description: "The timestamp of the quote's creation.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      updated: z
        .string()
        .meta({
          description: "The timestamp of the quote's last update.",
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      time_expiry: z
        .string()
        .meta({
          description: 'The expiration timestamp of the quote.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      quote_id: z
        .string()
        .meta({ description: 'The quote id Transferwise needs.', readOnly: true, writeOnly: false })
        .exactOptional(),
      amount_fee: AmountSchema.exactOptional(),
      rate: z
        .string()
        .meta({ description: 'The rate.', readOnly: true, writeOnly: false })
        .exactOptional(),
      time_delivery_estimate: z
        .string()
        .meta({ description: 'The estimated delivery time.', readOnly: true, writeOnly: false })
        .exactOptional(),
    }),
  )
  .output(TransferwiseQuoteCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDTransferwiseQuoteItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/transferwise-quote/{itemId}',
    tags: ['transferwise-quote'],
    description: 'Used to get quotes from Transferwise. These can be used to initiate payments.',
    successDescription:
      'Used to get quotes from Transferwise. These can be used to initiate payments.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(TransferwiseQuoteReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDTransferwiseQuoteTemporary = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      currency_source: z
        .string()
        .meta({ description: 'The source currency.', readOnly: false, writeOnly: true }),
      currency_target: z
        .string()
        .meta({ description: 'The target currency.', readOnly: false, writeOnly: true }),
      amount_source: AmountSchema.exactOptional(),
      amount_target: AmountSchema.exactOptional(),
    }),
  )
  .output(TransferwiseQuoteTemporaryCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDTransferwiseQuoteTemporaryItemId = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(TransferwiseQuoteTemporaryReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipient = os
  .route({
    method: 'GET',
    path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-recipient',
    tags: ['transferwise-recipient'],
    description: 'Used to manage recipient accounts with Transferwise.',
    successDescription: 'Used to manage recipient accounts with Transferwise.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'transferwise-quoteID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(TransferwiseAccountQuoteListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipient = os
  .route({
    method: 'POST',
    path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-recipient',
    tags: ['transferwise-recipient'],
    description: 'Used to manage recipient accounts with Transferwise.',
    successDescription: 'Used to manage recipient accounts with Transferwise.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'transferwise-quoteID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      country: z
        .string()
        .meta({
          description: 'The country of the receiving account.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
      name_account_holder: z
        .string()
        .meta({
          description: 'The name of the account holder.',
          readOnly: false,
          writeOnly: false,
        }),
      type: z
        .string()
        .meta({
          description:
            'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
          readOnly: false,
          writeOnly: true,
        }),
      detail: z
        .array(TransferwiseRequirementFieldSchema)
        .meta({
          description:
            'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(TransferwiseAccountQuoteCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-recipient/{itemId}',
    tags: ['transferwise-recipient'],
    description: 'Used to manage recipient accounts with Transferwise.',
    successDescription: 'Used to manage recipient accounts with Transferwise.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'transferwise-quoteID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(TransferwiseAccountQuoteReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientItemId = os
  .route({
    method: 'DELETE',
    path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-recipient/{itemId}',
    tags: ['transferwise-recipient'],
    description: 'Used to manage recipient accounts with Transferwise.',
    successDescription: 'Used to manage recipient accounts with Transferwise.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'transferwise-quoteID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(TransferwiseAccountQuoteDeleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientRequirement = os
  .route({
    method: 'GET',
    path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-recipient-requirement',
    tags: ['transferwise-recipient-requirement'],
    description: 'Used to determine the recipient account requirements for Transferwise transfers.',
    successDescription:
      'Used to determine the recipient account requirements for Transferwise transfers.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'transferwise-quoteID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(TransferwiseAccountRequirementListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientRequirement = os
  .route({
    method: 'POST',
    path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-recipient-requirement',
    tags: ['transferwise-recipient-requirement'],
    description: 'Used to determine the recipient account requirements for Transferwise transfers.',
    successDescription:
      'Used to determine the recipient account requirements for Transferwise transfers.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'transferwise-quoteID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      country: z
        .string()
        .meta({
          description: 'The country of the receiving account.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
      name_account_holder: z
        .string()
        .meta({ description: 'The name of the account holder.', readOnly: false, writeOnly: true }),
      type: z
        .string()
        .meta({
          description:
            'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
          readOnly: false,
          writeOnly: false,
        }),
      detail: z
        .array(TransferwiseRequirementFieldSchema)
        .meta({
          description:
            'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(TransferwiseAccountRequirementCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransfer = os
  .route({
    method: 'GET',
    path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-transfer',
    tags: ['transferwise-transfer'],
    description: 'Used to create Transferwise payments.',
    successDescription: 'Used to create Transferwise payments.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'transferwise-quoteID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(TransferwiseTransferListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransfer = os
  .route({
    method: 'POST',
    path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-transfer',
    tags: ['transferwise-transfer'],
    description: 'Used to create Transferwise payments.',
    successDescription: 'Used to create Transferwise payments.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'transferwise-quoteID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      monetary_account_id: z
        .string()
        .meta({
          description: 'The id of the monetary account the payment should be made from.',
          readOnly: false,
          writeOnly: true,
        }),
      recipient_id: z
        .string()
        .meta({ description: 'The id of the target account.', readOnly: false, writeOnly: true }),
      alias: LabelMonetaryAccountSchema.exactOptional(),
      counterparty_alias: LabelMonetaryAccountSchema.exactOptional(),
      status: z
        .string()
        .meta({ description: 'The status.', readOnly: true, writeOnly: false })
        .exactOptional(),
      sub_status: z
        .string()
        .meta({ description: 'The subStatus.', readOnly: true, writeOnly: false })
        .exactOptional(),
      status_transferwise: z
        .string()
        .meta({
          description: 'The status as Transferwise reports it.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      status_transferwise_issue: z
        .string()
        .meta({
          description:
            'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      amount_source: AmountSchema.exactOptional(),
      amount_target: AmountSchema.exactOptional(),
      rate: z
        .string()
        .meta({ description: 'The rate of the payment.', readOnly: true, writeOnly: false })
        .exactOptional(),
      reference: z
        .string()
        .meta({ description: 'The reference of the payment.', readOnly: true, writeOnly: false })
        .exactOptional(),
      pay_in_reference: z
        .string()
        .meta({
          description: 'The Pay-In reference of the payment.',
          readOnly: true,
          writeOnly: false,
        })
        .exactOptional(),
      time_delivery_estimate: z
        .string()
        .meta({ description: 'The estimated delivery time.', readOnly: true, writeOnly: false })
        .exactOptional(),
      quote: TransferwiseQuoteSchema.exactOptional(),
    }),
  )
  .output(TransferwiseTransferCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-transfer/{itemId}',
    tags: ['transferwise-transfer'],
    description: 'Used to create Transferwise payments.',
    successDescription: 'Used to create Transferwise payments.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'transferwise-quoteID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(TransferwiseTransferReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferRequirement = os
  .route({
    method: 'POST',
    path: '/user/{userID}/transferwise-quote/{transferwise-quoteID}/transferwise-transfer-requirement',
    tags: ['transferwise-transfer-requirement'],
    description: 'Used to determine the account requirements for Transferwise transfers.',
    successDescription: 'Used to determine the account requirements for Transferwise transfers.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'transferwise-quoteID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      recipient_id: z
        .string()
        .meta({ description: 'The id of the target account.', readOnly: false, writeOnly: true }),
      detail: z
        .array(TransferwiseRequirementFieldSchema)
        .meta({
          description:
            'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(TransferwiseTransferRequirementCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDTransferwiseUser = os
  .route({
    method: 'GET',
    path: '/user/{userID}/transferwise-user',
    tags: ['transferwise-user'],
    description: 'Used to manage Transferwise users.',
    successDescription: 'Used to manage Transferwise users.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(TransferwiseUserListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDTransferwiseUser = os
  .route({
    method: 'POST',
    path: '/user/{userID}/transferwise-user',
    tags: ['transferwise-user'],
    description: 'Used to manage Transferwise users.',
    successDescription: 'Used to manage Transferwise users.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      oauth_code: z
        .string()
        .meta({
          description:
            "The OAuth code returned by Transferwise we should be using to gain access to the user's Transferwise account.",
          readOnly: false,
          writeOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(TransferwiseUserCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDTreeProgress = os
  .route({
    method: 'GET',
    path: '/user/{userID}/tree-progress',
    tags: ['tree-progress'],
    description: 'See how many trees this user has planted.',
    successDescription: 'See how many trees this user has planted.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(TreeProgressListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserItemId = os
  .route({
    method: 'GET',
    path: '/user/{itemId}',
    tags: ['user'],
    description: 'Get a specific user.',
    successDescription:
      'Using this call you can retrieve information of the user you are logged in as. This includes your user id, which is referred to in endpoints.',
  })
  .input(
    z.object({
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(UserReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUser = os
  .route({
    method: 'GET',
    path: '/user',
    tags: ['user'],
    description: 'Get a collection of all available users.',
    successDescription:
      'Using this call you can retrieve information of the user you are logged in as. This includes your user id, which is referred to in endpoints.',
  })
  .output(z.array(UserListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDWhitelistSddItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/whitelist-sdd/{itemId}',
    tags: ['whitelist-sdd'],
    description: 'Get a specific recurring SDD whitelist entry.',
    successDescription: 'Depreciated route, replaced with whitelist-sdd-recurring',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(WhitelistSddReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDWhitelistSdd = os
  .route({
    method: 'GET',
    path: '/user/{userID}/whitelist-sdd',
    tags: ['whitelist-sdd'],
    description:
      'Get a listing of all recurring SDD whitelist entries for a target monetary account.',
    successDescription: 'Depreciated route, replaced with whitelist-sdd-recurring',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(WhitelistSddListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistSddItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/whitelist-sdd/{itemId}',
    tags: ['whitelist-sdd'],
    description: 'Get a specific SDD whitelist entry.',
    successDescription: 'Whitelist an SDD so that when one comes in, it is automatically accepted.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(WhitelistSddMonetaryAccountPayingReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistSdd = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/whitelist-sdd',
    tags: ['whitelist-sdd'],
    description: 'Get a listing of all SDD whitelist entries for a target monetary account.',
    successDescription: 'Whitelist an SDD so that when one comes in, it is automatically accepted.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'monetary-accountID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(WhitelistSddMonetaryAccountPayingListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDWhitelistSddOneOffItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/whitelist-sdd-one-off/{itemId}',
    tags: ['whitelist-sdd-one-off'],
    description: 'Get a specific one off SDD whitelist entry.',
    successDescription:
      'Whitelist an one off SDD so that when another one off SDD from the creditor comes in, it is automatically accepted.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(WhitelistSddOneOffReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDWhitelistSddOneOffItemId = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      monetary_account_paying_id: z
        .int()
        .meta({
          description: 'ID of the monetary account of which you want to pay from.',
          readOnly: false,
          writeOnly: false,
        }),
      request_id: z
        .int()
        .meta({
          description: 'ID of the request for which you want to whitelist the originating SDD.',
          readOnly: false,
          writeOnly: true,
        }),
      maximum_amount_per_month: AmountSchema.exactOptional(),
      maximum_amount_per_payment: AmountSchema.exactOptional(),
      routing_type: z
        .string()
        .meta({
          description:
            'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(WhitelistSddOneOffUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDWhitelistSddOneOffItemId = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(WhitelistSddOneOffDeleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDWhitelistSddOneOff = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(WhitelistSddOneOffListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDWhitelistSddOneOff = os
  .route({
    method: 'POST',
    path: '/user/{userID}/whitelist-sdd-one-off',
    tags: ['whitelist-sdd-one-off'],
    description: 'Create a new one off SDD whitelist entry.',
    successDescription:
      'Whitelist an one off SDD so that when another one off SDD from the creditor comes in, it is automatically accepted.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      monetary_account_paying_id: z
        .int()
        .meta({
          description: 'ID of the monetary account of which you want to pay from.',
          readOnly: false,
          writeOnly: false,
        }),
      request_id: z
        .int()
        .meta({
          description: 'ID of the request for which you want to whitelist the originating SDD.',
          readOnly: false,
          writeOnly: true,
        }),
      maximum_amount_per_month: AmountSchema.exactOptional(),
      maximum_amount_per_payment: AmountSchema.exactOptional(),
      routing_type: z
        .string()
        .meta({
          description:
            'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(WhitelistSddOneOffCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDWhitelistSddRecurringItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/whitelist-sdd-recurring/{itemId}',
    tags: ['whitelist-sdd-recurring'],
    description: 'Get a specific recurring SDD whitelist entry.',
    successDescription:
      'Whitelist a recurring SDD so that when another recurrence comes in, it is automatically accepted.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(WhitelistSddRecurringReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIDWhitelistSddRecurringItemId = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      monetary_account_paying_id: z
        .int()
        .meta({
          description: 'ID of the monetary account of which you want to pay from.',
          readOnly: false,
          writeOnly: false,
        }),
      request_id: z
        .int()
        .meta({
          description: 'ID of the request for which you want to whitelist the originating SDD.',
          readOnly: false,
          writeOnly: true,
        }),
      maximum_amount_per_month: AmountSchema.exactOptional(),
      maximum_amount_per_payment: AmountSchema.exactOptional(),
      routing_type: z
        .string()
        .meta({
          description:
            'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(WhitelistSddRecurringUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIDWhitelistSddRecurringItemId = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(WhitelistSddRecurringDeleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDWhitelistSddRecurring = os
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
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(WhitelistSddRecurringListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDWhitelistSddRecurring = os
  .route({
    method: 'POST',
    path: '/user/{userID}/whitelist-sdd-recurring',
    tags: ['whitelist-sdd-recurring'],
    description: 'Create a new recurring SDD whitelist entry.',
    successDescription:
      'Whitelist a recurring SDD so that when another recurrence comes in, it is automatically accepted.',
  })
  .input(
    z.object({
      userID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      monetary_account_paying_id: z
        .int()
        .meta({
          description: 'ID of the monetary account of which you want to pay from.',
          readOnly: false,
          writeOnly: false,
        }),
      request_id: z
        .int()
        .meta({
          description: 'ID of the request for which you want to whitelist the originating SDD.',
          readOnly: false,
          writeOnly: true,
        }),
      maximum_amount_per_month: AmountSchema.exactOptional(),
      maximum_amount_per_payment: AmountSchema.exactOptional(),
      routing_type: z
        .string()
        .meta({
          description:
            'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
          readOnly: false,
          writeOnly: false,
        })
        .exactOptional(),
    }),
  )
  .output(WhitelistSddRecurringCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
