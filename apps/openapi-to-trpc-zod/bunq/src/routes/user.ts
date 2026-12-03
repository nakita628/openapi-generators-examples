import { initTRPC, TRPCError } from '@trpc/server'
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
  AttachmentMonetaryAccountSchema,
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
  ExportRibSchema,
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
  ExportStatementPaymentSchema,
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
  InvoiceExportPdfSchema,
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

const t = initTRPC.create()

export const userRouter = t.router({
  getUserUserIDAdditionalTransactionInformationCategory: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(AdditionalTransactionInformationCategoryListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDAdditionalTransactionInformationCategoryUserDefined: t.procedure
    .input(
      z.object({
        userID: z.int(),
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
          .meta({
            description: 'The description of the category.',
            readOnly: false,
            writeOnly: true,
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDAttachment: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        body: AttachmentMonetaryAccountSchema,
      }),
    )
    .output(AttachmentMonetaryAccountCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDAttachmentItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(AttachmentUserReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDBillingContractSubscription: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(BillingContractSubscriptionListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDBunqmeFundraiserProfileItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(BunqMeFundraiserProfileUserReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDBunqmeFundraiserProfile: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(BunqMeFundraiserProfileUserListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(BunqMeFundraiserResultReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTab: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int() }))
    .output(z.array(BunqMeTabListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTab: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        bunqme_tab_entry: BunqMeTabEntrySchema.meta({
          description: 'The bunq.me entry containing the payment information.',
          readOnly: false,
          writeOnly: false,
        }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(BunqMeTabReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        itemId: z.int(),
        bunqme_tab_entry: BunqMeTabEntrySchema.meta({
          description: 'The bunq.me entry containing the payment information.',
          readOnly: false,
          writeOnly: false,
        }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabResultResponseItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(BunqMeTabResultResponseReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDOauthClientOauthClientIDCallbackUrlItemId: t.procedure
    .input(z.object({ userID: z.int(), 'oauth-clientID': z.int(), itemId: z.int() }))
    .output(OauthCallbackUrlReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDOauthClientOauthClientIDCallbackUrlItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'oauth-clientID': z.int(),
        itemId: z.int(),
        url: z
          .string()
          .meta({ description: 'The URL for this callback.', readOnly: false, writeOnly: false }),
      }),
    )
    .output(OauthCallbackUrlUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDOauthClientOauthClientIDCallbackUrlItemId: t.procedure
    .input(z.object({ userID: z.int(), 'oauth-clientID': z.int(), itemId: z.int() }))
    .output(OauthCallbackUrlDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDOauthClientOauthClientIDCallbackUrl: t.procedure
    .input(z.object({ userID: z.int(), 'oauth-clientID': z.int() }))
    .output(z.array(OauthCallbackUrlListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDOauthClientOauthClientIDCallbackUrl: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'oauth-clientID': z.int(),
        url: z
          .string()
          .meta({ description: 'The URL for this callback.', readOnly: false, writeOnly: false }),
      }),
    )
    .output(OauthCallbackUrlCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(CardReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDCardItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        itemId: z.int(),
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
        card_limit: AmountSchema.meta({
          description: 'The spending limit for the card.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        card_limit_atm: AmountSchema.meta({
          description: 'The ATM spending limit for the card.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        country_permission: z
          .array(CardCountryPermissionSchema)
          .meta({
            description:
              'The countries for which to grant (temporary) permissions to use the card.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCard: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(CardListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardBatch: t.procedure
    .input(
      z.object({
        userID: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardBatchReplace: t.procedure
    .input(
      z.object({
        userID: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardCredit: t.procedure
    .input(
      z.object({
        userID: z.int(),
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
        alias: PointerSchema.meta({
          description:
            'The pointer to the monetary account that will be connected at first with the card. Its IBAN code is also the one that will be printed on the card itself. The pointer must be of type IBAN.',
          readOnly: false,
          writeOnly: true,
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardDebit: t.procedure
    .input(
      z.object({
        userID: z.int(),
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
        alias: PointerSchema.meta({
          description:
            'The pointer to the monetary account that will be connected at first with the card. Its IBAN code is also the one that will be printed on the card itself. The pointer must be of type IBAN.',
          readOnly: false,
          writeOnly: true,
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardName: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(CardNameListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCertificatePinned: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(CertificatePinnedListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCertificatePinned: t.procedure
    .input(
      z.object({
        userID: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCertificatePinnedItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(CertificatePinnedReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDCertificatePinnedItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(CertificatePinnedDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDChallengeRequestItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(MasterCardIdentityCheckChallengeRequestUserReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDChallengeRequestItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        itemId: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCompany: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(CompanyListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCompany: t.procedure
    .input(
      z.object({
        userID: z.int(),
        name: z
          .string()
          .meta({ description: 'The company name.', readOnly: false, writeOnly: true }),
        address_main: AddressSchema.meta({
          description: "The company's main address.",
          readOnly: false,
          writeOnly: true,
        }),
        address_postal: AddressSchema.meta({
          description: "The company's postal address.",
          readOnly: false,
          writeOnly: true,
        }),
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
        vat_number: CompanyVatNumberSchema.meta({
          description: 'DEPRECATED All the vat numbers of the company',
          readOnly: false,
          writeOnly: true,
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCompanyItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(CompanyReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDCompanyItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        itemId: z.int(),
        name: z
          .string()
          .meta({ description: 'The company name.', readOnly: false, writeOnly: true }),
        address_main: AddressSchema.meta({
          description: "The company's main address.",
          readOnly: false,
          writeOnly: true,
        }),
        address_postal: AddressSchema.meta({
          description: "The company's postal address.",
          readOnly: false,
          writeOnly: true,
        }),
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
        vat_number: CompanyVatNumberSchema.meta({
          description: 'DEPRECATED All the vat numbers of the company',
          readOnly: false,
          writeOnly: true,
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDConfirmationOfFunds: t.procedure
    .input(
      z.object({
        userID: z.int(),
        pointer_iban: PointerSchema.meta({
          description: "The pointer (IBAN) of the account we're querying.",
          readOnly: false,
          writeOnly: true,
        }),
        amount: AmountSchema.meta({
          description: 'The amount we want to check for.',
          readOnly: false,
          writeOnly: true,
        }),
      }),
    )
    .output(ConfirmationOfFundsCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDChatConversationChatConversationIDAttachmentAttachmentIDContent: t.procedure
    .input(z.object({ userID: z.int(), 'chat-conversationID': z.int(), attachmentID: z.int() }))
    .output(z.array(AttachmentConversationContentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDAttachmentAttachmentIDContent: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), attachmentID: z.int() }))
    .output(z.array(AttachmentMonetaryAccountContentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDAttachmentAttachmentIDContent: t.procedure
    .input(z.object({ userID: z.int(), attachmentID: z.int() }))
    .output(z.array(AttachmentUserContentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDExportAnnualOverviewExportAnnualOverviewIDContent: t.procedure
    .input(z.object({ userID: z.int(), 'export-annual-overviewID': z.int() }))
    .output(z.array(ExportAnnualOverviewContentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDExportRibExportRibIDContent: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), 'export-ribID': z.int() }))
    .output(z.array(ExportRibContentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCardExportStatementCardIDContent: t.procedure
    .input(z.object({ userID: z.int(), cardID: z.int(), 'export-statement-cardID': z.int() }))
    .output(z.array(ExportStatementCardContentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementCustomerStatementIDContent:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'customer-statementID': z.int(),
        }),
      )
      .output(z.array(ExportStatementContentListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatementStatementIDContent: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        eventID: z.int(),
        statementID: z.int(),
      }),
    )
    .output(z.array(ExportStatementPaymentContentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCredentialPasswordIpItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(UserCredentialPasswordIpReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCredentialPasswordIp: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(UserCredentialPasswordIpListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCurrencyCloudBeneficiary: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(CurrencyCloudBeneficiaryListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCurrencyCloudBeneficiary: t.procedure
    .input(
      z.object({
        userID: z.int(),
        name: z
          .string()
          .meta({ description: 'The name of the beneficiary.', readOnly: false, writeOnly: false }),
        country: z
          .string()
          .meta({
            description: 'The country of the beneficiary.',
            readOnly: false,
            writeOnly: true,
          }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCurrencyCloudBeneficiaryItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(CurrencyCloudBeneficiaryReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCurrencyCloudBeneficiaryRequirement: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(CurrencyCloudBeneficiaryRequirementListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDCurrencyCloudPaymentQuote: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversion: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int() }))
    .output(z.array(CurrencyConversionListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(CurrencyConversionReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuote: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        amount: AmountSchema.meta({
          description: 'The amount to convert.',
          readOnly: false,
          writeOnly: true,
        }),
        currency_source: z
          .string()
          .meta({
            description: 'The currency we are converting.',
            readOnly: false,
            writeOnly: true,
          }),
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
        counterparty_alias: PointerSchema.meta({
          description: 'The Alias of the party we are transferring the money to.',
          readOnly: false,
          writeOnly: true,
        }),
        status: z
          .string()
          .meta({ description: 'The status of the quote.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(CurrencyConversionQuoteCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuoteItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(CurrencyConversionQuoteReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuoteItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        itemId: z.int(),
        amount: AmountSchema.meta({
          description: 'The amount to convert.',
          readOnly: false,
          writeOnly: true,
        }),
        currency_source: z
          .string()
          .meta({
            description: 'The currency we are converting.',
            readOnly: false,
            writeOnly: true,
          }),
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
        counterparty_alias: PointerSchema.meta({
          description: 'The Alias of the party we are transferring the money to.',
          readOnly: false,
          writeOnly: true,
        }),
        status: z
          .string()
          .meta({ description: 'The status of the quote.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(CurrencyConversionQuoteUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatement: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int() }))
    .output(z.array(ExportStatementListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatement: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(ExportStatementReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(ExportStatementDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDDefinition:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'payment-auto-allocateID': z.int(),
        }),
      )
      .output(z.array(PaymentAutoAllocateDefinitionListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPayment: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int() }))
    .output(z.array(DraftPaymentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDDraftPayment: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        status: z
          .string()
          .meta({
            description: 'The status of the DraftPayment.',
            readOnly: false,
            writeOnly: false,
          })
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
        schedule: ScheduleSchema.meta({
          description: 'The schedule details when creating or updating a scheduled payment.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
      }),
    )
    .output(DraftPaymentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(DraftPaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        itemId: z.int(),
        status: z
          .string()
          .meta({
            description: 'The status of the DraftPayment.',
            readOnly: false,
            writeOnly: false,
          })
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
        schedule: ScheduleSchema.meta({
          description: 'The schedule details when creating or updating a scheduled payment.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
      }),
    )
    .output(DraftPaymentUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDEventItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(EventReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDEvent: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(EventListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDExportAnnualOverview: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(ExportAnnualOverviewListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDExportAnnualOverview: t.procedure
    .input(
      z.object({
        userID: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDExportAnnualOverviewItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(ExportAnnualOverviewReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDExportAnnualOverviewItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(ExportAnnualOverviewDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDExportRib: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int() }))
    .output(z.array(ExportRibListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDExportRib: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), body: ExportRibSchema }))
    .output(ExportRibCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDExportRibItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(ExportRibReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDExportRibItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(ExportRibDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCardItemId: t.procedure
    .input(z.object({ userID: z.int(), cardID: z.int(), itemId: z.int() }))
    .output(ExportStatementCardReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCard: t.procedure
    .input(z.object({ userID: z.int(), cardID: z.int() }))
    .output(z.array(ExportStatementCardListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCardCsv: t.procedure
    .input(z.object({ userID: z.int(), cardID: z.int() }))
    .output(z.array(ExportStatementCardCsvListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardCardIDExportStatementCardCsv: t.procedure
    .input(
      z.object({
        userID: z.int(),
        cardID: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCardCsvItemId: t.procedure
    .input(z.object({ userID: z.int(), cardID: z.int(), itemId: z.int() }))
    .output(ExportStatementCardCsvReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDCardCardIDExportStatementCardCsvItemId: t.procedure
    .input(z.object({ userID: z.int(), cardID: z.int(), itemId: z.int() }))
    .output(ExportStatementCardCsvDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCardPdf: t.procedure
    .input(z.object({ userID: z.int(), cardID: z.int() }))
    .output(z.array(ExportStatementCardPdfListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardCardIDExportStatementCardPdf: t.procedure
    .input(
      z.object({
        userID: z.int(),
        cardID: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCardPdfItemId: t.procedure
    .input(z.object({ userID: z.int(), cardID: z.int(), itemId: z.int() }))
    .output(ExportStatementCardPdfReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDCardCardIDExportStatementCardPdfItemId: t.procedure
    .input(z.object({ userID: z.int(), cardID: z.int(), itemId: z.int() }))
    .output(ExportStatementCardPdfDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDFeatureAnnouncementItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(FeatureAnnouncementReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDGeneratedCvc2: t.procedure
    .input(z.object({ userID: z.int(), cardID: z.int() }))
    .output(z.array(CardGeneratedCvc2ListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardCardIDGeneratedCvc2: t.procedure
    .input(
      z.object({
        userID: z.int(),
        cardID: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDGeneratedCvc2ItemId: t.procedure
    .input(z.object({ userID: z.int(), cardID: z.int(), itemId: z.int() }))
    .output(CardGeneratedCvc2ReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDCardCardIDGeneratedCvc2ItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        cardID: z.int(),
        itemId: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransaction: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int() }))
    .output(z.array(IdealMerchantTransactionListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransaction: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        amount_requested: AmountSchema.meta({
          description: 'The requested amount of money to add.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        alias: LabelMonetaryAccountSchema.meta({
          description: 'The alias of the monetary account to add money to.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        counterparty_alias: LabelMonetaryAccountSchema.meta({
          description: 'The alias of the monetary account the money comes from.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        amount_guaranteed: AmountSchema.meta({
          description:
            'In case of a successful transaction, the amount of money that will be transferred.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(IdealMerchantTransactionReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInsightPreferenceDate: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(InsightPreferenceDateListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInsights: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(InsightListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInsightsSearch: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(InsightEventListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDInstance:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'payment-auto-allocateID': z.int(),
        }),
      )
      .output(z.array(PaymentAutoAllocateInstanceListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDInstanceItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'payment-auto-allocateID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(PaymentAutoAllocateInstanceReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDInvoice: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int() }))
    .output(z.array(InvoiceListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDInvoiceItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(InvoiceReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInvoice: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(InvoiceByUserListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInvoiceItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(InvoiceByUserReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInvoiceInvoiceIDInvoiceExportItemId: t.procedure
    .input(z.object({ userID: z.int(), invoiceID: z.int(), itemId: z.int() }))
    .output(InvoiceExportPdfReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDInvoiceInvoiceIDInvoiceExportItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        invoiceID: z.int(),
        itemId: z.int(),
        body: InvoiceExportPdfSchema,
      }),
    )
    .output(InvoiceExportPdfUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDInvoiceInvoiceIDInvoiceExportItemId: t.procedure
    .input(z.object({ userID: z.int(), invoiceID: z.int(), itemId: z.int() }))
    .output(InvoiceExportPdfDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDInvoiceInvoiceIDInvoiceExport: t.procedure
    .input(z.object({ userID: z.int(), invoiceID: z.int(), body: InvoiceExportPdfSchema }))
    .output(InvoiceExportPdfCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCredentialPasswordIpCredentialPasswordIpIDIpItemId: t.procedure
    .input(z.object({ userID: z.int(), 'credential-password-ipID': z.int(), itemId: z.int() }))
    .output(PermittedIpReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDCredentialPasswordIpCredentialPasswordIpIDIpItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'credential-password-ipID': z.int(),
        itemId: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCredentialPasswordIpCredentialPasswordIpIDIp: t.procedure
    .input(z.object({ userID: z.int(), 'credential-password-ipID': z.int() }))
    .output(z.array(PermittedIpListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCredentialPasswordIpCredentialPasswordIpIDIp: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'credential-password-ipID': z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDLegalName: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(UserLegalNameListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDLimit: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(CustomerLimitListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(MasterCardActionReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardAction: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int() }))
    .output(z.array(MasterCardActionListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(MonetaryAccountReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccount: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(MonetaryAccountListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountBank: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(MonetaryAccountBankListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountBank: t.procedure
    .input(
      z.object({
        userID: z.int(),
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
        daily_limit: AmountSchema.meta({
          description:
            "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        setting: MonetaryAccountSettingSchema.meta({
          description: 'The settings of the MonetaryAccountBank.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        avatar: AvatarSchema.meta({
          description: 'The Avatar of the MonetaryAccountBank.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        overdraft_limit: AmountSchema.meta({
          description: "The maximum Amount the MonetaryAccountBank can be 'in the red'.",
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        balance: AmountSchema.meta({
          description: 'The current available balance Amount of the MonetaryAccountBank.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
        monetary_account_profile: MonetaryAccountProfileSchema.meta({
          description: 'The profile of the account.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        all_auto_save_id: z
          .array(BunqIdSchema)
          .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(MonetaryAccountBankCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountBankItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(MonetaryAccountBankReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountBankItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        itemId: z.int(),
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
        daily_limit: AmountSchema.meta({
          description:
            "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        setting: MonetaryAccountSettingSchema.meta({
          description: 'The settings of the MonetaryAccountBank.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        avatar: AvatarSchema.meta({
          description: 'The Avatar of the MonetaryAccountBank.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        overdraft_limit: AmountSchema.meta({
          description: "The maximum Amount the MonetaryAccountBank can be 'in the red'.",
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        balance: AmountSchema.meta({
          description: 'The current available balance Amount of the MonetaryAccountBank.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
        monetary_account_profile: MonetaryAccountProfileSchema.meta({
          description: 'The profile of the account.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        all_auto_save_id: z
          .array(BunqIdSchema)
          .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(MonetaryAccountBankUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountCardItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(MonetaryAccountCardReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountCardItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        itemId: z.int(),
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
        daily_limit: AmountSchema.meta({
          description: 'The daily spending limit Amount of the MonetaryAccountCard.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        overdraft_limit: AmountSchema.meta({
          description: "The maximum Amount the MonetaryAccountCard can be 'in the red'.",
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        balance: AmountSchema.meta({
          description: 'The current available balance Amount of the MonetaryAccountCard.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        balance_real: AmountSchema.meta({
          description: 'The current real balance Amount of the MonetaryAccountCard.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountCard: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(MonetaryAccountCardListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountExternal: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(MonetaryAccountExternalListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountExternal: t.procedure
    .input(
      z.object({
        userID: z.int(),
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
        daily_limit: AmountSchema.meta({
          description:
            "The daily spending limit Amount of the MonetaryAccountExternal. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternal's currency. Limited to 10000 EUR.",
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        setting: MonetaryAccountSettingSchema.meta({
          description: 'The settings of the MonetaryAccountExternal.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        avatar: AvatarSchema.meta({
          description: 'The Avatar of the MonetaryAccountExternal.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        overdraft_limit: AmountSchema.meta({
          description: "The maximum Amount the MonetaryAccountExternal can be 'in the red'.",
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        balance: AmountSchema.meta({
          description: 'The current available balance Amount of the MonetaryAccountExternal.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
        monetary_account_profile: MonetaryAccountProfileSchema.meta({
          description: 'The profile of the account.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        all_auto_save_id: z
          .array(BunqIdSchema)
          .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
          .exactOptional(),
        open_banking_account: OpenBankingAccountSchema.meta({
          description: 'The open banking account for information about the external account.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
      }),
    )
    .output(MonetaryAccountExternalCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountExternalItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(MonetaryAccountExternalReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountExternalItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        itemId: z.int(),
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
        daily_limit: AmountSchema.meta({
          description:
            "The daily spending limit Amount of the MonetaryAccountExternal. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternal's currency. Limited to 10000 EUR.",
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        setting: MonetaryAccountSettingSchema.meta({
          description: 'The settings of the MonetaryAccountExternal.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        avatar: AvatarSchema.meta({
          description: 'The Avatar of the MonetaryAccountExternal.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        overdraft_limit: AmountSchema.meta({
          description: "The maximum Amount the MonetaryAccountExternal can be 'in the red'.",
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        balance: AmountSchema.meta({
          description: 'The current available balance Amount of the MonetaryAccountExternal.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
        monetary_account_profile: MonetaryAccountProfileSchema.meta({
          description: 'The profile of the account.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        all_auto_save_id: z
          .array(BunqIdSchema)
          .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
          .exactOptional(),
        open_banking_account: OpenBankingAccountSchema.meta({
          description: 'The open banking account for information about the external account.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
      }),
    )
    .output(MonetaryAccountExternalUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountExternalSavings: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(MonetaryAccountExternalSavingsListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountExternalSavings: t.procedure
    .input(
      z.object({
        userID: z.int(),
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
        daily_limit: AmountSchema.meta({
          description:
            "The daily spending limit Amount of the MonetaryAccountExternalSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternalSavings's currency. Limited to 10000 EUR.",
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        setting: MonetaryAccountSettingSchema.meta({
          description: 'The settings of the MonetaryAccountExternalSavings.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        savings_goal: AmountSchema.meta({
          description: 'The Savings Goal set for this MonetaryAccountExternalSavings.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        avatar: AvatarSchema.meta({
          description: 'The Avatar of the MonetaryAccountExternalSavings.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        balance: AmountSchema.meta({
          description:
            'The current available balance Amount of the MonetaryAccountExternalSavings.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
        monetary_account_profile: MonetaryAccountProfileSchema.meta({
          description: 'The profile of the account.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountExternalSavingsItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(MonetaryAccountExternalSavingsReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountExternalSavingsItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        itemId: z.int(),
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
        daily_limit: AmountSchema.meta({
          description:
            "The daily spending limit Amount of the MonetaryAccountExternalSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternalSavings's currency. Limited to 10000 EUR.",
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        setting: MonetaryAccountSettingSchema.meta({
          description: 'The settings of the MonetaryAccountExternalSavings.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        savings_goal: AmountSchema.meta({
          description: 'The Savings Goal set for this MonetaryAccountExternalSavings.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        avatar: AvatarSchema.meta({
          description: 'The Avatar of the MonetaryAccountExternalSavings.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        balance: AmountSchema.meta({
          description:
            'The current available balance Amount of the MonetaryAccountExternalSavings.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
        monetary_account_profile: MonetaryAccountProfileSchema.meta({
          description: 'The profile of the account.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountJoint: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(MonetaryAccountJointListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountJoint: t.procedure
    .input(
      z.object({
        userID: z.int(),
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
        daily_limit: AmountSchema.meta({
          description:
            "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        overdraft_limit: AmountSchema.meta({
          description: "The maximum Amount the MonetaryAccountJoint can be 'in the red'.",
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        setting: MonetaryAccountSettingSchema.meta({
          description: 'The settings of the MonetaryAccountJoint.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        avatar: AvatarSchema.meta({
          description: 'The Avatar of the MonetaryAccountJoint.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        balance: AmountSchema.meta({
          description: 'The current available balance Amount of the MonetaryAccountJoint.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
        monetary_account_profile: MonetaryAccountProfileSchema.meta({
          description: 'The profile of the account.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        all_auto_save_id: z
          .array(BunqIdSchema)
          .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(MonetaryAccountJointCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountJointItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(MonetaryAccountJointReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountJointItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        itemId: z.int(),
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
        daily_limit: AmountSchema.meta({
          description:
            "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        overdraft_limit: AmountSchema.meta({
          description: "The maximum Amount the MonetaryAccountJoint can be 'in the red'.",
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        setting: MonetaryAccountSettingSchema.meta({
          description: 'The settings of the MonetaryAccountJoint.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        avatar: AvatarSchema.meta({
          description: 'The Avatar of the MonetaryAccountJoint.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        balance: AmountSchema.meta({
          description: 'The current available balance Amount of the MonetaryAccountJoint.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
        monetary_account_profile: MonetaryAccountProfileSchema.meta({
          description: 'The profile of the account.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        all_auto_save_id: z
          .array(BunqIdSchema)
          .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(MonetaryAccountJointUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountSavings: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(MonetaryAccountSavingsListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountSavings: t.procedure
    .input(
      z.object({
        userID: z.int(),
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
            description:
              "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        daily_limit: AmountSchema.meta({
          description:
            "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        setting: MonetaryAccountSettingSchema.meta({
          description: 'The settings of the MonetaryAccountSavings.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        savings_goal: AmountSchema.meta({
          description: 'The Savings Goal set for this MonetaryAccountSavings.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        avatar: AvatarSchema.meta({
          description: 'The Avatar of the MonetaryAccountSavings.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        balance: AmountSchema.meta({
          description: 'The current available balance Amount of the MonetaryAccountSavings.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
        monetary_account_profile: MonetaryAccountProfileSchema.meta({
          description: 'The profile of the account.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountSavingsItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(MonetaryAccountSavingsReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountSavingsItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        itemId: z.int(),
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
            description:
              "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        daily_limit: AmountSchema.meta({
          description:
            "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        setting: MonetaryAccountSettingSchema.meta({
          description: 'The settings of the MonetaryAccountSavings.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        savings_goal: AmountSchema.meta({
          description: 'The Savings Goal set for this MonetaryAccountSavings.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        avatar: AvatarSchema.meta({
          description: 'The Avatar of the MonetaryAccountSavings.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        balance: AmountSchema.meta({
          description: 'The current available balance Amount of the MonetaryAccountSavings.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
        monetary_account_profile: MonetaryAccountProfileSchema.meta({
          description: 'The profile of the account.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'adyen-card-transactionID': z.int(),
        }),
      )
      .output(z.array(NoteAttachmentAdyenCardTransactionListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'adyen-card-transactionID': z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'adyen-card-transactionID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentAdyenCardTransactionReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'adyen-card-transactionID': z.int(),
          itemId: z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'adyen-card-transactionID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentAdyenCardTransactionDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'switch-service-paymentID': z.int(),
        }),
      )
      .output(z.array(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'switch-service-paymentID': z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'switch-service-paymentID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'switch-service-paymentID': z.int(),
          itemId: z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'switch-service-paymentID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'bunqme-fundraiser-resultID': z.int(),
        }),
      )
      .output(z.array(NoteAttachmentBunqMeFundraiserResultListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'bunqme-fundraiser-resultID': z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'bunqme-fundraiser-resultID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentBunqMeFundraiserResultReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'bunqme-fundraiser-resultID': z.int(),
          itemId: z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'bunqme-fundraiser-resultID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentBunqMeFundraiserResultDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachment: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), 'draft-paymentID': z.int() }))
    .output(z.array(NoteAttachmentDraftPaymentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'draft-paymentID': z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'draft-paymentID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentDraftPaymentReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'draft-paymentID': z.int(),
          itemId: z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'draft-paymentID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentDraftPaymentDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'ideal-merchant-transactionID': z.int(),
        }),
      )
      .output(z.array(NoteAttachmentIdealMerchantTransactionListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'ideal-merchant-transactionID': z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'ideal-merchant-transactionID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentIdealMerchantTransactionReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'ideal-merchant-transactionID': z.int(),
          itemId: z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'ideal-merchant-transactionID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentIdealMerchantTransactionDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'mastercard-actionID': z.int(),
        }),
      )
      .output(z.array(NoteAttachmentMasterCardActionListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'mastercard-actionID': z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'mastercard-actionID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentMasterCardActionReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'mastercard-actionID': z.int(),
          itemId: z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'mastercard-actionID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentMasterCardActionDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'open-banking-merchant-transactionID': z.int(),
        }),
      )
      .output(z.array(NoteAttachmentOpenBankingMerchantTransactionListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'open-banking-merchant-transactionID': z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'open-banking-merchant-transactionID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentOpenBankingMerchantTransactionReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'open-banking-merchant-transactionID': z.int(),
          itemId: z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'open-banking-merchant-transactionID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentOpenBankingMerchantTransactionDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachment: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), 'payment-batchID': z.int() }))
    .output(z.array(NoteAttachmentPaymentBatchListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'payment-batchID': z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'payment-batchID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentPaymentBatchReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'payment-batchID': z.int(),
          itemId: z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'payment-batchID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentPaymentBatchDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteAttachment:
    t.procedure
      .input(
        z.object({ userID: z.int(), 'monetary-accountID': z.int(), 'payment-delayedID': z.int() }),
      )
      .output(z.array(NoteAttachmentPaymentDelayedListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'payment-delayedID': z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'payment-delayedID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentPaymentDelayedReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'payment-delayedID': z.int(),
          itemId: z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'payment-delayedID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentPaymentDelayedDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachment: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), paymentID: z.int() }))
    .output(z.array(NoteAttachmentPaymentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachment: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        paymentID: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        paymentID: z.int(),
        itemId: z.int(),
      }),
    )
    .output(NoteAttachmentPaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        paymentID: z.int(),
        itemId: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        paymentID: z.int(),
        itemId: z.int(),
      }),
    )
    .output(NoteAttachmentPaymentDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-inquiry-batchID': z.int(),
        }),
      )
      .output(z.array(NoteAttachmentRequestInquiryBatchListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-inquiry-batchID': z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-inquiry-batchID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentRequestInquiryBatchReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-inquiry-batchID': z.int(),
          itemId: z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-inquiry-batchID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentRequestInquiryBatchDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachment:
    t.procedure
      .input(
        z.object({ userID: z.int(), 'monetary-accountID': z.int(), 'request-inquiryID': z.int() }),
      )
      .output(z.array(NoteAttachmentRequestInquiryListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-inquiryID': z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-inquiryID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentRequestInquiryReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-inquiryID': z.int(),
          itemId: z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-inquiryID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentRequestInquiryDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachment:
    t.procedure
      .input(
        z.object({ userID: z.int(), 'monetary-accountID': z.int(), 'request-responseID': z.int() }),
      )
      .output(z.array(NoteAttachmentRequestResponseListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-responseID': z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-responseID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentRequestResponseReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-responseID': z.int(),
          itemId: z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-responseID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentRequestResponseDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          scheduleID: z.int(),
          'schedule-instanceID': z.int(),
        }),
      )
      .output(z.array(NoteAttachmentScheduleInstanceListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          scheduleID: z.int(),
          'schedule-instanceID': z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          scheduleID: z.int(),
          'schedule-instanceID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentScheduleInstanceReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          scheduleID: z.int(),
          'schedule-instanceID': z.int(),
          itemId: z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          scheduleID: z.int(),
          'schedule-instanceID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentScheduleInstanceDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-payment-batchID': z.int(),
        }),
      )
      .output(z.array(NoteAttachmentSchedulePaymentBatchListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-payment-batchID': z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-payment-batchID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentSchedulePaymentBatchReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-payment-batchID': z.int(),
          itemId: z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-payment-batchID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentSchedulePaymentBatchDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachment:
    t.procedure
      .input(
        z.object({ userID: z.int(), 'monetary-accountID': z.int(), 'schedule-paymentID': z.int() }),
      )
      .output(z.array(NoteAttachmentSchedulePaymentListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-paymentID': z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-paymentID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentSchedulePaymentReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-paymentID': z.int(),
          itemId: z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-paymentID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentSchedulePaymentDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-request-inquiry-batchID': z.int(),
        }),
      )
      .output(z.array(NoteAttachmentScheduleRequestBatchListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-request-inquiry-batchID': z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-request-inquiry-batchID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentScheduleRequestBatchReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-request-inquiry-batchID': z.int(),
          itemId: z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-request-inquiry-batchID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentScheduleRequestBatchDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-request-inquiryID': z.int(),
        }),
      )
      .output(z.array(NoteAttachmentScheduleRequestListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-request-inquiryID': z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-request-inquiryID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentScheduleRequestReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-request-inquiryID': z.int(),
          itemId: z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-request-inquiryID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentScheduleRequestDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'sofort-merchant-transactionID': z.int(),
        }),
      )
      .output(z.array(NoteAttachmentSofortMerchantTransactionListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'sofort-merchant-transactionID': z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'sofort-merchant-transactionID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentSofortMerchantTransactionReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'sofort-merchant-transactionID': z.int(),
          itemId: z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'sofort-merchant-transactionID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentSofortMerchantTransactionDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          whitelistID: z.int(),
          'whitelist-resultID': z.int(),
        }),
      )
      .output(z.array(NoteAttachmentWhitelistResultListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          whitelistID: z.int(),
          'whitelist-resultID': z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          whitelistID: z.int(),
          'whitelist-resultID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentWhitelistResultReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          whitelistID: z.int(),
          'whitelist-resultID': z.int(),
          itemId: z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          whitelistID: z.int(),
          'whitelist-resultID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteAttachmentWhitelistResultDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'adyen-card-transactionID': z.int(),
        }),
      )
      .output(z.array(NoteTextAdyenCardTransactionListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'adyen-card-transactionID': z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextAdyenCardTransactionCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'adyen-card-transactionID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextAdyenCardTransactionReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'adyen-card-transactionID': z.int(),
          itemId: z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextAdyenCardTransactionUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'adyen-card-transactionID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextAdyenCardTransactionDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'switch-service-paymentID': z.int(),
        }),
      )
      .output(z.array(NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'switch-service-paymentID': z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'switch-service-paymentID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'switch-service-paymentID': z.int(),
          itemId: z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'switch-service-paymentID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'bunqme-fundraiser-resultID': z.int(),
        }),
      )
      .output(z.array(NoteTextBunqMeFundraiserResultListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'bunqme-fundraiser-resultID': z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextBunqMeFundraiserResultCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'bunqme-fundraiser-resultID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextBunqMeFundraiserResultReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'bunqme-fundraiser-resultID': z.int(),
          itemId: z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextBunqMeFundraiserResultUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'bunqme-fundraiser-resultID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextBunqMeFundraiserResultDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteText: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), 'draft-paymentID': z.int() }))
    .output(z.array(NoteTextDraftPaymentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteText: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        'draft-paymentID': z.int(),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextDraftPaymentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        'draft-paymentID': z.int(),
        itemId: z.int(),
      }),
    )
    .output(NoteTextDraftPaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        'draft-paymentID': z.int(),
        itemId: z.int(),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextDraftPaymentUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'draft-paymentID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextDraftPaymentDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'ideal-merchant-transactionID': z.int(),
        }),
      )
      .output(z.array(NoteTextIdealMerchantTransactionListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'ideal-merchant-transactionID': z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextIdealMerchantTransactionCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'ideal-merchant-transactionID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextIdealMerchantTransactionReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'ideal-merchant-transactionID': z.int(),
          itemId: z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextIdealMerchantTransactionUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'ideal-merchant-transactionID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextIdealMerchantTransactionDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'mastercard-actionID': z.int(),
        }),
      )
      .output(z.array(NoteTextMasterCardActionListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'mastercard-actionID': z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextMasterCardActionCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'mastercard-actionID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextMasterCardActionReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'mastercard-actionID': z.int(),
          itemId: z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextMasterCardActionUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'mastercard-actionID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextMasterCardActionDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'open-banking-merchant-transactionID': z.int(),
        }),
      )
      .output(z.array(NoteTextOpenBankingMerchantTransactionListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'open-banking-merchant-transactionID': z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextOpenBankingMerchantTransactionCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'open-banking-merchant-transactionID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextOpenBankingMerchantTransactionReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'open-banking-merchant-transactionID': z.int(),
          itemId: z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextOpenBankingMerchantTransactionUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'open-banking-merchant-transactionID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextOpenBankingMerchantTransactionDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteText: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), 'payment-batchID': z.int() }))
    .output(z.array(NoteTextPaymentBatchListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteText: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        'payment-batchID': z.int(),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextPaymentBatchCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        'payment-batchID': z.int(),
        itemId: z.int(),
      }),
    )
    .output(NoteTextPaymentBatchReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        'payment-batchID': z.int(),
        itemId: z.int(),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextPaymentBatchUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'payment-batchID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextPaymentBatchDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteText: t.procedure
    .input(
      z.object({ userID: z.int(), 'monetary-accountID': z.int(), 'payment-delayedID': z.int() }),
    )
    .output(z.array(NoteTextPaymentDelayedListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteText: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        'payment-delayedID': z.int(),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextPaymentDelayedCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'payment-delayedID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextPaymentDelayedReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'payment-delayedID': z.int(),
          itemId: z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextPaymentDelayedUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'payment-delayedID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextPaymentDelayedDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteText: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), paymentID: z.int() }))
    .output(z.array(NoteTextPaymentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteText: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        paymentID: z.int(),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextPaymentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        paymentID: z.int(),
        itemId: z.int(),
      }),
    )
    .output(NoteTextPaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        paymentID: z.int(),
        itemId: z.int(),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextPaymentUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        paymentID: z.int(),
        itemId: z.int(),
      }),
    )
    .output(NoteTextPaymentDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-inquiry-batchID': z.int(),
        }),
      )
      .output(z.array(NoteTextRequestInquiryBatchListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-inquiry-batchID': z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextRequestInquiryBatchCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-inquiry-batchID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextRequestInquiryBatchReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-inquiry-batchID': z.int(),
          itemId: z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextRequestInquiryBatchUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-inquiry-batchID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextRequestInquiryBatchDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteText: t.procedure
    .input(
      z.object({ userID: z.int(), 'monetary-accountID': z.int(), 'request-inquiryID': z.int() }),
    )
    .output(z.array(NoteTextRequestInquiryListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteText: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        'request-inquiryID': z.int(),
        content: z
          .string()
          .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
          .exactOptional(),
      }),
    )
    .output(NoteTextRequestInquiryCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-inquiryID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextRequestInquiryReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-inquiryID': z.int(),
          itemId: z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextRequestInquiryUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-inquiryID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextRequestInquiryDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteText: t.procedure
    .input(
      z.object({ userID: z.int(), 'monetary-accountID': z.int(), 'request-responseID': z.int() }),
    )
    .output(z.array(NoteTextRequestResponseListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-responseID': z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextRequestResponseCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-responseID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextRequestResponseReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-responseID': z.int(),
          itemId: z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextRequestResponseUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'request-responseID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextRequestResponseDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          scheduleID: z.int(),
          'schedule-instanceID': z.int(),
        }),
      )
      .output(z.array(NoteTextScheduleInstanceListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          scheduleID: z.int(),
          'schedule-instanceID': z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextScheduleInstanceCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          scheduleID: z.int(),
          'schedule-instanceID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextScheduleInstanceReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          scheduleID: z.int(),
          'schedule-instanceID': z.int(),
          itemId: z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextScheduleInstanceUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          scheduleID: z.int(),
          'schedule-instanceID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextScheduleInstanceDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-payment-batchID': z.int(),
        }),
      )
      .output(z.array(NoteTextSchedulePaymentBatchListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-payment-batchID': z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextSchedulePaymentBatchCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-payment-batchID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextSchedulePaymentBatchReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-payment-batchID': z.int(),
          itemId: z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextSchedulePaymentBatchUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-payment-batchID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextSchedulePaymentBatchDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteText: t.procedure
    .input(
      z.object({ userID: z.int(), 'monetary-accountID': z.int(), 'schedule-paymentID': z.int() }),
    )
    .output(z.array(NoteTextSchedulePaymentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-paymentID': z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextSchedulePaymentCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-paymentID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextSchedulePaymentReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-paymentID': z.int(),
          itemId: z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextSchedulePaymentUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-paymentID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextSchedulePaymentDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-request-inquiry-batchID': z.int(),
        }),
      )
      .output(z.array(NoteTextScheduleRequestBatchListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-request-inquiry-batchID': z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextScheduleRequestBatchCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-request-inquiry-batchID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextScheduleRequestBatchReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-request-inquiry-batchID': z.int(),
          itemId: z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextScheduleRequestBatchUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-request-inquiry-batchID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextScheduleRequestBatchDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-request-inquiryID': z.int(),
        }),
      )
      .output(z.array(NoteTextScheduleRequestListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-request-inquiryID': z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextScheduleRequestCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-request-inquiryID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextScheduleRequestReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-request-inquiryID': z.int(),
          itemId: z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextScheduleRequestUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'schedule-request-inquiryID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextScheduleRequestDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'sofort-merchant-transactionID': z.int(),
        }),
      )
      .output(z.array(NoteTextSofortMerchantTransactionListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'sofort-merchant-transactionID': z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextSofortMerchantTransactionCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'sofort-merchant-transactionID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextSofortMerchantTransactionReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'sofort-merchant-transactionID': z.int(),
          itemId: z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextSofortMerchantTransactionUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'sofort-merchant-transactionID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextSofortMerchantTransactionDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          whitelistID: z.int(),
          'whitelist-resultID': z.int(),
        }),
      )
      .output(z.array(NoteTextWhitelistResultListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteText:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          whitelistID: z.int(),
          'whitelist-resultID': z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextWhitelistResultCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          whitelistID: z.int(),
          'whitelist-resultID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextWhitelistResultReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          whitelistID: z.int(),
          'whitelist-resultID': z.int(),
          itemId: z.int(),
          content: z
            .string()
            .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
            .exactOptional(),
        }),
      )
      .output(NoteTextWhitelistResultUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemId:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          whitelistID: z.int(),
          'whitelist-resultID': z.int(),
          itemId: z.int(),
        }),
      )
      .output(NoteTextWhitelistResultDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDNotificationFilterEmail: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(NotificationFilterEmailListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDNotificationFilterEmail: t.procedure
    .input(
      z.object({
        userID: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDNotificationFilterFailure: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(NotificationFilterFailureListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDNotificationFilterFailure: t.procedure
    .input(
      z.object({
        userID: z.int(),
        notification_filter_failed_ids: z
          .string()
          .meta({ description: 'The IDs to retry.', readOnly: false, writeOnly: true }),
      }),
    )
    .output(NotificationFilterFailureCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDNotificationFilterPush: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(NotificationFilterPushListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDNotificationFilterPush: t.procedure
    .input(
      z.object({
        userID: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDNotificationFilterUrl: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(NotificationFilterUrlListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDNotificationFilterUrl: t.procedure
    .input(
      z.object({
        userID: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDNotificationFilterUrl: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int() }))
    .output(z.array(NotificationFilterUrlMonetaryAccountListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDNotificationFilterUrl: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDOauthClientItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(OauthClientReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDOauthClientItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        itemId: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDOauthClient: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(OauthClientListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDOauthClient: t.procedure
    .input(
      z.object({
        userID: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPayment: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int() }))
    .output(z.array(PaymentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPayment: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        amount: AmountSchema.meta({
          description:
            'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        counterparty_alias: LabelMonetaryAccountSchema.meta({
          description:
            'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        alias: LabelMonetaryAccountSchema.meta({
          description:
            "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
        payment_arrival_expected: PaymentArrivalExpectedSchema.meta({
          description: 'Information about the expected arrival of the payment.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
        address_shipping: AddressSchema.meta({
          description: 'A shipping Address provided with the Payment, currently unused.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        address_billing: AddressSchema.meta({
          description: 'A billing Address provided with the Payment, currently unused.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        geolocation: GeolocationSchema.meta({
          description: 'The Geolocation where the Payment was done from.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        request_reference_split_the_bill: z
          .array(RequestInquiryReferenceSchema)
          .meta({
            description:
              'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
            readOnly: true,
            writeOnly: false,
          })
          .exactOptional(),
        balance_after_mutation: AmountSchema.meta({
          description: 'The new balance of the monetary account after the mutation.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        payment_auto_allocate_instance: PaymentAutoAllocateInstanceSchema.meta({
          description: 'A reference to the PaymentAutoAllocateInstance if it exists.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        payment_suspended_outgoing: PaymentSuspendedOutgoingSchema.meta({
          description: 'A reference to the PaymentSuspendedOutgoing if it exists.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        payment_fee: PaymentFeeSchema.meta({
          description: 'Incurred fee for the payment.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
      }),
    )
    .output(PaymentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(PaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDPayment:
    t.procedure
      .input(
        z.object({
          userID: z.int(),
          'monetary-accountID': z.int(),
          'mastercard-actionID': z.int(),
        }),
      )
      .output(z.array(MasterCardPaymentListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocate: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int() }))
    .output(z.array(PaymentAutoAllocateListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocate: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(PaymentAutoAllocateReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        itemId: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(PaymentAutoAllocateDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDPaymentAutoAllocate: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(PaymentAutoAllocateUserListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatch: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int() }))
    .output(z.array(PaymentBatchListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatch: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        payments: PaymentBatchAnchoredPaymentSchema.meta({
          description: 'The list of mutations that were made.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
      }),
    )
    .output(PaymentBatchCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(PaymentBatchReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        itemId: z.int(),
        payments: PaymentBatchAnchoredPaymentSchema.meta({
          description: 'The list of mutations that were made.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
      }),
    )
    .output(PaymentBatchUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDPaymentServiceProviderDraftPayment: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(PaymentServiceProviderDraftPaymentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDPaymentServiceProviderDraftPayment: t.procedure
    .input(
      z.object({
        userID: z.int(),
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
        amount: AmountSchema.meta({
          description: 'The Amount to transfer with the Payment. Must be bigger than 0.',
          readOnly: false,
          writeOnly: false,
        }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDPaymentServiceProviderDraftPaymentItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(PaymentServiceProviderDraftPaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDPaymentServiceProviderDraftPaymentItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        itemId: z.int(),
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
        amount: AmountSchema.meta({
          description: 'The Amount to transfer with the Payment. Must be bigger than 0.',
          readOnly: false,
          writeOnly: false,
        }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDPaymentServiceProviderIssuerTransaction: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(PaymentServiceProviderIssuerTransactionListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDPaymentServiceProviderIssuerTransaction: t.procedure
    .input(
      z.object({
        userID: z.int(),
        counterparty_alias: PointerSchema.meta({
          description: 'The counter party this transaction should be sent to.',
          readOnly: false,
          writeOnly: false,
        }),
        amount: AmountSchema.meta({
          description: 'The money amount of this transaction',
          readOnly: false,
          writeOnly: false,
        }),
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
            description:
              'The (optional) expiration time of the transaction. Defaults to 10 minutes.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDPaymentServiceProviderIssuerTransactionItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(PaymentServiceProviderIssuerTransactionReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDPaymentServiceProviderIssuerTransactionItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        itemId: z.int(),
        counterparty_alias: PointerSchema.meta({
          description: 'The counter party this transaction should be sent to.',
          readOnly: false,
          writeOnly: false,
        }),
        amount: AmountSchema.meta({
          description: 'The money amount of this transaction',
          readOnly: false,
          writeOnly: false,
        }),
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
            description:
              'The (optional) expiration time of the transaction. Defaults to 10 minutes.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInvoiceInvoiceIDPdfContent: t.procedure
    .input(z.object({ userID: z.int(), invoiceID: z.int() }))
    .output(z.array(InvoiceExportPdfContentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardCardIDReplace: t.procedure
    .input(
      z.object({
        userID: z.int(),
        cardID: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiry: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int() }))
    .output(z.array(RequestInquiryListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiry: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        amount_inquired: AmountSchema.meta({
          description: 'The requested amount.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        counterparty_alias: LabelMonetaryAccountSchema.meta({
          description:
            'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The description of the inquiry.',
            readOnly: false,
            writeOnly: false,
          })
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
        amount_responded: AmountSchema.meta({
          description: 'The responded amount.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        user_alias_created: LabelUserSchema.meta({
          description:
            "The label that's displayed to the counterparty with the mutation. Includes user.",
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        user_alias_revoked: LabelUserSchema.meta({
          description:
            "The label that's displayed to the counterparty with the mutation. Includes user.",
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
        address_shipping: AddressSchema.meta({
          description:
            'The shipping address provided by the accepting user if an address was requested.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        address_billing: AddressSchema.meta({
          description:
            'The billing address provided by the accepting user if an address was requested.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        geolocation: GeolocationSchema.meta({
          description: 'The geolocation where the payment was done.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        reference_split_the_bill: RequestReferenceSplitTheBillAnchorObjectSchema.meta({
          description:
            'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
      }),
    )
    .output(RequestInquiryCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(RequestInquiryReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        itemId: z.int(),
        amount_inquired: AmountSchema.meta({
          description: 'The requested amount.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        counterparty_alias: LabelMonetaryAccountSchema.meta({
          description:
            'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The description of the inquiry.',
            readOnly: false,
            writeOnly: false,
          })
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
        amount_responded: AmountSchema.meta({
          description: 'The responded amount.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        user_alias_created: LabelUserSchema.meta({
          description:
            "The label that's displayed to the counterparty with the mutation. Includes user.",
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        user_alias_revoked: LabelUserSchema.meta({
          description:
            "The label that's displayed to the counterparty with the mutation. Includes user.",
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
        address_shipping: AddressSchema.meta({
          description:
            'The shipping address provided by the accepting user if an address was requested.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        address_billing: AddressSchema.meta({
          description:
            'The billing address provided by the accepting user if an address was requested.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        geolocation: GeolocationSchema.meta({
          description: 'The geolocation where the payment was done.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        reference_split_the_bill: RequestReferenceSplitTheBillAnchorObjectSchema.meta({
          description:
            'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
      }),
    )
    .output(RequestInquiryUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatch: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int() }))
    .output(z.array(RequestInquiryBatchListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatch: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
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
        total_amount_inquired: AmountSchema.meta({
          description: 'The total amount originally inquired for this batch.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        event_id: z
          .int()
          .meta({
            description:
              "The ID of the associated event if the request batch was made using 'split the bill'.",
            readOnly: false,
            writeOnly: true,
          })
          .exactOptional(),
        reference_split_the_bill: RequestReferenceSplitTheBillAnchorObjectSchema.meta({
          description:
            'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
      }),
    )
    .output(RequestInquiryBatchCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(RequestInquiryBatchReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        itemId: z.int(),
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
        total_amount_inquired: AmountSchema.meta({
          description: 'The total amount originally inquired for this batch.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        event_id: z
          .int()
          .meta({
            description:
              "The ID of the associated event if the request batch was made using 'split the bill'.",
            readOnly: false,
            writeOnly: true,
          })
          .exactOptional(),
        reference_split_the_bill: RequestReferenceSplitTheBillAnchorObjectSchema.meta({
          description:
            'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
      }),
    )
    .output(RequestInquiryBatchUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(RequestResponseReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        itemId: z.int(),
        amount_responded: AmountSchema.meta({
          description: 'The Amount the RequestResponse was accepted with.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
            readOnly: false,
            writeOnly: false,
          })
          .exactOptional(),
        address_shipping: AddressSchema.meta({
          description:
            'The shipping address provided by the accepting user if an address was requested.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        address_billing: AddressSchema.meta({
          description:
            'The billing address provided by the accepting user if an address was requested.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
          .meta({
            description: 'The id of the Request Response.',
            readOnly: true,
            writeOnly: false,
          })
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
        user_refund_requested: LabelUserSchema.meta({
          description: 'The label of the user that requested the refund.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        monetary_account_id: z
          .int()
          .meta({
            description: 'The id of the MonetaryAccount the RequestResponse was received on.',
            readOnly: true,
            writeOnly: false,
          })
          .exactOptional(),
        amount_inquired: AmountSchema.meta({
          description: 'The requested Amount.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
            readOnly: true,
            writeOnly: false,
          })
          .exactOptional(),
        alias: LabelMonetaryAccountSchema.meta({
          description:
            'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        counterparty_alias: LabelMonetaryAccountSchema.meta({
          description:
            'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
        geolocation: GeolocationSchema.meta({
          description: 'The Geolocation where the RequestResponse was created.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
            description:
              'The ID of the monetary account this user prefers to pay the request from.',
            readOnly: true,
            writeOnly: false,
          })
          .exactOptional(),
      }),
    )
    .output(RequestResponseUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponse: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int() }))
    .output(z.array(RequestResponseListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(ScheduleReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedule: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int() }))
    .output(z.array(ScheduleListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDSchedule: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(ScheduleUserListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        scheduleID: z.int(),
        itemId: z.int(),
      }),
    )
    .output(ScheduleInstanceReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        scheduleID: z.int(),
        itemId: z.int(),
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
        scheduled_object: ScheduleAnchorObjectSchema.meta({
          description: 'The scheduled object. (Payment, PaymentBatch)',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        result_object: ScheduleInstanceAnchorObjectSchema.meta({
          description: 'The result object of this schedule instance. (Payment, PaymentBatch)',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstance: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), scheduleID: z.int() }))
    .output(z.array(ScheduleInstanceListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePayment: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int() }))
    .output(z.array(SchedulePaymentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePayment: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        payment: SchedulePaymentEntrySchema.meta({
          description: 'The payment details.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        schedule: ScheduleSchema.meta({
          description: 'The schedule details.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(SchedulePaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        itemId: z.int(),
        payment: SchedulePaymentEntrySchema.meta({
          description: 'The payment details.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        schedule: ScheduleSchema.meta({
          description: 'The schedule details.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(SchedulePaymentDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(SchedulePaymentBatchReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        itemId: z.int(),
        payments: z
          .array(SchedulePaymentEntrySchema)
          .meta({ description: 'The payment details.', readOnly: false, writeOnly: false })
          .exactOptional(),
        schedule: ScheduleSchema.meta({
          description: 'The schedule details.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
      }),
    )
    .output(SchedulePaymentBatchUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(SchedulePaymentBatchDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatch: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        payments: z
          .array(SchedulePaymentEntrySchema)
          .meta({ description: 'The payment details.', readOnly: false, writeOnly: false })
          .exactOptional(),
        schedule: ScheduleSchema.meta({
          description: 'The schedule details.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
      }),
    )
    .output(SchedulePaymentBatchCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiry: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int() }))
    .output(z.array(ShareInviteMonetaryAccountInquiryListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiry: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        counter_user_alias: LabelUserSchema.meta({
          description: 'The label of the user to share with.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        share_detail: ShareDetailSchema.meta({
          description:
            'DEPRECATED: USE `access_type` INSTEAD | The share details. Only one of these objects may be passed.',
          readOnly: false,
          writeOnly: true,
        }).exactOptional(),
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
        alias: LabelMonetaryAccountSchema.meta({
          description: "The label of the monetary account that's being shared.",
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        user_alias_created: LabelUserSchema.meta({
          description: 'The user who created the share.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        user_alias_revoked: LabelUserSchema.meta({
          description: 'The user who revoked the share.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiryItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(ShareInviteMonetaryAccountInquiryReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiryItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        itemId: z.int(),
        counter_user_alias: LabelUserSchema.meta({
          description: 'The label of the user to share with.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
        share_detail: ShareDetailSchema.meta({
          description:
            'DEPRECATED: USE `access_type` INSTEAD | The share details. Only one of these objects may be passed.',
          readOnly: false,
          writeOnly: true,
        }).exactOptional(),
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
        alias: LabelMonetaryAccountSchema.meta({
          description: "The label of the monetary account that's being shared.",
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        user_alias_created: LabelUserSchema.meta({
          description: 'The user who created the share.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        user_alias_revoked: LabelUserSchema.meta({
          description: 'The user who revoked the share.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDShareInviteMonetaryAccountResponseItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(ShareInviteMonetaryAccountResponseReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDShareInviteMonetaryAccountResponseItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        itemId: z.int(),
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
        counter_alias: LabelMonetaryAccountSchema.meta({
          description: 'The monetary account and user who created the share.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        user_alias_cancelled: LabelUserSchema.meta({
          description: 'The user who cancelled the share if it has been revoked or rejected.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
        share_detail: ShareDetailSchema.meta({
          description: 'The share details.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        access_type: z
          .string()
          .meta({
            description:
              'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
            readOnly: true,
            writeOnly: false,
          })
          .exactOptional(),
        relation_user: RelationUserSchema.meta({
          description: 'All of the relation users towards this MA.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDShareInviteMonetaryAccountResponse: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(ShareInviteMonetaryAccountResponseListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(SofortMerchantTransactionReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransaction: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int() }))
    .output(z.array(SofortMerchantTransactionListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatement: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        eventID: z.int(),
        body: ExportStatementPaymentSchema,
      }),
    )
    .output(ExportStatementPaymentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatementItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'monetary-accountID': z.int(),
        eventID: z.int(),
        itemId: z.int(),
      }),
    )
    .output(ExportStatementPaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(BankSwitchServiceNetherlandsIncomingPaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTokenQrRequestIdeal: t.procedure
    .input(
      z.object({
        userID: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTokenQrRequestSofort: t.procedure
    .input(
      z.object({
        userID: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseCurrency: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(TransferwiseCurrencyListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseQuote: t.procedure
    .input(
      z.object({
        userID: z.int(),
        currency_source: z
          .string()
          .meta({ description: 'The source currency.', readOnly: false, writeOnly: true }),
        currency_target: z
          .string()
          .meta({ description: 'The target currency.', readOnly: false, writeOnly: true }),
        amount_source: AmountSchema.meta({
          description: 'The source amount.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        amount_target: AmountSchema.meta({
          description: 'The target amount.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
          .meta({
            description: 'The quote id Transferwise needs.',
            readOnly: true,
            writeOnly: false,
          })
          .exactOptional(),
        amount_fee: AmountSchema.meta({
          description: 'The fee amount.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(TransferwiseQuoteReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseQuoteTemporary: t.procedure
    .input(
      z.object({
        userID: z.int(),
        currency_source: z
          .string()
          .meta({ description: 'The source currency.', readOnly: false, writeOnly: true }),
        currency_target: z
          .string()
          .meta({ description: 'The target currency.', readOnly: false, writeOnly: true }),
        amount_source: AmountSchema.meta({
          description: 'The source amount. Required if target amount is left empty.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        amount_target: AmountSchema.meta({
          description: 'The target amount. Required if source amount is left empty.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
      }),
    )
    .output(TransferwiseQuoteTemporaryCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteTemporaryItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(TransferwiseQuoteTemporaryReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipient: t.procedure
    .input(z.object({ userID: z.int(), 'transferwise-quoteID': z.int() }))
    .output(z.array(TransferwiseAccountQuoteListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipient: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'transferwise-quoteID': z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientItemId: t.procedure
    .input(z.object({ userID: z.int(), 'transferwise-quoteID': z.int(), itemId: z.int() }))
    .output(TransferwiseAccountQuoteReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientItemId: t.procedure
    .input(z.object({ userID: z.int(), 'transferwise-quoteID': z.int(), itemId: z.int() }))
    .output(TransferwiseAccountQuoteDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientRequirement: t.procedure
    .input(z.object({ userID: z.int(), 'transferwise-quoteID': z.int() }))
    .output(z.array(TransferwiseAccountRequirementListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientRequirement: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'transferwise-quoteID': z.int(),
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
          .meta({
            description: 'The name of the account holder.',
            readOnly: false,
            writeOnly: true,
          }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransfer: t.procedure
    .input(z.object({ userID: z.int(), 'transferwise-quoteID': z.int() }))
    .output(z.array(TransferwiseTransferListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransfer: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'transferwise-quoteID': z.int(),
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
        alias: LabelMonetaryAccountSchema.meta({
          description:
            "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        counterparty_alias: LabelMonetaryAccountSchema.meta({
          description:
            'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
        amount_source: AmountSchema.meta({
          description: 'The source amount.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
        amount_target: AmountSchema.meta({
          description: 'The target amount.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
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
        quote: TransferwiseQuoteSchema.meta({
          description: 'The quote details used to created the payment.',
          readOnly: true,
          writeOnly: false,
        }).exactOptional(),
      }),
    )
    .output(TransferwiseTransferCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferItemId: t.procedure
    .input(z.object({ userID: z.int(), 'transferwise-quoteID': z.int(), itemId: z.int() }))
    .output(TransferwiseTransferReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferRequirement: t.procedure
    .input(
      z.object({
        userID: z.int(),
        'transferwise-quoteID': z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseUser: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(TransferwiseUserListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseUser: t.procedure
    .input(
      z.object({
        userID: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTreeProgress: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(TreeProgressListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserItemId: t.procedure
    .input(z.object({ itemId: z.int() }))
    .output(UserReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUser: t.procedure.output(z.array(UserListingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserUserIDWhitelistSddItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(WhitelistSddReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDWhitelistSdd: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(WhitelistSddListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistSddItemId: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int(), itemId: z.int() }))
    .output(WhitelistSddMonetaryAccountPayingReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistSdd: t.procedure
    .input(z.object({ userID: z.int(), 'monetary-accountID': z.int() }))
    .output(z.array(WhitelistSddMonetaryAccountPayingListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDWhitelistSddOneOffItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(WhitelistSddOneOffReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDWhitelistSddOneOffItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        itemId: z.int(),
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
        maximum_amount_per_month: AmountSchema.meta({
          description:
            'The maximum amount of money that is allowed to be deducted per month based on the whitelist.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        maximum_amount_per_payment: AmountSchema.meta({
          description:
            'The maximum amount of money that is allowed to be deducted per payment based on the whitelist.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDWhitelistSddOneOffItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(WhitelistSddOneOffDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDWhitelistSddOneOff: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(WhitelistSddOneOffListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDWhitelistSddOneOff: t.procedure
    .input(
      z.object({
        userID: z.int(),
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
        maximum_amount_per_month: AmountSchema.meta({
          description:
            'The maximum amount of money that is allowed to be deducted per month based on the whitelist.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        maximum_amount_per_payment: AmountSchema.meta({
          description:
            'The maximum amount of money that is allowed to be deducted per payment based on the whitelist.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDWhitelistSddRecurringItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(WhitelistSddRecurringReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDWhitelistSddRecurringItemId: t.procedure
    .input(
      z.object({
        userID: z.int(),
        itemId: z.int(),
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
        maximum_amount_per_month: AmountSchema.meta({
          description:
            'The maximum amount of money that is allowed to be deducted per month based on the whitelist.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        maximum_amount_per_payment: AmountSchema.meta({
          description:
            'The maximum amount of money that is allowed to be deducted per payment based on the whitelist.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDWhitelistSddRecurringItemId: t.procedure
    .input(z.object({ userID: z.int(), itemId: z.int() }))
    .output(WhitelistSddRecurringDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDWhitelistSddRecurring: t.procedure
    .input(z.object({ userID: z.int() }))
    .output(z.array(WhitelistSddRecurringListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDWhitelistSddRecurring: t.procedure
    .input(
      z.object({
        userID: z.int(),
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
        maximum_amount_per_month: AmountSchema.meta({
          description:
            'The maximum amount of money that is allowed to be deducted per month based on the whitelist.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
        maximum_amount_per_payment: AmountSchema.meta({
          description:
            'The maximum amount of money that is allowed to be deducted per payment based on the whitelist.',
          readOnly: false,
          writeOnly: false,
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
