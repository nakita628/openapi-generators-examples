import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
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
  PaymentServiceProviderDraftPaymentCreateSchema,
  PaymentServiceProviderDraftPaymentListingSchema,
  PaymentServiceProviderDraftPaymentReadSchema,
  PaymentServiceProviderDraftPaymentUpdateSchema,
  PermittedIpCreateSchema,
  PermittedIpListingSchema,
  PermittedIpReadSchema,
  PermittedIpUpdateSchema,
  PointerSchema,
  RegistrySettlementCreateSchema,
  RegistrySettlementListingSchema,
  RegistrySettlementReadSchema,
  RegistrySettlementSchema,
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
  TranslinkTransactionCreateSchema,
  TranslinkTransactionListingSchema,
  TranslinkTransactionReadSchema,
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
  getUser: t.procedure.output(v.array(UserListingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserItemId: t.procedure
    .input(v.object({ itemId: v.pipe(v.number(), v.integer()) }))
    .output(UserReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDAttachmentAttachmentIDContent: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        attachmentID: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(AttachmentUserContentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDAttachmentItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(AttachmentUserReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDBillingContractSubscription: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(BillingContractSubscriptionListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDBunqmeFundraiserProfile: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(BunqMeFundraiserProfileUserListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDBunqmeFundraiserProfileItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(BunqMeFundraiserProfileUserReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCard: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(CardListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardBatch: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        cards: v.pipe(
          v.array(CardBatchEntrySchema),
          v.description('The cards that need to be updated.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      }),
    )
    .output(CardBatchCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardBatchReplace: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        cards: v.pipe(
          v.array(CardBatchReplaceEntrySchema),
          v.description('The cards that need to be replaced.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      }),
    )
    .output(CardBatchReplaceCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardCredit: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        alias: v.optional(
          v.pipe(
            PointerSchema,
            v.description(
              'The pointer to the monetary account that will be connected at first with the card. Its IBAN code is also the one that will be printed on the card itself. The pointer must be of type IBAN.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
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
    .output(CardCreditCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardDebit: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        alias: v.optional(
          v.pipe(
            PointerSchema,
            v.description(
              'The pointer to the monetary account that will be connected at first with the card. Its IBAN code is also the one that will be printed on the card itself. The pointer must be of type IBAN.',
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
    .output(CardDebitCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardName: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(CardNameListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCard: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        cardID: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(ExportStatementCardListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCardCsv: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        cardID: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(ExportStatementCardCsvListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardCardIDExportStatementCardCsv: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        cardID: v.pipe(v.number(), v.integer()),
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
    .output(ExportStatementCardCsvCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCardCsvItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        cardID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ExportStatementCardCsvReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDCardCardIDExportStatementCardCsvItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        cardID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ExportStatementCardCsvDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCardPdf: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        cardID: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(ExportStatementCardPdfListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardCardIDExportStatementCardPdf: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        cardID: v.pipe(v.number(), v.integer()),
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
    .output(ExportStatementCardPdfCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCardPdfItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        cardID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ExportStatementCardPdfReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDCardCardIDExportStatementCardPdfItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        cardID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ExportStatementCardPdfDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCardExportStatementCardIDContent: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        cardID: v.pipe(v.number(), v.integer()),
        'export-statement-cardID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(ExportStatementCardContentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCardItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        cardID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ExportStatementCardReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDGeneratedCvc2: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        cardID: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(CardGeneratedCvc2ListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardCardIDGeneratedCvc2: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        cardID: v.pipe(v.number(), v.integer()),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of generated cvc2. Can be STATIC or GENERATED.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(CardGeneratedCvc2CreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDGeneratedCvc2ItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        cardID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(CardGeneratedCvc2ReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDCardCardIDGeneratedCvc2ItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        cardID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of generated cvc2. Can be STATIC or GENERATED.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(CardGeneratedCvc2UpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardCardIDReplace: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        cardID: v.pipe(v.number(), v.integer()),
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
    .output(CardReplaceCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(CardReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDCardItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
        activation_code: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'DEPRECATED: Activate a card by setting status to ACTIVE when the order_status is ACCEPTED_FOR_PRODUCTION.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        card_limit: v.optional(
          v.pipe(
            AmountSchema,
            v.description('The spending limit for the card.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        card_limit_atm: v.optional(
          v.pipe(
            AmountSchema,
            v.description('The ATM spending limit for the card.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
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
    .output(CardUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCertificatePinned: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(CertificatePinnedListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCertificatePinned: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        certificate_chain: v.pipe(
          v.array(CertificateSchema),
          v.description('The certificate chain in .PEM format.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      }),
    )
    .output(CertificatePinnedCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCertificatePinnedItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(CertificatePinnedReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDCertificatePinnedItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(CertificatePinnedDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDChallengeRequestItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(MasterCardIdentityCheckChallengeRequestUserReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDChallengeRequestItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
        status: v.pipe(
          v.string(),
          v.description(
            'The status of the identity check. Can be ACCEPTED_PENDING_RESPONSE or REJECTED_PENDING_RESPONSE.',
          ),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      }),
    )
    .output(MasterCardIdentityCheckChallengeRequestUserUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDChatConversationChatConversationIDAttachmentAttachmentIDContent: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'chat-conversationID': v.pipe(v.number(), v.integer()),
        attachmentID: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(AttachmentConversationContentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCompany: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(CompanyListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCompany: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        address_main: v.pipe(
          AddressSchema,
          v.description("The company's main address."),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        address_postal: v.pipe(
          AddressSchema,
          v.description("The company's postal address."),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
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
        vat_number: v.optional(
          v.pipe(
            CompanyVatNumberSchema,
            v.description('All the vat numbers of the company'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
      }),
    )
    .output(CompanyCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCompanyItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(CompanyReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDCompanyItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
        address_main: v.pipe(
          AddressSchema,
          v.description("The company's main address."),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        address_postal: v.pipe(
          AddressSchema,
          v.description("The company's postal address."),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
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
        vat_number: v.optional(
          v.pipe(
            CompanyVatNumberSchema,
            v.description('All the vat numbers of the company'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
      }),
    )
    .output(CompanyUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDConfirmationOfFunds: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        amount: v.pipe(
          AmountSchema,
          v.description('The amount we want to check for.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        pointer_iban: v.pipe(
          PointerSchema,
          v.description("The pointer (IBAN) of the account we're querying."),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      }),
    )
    .output(ConfirmationOfFundsCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCredentialPasswordIp: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UserCredentialPasswordIpListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCredentialPasswordIpCredentialPasswordIpIDIp: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'credential-password-ipID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(PermittedIpListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCredentialPasswordIpCredentialPasswordIpIDIp: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'credential-password-ipID': v.pipe(v.number(), v.integer()),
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
    .output(PermittedIpCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCredentialPasswordIpCredentialPasswordIpIDIpItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'credential-password-ipID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(PermittedIpReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDCredentialPasswordIpCredentialPasswordIpIDIpItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'credential-password-ipID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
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
    .output(PermittedIpUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCredentialPasswordIpItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(UserCredentialPasswordIpReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCurrencyCloudBeneficiary: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(CurrencyCloudBeneficiaryListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCurrencyCloudBeneficiary: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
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
    .output(CurrencyCloudBeneficiaryCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCurrencyCloudBeneficiaryRequirement: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(CurrencyCloudBeneficiaryRequirementListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCurrencyCloudBeneficiaryItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(CurrencyCloudBeneficiaryReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDEvent: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(EventListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDEventItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(EventReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDExportAnnualOverview: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(ExportAnnualOverviewListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDExportAnnualOverview: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        year: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The year for which the overview is.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      }),
    )
    .output(ExportAnnualOverviewCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDExportAnnualOverviewExportAnnualOverviewIDContent: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'export-annual-overviewID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(ExportAnnualOverviewContentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDExportAnnualOverviewItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ExportAnnualOverviewReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDExportAnnualOverviewItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ExportAnnualOverviewDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDFeatureAnnouncementItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(FeatureAnnouncementReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInsightPreferenceDate: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(InsightPreferenceDateListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInsights: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(InsightListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInsightsSearch: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(InsightEventListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInvoice: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(InvoiceByUserListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInvoiceInvoiceIDPdfContent: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        invoiceID: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(InvoiceExportPdfContentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInvoiceItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(InvoiceByUserReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDLegalName: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(UserLegalNameListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDLimit: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(CustomerLimitListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccount: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(MonetaryAccountListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountBank: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(MonetaryAccountBankListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountBank: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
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
        daily_limit: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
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
        setting: v.optional(
          v.pipe(
            MonetaryAccountSettingSchema,
            v.description('The settings of the MonetaryAccountBank.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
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
    .output(MonetaryAccountBankCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountBankItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(MonetaryAccountBankReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountBankItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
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
        daily_limit: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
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
        setting: v.optional(
          v.pipe(
            MonetaryAccountSettingSchema,
            v.description('The settings of the MonetaryAccountBank.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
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
    .output(MonetaryAccountBankUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountExternal: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(MonetaryAccountExternalListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountExternalItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(MonetaryAccountExternalReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountJoint: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(MonetaryAccountJointListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountJoint: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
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
        daily_limit: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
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
        overdraft_limit: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              "The maximum Amount the MonetaryAccountJoint can be 'in the red'. Must be 0 EUR or omitted.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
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
        setting: v.optional(
          v.pipe(
            MonetaryAccountSettingSchema,
            v.description('The settings of the MonetaryAccountJoint.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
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
    .output(MonetaryAccountJointCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountJointItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(MonetaryAccountJointReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountJointItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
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
        daily_limit: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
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
        overdraft_limit: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              "The maximum Amount the MonetaryAccountJoint can be 'in the red'. Must be 0 EUR or omitted.",
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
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
        setting: v.optional(
          v.pipe(
            MonetaryAccountSettingSchema,
            v.description('The settings of the MonetaryAccountJoint.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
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
    .output(MonetaryAccountJointUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountSavings: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(MonetaryAccountSavingsListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountSavings: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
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
        daily_limit: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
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
        savings_goal: v.optional(
          v.pipe(
            AmountSchema,
            v.description('The Savings Goal set for this MonetaryAccountSavings.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        setting: v.optional(
          v.pipe(
            MonetaryAccountSettingSchema,
            v.description('The settings of the MonetaryAccountSavings.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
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
    .output(MonetaryAccountSavingsCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountSavingsItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(MonetaryAccountSavingsReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountSavingsItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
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
        daily_limit: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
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
        savings_goal: v.optional(
          v.pipe(
            AmountSchema,
            v.description('The Savings Goal set for this MonetaryAccountSavings.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        setting: v.optional(
          v.pipe(
            MonetaryAccountSettingSchema,
            v.description('The settings of the MonetaryAccountSavings.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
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
    .output(MonetaryAccountSavingsUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(MonetaryAccountReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDAttachment: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        body: AttachmentMonetaryAccountSchema,
      }),
    )
    .output(AttachmentMonetaryAccountCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDAttachmentAttachmentIDContent: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        attachmentID: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(AttachmentMonetaryAccountContentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'bunqme-fundraiser-resultID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(NoteAttachmentBunqMeFundraiserResultListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'bunqme-fundraiser-resultID': v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentBunqMeFundraiserResultCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'bunqme-fundraiser-resultID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentBunqMeFundraiserResultReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'bunqme-fundraiser-resultID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentBunqMeFundraiserResultUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'bunqme-fundraiser-resultID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentBunqMeFundraiserResultDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteText:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'bunqme-fundraiser-resultID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(NoteTextBunqMeFundraiserResultListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteText:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'bunqme-fundraiser-resultID': v.pipe(v.number(), v.integer()),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextBunqMeFundraiserResultCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'bunqme-fundraiser-resultID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextBunqMeFundraiserResultReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'bunqme-fundraiser-resultID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextBunqMeFundraiserResultUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'bunqme-fundraiser-resultID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextBunqMeFundraiserResultDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(BunqMeFundraiserResultReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTab: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(BunqMeTabListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTab: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        bunqme_tab_entry: v.pipe(
          BunqMeTabEntrySchema,
          v.description('The bunq.me entry containing the payment information.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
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
    .output(BunqMeTabCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabResultResponseItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(BunqMeTabResultResponseReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(BunqMeTabReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
        bunqme_tab_entry: v.pipe(
          BunqMeTabEntrySchema,
          v.description('The bunq.me entry containing the payment information.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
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
    .output(BunqMeTabUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDCurrencyCloudPaymentQuote: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        pointers: v.pipe(
          v.array(PointerSchema),
          v.description('The points we want to know the fees for.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      }),
    )
    .output(CurrencyCloudPaymentQuoteCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversion: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(CurrencyConversionListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuote: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        amount: v.pipe(
          AmountSchema,
          v.description('The amount to convert.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        counterparty_alias: v.pipe(
          PointerSchema,
          v.description('The Alias of the party we are transferring the money to.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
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
    .output(CurrencyConversionQuoteCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuoteItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(CurrencyConversionQuoteReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuoteItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
        amount: v.pipe(
          AmountSchema,
          v.description('The amount to convert.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
        counterparty_alias: v.pipe(
          PointerSchema,
          v.description('The Alias of the party we are transferring the money to.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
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
    .output(CurrencyConversionQuoteUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(CurrencyConversionReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatement: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(ExportStatementListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatement: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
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
    .output(ExportStatementCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementCustomerStatementIDContent:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'customer-statementID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(ExportStatementContentListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ExportStatementReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ExportStatementDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPayment: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(DraftPaymentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDDraftPayment: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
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
        schedule: v.optional(
          v.pipe(
            ScheduleSchema,
            v.description('The schedule details when creating or updating a scheduled payment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the DraftPayment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(DraftPaymentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachment: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        'draft-paymentID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(NoteAttachmentDraftPaymentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'draft-paymentID': v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentDraftPaymentCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'draft-paymentID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentDraftPaymentReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'draft-paymentID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentDraftPaymentUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'draft-paymentID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentDraftPaymentDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteText: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        'draft-paymentID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(NoteTextDraftPaymentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteText: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        'draft-paymentID': v.pipe(v.number(), v.integer()),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('The content of the note.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteTextDraftPaymentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        'draft-paymentID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(NoteTextDraftPaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        'draft-paymentID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('The content of the note.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteTextDraftPaymentUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'draft-paymentID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextDraftPaymentDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(DraftPaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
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
        schedule: v.optional(
          v.pipe(
            ScheduleSchema,
            v.description('The schedule details when creating or updating a scheduled payment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the DraftPayment.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(DraftPaymentUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatement: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        eventID: v.pipe(v.number(), v.integer()),
        body: ExportStatementPaymentSchema,
      }),
    )
    .output(ExportStatementPaymentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatementItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        eventID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ExportStatementPaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatementStatementIDContent: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        eventID: v.pipe(v.number(), v.integer()),
        statementID: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(ExportStatementPaymentContentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDExportRib: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(ExportRibListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDExportRib: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        body: ExportRibSchema,
      }),
    )
    .output(ExportRibCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDExportRibExportRibIDContent: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        'export-ribID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(ExportRibContentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDExportRibItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ExportRibReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDExportRibItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ExportRibDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransaction: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(IdealMerchantTransactionListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransaction: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        alias: v.optional(
          v.pipe(
            LabelMonetaryAccountSchema,
            v.description('The alias of the monetary account to add money to.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        amount_guaranteed: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              'In case of a successful transaction, the amount of money that will be transferred.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        amount_requested: v.optional(
          v.pipe(
            AmountSchema,
            v.description('The requested amount of money to add.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        counterparty_alias: v.optional(
          v.pipe(
            LabelMonetaryAccountSchema,
            v.description('The alias of the monetary account the money comes from.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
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
    .output(IdealMerchantTransactionCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'ideal-merchant-transactionID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(NoteAttachmentIdealMerchantTransactionListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'ideal-merchant-transactionID': v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentIdealMerchantTransactionCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'ideal-merchant-transactionID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentIdealMerchantTransactionReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'ideal-merchant-transactionID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentIdealMerchantTransactionUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'ideal-merchant-transactionID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentIdealMerchantTransactionDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteText:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'ideal-merchant-transactionID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(NoteTextIdealMerchantTransactionListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteText:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'ideal-merchant-transactionID': v.pipe(v.number(), v.integer()),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextIdealMerchantTransactionCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'ideal-merchant-transactionID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextIdealMerchantTransactionReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'ideal-merchant-transactionID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextIdealMerchantTransactionUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'ideal-merchant-transactionID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextIdealMerchantTransactionDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(IdealMerchantTransactionReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDInvoice: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(InvoiceListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDInvoiceItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(InvoiceReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardAction: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(MasterCardActionListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(MasterCardActionReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'mastercard-actionID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(NoteAttachmentMasterCardActionListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'mastercard-actionID': v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentMasterCardActionCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'mastercard-actionID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentMasterCardActionReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'mastercard-actionID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentMasterCardActionUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'mastercard-actionID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentMasterCardActionDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteText:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'mastercard-actionID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(NoteTextMasterCardActionListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteText:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'mastercard-actionID': v.pipe(v.number(), v.integer()),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextMasterCardActionCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'mastercard-actionID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextMasterCardActionReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'mastercard-actionID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextMasterCardActionUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'mastercard-actionID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextMasterCardActionDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDPayment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'mastercard-actionID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(MasterCardPaymentListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDNotificationFilterUrl: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(NotificationFilterUrlMonetaryAccountListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDNotificationFilterUrl: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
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
    .output(NotificationFilterUrlMonetaryAccountCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPayment: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(PaymentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPayment: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        address_billing: v.optional(
          v.pipe(
            AddressSchema,
            v.description('A billing Address provided with the Payment, currently unused.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        address_shipping: v.optional(
          v.pipe(
            AddressSchema,
            v.description('A shipping Address provided with the Payment, currently unused.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        alias: v.optional(
          v.pipe(
            LabelMonetaryAccountSchema,
            v.description(
              "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        allow_bunqto: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether or not sending a bunq.to payment is allowed.'),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        amount: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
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
        balance_after_mutation: v.optional(
          v.pipe(
            AmountSchema,
            v.description('The new balance of the monetary account after the mutation.'),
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
        counterparty_alias: v.optional(
          v.pipe(
            LabelMonetaryAccountSchema,
            v.description(
              'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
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
        geolocation: v.optional(
          v.pipe(
            GeolocationSchema,
            v.description('The Geolocation where the Payment was done from.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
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
        payment_auto_allocate_instance: v.optional(
          v.pipe(
            PaymentAutoAllocateInstanceSchema,
            v.description('A reference to the PaymentAutoAllocateInstance if it exists.'),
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
    .output(PaymentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocate: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(PaymentAutoAllocateListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocate: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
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
    .output(PaymentAutoAllocateCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(PaymentAutoAllocateReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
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
    .output(PaymentAutoAllocateUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(PaymentAutoAllocateDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDDefinition:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'payment-auto-allocateID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(PaymentAutoAllocateDefinitionListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDInstance:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'payment-auto-allocateID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(PaymentAutoAllocateInstanceListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDInstanceItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'payment-auto-allocateID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(PaymentAutoAllocateInstanceReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatch: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(PaymentBatchListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatch: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        payments: v.optional(
          v.pipe(
            PaymentBatchAnchoredPaymentSchema,
            v.description('The list of mutations that were made.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(PaymentBatchCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(PaymentBatchReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
        payments: v.optional(
          v.pipe(
            PaymentBatchAnchoredPaymentSchema,
            v.description('The list of mutations that were made.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(PaymentBatchUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachment: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        'payment-batchID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(NoteAttachmentPaymentBatchListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'payment-batchID': v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentPaymentBatchCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'payment-batchID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentPaymentBatchReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'payment-batchID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentPaymentBatchUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'payment-batchID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentPaymentBatchDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteText: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        'payment-batchID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(NoteTextPaymentBatchListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteText: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        'payment-batchID': v.pipe(v.number(), v.integer()),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('The content of the note.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteTextPaymentBatchCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        'payment-batchID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(NoteTextPaymentBatchReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        'payment-batchID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('The content of the note.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteTextPaymentBatchUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'payment-batchID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextPaymentBatchDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(PaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachment: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        paymentID: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(NoteAttachmentPaymentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachment: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        paymentID: v.pipe(v.number(), v.integer()),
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
    .output(NoteAttachmentPaymentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        paymentID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(NoteAttachmentPaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        paymentID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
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
    .output(NoteAttachmentPaymentUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        paymentID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(NoteAttachmentPaymentDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteText: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        paymentID: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(NoteTextPaymentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteText: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        paymentID: v.pipe(v.number(), v.integer()),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('The content of the note.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteTextPaymentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        paymentID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(NoteTextPaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        paymentID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('The content of the note.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteTextPaymentUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        paymentID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(NoteTextPaymentDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiry: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(RequestInquiryListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiry: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        address_billing: v.optional(
          v.pipe(
            AddressSchema,
            v.description(
              'The billing address provided by the accepting user if an address was requested.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        address_shipping: v.optional(
          v.pipe(
            AddressSchema,
            v.description(
              'The shipping address provided by the accepting user if an address was requested.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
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
        amount_inquired: v.optional(
          v.pipe(
            AmountSchema,
            v.description('The requested amount.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        amount_responded: v.optional(
          v.pipe(
            AmountSchema,
            v.description('The responded amount.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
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
        counterparty_alias: v.optional(
          v.pipe(
            LabelMonetaryAccountSchema,
            v.description(
              'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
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
        geolocation: v.optional(
          v.pipe(
            GeolocationSchema,
            v.description('The geolocation where the payment was done.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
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
        reference_split_the_bill: v.optional(
          v.pipe(
            RequestReferenceSplitTheBillAnchorObjectSchema,
            v.description(
              'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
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
        user_alias_created: v.optional(
          v.pipe(
            LabelUserSchema,
            v.description(
              "The label that's displayed to the counterparty with the mutation. Includes user.",
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        user_alias_revoked: v.optional(
          v.pipe(
            LabelUserSchema,
            v.description(
              "The label that's displayed to the counterparty with the mutation. Includes user.",
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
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
      }),
    )
    .output(RequestInquiryCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatch: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(RequestInquiryBatchListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatch: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        event_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The ID of the associated event if the request batch was made using 'split the bill'.",
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        reference_split_the_bill: v.optional(
          v.pipe(
            RequestReferenceSplitTheBillAnchorObjectSchema,
            v.description(
              'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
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
        total_amount_inquired: v.optional(
          v.pipe(
            AmountSchema,
            v.description('The total amount originally inquired for this batch.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(RequestInquiryBatchCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(RequestInquiryBatchReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
        event_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The ID of the associated event if the request batch was made using 'split the bill'.",
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
          ),
        ),
        reference_split_the_bill: v.optional(
          v.pipe(
            RequestReferenceSplitTheBillAnchorObjectSchema,
            v.description(
              'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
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
        total_amount_inquired: v.optional(
          v.pipe(
            AmountSchema,
            v.description('The total amount originally inquired for this batch.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(RequestInquiryBatchUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-inquiry-batchID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(NoteAttachmentRequestInquiryBatchListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-inquiry-batchID': v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentRequestInquiryBatchCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-inquiry-batchID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentRequestInquiryBatchReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-inquiry-batchID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentRequestInquiryBatchUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-inquiry-batchID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentRequestInquiryBatchDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteText:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-inquiry-batchID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(NoteTextRequestInquiryBatchListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteText:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-inquiry-batchID': v.pipe(v.number(), v.integer()),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextRequestInquiryBatchCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-inquiry-batchID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextRequestInquiryBatchReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-inquiry-batchID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextRequestInquiryBatchUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-inquiry-batchID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextRequestInquiryBatchDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(RequestInquiryReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
        address_billing: v.optional(
          v.pipe(
            AddressSchema,
            v.description(
              'The billing address provided by the accepting user if an address was requested.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        address_shipping: v.optional(
          v.pipe(
            AddressSchema,
            v.description(
              'The shipping address provided by the accepting user if an address was requested.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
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
        amount_inquired: v.optional(
          v.pipe(
            AmountSchema,
            v.description('The requested amount.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        amount_responded: v.optional(
          v.pipe(
            AmountSchema,
            v.description('The responded amount.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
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
        counterparty_alias: v.optional(
          v.pipe(
            LabelMonetaryAccountSchema,
            v.description(
              'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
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
        geolocation: v.optional(
          v.pipe(
            GeolocationSchema,
            v.description('The geolocation where the payment was done.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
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
        reference_split_the_bill: v.optional(
          v.pipe(
            RequestReferenceSplitTheBillAnchorObjectSchema,
            v.description(
              'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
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
        user_alias_created: v.optional(
          v.pipe(
            LabelUserSchema,
            v.description(
              "The label that's displayed to the counterparty with the mutation. Includes user.",
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        user_alias_revoked: v.optional(
          v.pipe(
            LabelUserSchema,
            v.description(
              "The label that's displayed to the counterparty with the mutation. Includes user.",
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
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
      }),
    )
    .output(RequestInquiryUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-inquiryID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(NoteAttachmentRequestInquiryListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-inquiryID': v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentRequestInquiryCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-inquiryID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentRequestInquiryReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-inquiryID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentRequestInquiryUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-inquiryID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentRequestInquiryDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteText: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        'request-inquiryID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(NoteTextRequestInquiryListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteText: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        'request-inquiryID': v.pipe(v.number(), v.integer()),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('The content of the note.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(NoteTextRequestInquiryCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-inquiryID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextRequestInquiryReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-inquiryID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextRequestInquiryUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-inquiryID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextRequestInquiryDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponse: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(RequestResponseListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(RequestResponseReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
        address_billing: v.optional(
          v.pipe(
            AddressSchema,
            v.description(
              'The billing address provided by the accepting user if an address was requested.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        address_shipping: v.optional(
          v.pipe(
            AddressSchema,
            v.description(
              'The shipping address provided by the accepting user if an address was requested.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        alias: v.optional(
          v.pipe(
            LabelMonetaryAccountSchema,
            v.description(
              'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        amount_inquired: v.optional(
          v.pipe(
            AmountSchema,
            v.description('The requested Amount.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        amount_responded: v.optional(
          v.pipe(
            AmountSchema,
            v.description('The Amount the RequestResponse was accepted with.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        attachment: v.optional(
          v.pipe(
            v.array(AttachmentSchema),
            v.description('The Attachments attached to the RequestResponse.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        counterparty_alias: v.optional(
          v.pipe(
            LabelMonetaryAccountSchema,
            v.description(
              'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
            ),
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
        geolocation: v.optional(
          v.pipe(
            GeolocationSchema,
            v.description('The Geolocation where the RequestResponse was created.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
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
        user_refund_requested: v.optional(
          v.pipe(
            LabelUserSchema,
            v.description('The label of the user that requested the refund.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(RequestResponseUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-responseID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(NoteAttachmentRequestResponseListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-responseID': v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentRequestResponseCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-responseID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentRequestResponseReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-responseID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentRequestResponseUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-responseID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentRequestResponseDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteText: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        'request-responseID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(NoteTextRequestResponseListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteText:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-responseID': v.pipe(v.number(), v.integer()),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextRequestResponseCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-responseID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextRequestResponseReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-responseID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextRequestResponseUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'request-responseID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextRequestResponseDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedule: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(ScheduleListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePayment: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(SchedulePaymentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePayment: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        payment: v.optional(
          v.pipe(
            SchedulePaymentEntrySchema,
            v.description('The payment details.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        schedule: v.optional(
          v.pipe(
            ScheduleSchema,
            v.description('The schedule details.'),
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
    .output(SchedulePaymentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatch: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        payments: v.optional(
          v.pipe(
            v.array(SchedulePaymentEntrySchema),
            v.description('The payment details.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        schedule: v.optional(
          v.pipe(
            ScheduleSchema,
            v.description('The schedule details.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(SchedulePaymentBatchCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(SchedulePaymentBatchReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
        payments: v.optional(
          v.pipe(
            v.array(SchedulePaymentEntrySchema),
            v.description('The payment details.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        schedule: v.optional(
          v.pipe(
            ScheduleSchema,
            v.description('The schedule details.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(SchedulePaymentBatchUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(SchedulePaymentBatchDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'schedule-payment-batchID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(NoteAttachmentSchedulePaymentBatchListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'schedule-payment-batchID': v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentSchedulePaymentBatchCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'schedule-payment-batchID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentSchedulePaymentBatchReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'schedule-payment-batchID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentSchedulePaymentBatchUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'schedule-payment-batchID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentSchedulePaymentBatchDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteText:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'schedule-payment-batchID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(NoteTextSchedulePaymentBatchListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteText:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'schedule-payment-batchID': v.pipe(v.number(), v.integer()),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextSchedulePaymentBatchCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'schedule-payment-batchID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextSchedulePaymentBatchReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'schedule-payment-batchID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextSchedulePaymentBatchUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'schedule-payment-batchID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextSchedulePaymentBatchDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(SchedulePaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
        payment: v.optional(
          v.pipe(
            SchedulePaymentEntrySchema,
            v.description('The payment details.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        schedule: v.optional(
          v.pipe(
            ScheduleSchema,
            v.description('The schedule details.'),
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
    .output(SchedulePaymentUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(SchedulePaymentDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'schedule-paymentID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(NoteAttachmentSchedulePaymentListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'schedule-paymentID': v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentSchedulePaymentCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'schedule-paymentID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentSchedulePaymentReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'schedule-paymentID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentSchedulePaymentUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'schedule-paymentID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentSchedulePaymentDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteText: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        'schedule-paymentID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(NoteTextSchedulePaymentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteText:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'schedule-paymentID': v.pipe(v.number(), v.integer()),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextSchedulePaymentCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'schedule-paymentID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextSchedulePaymentReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'schedule-paymentID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextSchedulePaymentUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'schedule-paymentID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextSchedulePaymentDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ScheduleReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstance: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        scheduleID: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(ScheduleInstanceListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        scheduleID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ScheduleInstanceReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        scheduleID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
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
        result_object: v.optional(
          v.pipe(
            ScheduleInstanceAnchorObjectSchema,
            v.description('The result object of this schedule instance. (Payment, PaymentBatch)'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        scheduled_object: v.optional(
          v.pipe(
            ScheduleAnchorObjectSchema,
            v.description('The scheduled object. (Payment, PaymentBatch)'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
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
    .output(ScheduleInstanceUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          scheduleID: v.pipe(v.number(), v.integer()),
          'schedule-instanceID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(NoteAttachmentScheduleInstanceListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          scheduleID: v.pipe(v.number(), v.integer()),
          'schedule-instanceID': v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentScheduleInstanceCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          scheduleID: v.pipe(v.number(), v.integer()),
          'schedule-instanceID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentScheduleInstanceReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          scheduleID: v.pipe(v.number(), v.integer()),
          'schedule-instanceID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentScheduleInstanceUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          scheduleID: v.pipe(v.number(), v.integer()),
          'schedule-instanceID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentScheduleInstanceDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteText:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          scheduleID: v.pipe(v.number(), v.integer()),
          'schedule-instanceID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(NoteTextScheduleInstanceListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteText:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          scheduleID: v.pipe(v.number(), v.integer()),
          'schedule-instanceID': v.pipe(v.number(), v.integer()),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextScheduleInstanceCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          scheduleID: v.pipe(v.number(), v.integer()),
          'schedule-instanceID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextScheduleInstanceReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          scheduleID: v.pipe(v.number(), v.integer()),
          'schedule-instanceID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextScheduleInstanceUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          scheduleID: v.pipe(v.number(), v.integer()),
          'schedule-instanceID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextScheduleInstanceDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiry: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(ShareInviteMonetaryAccountInquiryListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiry: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        access_type: v.optional(
          v.pipe(
            v.string(),
            v.description('Type of access that is in place.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        alias: v.optional(
          v.pipe(
            LabelMonetaryAccountSchema,
            v.description("The label of the monetary account that's being shared."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        counter_user_alias: v.optional(
          v.pipe(
            LabelUserSchema,
            v.description('The label of the user to share with.'),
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
        share_detail: v.optional(
          v.pipe(
            ShareDetailSchema,
            v.description(
              'DEPRECATED: USE `access_type` INSTEAD | The share details. Only one of these objects may be passed.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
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
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        user_alias_created: v.optional(
          v.pipe(
            LabelUserSchema,
            v.description('The user who created the share.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        user_alias_revoked: v.optional(
          v.pipe(
            LabelUserSchema,
            v.description('The user who revoked the share.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(ShareInviteMonetaryAccountInquiryCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiryItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ShareInviteMonetaryAccountInquiryReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiryItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
        access_type: v.optional(
          v.pipe(
            v.string(),
            v.description('Type of access that is in place.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        alias: v.optional(
          v.pipe(
            LabelMonetaryAccountSchema,
            v.description("The label of the monetary account that's being shared."),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        counter_user_alias: v.optional(
          v.pipe(
            LabelUserSchema,
            v.description('The label of the user to share with.'),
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
        share_detail: v.optional(
          v.pipe(
            ShareDetailSchema,
            v.description(
              'DEPRECATED: USE `access_type` INSTEAD | The share details. Only one of these objects may be passed.',
            ),
            v.metadata({ readOnly: false, writeOnly: true }),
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
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        user_alias_created: v.optional(
          v.pipe(
            LabelUserSchema,
            v.description('The user who created the share.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        user_alias_revoked: v.optional(
          v.pipe(
            LabelUserSchema,
            v.description('The user who revoked the share.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(ShareInviteMonetaryAccountInquiryUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransaction: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(SofortMerchantTransactionListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(SofortMerchantTransactionReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'sofort-merchant-transactionID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(NoteAttachmentSofortMerchantTransactionListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'sofort-merchant-transactionID': v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentSofortMerchantTransactionCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'sofort-merchant-transactionID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentSofortMerchantTransactionReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'sofort-merchant-transactionID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentSofortMerchantTransactionUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'sofort-merchant-transactionID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentSofortMerchantTransactionDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteText:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'sofort-merchant-transactionID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(NoteTextSofortMerchantTransactionListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteText:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'sofort-merchant-transactionID': v.pipe(v.number(), v.integer()),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextSofortMerchantTransactionCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'sofort-merchant-transactionID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextSofortMerchantTransactionReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'sofort-merchant-transactionID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextSofortMerchantTransactionUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'sofort-merchant-transactionID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextSofortMerchantTransactionDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(BankSwitchServiceNetherlandsIncomingPaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'switch-service-paymentID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'switch-service-paymentID': v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'switch-service-paymentID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'switch-service-paymentID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'switch-service-paymentID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteText:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'switch-service-paymentID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteText:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'switch-service-paymentID': v.pipe(v.number(), v.integer()),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'switch-service-paymentID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'switch-service-paymentID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          'switch-service-paymentID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDTranslinkTransaction: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(TranslinkTransactionListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDTranslinkTransaction: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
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
    .output(TranslinkTransactionCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDTranslinkTransactionItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(TranslinkTransactionReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistSdd: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(WhitelistSddMonetaryAccountPayingListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistSddItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'monetary-accountID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(WhitelistSddMonetaryAccountPayingReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          whitelistID: v.pipe(v.number(), v.integer()),
          'whitelist-resultID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(NoteAttachmentWhitelistResultListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachment:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          whitelistID: v.pipe(v.number(), v.integer()),
          'whitelist-resultID': v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentWhitelistResultCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          whitelistID: v.pipe(v.number(), v.integer()),
          'whitelist-resultID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentWhitelistResultReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          whitelistID: v.pipe(v.number(), v.integer()),
          'whitelist-resultID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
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
      .output(NoteAttachmentWhitelistResultUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          whitelistID: v.pipe(v.number(), v.integer()),
          'whitelist-resultID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteAttachmentWhitelistResultDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteText:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          whitelistID: v.pipe(v.number(), v.integer()),
          'whitelist-resultID': v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.array(NoteTextWhitelistResultListingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteText:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          whitelistID: v.pipe(v.number(), v.integer()),
          'whitelist-resultID': v.pipe(v.number(), v.integer()),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextWhitelistResultCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          whitelistID: v.pipe(v.number(), v.integer()),
          'whitelist-resultID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextWhitelistResultReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          whitelistID: v.pipe(v.number(), v.integer()),
          'whitelist-resultID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('The content of the note.'),
              v.metadata({ readOnly: false, writeOnly: false }),
            ),
          ),
        }),
      )
      .output(NoteTextWhitelistResultUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemId:
    t.procedure
      .input(
        v.object({
          userID: v.pipe(v.number(), v.integer()),
          'monetary-accountID': v.pipe(v.number(), v.integer()),
          whitelistID: v.pipe(v.number(), v.integer()),
          'whitelist-resultID': v.pipe(v.number(), v.integer()),
          itemId: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(NoteTextWhitelistResultDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDNotificationFilterEmail: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(NotificationFilterEmailListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDNotificationFilterEmail: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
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
    .output(NotificationFilterEmailCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDNotificationFilterPush: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(NotificationFilterPushListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDNotificationFilterPush: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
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
    .output(NotificationFilterPushCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDNotificationFilterUrl: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(NotificationFilterUrlListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDNotificationFilterUrl: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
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
    .output(NotificationFilterUrlCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDOauthClient: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(OauthClientListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDOauthClient: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the Oauth Client, can be ACTIVE or CANCELLED.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(OauthClientCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDOauthClientItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(OauthClientReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDOauthClientItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the Oauth Client, can be ACTIVE or CANCELLED.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(OauthClientUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDOauthClientOauthClientIDCallbackUrl: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'oauth-clientID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(OauthCallbackUrlListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDOauthClientOauthClientIDCallbackUrl: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'oauth-clientID': v.pipe(v.number(), v.integer()),
        url: v.pipe(
          v.string(),
          v.description('The URL for this callback.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      }),
    )
    .output(OauthCallbackUrlCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDOauthClientOauthClientIDCallbackUrlItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'oauth-clientID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(OauthCallbackUrlReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDOauthClientOauthClientIDCallbackUrlItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'oauth-clientID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
        url: v.pipe(
          v.string(),
          v.description('The URL for this callback.'),
          v.metadata({ readOnly: false, writeOnly: false }),
        ),
      }),
    )
    .output(OauthCallbackUrlUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDOauthClientOauthClientIDCallbackUrlItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'oauth-clientID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(OauthCallbackUrlDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDPaymentAutoAllocate: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(PaymentAutoAllocateUserListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDPaymentServiceProviderDraftPayment: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(PaymentServiceProviderDraftPaymentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDPaymentServiceProviderDraftPayment: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        amount: v.pipe(
          AmountSchema,
          v.description('The Amount to transfer with the Payment. Must be bigger than 0.'),
          v.metadata({ readOnly: false, writeOnly: false }),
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
    .output(PaymentServiceProviderDraftPaymentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDPaymentServiceProviderDraftPaymentItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(PaymentServiceProviderDraftPaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDPaymentServiceProviderDraftPaymentItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
        amount: v.pipe(
          AmountSchema,
          v.description('The Amount to transfer with the Payment. Must be bigger than 0.'),
          v.metadata({ readOnly: false, writeOnly: false }),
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
    .output(PaymentServiceProviderDraftPaymentUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDRegistryRegistryIDRegistrySettlement: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        registryID: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(RegistrySettlementListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDRegistryRegistryIDRegistrySettlement: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        registryID: v.pipe(v.number(), v.integer()),
        body: RegistrySettlementSchema,
      }),
    )
    .output(RegistrySettlementCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDRegistryRegistryIDRegistrySettlementItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        registryID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(RegistrySettlementReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDReward: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(RewardListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDRewardRecipient: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(RewardRecipientListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDRewardRecipientItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(RewardRecipientReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDRewardSender: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(RewardSenderListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDRewardSenderItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(RewardSenderReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDRewardItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(RewardReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDSchedule: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(ScheduleUserListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDShareInviteMonetaryAccountResponse: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(ShareInviteMonetaryAccountResponseListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDShareInviteMonetaryAccountResponseItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ShareInviteMonetaryAccountResponseReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDShareInviteMonetaryAccountResponseItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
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
        counter_alias: v.optional(
          v.pipe(
            LabelMonetaryAccountSchema,
            v.description('The monetary account and user who created the share.'),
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
        relation_user: v.optional(
          v.pipe(
            RelationUserSchema,
            v.description('All of the relation users towards this MA.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        share_detail: v.optional(
          v.pipe(
            ShareDetailSchema,
            v.description('The share details.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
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
        user_alias_cancelled: v.optional(
          v.pipe(
            LabelUserSchema,
            v.description('The user who cancelled the share if it has been revoked or rejected.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
      }),
    )
    .output(ShareInviteMonetaryAccountResponseUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTokenQrRequestIdeal: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        token: v.pipe(
          v.string(),
          v.description('The token passed from a site or read from a QR code.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      }),
    )
    .output(TokenQrRequestIdealCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTokenQrRequestSofort: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        token: v.pipe(
          v.string(),
          v.description('The token passed from a site or read from a QR code.'),
          v.metadata({ readOnly: false, writeOnly: true }),
        ),
      }),
    )
    .output(TokenQrRequestSofortCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseCurrency: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(TransferwiseCurrencyListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseQuote: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        amount_fee: v.optional(
          v.pipe(
            AmountSchema,
            v.description('The fee amount.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        amount_source: v.optional(
          v.pipe(
            AmountSchema,
            v.description('The source amount.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        amount_target: v.optional(
          v.pipe(
            AmountSchema,
            v.description('The target amount.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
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
    .output(TransferwiseQuoteCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseQuoteTemporary: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        amount_source: v.optional(
          v.pipe(
            AmountSchema,
            v.description('The source amount. Required if target amount is left empty.'),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
        ),
        amount_target: v.optional(
          v.pipe(
            AmountSchema,
            v.description('The target amount. Required if source amount is left empty.'),
            v.metadata({ readOnly: false, writeOnly: false }),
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
      }),
    )
    .output(TransferwiseQuoteTemporaryCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteTemporaryItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(TransferwiseQuoteTemporaryReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(TransferwiseQuoteReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipient: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'transferwise-quoteID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(TransferwiseAccountQuoteListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipient: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'transferwise-quoteID': v.pipe(v.number(), v.integer()),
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
    .output(TransferwiseAccountQuoteCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientRequirement: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'transferwise-quoteID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(TransferwiseAccountRequirementListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientRequirement: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'transferwise-quoteID': v.pipe(v.number(), v.integer()),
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
    .output(TransferwiseAccountRequirementCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'transferwise-quoteID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(TransferwiseAccountQuoteReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'transferwise-quoteID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(TransferwiseAccountQuoteDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransfer: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'transferwise-quoteID': v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(TransferwiseTransferListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransfer: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'transferwise-quoteID': v.pipe(v.number(), v.integer()),
        alias: v.optional(
          v.pipe(
            LabelMonetaryAccountSchema,
            v.description(
              "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        amount_source: v.optional(
          v.pipe(
            AmountSchema,
            v.description('The source amount.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        amount_target: v.optional(
          v.pipe(
            AmountSchema,
            v.description('The target amount.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
        counterparty_alias: v.optional(
          v.pipe(
            LabelMonetaryAccountSchema,
            v.description(
              'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
            ),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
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
        quote: v.optional(
          v.pipe(
            TransferwiseQuoteSchema,
            v.description('The quote details used to created the payment.'),
            v.metadata({ readOnly: true, writeOnly: false }),
          ),
        ),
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
    .output(TransferwiseTransferCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferRequirement: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'transferwise-quoteID': v.pipe(v.number(), v.integer()),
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
    .output(TransferwiseTransferRequirementCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        'transferwise-quoteID': v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(TransferwiseTransferReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseUser: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(TransferwiseUserListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseUser: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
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
    .output(TransferwiseUserCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTreeProgress: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(TreeProgressListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDWhitelistSdd: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(WhitelistSddListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDWhitelistSddOneOff: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(WhitelistSddOneOffListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDWhitelistSddOneOff: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        maximum_amount_per_month: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              'The maximum amount of money that is allowed to be deducted based on the whitelist.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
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
      }),
    )
    .output(WhitelistSddOneOffCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDWhitelistSddOneOffItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(WhitelistSddOneOffReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDWhitelistSddOneOffItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
        maximum_amount_per_month: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              'The maximum amount of money that is allowed to be deducted based on the whitelist.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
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
      }),
    )
    .output(WhitelistSddOneOffUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDWhitelistSddOneOffItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(WhitelistSddOneOffDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDWhitelistSddRecurring: t.procedure
    .input(v.object({ userID: v.pipe(v.number(), v.integer()) }))
    .output(v.array(WhitelistSddRecurringListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDWhitelistSddRecurring: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        maximum_amount_per_month: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              'The maximum amount of money that is allowed to be deducted based on the whitelist.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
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
      }),
    )
    .output(WhitelistSddRecurringCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDWhitelistSddRecurringItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(WhitelistSddRecurringReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDWhitelistSddRecurringItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
        maximum_amount_per_month: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              'The maximum amount of money that is allowed to be deducted based on the whitelist.',
            ),
            v.metadata({ readOnly: false, writeOnly: false }),
          ),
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
      }),
    )
    .output(WhitelistSddRecurringUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDWhitelistSddRecurringItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(WhitelistSddRecurringDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDWhitelistSddItemId: t.procedure
    .input(
      v.object({
        userID: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(WhitelistSddReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
