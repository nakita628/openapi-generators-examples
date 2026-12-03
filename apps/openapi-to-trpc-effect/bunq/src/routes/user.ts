import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(AdditionalTransactionInformationCategoryListingSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDAdditionalTransactionInformationCategoryUserDefined: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          category: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The category.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          status: Schema.String.annotate({
            description:
              'Whether this category is active. Only relevant for user-defined categories.',
            readOnly: false,
            writeOnly: true,
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the category.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The color of the category.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          icon: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The icon of the category.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(AdditionalTransactionInformationCategoryUserDefinedCreateSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDAttachment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          body: AttachmentMonetaryAccountSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentMonetaryAccountCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDAttachmentItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentUserReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDBillingContractSubscription: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BillingContractSubscriptionListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDBunqmeFundraiserProfileItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BunqMeFundraiserProfileUserReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDBunqmeFundraiserProfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BunqMeFundraiserProfileUserListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BunqMeFundraiserResultReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTab: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BunqMeTabListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTab: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          bunqme_tab_entry: BunqMeTabEntrySchema.annotate({
            description: 'The bunq.me entry containing the payment information.',
            readOnly: false,
            writeOnly: false,
          }),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The status of the bunq.me. Ignored in POST requests but can be used for cancelling the bunq.me by setting status as CANCELLED with a PUT request.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          event_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The ID of the related event if the bunqMeTab made by 'split' functionality.",
              readOnly: false,
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BunqMeTabCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BunqMeTabReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          bunqme_tab_entry: BunqMeTabEntrySchema.annotate({
            description: 'The bunq.me entry containing the payment information.',
            readOnly: false,
            writeOnly: false,
          }),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The status of the bunq.me. Ignored in POST requests but can be used for cancelling the bunq.me by setting status as CANCELLED with a PUT request.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          event_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The ID of the related event if the bunqMeTab made by 'split' functionality.",
              readOnly: false,
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BunqMeTabUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabResultResponseItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BunqMeTabResultResponseReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDOauthClientOauthClientIDCallbackUrlItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'oauth-clientID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OauthCallbackUrlReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDOauthClientOauthClientIDCallbackUrlItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'oauth-clientID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          url: Schema.String.annotate({
            description: 'The URL for this callback.',
            readOnly: false,
            writeOnly: false,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OauthCallbackUrlUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDOauthClientOauthClientIDCallbackUrlItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'oauth-clientID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OauthCallbackUrlDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDOauthClientOauthClientIDCallbackUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'oauth-clientID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OauthCallbackUrlListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDOauthClientOauthClientIDCallbackUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'oauth-clientID': Schema.Number.check(Schema.isInt()),
          url: Schema.String.annotate({
            description: 'The URL for this callback.',
            readOnly: false,
            writeOnly: false,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OauthCallbackUrlCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CardReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDCardItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          pin_code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The plaintext pin code. Requests require encryption to be enabled.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          activation_code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'DEPRECATED: Activate a card by setting status to ACTIVE when the order_status is ACCEPTED_FOR_PRODUCTION.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN or CANCELLED, and can only be set to LOST/STOLEN/CANCELLED when order status is ACCEPTED_FOR_PRODUCTION/DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Can only be set to DEACTIVATED after initial activation, i.e. order_status is DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Mind that all the possible choices (apart from ACTIVE and DEACTIVATED) are permanent and cannot be changed after.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          order_status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The order status to set for the card. Set to CARD_REQUEST_PENDING to get a virtual card produced.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          card_limit: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The spending limit for the card.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          card_limit_atm: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The ATM spending limit for the card.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          country_permission: Schema.optionalKey(
            Schema.Array(CardCountryPermissionSchema).annotate({
              description:
                'The countries for which to grant (temporary) permissions to use the card.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          pin_code_assignment: Schema.optionalKey(
            Schema.Array(CardPinAssignmentSchema).annotate({
              description: 'Array of Types, PINs, account IDs assigned to the card.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          primary_account_numbers: Schema.optionalKey(
            Schema.Array(CardPrimaryAccountNumberSchema).annotate({
              description: 'Array of PANs and their attributes.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          monetary_account_id_fallback: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          preferred_name_on_card: Schema.optionalKey(
            Schema.String.annotate({
              description: "The user's preferred name as it will be on the card.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          second_line: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The second line of text on the card',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          cancellation_reason: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The reason for card cancellation.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CardUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCard: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CardListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          cards: Schema.Array(CardBatchEntrySchema).annotate({
            description: 'The cards that need to be updated.',
            readOnly: false,
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CardBatchCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardBatchReplace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          cards: Schema.Array(CardBatchReplaceEntrySchema).annotate({
            description: 'The cards that need to be replaced.',
            readOnly: false,
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CardBatchReplaceCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardCredit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          first_line: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The first line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          second_line: Schema.String.annotate({
            description:
              'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
            readOnly: false,
            writeOnly: true,
          }),
          name_on_card: Schema.String.annotate({
            description:
              "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
            readOnly: false,
            writeOnly: true,
          }),
          preferred_name_on_card: Schema.optionalKey(
            Schema.String.annotate({
              description: "The user's preferred name that can be put on the card.",
              readOnly: false,
              writeOnly: true,
            }),
          ),
          alias: Schema.optionalKey(
            PointerSchema.annotate({
              description:
                'The pointer to the monetary account that will be connected at first with the card. Its IBAN code is also the one that will be printed on the card itself. The pointer must be of type IBAN.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          type: Schema.String.annotate({
            description: 'The type of card to order. Can be MASTERCARD.',
            readOnly: false,
            writeOnly: true,
          }),
          product_type: Schema.String.annotate({
            description: 'The product type of the card to order.',
            readOnly: false,
            writeOnly: true,
          }),
          pin_code_assignment: Schema.optionalKey(
            Schema.Array(CardPinAssignmentSchema).annotate({
              description: 'Array of Types, PINs, account IDs assigned to the card.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          monetary_account_id_fallback: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          order_status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CardCreditCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardDebit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          second_line: Schema.String.annotate({
            description:
              'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
            readOnly: false,
            writeOnly: true,
          }),
          name_on_card: Schema.String.annotate({
            description:
              "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
            readOnly: false,
            writeOnly: true,
          }),
          preferred_name_on_card: Schema.optionalKey(
            Schema.String.annotate({
              description: "The user's preferred name that can be put on the card.",
              readOnly: false,
              writeOnly: true,
            }),
          ),
          alias: Schema.optionalKey(
            PointerSchema.annotate({
              description:
                'The pointer to the monetary account that will be connected at first with the card. Its IBAN code is also the one that will be printed on the card itself. The pointer must be of type IBAN.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          type: Schema.String.annotate({
            description: 'The type of card to order. Can be MAESTRO or MASTERCARD.',
            readOnly: false,
            writeOnly: true,
          }),
          product_type: Schema.String.annotate({
            description: 'The product type of the card to order.',
            readOnly: false,
            writeOnly: true,
          }),
          pin_code_assignment: Schema.optionalKey(
            Schema.Array(CardPinAssignmentSchema).annotate({
              description: 'Array of Types, PINs, account IDs assigned to the card.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          monetary_account_id_fallback: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          order_status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CardDebitCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CardNameListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCertificatePinned: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CertificatePinnedListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCertificatePinned: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          certificate_chain: Schema.Array(CertificateSchema).annotate({
            description: 'The certificate chain in .PEM format.',
            readOnly: false,
            writeOnly: false,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CertificatePinnedCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCertificatePinnedItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CertificatePinnedReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDCertificatePinnedItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CertificatePinnedDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDChallengeRequestItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MasterCardIdentityCheckChallengeRequestUserReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDChallengeRequestItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          status: Schema.String.annotate({
            description:
              'The status of the identity check. Can be ACCEPTED_PENDING_RESPONSE or REJECTED_PENDING_RESPONSE.',
            readOnly: false,
            writeOnly: false,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MasterCardIdentityCheckChallengeRequestUserUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCompany: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CompanyListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCompany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          name: Schema.String.annotate({
            description: 'The company name.',
            readOnly: false,
            writeOnly: true,
          }),
          address_main: AddressSchema.annotate({
            description: "The company's main address.",
            readOnly: false,
            writeOnly: true,
          }),
          address_postal: AddressSchema.annotate({
            description: "The company's postal address.",
            readOnly: false,
            writeOnly: true,
          }),
          country: Schema.String.annotate({
            description: 'The country where the company is registered.',
            readOnly: false,
            writeOnly: true,
          }),
          ubo: Schema.optionalKey(
            Schema.Array(UboSchema).annotate({
              description:
                "The names and birth dates of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
              readOnly: false,
              writeOnly: true,
            }),
          ),
          chamber_of_commerce_number: Schema.optionalKey(
            Schema.String.annotate({
              description: "The company's chamber of commerce number.",
              readOnly: false,
              writeOnly: true,
            }),
          ),
          legal_form: Schema.String.annotate({
            description: "The company's legal form.",
            readOnly: false,
            writeOnly: true,
          }),
          subscription_type: Schema.String.annotate({
            description: 'The subscription type for the company.',
            readOnly: false,
            writeOnly: true,
          }),
          avatar_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: "The public UUID of the company's avatar.",
              readOnly: false,
              writeOnly: true,
            }),
          ),
          vat_number: Schema.optionalKey(
            CompanyVatNumberSchema.annotate({
              description: 'DEPRECATED All the vat numbers of the company',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          vat_numbers: Schema.optionalKey(
            Schema.Array(CompanyVatNumberSchema).annotate({
              description: 'All the vat numbers of the company',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          signup_track_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of signup track the user is following.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompanyCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCompanyItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompanyReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDCompanyItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          name: Schema.String.annotate({
            description: 'The company name.',
            readOnly: false,
            writeOnly: true,
          }),
          address_main: AddressSchema.annotate({
            description: "The company's main address.",
            readOnly: false,
            writeOnly: true,
          }),
          address_postal: AddressSchema.annotate({
            description: "The company's postal address.",
            readOnly: false,
            writeOnly: true,
          }),
          country: Schema.String.annotate({
            description: 'The country where the company is registered.',
            readOnly: false,
            writeOnly: true,
          }),
          ubo: Schema.optionalKey(
            Schema.Array(UboSchema).annotate({
              description:
                "The names and birth dates of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
              readOnly: false,
              writeOnly: true,
            }),
          ),
          chamber_of_commerce_number: Schema.optionalKey(
            Schema.String.annotate({
              description: "The company's chamber of commerce number.",
              readOnly: false,
              writeOnly: true,
            }),
          ),
          legal_form: Schema.String.annotate({
            description: "The company's legal form.",
            readOnly: false,
            writeOnly: true,
          }),
          subscription_type: Schema.String.annotate({
            description: 'The subscription type for the company.',
            readOnly: false,
            writeOnly: true,
          }),
          avatar_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: "The public UUID of the company's avatar.",
              readOnly: false,
              writeOnly: true,
            }),
          ),
          vat_number: Schema.optionalKey(
            CompanyVatNumberSchema.annotate({
              description: 'DEPRECATED All the vat numbers of the company',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          vat_numbers: Schema.optionalKey(
            Schema.Array(CompanyVatNumberSchema).annotate({
              description: 'All the vat numbers of the company',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          signup_track_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of signup track the user is following.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompanyUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDConfirmationOfFunds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          pointer_iban: PointerSchema.annotate({
            description: "The pointer (IBAN) of the account we're querying.",
            readOnly: false,
            writeOnly: true,
          }),
          amount: AmountSchema.annotate({
            description: 'The amount we want to check for.',
            readOnly: false,
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConfirmationOfFundsCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDChatConversationChatConversationIDAttachmentAttachmentIDContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'chat-conversationID': Schema.Number.check(Schema.isInt()),
          attachmentID: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AttachmentConversationContentListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDAttachmentAttachmentIDContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          attachmentID: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AttachmentMonetaryAccountContentListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDAttachmentAttachmentIDContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          attachmentID: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AttachmentUserContentListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDExportAnnualOverviewExportAnnualOverviewIDContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'export-annual-overviewID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExportAnnualOverviewContentListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDExportRibExportRibIDContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          'export-ribID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExportRibContentListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCardExportStatementCardIDContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          cardID: Schema.Number.check(Schema.isInt()),
          'export-statement-cardID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExportStatementCardContentListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementCustomerStatementIDContent:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'customer-statementID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(ExportStatementContentListingSchema)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatementStatementIDContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          eventID: Schema.Number.check(Schema.isInt()),
          statementID: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExportStatementPaymentContentListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCredentialPasswordIpItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserCredentialPasswordIpReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCredentialPasswordIp: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserCredentialPasswordIpListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCurrencyCloudBeneficiary: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CurrencyCloudBeneficiaryListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCurrencyCloudBeneficiary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          name: Schema.String.annotate({
            description: 'The name of the beneficiary.',
            readOnly: false,
            writeOnly: false,
          }),
          country: Schema.String.annotate({
            description: 'The country of the beneficiary.',
            readOnly: false,
            writeOnly: true,
          }),
          currency: Schema.String.annotate({
            description: 'The currency of the beneficiary.',
            readOnly: false,
            writeOnly: false,
          }),
          payment_type: Schema.String.annotate({
            description: 'The payment type this requirement is for.',
            readOnly: false,
            writeOnly: true,
          }),
          legal_entity_type: Schema.String.annotate({
            description: 'The legal entity type of the beneficiary.',
            readOnly: false,
            writeOnly: true,
          }),
          all_field: Schema.Array(Schema.String).annotate({
            description:
              'All fields that were required by CurrencyCloud. Obtained through the CurrencyCloudBeneficiaryRequirement listing.',
            readOnly: false,
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CurrencyCloudBeneficiaryCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCurrencyCloudBeneficiaryItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CurrencyCloudBeneficiaryReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCurrencyCloudBeneficiaryRequirement: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Array(CurrencyCloudBeneficiaryRequirementListingSchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDCurrencyCloudPaymentQuote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          pointers: Schema.Array(PointerSchema).annotate({
            description: 'The points we want to know the fees for.',
            readOnly: false,
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CurrencyCloudPaymentQuoteCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CurrencyConversionListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CurrencyConversionReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          amount: AmountSchema.annotate({
            description: 'The amount to convert.',
            readOnly: false,
            writeOnly: true,
          }),
          currency_source: Schema.String.annotate({
            description: 'The currency we are converting.',
            readOnly: false,
            writeOnly: true,
          }),
          currency_target: Schema.String.annotate({
            description: 'The currency we are converting towards.',
            readOnly: false,
            writeOnly: true,
          }),
          order_type: Schema.String.annotate({
            description: 'The type of the quote, SELL or BUY.',
            readOnly: false,
            writeOnly: true,
          }),
          counterparty_alias: PointerSchema.annotate({
            description: 'The Alias of the party we are transferring the money to.',
            readOnly: false,
            writeOnly: true,
          }),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status of the quote.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CurrencyConversionQuoteCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuoteItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CurrencyConversionQuoteReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuoteItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          amount: AmountSchema.annotate({
            description: 'The amount to convert.',
            readOnly: false,
            writeOnly: true,
          }),
          currency_source: Schema.String.annotate({
            description: 'The currency we are converting.',
            readOnly: false,
            writeOnly: true,
          }),
          currency_target: Schema.String.annotate({
            description: 'The currency we are converting towards.',
            readOnly: false,
            writeOnly: true,
          }),
          order_type: Schema.String.annotate({
            description: 'The type of the quote, SELL or BUY.',
            readOnly: false,
            writeOnly: true,
          }),
          counterparty_alias: PointerSchema.annotate({
            description: 'The Alias of the party we are transferring the money to.',
            readOnly: false,
            writeOnly: true,
          }),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status of the quote.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CurrencyConversionQuoteUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExportStatementListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          statement_format: Schema.String.annotate({
            description: 'The format type of statement. Allowed values: MT940, CSV, PDF.',
            readOnly: false,
            writeOnly: false,
          }),
          date_start: Schema.String.annotate({
            description: 'The start date for making statements.',
            readOnly: false,
            writeOnly: false,
          }),
          date_end: Schema.String.annotate({
            description: 'The end date for making statements.',
            readOnly: false,
            writeOnly: false,
          }),
          regional_format: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          include_attachment: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Only for PDF exports. Includes attachments to mutations in the export, such as scanned receipts.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportStatementCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportStatementReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportStatementDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDDefinition:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'payment-auto-allocateID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(PaymentAutoAllocateDefinitionListingSchema)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPayment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DraftPaymentListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDDraftPayment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status of the DraftPayment.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          entries: Schema.Array(DraftPaymentEntrySchema).annotate({
            description:
              'The list of entries in the DraftPayment. Each entry will result in a payment when the DraftPayment is accepted.',
            readOnly: false,
            writeOnly: false,
          }),
          previous_updated_timestamp: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The last updated_timestamp that you received for this DraftPayment. This needs to be provided to prevent race conditions.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          number_of_required_accepts: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The number of accepts that are required for the draft payment to receive status ACCEPTED. Currently only 1 is valid.',
            readOnly: false,
            writeOnly: true,
          }),
          schedule: Schema.optionalKey(
            ScheduleSchema.annotate({
              description: 'The schedule details when creating or updating a scheduled payment.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DraftPaymentCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DraftPaymentReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status of the DraftPayment.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          entries: Schema.Array(DraftPaymentEntrySchema).annotate({
            description:
              'The list of entries in the DraftPayment. Each entry will result in a payment when the DraftPayment is accepted.',
            readOnly: false,
            writeOnly: false,
          }),
          previous_updated_timestamp: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The last updated_timestamp that you received for this DraftPayment. This needs to be provided to prevent race conditions.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          number_of_required_accepts: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The number of accepts that are required for the draft payment to receive status ACCEPTED. Currently only 1 is valid.',
            readOnly: false,
            writeOnly: true,
          }),
          schedule: Schema.optionalKey(
            ScheduleSchema.annotate({
              description: 'The schedule details when creating or updating a scheduled payment.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DraftPaymentUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDEventItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDEvent: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EventListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDExportAnnualOverview: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExportAnnualOverviewListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDExportAnnualOverview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          year: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The year for which the overview is.',
            readOnly: false,
            writeOnly: false,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportAnnualOverviewCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDExportAnnualOverviewItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportAnnualOverviewReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDExportAnnualOverviewItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportAnnualOverviewDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDExportRib: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExportRibListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDExportRib: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          body: ExportRibSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportRibCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDExportRibItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportRibReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDExportRibItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportRibDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCardItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          cardID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportStatementCardReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          cardID: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExportStatementCardListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCardCsv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          cardID: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExportStatementCardCsvListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardCardIDExportStatementCardCsv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          cardID: Schema.Number.check(Schema.isInt()),
          date_start: Schema.String.annotate({
            description: 'The start date for making statements.',
            readOnly: false,
            writeOnly: false,
          }),
          date_end: Schema.String.annotate({
            description: 'The end date for making statements.',
            readOnly: false,
            writeOnly: false,
          }),
          regional_format: Schema.String.annotate({
            description:
              'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
            readOnly: false,
            writeOnly: false,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportStatementCardCsvCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCardCsvItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          cardID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportStatementCardCsvReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDCardCardIDExportStatementCardCsvItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          cardID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportStatementCardCsvDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCardPdf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          cardID: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExportStatementCardPdfListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardCardIDExportStatementCardPdf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          cardID: Schema.Number.check(Schema.isInt()),
          date_start: Schema.String.annotate({
            description: 'The start date for making statements.',
            readOnly: false,
            writeOnly: false,
          }),
          date_end: Schema.String.annotate({
            description: 'The end date for making statements.',
            readOnly: false,
            writeOnly: false,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportStatementCardPdfCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCardPdfItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          cardID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportStatementCardPdfReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDCardCardIDExportStatementCardPdfItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          cardID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportStatementCardPdfDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDFeatureAnnouncementItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureAnnouncementReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDGeneratedCvc2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          cardID: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CardGeneratedCvc2ListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardCardIDGeneratedCvc2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          cardID: Schema.Number.check(Schema.isInt()),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of generated cvc2. Can be STATIC or GENERATED.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CardGeneratedCvc2CreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDGeneratedCvc2ItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          cardID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CardGeneratedCvc2ReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDCardCardIDGeneratedCvc2ItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          cardID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of generated cvc2. Can be STATIC or GENERATED.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CardGeneratedCvc2UpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransaction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IdealMerchantTransactionListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransaction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          amount_requested: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The requested amount of money to add.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          issuer: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The BIC of the issuer.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          monetary_account_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The id of the monetary account this ideal merchant transaction links to.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          alias: Schema.optionalKey(
            LabelMonetaryAccountSchema.annotate({
              description: 'The alias of the monetary account to add money to.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          counterparty_alias: Schema.optionalKey(
            LabelMonetaryAccountSchema.annotate({
              description: 'The alias of the monetary account the money comes from.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          amount_guaranteed: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                'In case of a successful transaction, the amount of money that will be transferred.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          expiration: Schema.optionalKey(
            Schema.String.annotate({
              description: 'When the transaction will expire.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          issuer_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Name of the issuer.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          issuer_authentication_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL to visit to ',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          purchase_identifier: Schema.optionalKey(
            Schema.String.annotate({
              description: "The 'purchase ID' of the iDEAL transaction.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status of the transaction.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          status_timestamp: Schema.optionalKey(
            Schema.String.annotate({
              description: 'When the status was last updated.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          transaction_identifier: Schema.optionalKey(
            Schema.String.annotate({
              description: "The 'transaction ID' of the iDEAL transaction.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdealMerchantTransactionCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdealMerchantTransactionReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInsightPreferenceDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InsightPreferenceDateListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInsights: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InsightListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInsightsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InsightEventListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDInstance:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'payment-auto-allocateID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(PaymentAutoAllocateInstanceListingSchema)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDInstanceItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'payment-auto-allocateID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(PaymentAutoAllocateInstanceReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDInvoice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InvoiceListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDInvoiceItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInvoice: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InvoiceByUserListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInvoiceItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceByUserReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInvoiceInvoiceIDInvoiceExportItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          invoiceID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceExportPdfReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDInvoiceInvoiceIDInvoiceExportItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          invoiceID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          body: InvoiceExportPdfSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceExportPdfUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDInvoiceInvoiceIDInvoiceExportItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          invoiceID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceExportPdfDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDInvoiceInvoiceIDInvoiceExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          invoiceID: Schema.Number.check(Schema.isInt()),
          body: InvoiceExportPdfSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceExportPdfCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCredentialPasswordIpCredentialPasswordIpIDIpItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'credential-password-ipID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermittedIpReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDCredentialPasswordIpCredentialPasswordIpIDIpItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'credential-password-ipID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          ip: Schema.String.annotate({
            description: 'The IP address.',
            readOnly: false,
            writeOnly: false,
          }),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermittedIpUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCredentialPasswordIpCredentialPasswordIpIDIp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'credential-password-ipID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PermittedIpListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCredentialPasswordIpCredentialPasswordIpIDIp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'credential-password-ipID': Schema.Number.check(Schema.isInt()),
          ip: Schema.String.annotate({
            description: 'The IP address.',
            readOnly: false,
            writeOnly: false,
          }),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermittedIpCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDLegalName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserLegalNameListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDLimit: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomerLimitListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MasterCardActionReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MasterCardActionListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonetaryAccountReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MonetaryAccountListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountBank: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MonetaryAccountBankListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountBank: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          daily_limit: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          avatar_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The UUID of the Avatar of the MonetaryAccountBank.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          sub_status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          reason_description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The legal name of the user / company using this monetary account.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          setting: Schema.optionalKey(
            MonetaryAccountSettingSchema.annotate({
              description: 'The settings of the MonetaryAccountBank.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          country_iban: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The country of the monetary account IBAN.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the MonetaryAccountBank.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the MonetaryAccountBank's creation.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the MonetaryAccountBank's last update.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          avatar: Schema.optionalKey(
            AvatarSchema.annotate({
              description: 'The Avatar of the MonetaryAccountBank.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          overdraft_limit: Schema.optionalKey(
            AmountSchema.annotate({
              description: "The maximum Amount the MonetaryAccountBank can be 'in the red'.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          balance: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The current available balance Amount of the MonetaryAccountBank.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          alias: Schema.optionalKey(
            Schema.Array(PointerSchema).annotate({
              description: 'The Aliases for the MonetaryAccountBank.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          public_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: "The MonetaryAccountBank's public UUID.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the User who owns the MonetaryAccountBank.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          monetary_account_profile: Schema.optionalKey(
            MonetaryAccountProfileSchema.annotate({
              description: 'The profile of the account.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          all_auto_save_id: Schema.optionalKey(
            Schema.Array(BunqIdSchema).annotate({
              description: 'The ids of the AutoSave.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonetaryAccountBankCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountBankItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonetaryAccountBankReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountBankItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          daily_limit: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          avatar_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The UUID of the Avatar of the MonetaryAccountBank.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          sub_status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          reason_description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The legal name of the user / company using this monetary account.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          setting: Schema.optionalKey(
            MonetaryAccountSettingSchema.annotate({
              description: 'The settings of the MonetaryAccountBank.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          country_iban: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The country of the monetary account IBAN.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the MonetaryAccountBank.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the MonetaryAccountBank's creation.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the MonetaryAccountBank's last update.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          avatar: Schema.optionalKey(
            AvatarSchema.annotate({
              description: 'The Avatar of the MonetaryAccountBank.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          overdraft_limit: Schema.optionalKey(
            AmountSchema.annotate({
              description: "The maximum Amount the MonetaryAccountBank can be 'in the red'.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          balance: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The current available balance Amount of the MonetaryAccountBank.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          alias: Schema.optionalKey(
            Schema.Array(PointerSchema).annotate({
              description: 'The Aliases for the MonetaryAccountBank.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          public_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: "The MonetaryAccountBank's public UUID.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the User who owns the MonetaryAccountBank.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          monetary_account_profile: Schema.optionalKey(
            MonetaryAccountProfileSchema.annotate({
              description: 'The profile of the account.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          all_auto_save_id: Schema.optionalKey(
            Schema.Array(BunqIdSchema).annotate({
              description: 'The ids of the AutoSave.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonetaryAccountBankUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountCardItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonetaryAccountCardReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountCardItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the MonetaryAccountCard.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the MonetaryAccountCard's creation.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the MonetaryAccountCard's last update.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The currency of the MonetaryAccountCard as an ISO 4217 formatted currency code.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The description of the MonetaryAccountCard. Defaults to 'prepaid credit card'.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          daily_limit: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The daily spending limit Amount of the MonetaryAccountCard.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          overdraft_limit: Schema.optionalKey(
            AmountSchema.annotate({
              description: "The maximum Amount the MonetaryAccountCard can be 'in the red'.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          balance: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The current available balance Amount of the MonetaryAccountCard.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          balance_real: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The current real balance Amount of the MonetaryAccountCard.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          alias: Schema.optionalKey(
            Schema.Array(PointerSchema).annotate({
              description: 'The Aliases for the MonetaryAccountCard.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          public_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: "The MonetaryAccountCard's public UUID.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status of the MonetaryAccountCard.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          sub_status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The sub-status of the MonetaryAccountCard providing extra information regarding the status.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the User who owns the MonetaryAccountCard.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonetaryAccountCardUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountCard: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MonetaryAccountCardListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountExternal: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MonetaryAccountExternalListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountExternal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          service: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The external service the Monetary Account is connected with.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          daily_limit: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                "The daily spending limit Amount of the MonetaryAccountExternal. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternal's currency. Limited to 10000 EUR.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          avatar_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The UUID of the Avatar of the MonetaryAccountExternal.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          sub_status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          reason_description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The legal name of the user / company using this monetary account.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          setting: Schema.optionalKey(
            MonetaryAccountSettingSchema.annotate({
              description: 'The settings of the MonetaryAccountExternal.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the MonetaryAccountExternal.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the MonetaryAccountExternal's creation.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the MonetaryAccountExternal's last update.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          avatar: Schema.optionalKey(
            AvatarSchema.annotate({
              description: 'The Avatar of the MonetaryAccountExternal.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          overdraft_limit: Schema.optionalKey(
            AmountSchema.annotate({
              description: "The maximum Amount the MonetaryAccountExternal can be 'in the red'.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          balance: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The current available balance Amount of the MonetaryAccountExternal.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          alias: Schema.optionalKey(
            Schema.Array(PointerSchema).annotate({
              description: 'The Aliases for the MonetaryAccountExternal.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          public_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: "The MonetaryAccountExternal's public UUID.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the User who owns the MonetaryAccountExternal.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          monetary_account_profile: Schema.optionalKey(
            MonetaryAccountProfileSchema.annotate({
              description: 'The profile of the account.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          all_auto_save_id: Schema.optionalKey(
            Schema.Array(BunqIdSchema).annotate({
              description: 'The ids of the AutoSave.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          open_banking_account: Schema.optionalKey(
            OpenBankingAccountSchema.annotate({
              description: 'The open banking account for information about the external account.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonetaryAccountExternalCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountExternalItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonetaryAccountExternalReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountExternalItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          service: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The external service the Monetary Account is connected with.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          daily_limit: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                "The daily spending limit Amount of the MonetaryAccountExternal. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternal's currency. Limited to 10000 EUR.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          avatar_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The UUID of the Avatar of the MonetaryAccountExternal.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          sub_status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          reason_description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The legal name of the user / company using this monetary account.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          setting: Schema.optionalKey(
            MonetaryAccountSettingSchema.annotate({
              description: 'The settings of the MonetaryAccountExternal.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the MonetaryAccountExternal.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the MonetaryAccountExternal's creation.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the MonetaryAccountExternal's last update.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          avatar: Schema.optionalKey(
            AvatarSchema.annotate({
              description: 'The Avatar of the MonetaryAccountExternal.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          overdraft_limit: Schema.optionalKey(
            AmountSchema.annotate({
              description: "The maximum Amount the MonetaryAccountExternal can be 'in the red'.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          balance: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The current available balance Amount of the MonetaryAccountExternal.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          alias: Schema.optionalKey(
            Schema.Array(PointerSchema).annotate({
              description: 'The Aliases for the MonetaryAccountExternal.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          public_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: "The MonetaryAccountExternal's public UUID.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the User who owns the MonetaryAccountExternal.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          monetary_account_profile: Schema.optionalKey(
            MonetaryAccountProfileSchema.annotate({
              description: 'The profile of the account.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          all_auto_save_id: Schema.optionalKey(
            Schema.Array(BunqIdSchema).annotate({
              description: 'The ids of the AutoSave.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          open_banking_account: Schema.optionalKey(
            OpenBankingAccountSchema.annotate({
              description: 'The open banking account for information about the external account.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonetaryAccountExternalUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountExternalSavings: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MonetaryAccountExternalSavingsListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountExternalSavings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The currency of the MonetaryAccountExternalSavings as an ISO 4217 formatted currency code.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          service: Schema.String.annotate({
            description: 'The service the MonetaryAccountExternalSavings is connected with.',
            readOnly: false,
            writeOnly: true,
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The description of the MonetaryAccountExternalSavings. Defaults to 'bunq account'.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          daily_limit: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                "The daily spending limit Amount of the MonetaryAccountExternalSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternalSavings's currency. Limited to 10000 EUR.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          avatar_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The UUID of the Avatar of the MonetaryAccountExternalSavings.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The status of the MonetaryAccountExternalSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          sub_status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The sub-status of the MonetaryAccountExternalSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings, can only be OTHER.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          reason_description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings. Can be any user provided message.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The legal name of the user / company using this monetary account.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          setting: Schema.optionalKey(
            MonetaryAccountSettingSchema.annotate({
              description: 'The settings of the MonetaryAccountExternalSavings.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          savings_goal: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The Savings Goal set for this MonetaryAccountExternalSavings.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the MonetaryAccountExternalSavings.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the MonetaryAccountExternalSavings's creation.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the MonetaryAccountExternalSavings's last update.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          avatar: Schema.optionalKey(
            AvatarSchema.annotate({
              description: 'The Avatar of the MonetaryAccountExternalSavings.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          balance: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                'The current available balance Amount of the MonetaryAccountExternalSavings.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          alias: Schema.optionalKey(
            Schema.Array(PointerSchema).annotate({
              description: 'The Aliases for the MonetaryAccountExternalSavings.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          public_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: "The MonetaryAccountExternalSavings's public UUID.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the User who owns the MonetaryAccountExternalSavings.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          monetary_account_profile: Schema.optionalKey(
            MonetaryAccountProfileSchema.annotate({
              description: 'The profile of the account.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          all_auto_save_id: Schema.optionalKey(
            Schema.Array(BunqIdSchema).annotate({
              description: 'The ids of the AutoSave.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          savings_goal_progress: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The progress in percentages for the Savings Goal set for this MonetaryAccountExternalSavings.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          number_of_payment_remaining: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The number of payments that can be made from this savings account',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonetaryAccountExternalSavingsCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountExternalSavingsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonetaryAccountExternalSavingsReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountExternalSavingsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The currency of the MonetaryAccountExternalSavings as an ISO 4217 formatted currency code.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          service: Schema.String.annotate({
            description: 'The service the MonetaryAccountExternalSavings is connected with.',
            readOnly: false,
            writeOnly: true,
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The description of the MonetaryAccountExternalSavings. Defaults to 'bunq account'.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          daily_limit: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                "The daily spending limit Amount of the MonetaryAccountExternalSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternalSavings's currency. Limited to 10000 EUR.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          avatar_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The UUID of the Avatar of the MonetaryAccountExternalSavings.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The status of the MonetaryAccountExternalSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          sub_status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The sub-status of the MonetaryAccountExternalSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings, can only be OTHER.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          reason_description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings. Can be any user provided message.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The legal name of the user / company using this monetary account.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          setting: Schema.optionalKey(
            MonetaryAccountSettingSchema.annotate({
              description: 'The settings of the MonetaryAccountExternalSavings.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          savings_goal: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The Savings Goal set for this MonetaryAccountExternalSavings.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the MonetaryAccountExternalSavings.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the MonetaryAccountExternalSavings's creation.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the MonetaryAccountExternalSavings's last update.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          avatar: Schema.optionalKey(
            AvatarSchema.annotate({
              description: 'The Avatar of the MonetaryAccountExternalSavings.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          balance: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                'The current available balance Amount of the MonetaryAccountExternalSavings.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          alias: Schema.optionalKey(
            Schema.Array(PointerSchema).annotate({
              description: 'The Aliases for the MonetaryAccountExternalSavings.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          public_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: "The MonetaryAccountExternalSavings's public UUID.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the User who owns the MonetaryAccountExternalSavings.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          monetary_account_profile: Schema.optionalKey(
            MonetaryAccountProfileSchema.annotate({
              description: 'The profile of the account.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          all_auto_save_id: Schema.optionalKey(
            Schema.Array(BunqIdSchema).annotate({
              description: 'The ids of the AutoSave.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          savings_goal_progress: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The progress in percentages for the Savings Goal set for this MonetaryAccountExternalSavings.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          number_of_payment_remaining: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The number of payments that can be made from this savings account',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonetaryAccountExternalSavingsUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountJoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MonetaryAccountJointListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountJoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          daily_limit: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          overdraft_limit: Schema.optionalKey(
            AmountSchema.annotate({
              description: "The maximum Amount the MonetaryAccountJoint can be 'in the red'.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          alias: Schema.optionalKey(
            Schema.Array(PointerSchema).annotate({
              description: 'The Aliases for the MonetaryAccountJoint.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          avatar_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The UUID of the Avatar of the MonetaryAccountJoint.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          sub_status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          reason_description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          all_co_owner: Schema.optionalKey(
            Schema.Array(CoOwnerSchema).annotate({
              description: 'The users the account will be joint with.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          setting: Schema.optionalKey(
            MonetaryAccountSettingSchema.annotate({
              description: 'The settings of the MonetaryAccountJoint.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the MonetaryAccountJoint.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the MonetaryAccountJoint's creation.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the MonetaryAccountJoint's last update.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          avatar: Schema.optionalKey(
            AvatarSchema.annotate({
              description: 'The Avatar of the MonetaryAccountJoint.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          balance: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The current available balance Amount of the MonetaryAccountJoint.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          public_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: "The MonetaryAccountJoint's public UUID.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the User who owns the MonetaryAccountJoint.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          monetary_account_profile: Schema.optionalKey(
            MonetaryAccountProfileSchema.annotate({
              description: 'The profile of the account.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          all_auto_save_id: Schema.optionalKey(
            Schema.Array(BunqIdSchema).annotate({
              description: 'The ids of the AutoSave.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonetaryAccountJointCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountJointItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonetaryAccountJointReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountJointItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          daily_limit: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          overdraft_limit: Schema.optionalKey(
            AmountSchema.annotate({
              description: "The maximum Amount the MonetaryAccountJoint can be 'in the red'.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          alias: Schema.optionalKey(
            Schema.Array(PointerSchema).annotate({
              description: 'The Aliases for the MonetaryAccountJoint.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          avatar_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The UUID of the Avatar of the MonetaryAccountJoint.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          sub_status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          reason_description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          all_co_owner: Schema.optionalKey(
            Schema.Array(CoOwnerSchema).annotate({
              description: 'The users the account will be joint with.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          setting: Schema.optionalKey(
            MonetaryAccountSettingSchema.annotate({
              description: 'The settings of the MonetaryAccountJoint.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the MonetaryAccountJoint.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the MonetaryAccountJoint's creation.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the MonetaryAccountJoint's last update.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          avatar: Schema.optionalKey(
            AvatarSchema.annotate({
              description: 'The Avatar of the MonetaryAccountJoint.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          balance: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The current available balance Amount of the MonetaryAccountJoint.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          public_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: "The MonetaryAccountJoint's public UUID.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the User who owns the MonetaryAccountJoint.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          monetary_account_profile: Schema.optionalKey(
            MonetaryAccountProfileSchema.annotate({
              description: 'The profile of the account.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          all_auto_save_id: Schema.optionalKey(
            Schema.Array(BunqIdSchema).annotate({
              description: 'The ids of the AutoSave.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonetaryAccountJointUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountSavings: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MonetaryAccountSavingsListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountSavings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          daily_limit: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          avatar_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The UUID of the Avatar of the MonetaryAccountSavings.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          sub_status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          reason_description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          all_co_owner: Schema.optionalKey(
            Schema.Array(CoOwnerSchema).annotate({
              description: 'The users the account will be joint with.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          setting: Schema.optionalKey(
            MonetaryAccountSettingSchema.annotate({
              description: 'The settings of the MonetaryAccountSavings.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          savings_goal: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The Savings Goal set for this MonetaryAccountSavings.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the MonetaryAccountSavings.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the MonetaryAccountSavings's creation.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the MonetaryAccountSavings's last update.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          avatar: Schema.optionalKey(
            AvatarSchema.annotate({
              description: 'The Avatar of the MonetaryAccountSavings.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          balance: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The current available balance Amount of the MonetaryAccountSavings.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          alias: Schema.optionalKey(
            Schema.Array(PointerSchema).annotate({
              description: 'The Aliases for the MonetaryAccountSavings.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          public_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: "The MonetaryAccountSavings's public UUID.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the User who owns the MonetaryAccountSavings.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          monetary_account_profile: Schema.optionalKey(
            MonetaryAccountProfileSchema.annotate({
              description: 'The profile of the account.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          savings_goal_progress: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          number_of_payment_remaining: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The number of payments that can be made from this savings account',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          all_auto_save_id: Schema.optionalKey(
            Schema.Array(BunqIdSchema).annotate({
              description: 'The ids of the AutoSave.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonetaryAccountSavingsCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountSavingsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonetaryAccountSavingsReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountSavingsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          daily_limit: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          avatar_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The UUID of the Avatar of the MonetaryAccountSavings.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          sub_status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          reason_description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          all_co_owner: Schema.optionalKey(
            Schema.Array(CoOwnerSchema).annotate({
              description: 'The users the account will be joint with.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          setting: Schema.optionalKey(
            MonetaryAccountSettingSchema.annotate({
              description: 'The settings of the MonetaryAccountSavings.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          savings_goal: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The Savings Goal set for this MonetaryAccountSavings.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the MonetaryAccountSavings.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the MonetaryAccountSavings's creation.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the MonetaryAccountSavings's last update.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          avatar: Schema.optionalKey(
            AvatarSchema.annotate({
              description: 'The Avatar of the MonetaryAccountSavings.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          balance: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The current available balance Amount of the MonetaryAccountSavings.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          alias: Schema.optionalKey(
            Schema.Array(PointerSchema).annotate({
              description: 'The Aliases for the MonetaryAccountSavings.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          public_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: "The MonetaryAccountSavings's public UUID.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the User who owns the MonetaryAccountSavings.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          monetary_account_profile: Schema.optionalKey(
            MonetaryAccountProfileSchema.annotate({
              description: 'The profile of the account.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          savings_goal_progress: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          number_of_payment_remaining: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The number of payments that can be made from this savings account',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          all_auto_save_id: Schema.optionalKey(
            Schema.Array(BunqIdSchema).annotate({
              description: 'The ids of the AutoSave.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonetaryAccountSavingsUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'adyen-card-transactionID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(Schema.Array(NoteAttachmentAdyenCardTransactionListingSchema)),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'adyen-card-transactionID': Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentAdyenCardTransactionCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'adyen-card-transactionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentAdyenCardTransactionReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'adyen-card-transactionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentAdyenCardTransactionUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'adyen-card-transactionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentAdyenCardTransactionDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'switch-service-paymentID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Array(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'switch-service-paymentID': Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema,
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'switch-service-paymentID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'switch-service-paymentID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema,
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'switch-service-paymentID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema,
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'bunqme-fundraiser-resultID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(Schema.Array(NoteAttachmentBunqMeFundraiserResultListingSchema)),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'bunqme-fundraiser-resultID': Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentBunqMeFundraiserResultCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'bunqme-fundraiser-resultID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentBunqMeFundraiserResultReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'bunqme-fundraiser-resultID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentBunqMeFundraiserResultUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'bunqme-fundraiser-resultID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentBunqMeFundraiserResultDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          'draft-paymentID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NoteAttachmentDraftPaymentListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'draft-paymentID': Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentDraftPaymentCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'draft-paymentID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentDraftPaymentReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'draft-paymentID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentDraftPaymentUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'draft-paymentID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentDraftPaymentDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'ideal-merchant-transactionID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Array(NoteAttachmentIdealMerchantTransactionListingSchema),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'ideal-merchant-transactionID': Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentIdealMerchantTransactionCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'ideal-merchant-transactionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentIdealMerchantTransactionReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'ideal-merchant-transactionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentIdealMerchantTransactionUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'ideal-merchant-transactionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentIdealMerchantTransactionDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'mastercard-actionID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(NoteAttachmentMasterCardActionListingSchema)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'mastercard-actionID': Schema.Number.check(Schema.isInt()),
            description: Schema.String.annotate({
              description: 'Optional description of the attachment.',
              readOnly: false,
              writeOnly: false,
            }),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentMasterCardActionCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'mastercard-actionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentMasterCardActionReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'mastercard-actionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            description: Schema.String.annotate({
              description: 'Optional description of the attachment.',
              readOnly: false,
              writeOnly: false,
            }),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentMasterCardActionUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'mastercard-actionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentMasterCardActionDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'open-banking-merchant-transactionID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Array(NoteAttachmentOpenBankingMerchantTransactionListingSchema),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'open-banking-merchant-transactionID': Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentOpenBankingMerchantTransactionCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'open-banking-merchant-transactionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentOpenBankingMerchantTransactionReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'open-banking-merchant-transactionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentOpenBankingMerchantTransactionUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'open-banking-merchant-transactionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentOpenBankingMerchantTransactionDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          'payment-batchID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NoteAttachmentPaymentBatchListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'payment-batchID': Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentPaymentBatchCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'payment-batchID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentPaymentBatchReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'payment-batchID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentPaymentBatchUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'payment-batchID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentPaymentBatchDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'payment-delayedID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(NoteAttachmentPaymentDelayedListingSchema)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'payment-delayedID': Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentPaymentDelayedCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'payment-delayedID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentPaymentDelayedReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'payment-delayedID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentPaymentDelayedUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'payment-delayedID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentPaymentDelayedDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          paymentID: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NoteAttachmentPaymentListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          paymentID: Schema.Number.check(Schema.isInt()),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional description of the attachment.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          attachment_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NoteAttachmentPaymentCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          paymentID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NoteAttachmentPaymentReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          paymentID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional description of the attachment.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          attachment_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The reference to the uploaded file to attach to this note.',
            readOnly: false,
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NoteAttachmentPaymentUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          paymentID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NoteAttachmentPaymentDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-inquiry-batchID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(Schema.Array(NoteAttachmentRequestInquiryBatchListingSchema)),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-inquiry-batchID': Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentRequestInquiryBatchCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-inquiry-batchID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentRequestInquiryBatchReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-inquiry-batchID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentRequestInquiryBatchUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-inquiry-batchID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentRequestInquiryBatchDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-inquiryID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(NoteAttachmentRequestInquiryListingSchema)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-inquiryID': Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentRequestInquiryCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-inquiryID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentRequestInquiryReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-inquiryID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentRequestInquiryUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-inquiryID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentRequestInquiryDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-responseID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(NoteAttachmentRequestResponseListingSchema)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-responseID': Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentRequestResponseCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-responseID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentRequestResponseReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-responseID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentRequestResponseUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-responseID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentRequestResponseDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            scheduleID: Schema.Number.check(Schema.isInt()),
            'schedule-instanceID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(NoteAttachmentScheduleInstanceListingSchema)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            scheduleID: Schema.Number.check(Schema.isInt()),
            'schedule-instanceID': Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentScheduleInstanceCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            scheduleID: Schema.Number.check(Schema.isInt()),
            'schedule-instanceID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentScheduleInstanceReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            scheduleID: Schema.Number.check(Schema.isInt()),
            'schedule-instanceID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentScheduleInstanceUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            scheduleID: Schema.Number.check(Schema.isInt()),
            'schedule-instanceID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentScheduleInstanceDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-payment-batchID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(Schema.Array(NoteAttachmentSchedulePaymentBatchListingSchema)),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-payment-batchID': Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentSchedulePaymentBatchCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-payment-batchID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentSchedulePaymentBatchReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-payment-batchID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentSchedulePaymentBatchUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-payment-batchID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentSchedulePaymentBatchDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-paymentID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(NoteAttachmentSchedulePaymentListingSchema)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-paymentID': Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentSchedulePaymentCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-paymentID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentSchedulePaymentReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-paymentID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentSchedulePaymentUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-paymentID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentSchedulePaymentDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-request-inquiry-batchID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(Schema.Array(NoteAttachmentScheduleRequestBatchListingSchema)),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-request-inquiry-batchID': Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentScheduleRequestBatchCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-request-inquiry-batchID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentScheduleRequestBatchReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-request-inquiry-batchID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentScheduleRequestBatchUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-request-inquiry-batchID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentScheduleRequestBatchDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-request-inquiryID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(NoteAttachmentScheduleRequestListingSchema)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-request-inquiryID': Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentScheduleRequestCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-request-inquiryID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentScheduleRequestReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-request-inquiryID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentScheduleRequestUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-request-inquiryID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentScheduleRequestDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'sofort-merchant-transactionID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Array(NoteAttachmentSofortMerchantTransactionListingSchema),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'sofort-merchant-transactionID': Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentSofortMerchantTransactionCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'sofort-merchant-transactionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentSofortMerchantTransactionReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'sofort-merchant-transactionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentSofortMerchantTransactionUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'sofort-merchant-transactionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentSofortMerchantTransactionDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            whitelistID: Schema.Number.check(Schema.isInt()),
            'whitelist-resultID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(NoteAttachmentWhitelistResultListingSchema)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            whitelistID: Schema.Number.check(Schema.isInt()),
            'whitelist-resultID': Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentWhitelistResultCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            whitelistID: Schema.Number.check(Schema.isInt()),
            'whitelist-resultID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentWhitelistResultReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            whitelistID: Schema.Number.check(Schema.isInt()),
            'whitelist-resultID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optional description of the attachment.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
            attachment_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The reference to the uploaded file to attach to this note.',
              readOnly: false,
              writeOnly: true,
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentWhitelistResultUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            whitelistID: Schema.Number.check(Schema.isInt()),
            'whitelist-resultID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteAttachmentWhitelistResultDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'adyen-card-transactionID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(NoteTextAdyenCardTransactionListingSchema)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'adyen-card-transactionID': Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextAdyenCardTransactionCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'adyen-card-transactionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextAdyenCardTransactionReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'adyen-card-transactionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextAdyenCardTransactionUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDAdyenCardTransactionAdyenCardTransactionIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'adyen-card-transactionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextAdyenCardTransactionDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'switch-service-paymentID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Array(NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'switch-service-paymentID': Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'switch-service-paymentID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'switch-service-paymentID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'switch-service-paymentID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'bunqme-fundraiser-resultID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(NoteTextBunqMeFundraiserResultListingSchema)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'bunqme-fundraiser-resultID': Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextBunqMeFundraiserResultCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'bunqme-fundraiser-resultID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextBunqMeFundraiserResultReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'bunqme-fundraiser-resultID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextBunqMeFundraiserResultUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'bunqme-fundraiser-resultID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextBunqMeFundraiserResultDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          'draft-paymentID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NoteTextDraftPaymentListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          'draft-paymentID': Schema.Number.check(Schema.isInt()),
          content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The content of the note.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NoteTextDraftPaymentCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          'draft-paymentID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NoteTextDraftPaymentReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          'draft-paymentID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The content of the note.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NoteTextDraftPaymentUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'draft-paymentID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextDraftPaymentDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'ideal-merchant-transactionID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(Schema.Array(NoteTextIdealMerchantTransactionListingSchema)),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'ideal-merchant-transactionID': Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextIdealMerchantTransactionCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'ideal-merchant-transactionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextIdealMerchantTransactionReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'ideal-merchant-transactionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextIdealMerchantTransactionUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'ideal-merchant-transactionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextIdealMerchantTransactionDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'mastercard-actionID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(NoteTextMasterCardActionListingSchema)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'mastercard-actionID': Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextMasterCardActionCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'mastercard-actionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextMasterCardActionReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'mastercard-actionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextMasterCardActionUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'mastercard-actionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextMasterCardActionDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'open-banking-merchant-transactionID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Array(NoteTextOpenBankingMerchantTransactionListingSchema),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'open-banking-merchant-transactionID': Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextOpenBankingMerchantTransactionCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'open-banking-merchant-transactionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextOpenBankingMerchantTransactionReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'open-banking-merchant-transactionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextOpenBankingMerchantTransactionUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDOpenBankingMerchantTransactionOpenBankingMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'open-banking-merchant-transactionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextOpenBankingMerchantTransactionDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          'payment-batchID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NoteTextPaymentBatchListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          'payment-batchID': Schema.Number.check(Schema.isInt()),
          content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The content of the note.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NoteTextPaymentBatchCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          'payment-batchID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NoteTextPaymentBatchReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          'payment-batchID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The content of the note.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NoteTextPaymentBatchUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'payment-batchID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextPaymentBatchDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          'payment-delayedID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NoteTextPaymentDelayedListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          'payment-delayedID': Schema.Number.check(Schema.isInt()),
          content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The content of the note.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NoteTextPaymentDelayedCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'payment-delayedID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextPaymentDelayedReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'payment-delayedID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextPaymentDelayedUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentDelayedPaymentDelayedIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'payment-delayedID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextPaymentDelayedDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          paymentID: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NoteTextPaymentListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          paymentID: Schema.Number.check(Schema.isInt()),
          content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The content of the note.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NoteTextPaymentCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          paymentID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NoteTextPaymentReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          paymentID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The content of the note.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NoteTextPaymentUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          paymentID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NoteTextPaymentDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-inquiry-batchID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(NoteTextRequestInquiryBatchListingSchema)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-inquiry-batchID': Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextRequestInquiryBatchCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-inquiry-batchID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextRequestInquiryBatchReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-inquiry-batchID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextRequestInquiryBatchUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-inquiry-batchID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextRequestInquiryBatchDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          'request-inquiryID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NoteTextRequestInquiryListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          'request-inquiryID': Schema.Number.check(Schema.isInt()),
          content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The content of the note.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NoteTextRequestInquiryCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-inquiryID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextRequestInquiryReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-inquiryID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextRequestInquiryUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-inquiryID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextRequestInquiryDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          'request-responseID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NoteTextRequestResponseListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-responseID': Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextRequestResponseCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-responseID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextRequestResponseReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-responseID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextRequestResponseUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'request-responseID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextRequestResponseDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            scheduleID: Schema.Number.check(Schema.isInt()),
            'schedule-instanceID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(NoteTextScheduleInstanceListingSchema)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            scheduleID: Schema.Number.check(Schema.isInt()),
            'schedule-instanceID': Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextScheduleInstanceCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            scheduleID: Schema.Number.check(Schema.isInt()),
            'schedule-instanceID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextScheduleInstanceReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            scheduleID: Schema.Number.check(Schema.isInt()),
            'schedule-instanceID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextScheduleInstanceUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            scheduleID: Schema.Number.check(Schema.isInt()),
            'schedule-instanceID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextScheduleInstanceDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-payment-batchID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(NoteTextSchedulePaymentBatchListingSchema)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-payment-batchID': Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextSchedulePaymentBatchCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-payment-batchID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextSchedulePaymentBatchReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-payment-batchID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextSchedulePaymentBatchUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-payment-batchID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextSchedulePaymentBatchDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          'schedule-paymentID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NoteTextSchedulePaymentListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-paymentID': Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextSchedulePaymentCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-paymentID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextSchedulePaymentReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-paymentID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextSchedulePaymentUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-paymentID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextSchedulePaymentDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-request-inquiry-batchID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(NoteTextScheduleRequestBatchListingSchema)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-request-inquiry-batchID': Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextScheduleRequestBatchCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-request-inquiry-batchID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextScheduleRequestBatchReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-request-inquiry-batchID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextScheduleRequestBatchUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryBatchScheduleRequestInquiryBatchIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-request-inquiry-batchID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextScheduleRequestBatchDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-request-inquiryID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(NoteTextScheduleRequestListingSchema)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-request-inquiryID': Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextScheduleRequestCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-request-inquiryID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextScheduleRequestReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-request-inquiryID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextScheduleRequestUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleRequestInquiryScheduleRequestInquiryIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'schedule-request-inquiryID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextScheduleRequestDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'sofort-merchant-transactionID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(Schema.Array(NoteTextSofortMerchantTransactionListingSchema)),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'sofort-merchant-transactionID': Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextSofortMerchantTransactionCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'sofort-merchant-transactionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextSofortMerchantTransactionReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'sofort-merchant-transactionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextSofortMerchantTransactionUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'sofort-merchant-transactionID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextSofortMerchantTransactionDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            whitelistID: Schema.Number.check(Schema.isInt()),
            'whitelist-resultID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(NoteTextWhitelistResultListingSchema)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteText:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            whitelistID: Schema.Number.check(Schema.isInt()),
            'whitelist-resultID': Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextWhitelistResultCreateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            whitelistID: Schema.Number.check(Schema.isInt()),
            'whitelist-resultID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextWhitelistResultReadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            whitelistID: Schema.Number.check(Schema.isInt()),
            'whitelist-resultID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The content of the note.',
                readOnly: false,
                writeOnly: false,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextWhitelistResultUpdateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            whitelistID: Schema.Number.check(Schema.isInt()),
            'whitelist-resultID': Schema.Number.check(Schema.isInt()),
            itemId: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NoteTextWhitelistResultDeleteSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDNotificationFilterEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NotificationFilterEmailListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDNotificationFilterEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          notification_filters: Schema.optionalKey(
            Schema.Array(NotificationFilterEmailSchema).annotate({
              description:
                'The types of notifications that will result in a email notification for this user.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationFilterEmailCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDNotificationFilterFailure: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NotificationFilterFailureListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDNotificationFilterFailure: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          notification_filter_failed_ids: Schema.String.annotate({
            description: 'The IDs to retry.',
            readOnly: false,
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationFilterFailureCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDNotificationFilterPush: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NotificationFilterPushListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDNotificationFilterPush: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          notification_filters: Schema.optionalKey(
            Schema.Array(NotificationFilterPushSchema).annotate({
              description:
                'The types of notifications that will result in a push notification for this user.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationFilterPushCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDNotificationFilterUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NotificationFilterUrlListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDNotificationFilterUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          notification_filters: Schema.optionalKey(
            Schema.Array(NotificationFilterUrlSchema).annotate({
              description:
                'The types of notifications that will result in a url notification for this user.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationFilterUrlCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDNotificationFilterUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Array(NotificationFilterUrlMonetaryAccountListingSchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDNotificationFilterUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          notification_filters: Schema.optionalKey(
            Schema.Array(NotificationFilterUrlSchema).annotate({
              description:
                'The types of notifications that will result in a url notification for this monetary account.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationFilterUrlMonetaryAccountCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDOauthClientItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OauthClientReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDOauthClientItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status of the Oauth Client, can be ACTIVE or CANCELLED.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OauthClientUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDOauthClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OauthClientListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDOauthClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status of the Oauth Client, can be ACTIVE or CANCELLED.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OauthClientCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPayment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PaymentListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPayment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          amount: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          counterparty_alias: Schema.optionalKey(
            LabelMonetaryAccountSchema.annotate({
              description:
                'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          attachment: Schema.optionalKey(
            Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
              description: 'The Attachments attached to the Payment.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          merchant_reference: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional data included with the Payment specific to the merchant.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          allow_bunqto: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether or not sending a bunq.to payment is allowed.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the created Payment.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The timestamp when the Payment was done.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          monetary_account_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          alias: Schema.optionalKey(
            LabelMonetaryAccountSchema.annotate({
              description:
                "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          sub_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          payment_arrival_expected: Schema.optionalKey(
            PaymentArrivalExpectedSchema.annotate({
              description: 'Information about the expected arrival of the payment.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          bunqto_status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status of the bunq.to payment.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          bunqto_sub_status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The sub status of the bunq.to payment.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          bunqto_share_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status of the bunq.to payment.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          bunqto_expiry: Schema.optionalKey(
            Schema.String.annotate({
              description: 'When bunq.to payment is about to expire.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          bunqto_time_responded: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The timestamp of when the bunq.to payment was responded to.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          batch_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the PaymentBatch if this Payment was part of one.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          scheduled_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the JobScheduled if the Payment was scheduled.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          address_shipping: Schema.optionalKey(
            AddressSchema.annotate({
              description: 'A shipping Address provided with the Payment, currently unused.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          address_billing: Schema.optionalKey(
            AddressSchema.annotate({
              description: 'A billing Address provided with the Payment, currently unused.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          geolocation: Schema.optionalKey(
            GeolocationSchema.annotate({
              description: 'The Geolocation where the Payment was done from.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          request_reference_split_the_bill: Schema.optionalKey(
            Schema.Array(RequestInquiryReferenceSchema).annotate({
              description:
                'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          balance_after_mutation: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The new balance of the monetary account after the mutation.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          payment_auto_allocate_instance: Schema.optionalKey(
            PaymentAutoAllocateInstanceSchema.annotate({
              description: 'A reference to the PaymentAutoAllocateInstance if it exists.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          payment_suspended_outgoing: Schema.optionalKey(
            PaymentSuspendedOutgoingSchema.annotate({
              description: 'A reference to the PaymentSuspendedOutgoing if it exists.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          payment_fee: Schema.optionalKey(
            PaymentFeeSchema.annotate({
              description: 'Incurred fee for the payment.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDPayment:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            userID: Schema.Number.check(Schema.isInt()),
            'monetary-accountID': Schema.Number.check(Schema.isInt()),
            'mastercard-actionID': Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(MasterCardPaymentListingSchema)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PaymentAutoAllocateListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          payment_id: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The payment that should be used to define the triggers for the payment auto allocate.',
            readOnly: false,
            writeOnly: true,
          }),
          type: Schema.String.annotate({
            description: 'Whether a payment should be sorted ONCE or RECURRING.',
            readOnly: false,
            writeOnly: false,
          }),
          definition: Schema.Array(PaymentAutoAllocateDefinitionSchema).annotate({
            description: 'The definition of how the money should be allocated.',
            readOnly: false,
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentAutoAllocateCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentAutoAllocateReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          payment_id: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The payment that should be used to define the triggers for the payment auto allocate.',
            readOnly: false,
            writeOnly: true,
          }),
          type: Schema.String.annotate({
            description: 'Whether a payment should be sorted ONCE or RECURRING.',
            readOnly: false,
            writeOnly: false,
          }),
          definition: Schema.Array(PaymentAutoAllocateDefinitionSchema).annotate({
            description: 'The definition of how the money should be allocated.',
            readOnly: false,
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentAutoAllocateUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentAutoAllocateDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDPaymentAutoAllocate: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PaymentAutoAllocateUserListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PaymentBatchListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          payments: Schema.optionalKey(
            PaymentBatchAnchoredPaymentSchema.annotate({
              description: 'The list of mutations that were made.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentBatchCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentBatchReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          payments: Schema.optionalKey(
            PaymentBatchAnchoredPaymentSchema.annotate({
              description: 'The list of mutations that were made.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentBatchUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDPaymentServiceProviderDraftPayment: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Array(PaymentServiceProviderDraftPaymentListingSchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDPaymentServiceProviderDraftPayment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          sender_iban: Schema.String.annotate({
            description: 'The IBAN of the sender.',
            readOnly: false,
            writeOnly: false,
          }),
          sender_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the sender.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          counterparty_iban: Schema.String.annotate({
            description: 'The IBAN of the counterparty.',
            readOnly: false,
            writeOnly: true,
          }),
          counterparty_name: Schema.String.annotate({
            description: 'The name of the counterparty.',
            readOnly: false,
            writeOnly: true,
          }),
          description: Schema.String.annotate({
            description: 'Description of the payment.',
            readOnly: false,
            writeOnly: true,
          }),
          amount: AmountSchema.annotate({
            description: 'The Amount to transfer with the Payment. Must be bigger than 0.',
            readOnly: false,
            writeOnly: false,
          }),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The new status of the Draft Payment. Can only be set to REJECTED or CANCELLED by update.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentServiceProviderDraftPaymentCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDPaymentServiceProviderDraftPaymentItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentServiceProviderDraftPaymentReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDPaymentServiceProviderDraftPaymentItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          sender_iban: Schema.String.annotate({
            description: 'The IBAN of the sender.',
            readOnly: false,
            writeOnly: false,
          }),
          sender_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the sender.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          counterparty_iban: Schema.String.annotate({
            description: 'The IBAN of the counterparty.',
            readOnly: false,
            writeOnly: true,
          }),
          counterparty_name: Schema.String.annotate({
            description: 'The name of the counterparty.',
            readOnly: false,
            writeOnly: true,
          }),
          description: Schema.String.annotate({
            description: 'Description of the payment.',
            readOnly: false,
            writeOnly: true,
          }),
          amount: AmountSchema.annotate({
            description: 'The Amount to transfer with the Payment. Must be bigger than 0.',
            readOnly: false,
            writeOnly: false,
          }),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The new status of the Draft Payment. Can only be set to REJECTED or CANCELLED by update.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentServiceProviderDraftPaymentUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDPaymentServiceProviderIssuerTransaction: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Array(PaymentServiceProviderIssuerTransactionListingSchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDPaymentServiceProviderIssuerTransaction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          counterparty_alias: PointerSchema.annotate({
            description: 'The counter party this transaction should be sent to.',
            readOnly: false,
            writeOnly: false,
          }),
          amount: AmountSchema.annotate({
            description: 'The money amount of this transaction',
            readOnly: false,
            writeOnly: false,
          }),
          description: Schema.String.annotate({
            description:
              'The description of this transaction, to be shown to the user and to the counter party.',
            readOnly: false,
            writeOnly: false,
          }),
          url_redirect: Schema.String.annotate({
            description:
              'The url to which the user should be redirected once the transaction is accepted or rejected.',
            readOnly: false,
            writeOnly: false,
          }),
          time_expiry: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The (optional) expiration time of the transaction. Defaults to 10 minutes.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The status of the transaction. Can only be used for cancelling the transaction.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentServiceProviderIssuerTransactionCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDPaymentServiceProviderIssuerTransactionItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentServiceProviderIssuerTransactionReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDPaymentServiceProviderIssuerTransactionItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          counterparty_alias: PointerSchema.annotate({
            description: 'The counter party this transaction should be sent to.',
            readOnly: false,
            writeOnly: false,
          }),
          amount: AmountSchema.annotate({
            description: 'The money amount of this transaction',
            readOnly: false,
            writeOnly: false,
          }),
          description: Schema.String.annotate({
            description:
              'The description of this transaction, to be shown to the user and to the counter party.',
            readOnly: false,
            writeOnly: false,
          }),
          url_redirect: Schema.String.annotate({
            description:
              'The url to which the user should be redirected once the transaction is accepted or rejected.',
            readOnly: false,
            writeOnly: false,
          }),
          time_expiry: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The (optional) expiration time of the transaction. Defaults to 10 minutes.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The status of the transaction. Can only be used for cancelling the transaction.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentServiceProviderIssuerTransactionUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInvoiceInvoiceIDPdfContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          invoiceID: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InvoiceExportPdfContentListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardCardIDReplace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          cardID: Schema.Number.check(Schema.isInt()),
          name_on_card: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
              readOnly: false,
              writeOnly: true,
            }),
          ),
          preferred_name_on_card: Schema.optionalKey(
            Schema.String.annotate({
              description: "The user's preferred name that can be put on the card.",
              readOnly: false,
              writeOnly: true,
            }),
          ),
          pin_code_assignment: Schema.optionalKey(
            Schema.Array(CardPinAssignmentSchema).annotate({
              description: 'Array of Types, PINs, account IDs assigned to the card.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          second_line: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The second line on the card.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CardReplaceCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RequestInquiryListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          amount_inquired: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The requested amount.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          counterparty_alias: Schema.optionalKey(
            LabelMonetaryAccountSchema.annotate({
              description:
                'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the inquiry.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          attachment: Schema.optionalKey(
            Schema.Array(BunqIdSchema).annotate({
              description: 'The attachments attached to the payment.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          merchant_reference: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The client's custom reference that was attached to the request and the mutation.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status of the request.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          minimum_age: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The minimum age the user accepting the RequestInquiry must have.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          require_address: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Whether or not an address must be provided on accept.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          want_tip: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          allow_amount_lower: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          allow_amount_higher: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          allow_bunqme: Schema.Boolean.annotate({
            description: 'Whether or not sending a bunq.me request is allowed.',
            readOnly: false,
            writeOnly: true,
          }),
          redirect_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL which the user is sent to after accepting or rejecting the Request.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          event_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The ID of the associated event if the request was made using 'split the bill'.",
              readOnly: false,
              writeOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the created RequestInquiry.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the payment request's creation.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the payment request's last update.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          time_responded: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The timestamp of when the payment request was responded to.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          time_expiry: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The timestamp of when the payment request expired.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          monetary_account_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the monetary account the request response applies to.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          amount_responded: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The responded amount.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          user_alias_created: Schema.optionalKey(
            LabelUserSchema.annotate({
              description:
                "The label that's displayed to the counterparty with the mutation. Includes user.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          user_alias_revoked: Schema.optionalKey(
            LabelUserSchema.annotate({
              description:
                "The label that's displayed to the counterparty with the mutation. Includes user.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          batch_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the batch if the request was part of a batch.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          scheduled_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the scheduled job if the request was scheduled.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          bunqme_share_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The url that points to the bunq.me request.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          address_shipping: Schema.optionalKey(
            AddressSchema.annotate({
              description:
                'The shipping address provided by the accepting user if an address was requested.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          address_billing: Schema.optionalKey(
            AddressSchema.annotate({
              description:
                'The billing address provided by the accepting user if an address was requested.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          geolocation: Schema.optionalKey(
            GeolocationSchema.annotate({
              description: 'The geolocation where the payment was done.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          reference_split_the_bill: Schema.optionalKey(
            RequestReferenceSplitTheBillAnchorObjectSchema.annotate({
              description:
                'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestInquiryCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestInquiryReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          amount_inquired: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The requested amount.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          counterparty_alias: Schema.optionalKey(
            LabelMonetaryAccountSchema.annotate({
              description:
                'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the inquiry.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          attachment: Schema.optionalKey(
            Schema.Array(BunqIdSchema).annotate({
              description: 'The attachments attached to the payment.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          merchant_reference: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The client's custom reference that was attached to the request and the mutation.",
              readOnly: false,
              writeOnly: false,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status of the request.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          minimum_age: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The minimum age the user accepting the RequestInquiry must have.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          require_address: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Whether or not an address must be provided on accept.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          want_tip: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          allow_amount_lower: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          allow_amount_higher: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          allow_bunqme: Schema.Boolean.annotate({
            description: 'Whether or not sending a bunq.me request is allowed.',
            readOnly: false,
            writeOnly: true,
          }),
          redirect_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL which the user is sent to after accepting or rejecting the Request.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          event_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The ID of the associated event if the request was made using 'split the bill'.",
              readOnly: false,
              writeOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the created RequestInquiry.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the payment request's creation.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the payment request's last update.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          time_responded: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The timestamp of when the payment request was responded to.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          time_expiry: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The timestamp of when the payment request expired.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          monetary_account_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the monetary account the request response applies to.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          amount_responded: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The responded amount.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          user_alias_created: Schema.optionalKey(
            LabelUserSchema.annotate({
              description:
                "The label that's displayed to the counterparty with the mutation. Includes user.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          user_alias_revoked: Schema.optionalKey(
            LabelUserSchema.annotate({
              description:
                "The label that's displayed to the counterparty with the mutation. Includes user.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          batch_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the batch if the request was part of a batch.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          scheduled_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the scheduled job if the request was scheduled.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          bunqme_share_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The url that points to the bunq.me request.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          address_shipping: Schema.optionalKey(
            AddressSchema.annotate({
              description:
                'The shipping address provided by the accepting user if an address was requested.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          address_billing: Schema.optionalKey(
            AddressSchema.annotate({
              description:
                'The billing address provided by the accepting user if an address was requested.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          geolocation: Schema.optionalKey(
            GeolocationSchema.annotate({
              description: 'The geolocation where the payment was done.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          reference_split_the_bill: Schema.optionalKey(
            RequestReferenceSplitTheBillAnchorObjectSchema.annotate({
              description:
                'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestInquiryUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RequestInquiryBatchListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          request_inquiries: Schema.optionalKey(
            Schema.Array(RequestInquirySchema).annotate({
              description: 'The list of requests that were made.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status of the request.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          total_amount_inquired: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The total amount originally inquired for this batch.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          event_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The ID of the associated event if the request batch was made using 'split the bill'.",
              readOnly: false,
              writeOnly: true,
            }),
          ),
          reference_split_the_bill: Schema.optionalKey(
            RequestReferenceSplitTheBillAnchorObjectSchema.annotate({
              description:
                'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestInquiryBatchCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestInquiryBatchReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          request_inquiries: Schema.optionalKey(
            Schema.Array(RequestInquirySchema).annotate({
              description: 'The list of requests that were made.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status of the request.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          total_amount_inquired: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The total amount originally inquired for this batch.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          event_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The ID of the associated event if the request batch was made using 'split the bill'.",
              readOnly: false,
              writeOnly: true,
            }),
          ),
          reference_split_the_bill: Schema.optionalKey(
            RequestReferenceSplitTheBillAnchorObjectSchema.annotate({
              description:
                'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestInquiryBatchUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestResponseReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          amount_responded: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The Amount the RequestResponse was accepted with.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          address_shipping: Schema.optionalKey(
            AddressSchema.annotate({
              description:
                'The shipping address provided by the accepting user if an address was requested.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          address_billing: Schema.optionalKey(
            AddressSchema.annotate({
              description:
                'The billing address provided by the accepting user if an address was requested.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          currency_conversion_quote_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the request is accepted on a monetary account with a different currency, a quote is expected to convert.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the Request Response.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The timestamp when the Request Response was created.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          time_responded: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The timestamp of when the RequestResponse was responded to.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          time_expiry: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The timestamp of when the RequestResponse expired or will expire.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          time_refund_requested: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The timestamp of when a refund request for the RequestResponse was claimed.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          time_refunded: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The timestamp of when the RequestResponse was refunded.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          user_refund_requested: Schema.optionalKey(
            LabelUserSchema.annotate({
              description: 'The label of the user that requested the refund.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          monetary_account_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the MonetaryAccount the RequestResponse was received on.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          amount_inquired: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The requested Amount.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          alias: Schema.optionalKey(
            LabelMonetaryAccountSchema.annotate({
              description:
                'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          counterparty_alias: Schema.optionalKey(
            LabelMonetaryAccountSchema.annotate({
              description:
                'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          attachment: Schema.optionalKey(
            Schema.Array(AttachmentSchema).annotate({
              description: 'The Attachments attached to the RequestResponse.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          minimum_age: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The minimum age the user accepting the RequestResponse must have.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          require_address: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Whether or not an address must be provided on accept.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          geolocation: Schema.optionalKey(
            GeolocationSchema.annotate({
              description: 'The Geolocation where the RequestResponse was created.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          sub_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          redirect_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL which the user is sent to after accepting or rejecting the Request.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          credit_scheme_identifier: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          mandate_identifier: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          registration_action: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Recommended registration action after IdealIssuerTransaction from iDEAL issuer transaction.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          eligible_whitelist_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The whitelist id for this action or null.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          request_reference_split_the_bill: Schema.optionalKey(
            Schema.Array(RequestInquiryReferenceSchema).annotate({
              description:
                'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          event_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The ID of the latest event for the request.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          monetary_account_preferred_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The ID of the monetary account this user prefers to pay the request from.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestResponseUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RequestResponseListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScheduleReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScheduleListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScheduleUserListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          scheduleID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScheduleInstanceReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          scheduleID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          state: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          time_start: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The schedule start time (UTC).',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          time_end: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The schedule end time (UTC).',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          error_message: Schema.optionalKey(
            Schema.Array(ErrorSchema).annotate({
              description:
                'The message when the scheduled instance has run and failed due to user error.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          scheduled_object: Schema.optionalKey(
            ScheduleAnchorObjectSchema.annotate({
              description: 'The scheduled object. (Payment, PaymentBatch)',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          result_object: Schema.optionalKey(
            ScheduleInstanceAnchorObjectSchema.annotate({
              description: 'The result object of this schedule instance. (Payment, PaymentBatch)',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          request_reference_split_the_bill: Schema.optionalKey(
            Schema.Array(RequestInquiryReferenceSchema).annotate({
              description:
                'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScheduleInstanceUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          scheduleID: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScheduleInstanceListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePayment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SchedulePaymentListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePayment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          payment: Schema.optionalKey(
            SchedulePaymentEntrySchema.annotate({
              description: 'The payment details.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          schedule: Schema.optionalKey(
            ScheduleSchema.annotate({
              description: 'The schedule details.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          purpose: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The schedule purpose.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SchedulePaymentCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SchedulePaymentReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          payment: Schema.optionalKey(
            SchedulePaymentEntrySchema.annotate({
              description: 'The payment details.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          schedule: Schema.optionalKey(
            ScheduleSchema.annotate({
              description: 'The schedule details.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          purpose: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The schedule purpose.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SchedulePaymentUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SchedulePaymentDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SchedulePaymentBatchReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          payments: Schema.optionalKey(
            Schema.Array(SchedulePaymentEntrySchema).annotate({
              description: 'The payment details.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          schedule: Schema.optionalKey(
            ScheduleSchema.annotate({
              description: 'The schedule details.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SchedulePaymentBatchUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SchedulePaymentBatchDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          payments: Schema.optionalKey(
            Schema.Array(SchedulePaymentEntrySchema).annotate({
              description: 'The payment details.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          schedule: Schema.optionalKey(
            ScheduleSchema.annotate({
              description: 'The schedule details.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SchedulePaymentBatchCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ShareInviteMonetaryAccountInquiryListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          counter_user_alias: Schema.optionalKey(
            LabelUserSchema.annotate({
              description: 'The label of the user to share with.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          access_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Type of access that is in place.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          draft_share_invite_bank_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'DEPRECATED: USE `access_type` INSTEAD | The id of the draft share invite bank.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          share_detail: Schema.optionalKey(
            ShareDetailSchema.annotate({
              description:
                'DEPRECATED: USE `access_type` INSTEAD | The share details. Only one of these objects may be passed.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          relationship: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          share_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'DEPRECATED: USE `access_type` INSTEAD | The share type, either STANDARD or MUTUAL.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'DEPRECATED: USE `access_type` INSTEAD | The start date of this share.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'DEPRECATED: USE `access_type` INSTEAD | The expiration date of this share.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          alias: Schema.optionalKey(
            LabelMonetaryAccountSchema.annotate({
              description: "The label of the monetary account that's being shared.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          user_alias_created: Schema.optionalKey(
            LabelUserSchema.annotate({
              description: 'The user who created the share.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          user_alias_revoked: Schema.optionalKey(
            LabelUserSchema.annotate({
              description: 'The user who revoked the share.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          monetary_account_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the monetary account the share applies to.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the newly created share invite.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShareInviteMonetaryAccountInquiryCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiryItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShareInviteMonetaryAccountInquiryReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiryItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          counter_user_alias: Schema.optionalKey(
            LabelUserSchema.annotate({
              description: 'The label of the user to share with.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          access_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Type of access that is in place.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          draft_share_invite_bank_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'DEPRECATED: USE `access_type` INSTEAD | The id of the draft share invite bank.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          share_detail: Schema.optionalKey(
            ShareDetailSchema.annotate({
              description:
                'DEPRECATED: USE `access_type` INSTEAD | The share details. Only one of these objects may be passed.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          relationship: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          share_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'DEPRECATED: USE `access_type` INSTEAD | The share type, either STANDARD or MUTUAL.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'DEPRECATED: USE `access_type` INSTEAD | The start date of this share.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'DEPRECATED: USE `access_type` INSTEAD | The expiration date of this share.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          alias: Schema.optionalKey(
            LabelMonetaryAccountSchema.annotate({
              description: "The label of the monetary account that's being shared.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          user_alias_created: Schema.optionalKey(
            LabelUserSchema.annotate({
              description: 'The user who created the share.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          user_alias_revoked: Schema.optionalKey(
            LabelUserSchema.annotate({
              description: 'The user who revoked the share.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          monetary_account_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the monetary account the share applies to.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the newly created share invite.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShareInviteMonetaryAccountInquiryUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDShareInviteMonetaryAccountResponseItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShareInviteMonetaryAccountResponseReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDShareInviteMonetaryAccountResponseItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          card_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The card to link to the shared monetary account. Used only if share_detail is ShareDetailCardPayment.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the ShareInviteBankResponse.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The timestamp of the ShareInviteBankResponse creation.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The timestamp of the ShareInviteBankResponse last update.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          counter_alias: Schema.optionalKey(
            LabelMonetaryAccountSchema.annotate({
              description: 'The monetary account and user who created the share.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          user_alias_cancelled: Schema.optionalKey(
            LabelUserSchema.annotate({
              description: 'The user who cancelled the share if it has been revoked or rejected.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          monetary_account_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          draft_share_invite_bank_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the draft share invite bank.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          share_detail: Schema.optionalKey(
            ShareDetailSchema.annotate({
              description: 'The share details.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          access_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          relation_user: Schema.optionalKey(
            RelationUserSchema.annotate({
              description: 'All of the relation users towards this MA.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          share_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The share type, either STANDARD or MUTUAL.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The start date of this share.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The expiration date of this share.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The description of this share. It is basically the monetary account description.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShareInviteMonetaryAccountResponseUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDShareInviteMonetaryAccountResponse: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Array(ShareInviteMonetaryAccountResponseListingSchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SofortMerchantTransactionReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransaction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SofortMerchantTransactionListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          eventID: Schema.Number.check(Schema.isInt()),
          body: ExportStatementPaymentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportStatementPaymentCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatementItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          eventID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportStatementPaymentReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BankSwitchServiceNetherlandsIncomingPaymentReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTokenQrRequestIdeal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          token: Schema.String.annotate({
            description: 'The token passed from a site or read from a QR code.',
            readOnly: false,
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenQrRequestIdealCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTokenQrRequestSofort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          token: Schema.String.annotate({
            description: 'The token passed from a site or read from a QR code.',
            readOnly: false,
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenQrRequestSofortCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseCurrency: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransferwiseCurrencyListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseQuote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          currency_source: Schema.String.annotate({
            description: 'The source currency.',
            readOnly: false,
            writeOnly: true,
          }),
          currency_target: Schema.String.annotate({
            description: 'The target currency.',
            readOnly: false,
            writeOnly: true,
          }),
          amount_source: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The source amount.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          amount_target: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The target amount.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the quote.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the quote's creation.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: "The timestamp of the quote's last update.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          time_expiry: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The expiration timestamp of the quote.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          quote_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The quote id Transferwise needs.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          amount_fee: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The fee amount.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          rate: Schema.optionalKey(
            Schema.String.annotate({ description: 'The rate.', readOnly: true, writeOnly: false }),
          ),
          time_delivery_estimate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The estimated delivery time.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferwiseQuoteCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferwiseQuoteReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseQuoteTemporary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          currency_source: Schema.String.annotate({
            description: 'The source currency.',
            readOnly: false,
            writeOnly: true,
          }),
          currency_target: Schema.String.annotate({
            description: 'The target currency.',
            readOnly: false,
            writeOnly: true,
          }),
          amount_source: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The source amount. Required if target amount is left empty.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          amount_target: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The target amount. Required if source amount is left empty.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferwiseQuoteTemporaryCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteTemporaryItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferwiseQuoteTemporaryReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'transferwise-quoteID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransferwiseAccountQuoteListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'transferwise-quoteID': Schema.Number.check(Schema.isInt()),
          country: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The country of the receiving account.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          name_account_holder: Schema.String.annotate({
            description: 'The name of the account holder.',
            readOnly: false,
            writeOnly: false,
          }),
          type: Schema.String.annotate({
            description:
              'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
            readOnly: false,
            writeOnly: true,
          }),
          detail: Schema.optionalKey(
            Schema.Array(TransferwiseRequirementFieldSchema).annotate({
              description:
                'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferwiseAccountQuoteCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'transferwise-quoteID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferwiseAccountQuoteReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'transferwise-quoteID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferwiseAccountQuoteDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientRequirement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'transferwise-quoteID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransferwiseAccountRequirementListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientRequirement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'transferwise-quoteID': Schema.Number.check(Schema.isInt()),
          country: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The country of the receiving account.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
          name_account_holder: Schema.String.annotate({
            description: 'The name of the account holder.',
            readOnly: false,
            writeOnly: true,
          }),
          type: Schema.String.annotate({
            description:
              'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
            readOnly: false,
            writeOnly: false,
          }),
          detail: Schema.optionalKey(
            Schema.Array(TransferwiseRequirementFieldSchema).annotate({
              description:
                'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferwiseAccountRequirementCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransfer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'transferwise-quoteID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransferwiseTransferListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransfer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'transferwise-quoteID': Schema.Number.check(Schema.isInt()),
          monetary_account_id: Schema.String.annotate({
            description: 'The id of the monetary account the payment should be made from.',
            readOnly: false,
            writeOnly: true,
          }),
          recipient_id: Schema.String.annotate({
            description: 'The id of the target account.',
            readOnly: false,
            writeOnly: true,
          }),
          alias: Schema.optionalKey(
            LabelMonetaryAccountSchema.annotate({
              description:
                "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
              readOnly: true,
              writeOnly: false,
            }),
          ),
          counterparty_alias: Schema.optionalKey(
            LabelMonetaryAccountSchema.annotate({
              description:
                'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          sub_status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The subStatus.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          status_transferwise: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status as Transferwise reports it.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          status_transferwise_issue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          amount_source: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The source amount.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          amount_target: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'The target amount.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          rate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The rate of the payment.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          reference: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The reference of the payment.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          pay_in_reference: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Pay-In reference of the payment.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          time_delivery_estimate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The estimated delivery time.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
          quote: Schema.optionalKey(
            TransferwiseQuoteSchema.annotate({
              description: 'The quote details used to created the payment.',
              readOnly: true,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferwiseTransferCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'transferwise-quoteID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferwiseTransferReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferRequirement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'transferwise-quoteID': Schema.Number.check(Schema.isInt()),
          recipient_id: Schema.String.annotate({
            description: 'The id of the target account.',
            readOnly: false,
            writeOnly: true,
          }),
          detail: Schema.optionalKey(
            Schema.Array(TransferwiseRequirementFieldSchema).annotate({
              description:
                'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
              readOnly: false,
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferwiseTransferRequirementCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransferwiseUserListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          oauth_code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The OAuth code returned by Transferwise we should be using to gain access to the user's Transferwise account.",
              readOnly: false,
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferwiseUserCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTreeProgress: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TreeProgressListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(UserReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUser: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(UserListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDWhitelistSddItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhitelistSddReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDWhitelistSdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(WhitelistSddListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistSddItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhitelistSddMonetaryAccountPayingReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistSdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          'monetary-accountID': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(WhitelistSddMonetaryAccountPayingListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDWhitelistSddOneOffItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhitelistSddOneOffReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDWhitelistSddOneOffItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          monetary_account_paying_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the monetary account of which you want to pay from.',
            readOnly: false,
            writeOnly: false,
          }),
          request_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the request for which you want to whitelist the originating SDD.',
            readOnly: false,
            writeOnly: true,
          }),
          maximum_amount_per_month: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                'The maximum amount of money that is allowed to be deducted per month based on the whitelist.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          maximum_amount_per_payment: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                'The maximum amount of money that is allowed to be deducted per payment based on the whitelist.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          routing_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhitelistSddOneOffUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDWhitelistSddOneOffItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhitelistSddOneOffDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDWhitelistSddOneOff: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(WhitelistSddOneOffListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDWhitelistSddOneOff: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          monetary_account_paying_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the monetary account of which you want to pay from.',
            readOnly: false,
            writeOnly: false,
          }),
          request_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the request for which you want to whitelist the originating SDD.',
            readOnly: false,
            writeOnly: true,
          }),
          maximum_amount_per_month: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                'The maximum amount of money that is allowed to be deducted per month based on the whitelist.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          maximum_amount_per_payment: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                'The maximum amount of money that is allowed to be deducted per payment based on the whitelist.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          routing_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhitelistSddOneOffCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDWhitelistSddRecurringItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhitelistSddRecurringReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDWhitelistSddRecurringItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          monetary_account_paying_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the monetary account of which you want to pay from.',
            readOnly: false,
            writeOnly: false,
          }),
          request_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the request for which you want to whitelist the originating SDD.',
            readOnly: false,
            writeOnly: true,
          }),
          maximum_amount_per_month: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                'The maximum amount of money that is allowed to be deducted per month based on the whitelist.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          maximum_amount_per_payment: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                'The maximum amount of money that is allowed to be deducted per payment based on the whitelist.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          routing_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhitelistSddRecurringUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDWhitelistSddRecurringItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhitelistSddRecurringDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDWhitelistSddRecurring: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(WhitelistSddRecurringListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDWhitelistSddRecurring: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.Number.check(Schema.isInt()),
          monetary_account_paying_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the monetary account of which you want to pay from.',
            readOnly: false,
            writeOnly: false,
          }),
          request_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the request for which you want to whitelist the originating SDD.',
            readOnly: false,
            writeOnly: true,
          }),
          maximum_amount_per_month: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                'The maximum amount of money that is allowed to be deducted per month based on the whitelist.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          maximum_amount_per_payment: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                'The maximum amount of money that is allowed to be deducted per payment based on the whitelist.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
          routing_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
              readOnly: false,
              writeOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhitelistSddRecurringCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
