import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AddressSchema,
  AmountSchema,
  AttachmentConversationContentListingSchema,
  AttachmentMonetaryAccountContentListingSchema,
  AttachmentMonetaryAccountCreateSchema,
  AttachmentMonetaryAccountPaymentSchema,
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

export const getUser = os
  .route({
    method: 'GET',
    path: '/user',
    tags: ['user'],
    description: 'Get a collection of all available users.',
    successDescription:
      'Using this call you can retrieve information of the user you are logged in as. This includes your user id, which is referred to in endpoints.',
  })
  .output(type(UserListingSchema).array())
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
    type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(UserReadSchema)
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
  .output(type(AttachmentUserContentListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(BillingContractSubscriptionListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(BunqMeFundraiserProfileUserListingSchema).array())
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
  .output(BunqMeFundraiserProfileUserReadSchema)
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(CardListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cards: type(CardBatchEntrySchema).array().describe('The cards that need to be updated.'),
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'alias?': PointerSchema,
      'monetary_account_id_fallback?': type('number.integer').describe(
        'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
      ),
      name_on_card: type('string').describe(
        "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
      ),
      'order_status?': type('string').describe(
        'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
      ),
      'pin_code_assignment?': type(CardPinAssignmentSchema)
        .array()
        .describe('Array of Types, PINs, account IDs assigned to the card.'),
      'preferred_name_on_card?': type('string').describe(
        "The user's preferred name that can be put on the card.",
      ),
      product_type: type('string').describe('The product type of the card to order.'),
      second_line: type('string').describe(
        'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
      ),
      type: type('string').describe('The type of card to order. Can be MASTERCARD.'),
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'alias?': PointerSchema,
      'monetary_account_id_fallback?': type('number.integer').describe(
        'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
      ),
      name_on_card: type('string').describe(
        "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
      ),
      'order_status?': type('string').describe(
        'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
      ),
      'pin_code_assignment?': type(CardPinAssignmentSchema)
        .array()
        .describe('Array of Types, PINs, account IDs assigned to the card.'),
      'preferred_name_on_card?': type('string').describe(
        "The user's preferred name that can be put on the card.",
      ),
      product_type: type('string').describe('The product type of the card to order.'),
      second_line: type('string').describe(
        'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
      ),
      type: type('string').describe('The type of card to order. Can be MAESTRO or MASTERCARD.'),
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(CardNameListingSchema).array())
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
  .output(type(ExportStatementCardListingSchema).array())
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
  .output(type(ExportStatementCardCsvListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cardID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      date_end: type('string').describe('The end date for making statements.'),
      date_start: type('string').describe('The start date for making statements.'),
      regional_format: type('string').describe(
        'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
      ),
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
  .output(type(ExportStatementCardPdfListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cardID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      date_end: type('string').describe('The end date for making statements.'),
      date_start: type('string').describe('The start date for making statements.'),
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
  .output(ExportStatementCardPdfDeleteSchema)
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
  .output(type(ExportStatementCardContentListingSchema).array())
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
  .output(ExportStatementCardReadSchema)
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
  .output(type(CardGeneratedCvc2ListingSchema).array())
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
  .output(CardGeneratedCvc2UpdateSchema)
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
      'pin_code_assignment?': type(CardPinAssignmentSchema)
        .array()
        .describe('Array of Types, PINs, account IDs assigned to the card.'),
      'preferred_name_on_card?': type('string').describe(
        "The user's preferred name that can be put on the card.",
      ),
      'second_line?': type('string').describe('The second line on the card.'),
    }),
  )
  .output(CardReplaceCreateSchema)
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'activation_code?': type('string').describe(
        'DEPRECATED: Activate a card by setting status to ACTIVE when the order_status is ACCEPTED_FOR_PRODUCTION.',
      ),
      'card_limit?': AmountSchema,
      'card_limit_atm?': AmountSchema,
      'country_permission?': type(CardCountryPermissionSchema)
        .array()
        .describe('The countries for which to grant (temporary) permissions to use the card.'),
      'monetary_account_id_fallback?': type('number.integer').describe(
        'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
      ),
      'order_status?': type('string').describe(
        'The order status to set for the card. Set to CARD_REQUEST_PENDING to get a virtual card produced.',
      ),
      'pin_code?': type('string').describe(
        'The plaintext pin code. Requests require encryption to be enabled.',
      ),
      'pin_code_assignment?': type(CardPinAssignmentSchema)
        .array()
        .describe('Array of Types, PINs, account IDs assigned to the card.'),
      'primary_account_numbers?': type(CardPrimaryAccountNumberSchema)
        .array()
        .describe('Array of PANs and their attributes.'),
      'status?': type('string').describe(
        'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN or CANCELLED, and can only be set to LOST/STOLEN/CANCELLED when order status is ACCEPTED_FOR_PRODUCTION/DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Can only be set to DEACTIVATED after initial activation, i.e. order_status is DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Mind that all the possible choices (apart from ACTIVE and DEACTIVATED) are permanent and cannot be changed after.',
      ),
    }),
  )
  .output(CardUpdateSchema)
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(CertificatePinnedListingSchema).array())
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
  .output(MasterCardIdentityCheckChallengeRequestUserUpdateSchema)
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
  .output(type(AttachmentConversationContentListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(CompanyListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      address_main: AddressSchema,
      address_postal: AddressSchema,
      'avatar_uuid?': type('string').describe("The public UUID of the company's avatar."),
      'chamber_of_commerce_number?': type('string').describe(
        "The company's chamber of commerce number.",
      ),
      country: type('string').describe('The country where the company is registered.'),
      legal_form: type('string').describe("The company's legal form."),
      name: type('string').describe('The company name.'),
      'signup_track_type?': type('string').describe(
        'The type of signup track the user is following.',
      ),
      subscription_type: type('string').describe('The subscription type for the company.'),
      'ubo?': type(UboSchema)
        .array()
        .describe(
          "The names and birth dates of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
        ),
      'vat_number?': CompanyVatNumberSchema,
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      address_main: AddressSchema,
      address_postal: AddressSchema,
      'avatar_uuid?': type('string').describe("The public UUID of the company's avatar."),
      'chamber_of_commerce_number?': type('string').describe(
        "The company's chamber of commerce number.",
      ),
      country: type('string').describe('The country where the company is registered.'),
      legal_form: type('string').describe("The company's legal form."),
      name: type('string').describe('The company name.'),
      'signup_track_type?': type('string').describe(
        'The type of signup track the user is following.',
      ),
      subscription_type: type('string').describe('The subscription type for the company.'),
      'ubo?': type(UboSchema)
        .array()
        .describe(
          "The names and birth dates of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
        ),
      'vat_number?': CompanyVatNumberSchema,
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      amount: AmountSchema,
      pointer_iban: PointerSchema,
    }),
  )
  .output(ConfirmationOfFundsCreateSchema)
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UserCredentialPasswordIpListingSchema).array())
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
  .output(type(PermittedIpListingSchema).array())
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
  .output(PermittedIpCreateSchema)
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
  .output(PermittedIpUpdateSchema)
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
  .output(UserCredentialPasswordIpReadSchema)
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(CurrencyCloudBeneficiaryListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      all_field: type('string[]').describe(
        'All fields that were required by CurrencyCloud. Obtained through the CurrencyCloudBeneficiaryRequirement listing.',
      ),
      country: type('string').describe('The country of the beneficiary.'),
      currency: type('string').describe('The currency of the beneficiary.'),
      legal_entity_type: type('string').describe('The legal entity type of the beneficiary.'),
      name: type('string').describe('The name of the beneficiary.'),
      payment_type: type('string').describe('The payment type this requirement is for.'),
    }),
  )
  .output(CurrencyCloudBeneficiaryCreateSchema)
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(CurrencyCloudBeneficiaryRequirementListingSchema).array())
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
  .output(CurrencyCloudBeneficiaryReadSchema)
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(EventListingSchema).array())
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
  .output(EventReadSchema)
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(ExportAnnualOverviewListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      year: type('number.integer').describe('The year for which the overview is.'),
    }),
  )
  .output(ExportAnnualOverviewCreateSchema)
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
  .output(type(ExportAnnualOverviewContentListingSchema).array())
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
  .output(ExportAnnualOverviewDeleteSchema)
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
  .output(FeatureAnnouncementReadSchema)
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(InsightPreferenceDateListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(InsightListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(InsightEventListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(InvoiceByUserListingSchema).array())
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
  .output(type(InvoiceExportPdfContentListingSchema).array())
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
  .output(InvoiceByUserReadSchema)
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UserLegalNameListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(CustomerLimitListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(MonetaryAccountListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(MonetaryAccountBankListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'avatar_uuid?': type('string').describe('The UUID of the Avatar of the MonetaryAccountBank.'),
      'country_iban?': type('string').describe('The country of the monetary account IBAN.'),
      currency: type('string').describe(
        'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
      ),
      'daily_limit?': AmountSchema,
      'description?': type('string').describe(
        "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
      ),
      'display_name?': type('string').describe(
        'The legal name of the user / company using this monetary account.',
      ),
      'reason?': type('string').describe(
        'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
      ),
      'reason_description?': type('string').describe(
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
      ),
      'setting?': MonetaryAccountSettingSchema,
      'status?': type('string').describe(
        'The status of the MonetaryAccountBank. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountBank. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
      ),
      'sub_status?': type('string').describe(
        'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
      ),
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'avatar_uuid?': type('string').describe('The UUID of the Avatar of the MonetaryAccountBank.'),
      'country_iban?': type('string').describe('The country of the monetary account IBAN.'),
      currency: type('string').describe(
        'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
      ),
      'daily_limit?': AmountSchema,
      'description?': type('string').describe(
        "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
      ),
      'display_name?': type('string').describe(
        'The legal name of the user / company using this monetary account.',
      ),
      'reason?': type('string').describe(
        'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
      ),
      'reason_description?': type('string').describe(
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
      ),
      'setting?': MonetaryAccountSettingSchema,
      'status?': type('string').describe(
        'The status of the MonetaryAccountBank. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountBank. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
      ),
      'sub_status?': type('string').describe(
        'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
      ),
    }),
  )
  .output(MonetaryAccountBankUpdateSchema)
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(MonetaryAccountExternalListingSchema).array())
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
  .output(MonetaryAccountExternalReadSchema)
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(MonetaryAccountJointListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'alias?': type(PointerSchema)
        .array()
        .describe(
          'The Aliases to add to MonetaryAccountJoint. Must all be confirmed first. Can mostly be ignored.',
        ),
      all_co_owner: type(CoOwnerSchema)
        .array()
        .describe('The users the account will be joint with.'),
      'avatar_uuid?': type('string').describe(
        'The UUID of the Avatar of the MonetaryAccountJoint.',
      ),
      currency: type('string').describe(
        'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
      ),
      'daily_limit?': AmountSchema,
      'description?': type('string').describe(
        "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
      ),
      'overdraft_limit?': AmountSchema,
      'reason?': type('string').describe(
        'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
      ),
      'reason_description?': type('string').describe(
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
      ),
      'setting?': MonetaryAccountSettingSchema,
      'status?': type('string').describe(
        'The status of the MonetaryAccountJoint. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountJoint. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
      ),
      'sub_status?': type('string').describe(
        'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
      ),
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'alias?': type(PointerSchema)
        .array()
        .describe(
          'The Aliases to add to MonetaryAccountJoint. Must all be confirmed first. Can mostly be ignored.',
        ),
      all_co_owner: type(CoOwnerSchema)
        .array()
        .describe('The users the account will be joint with.'),
      'avatar_uuid?': type('string').describe(
        'The UUID of the Avatar of the MonetaryAccountJoint.',
      ),
      currency: type('string').describe(
        'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
      ),
      'daily_limit?': AmountSchema,
      'description?': type('string').describe(
        "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
      ),
      'overdraft_limit?': AmountSchema,
      'reason?': type('string').describe(
        'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
      ),
      'reason_description?': type('string').describe(
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
      ),
      'setting?': MonetaryAccountSettingSchema,
      'status?': type('string').describe(
        'The status of the MonetaryAccountJoint. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountJoint. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
      ),
      'sub_status?': type('string').describe(
        'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
      ),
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(MonetaryAccountSavingsListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'all_co_owner?': type(CoOwnerSchema)
        .array()
        .describe('The users the account will be joint with.'),
      'avatar_uuid?': type('string').describe(
        'The UUID of the Avatar of the MonetaryAccountSavings.',
      ),
      currency: type('string').describe(
        'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
      ),
      'daily_limit?': AmountSchema,
      'description?': type('string').describe(
        "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
      ),
      'reason?': type('string').describe(
        'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
      ),
      'reason_description?': type('string').describe(
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
      ),
      'savings_goal?': AmountSchema,
      'setting?': MonetaryAccountSettingSchema,
      'status?': type('string').describe(
        'The status of the MonetaryAccountSavings. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountSavings. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
      ),
      'sub_status?': type('string').describe(
        'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
      ),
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'all_co_owner?': type(CoOwnerSchema)
        .array()
        .describe('The users the account will be joint with.'),
      'avatar_uuid?': type('string').describe(
        'The UUID of the Avatar of the MonetaryAccountSavings.',
      ),
      currency: type('string').describe(
        'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
      ),
      'daily_limit?': AmountSchema,
      'description?': type('string').describe(
        "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
      ),
      'reason?': type('string').describe(
        'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
      ),
      'reason_description?': type('string').describe(
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
      ),
      'savings_goal?': AmountSchema,
      'setting?': MonetaryAccountSettingSchema,
      'status?': type('string').describe(
        'The status of the MonetaryAccountSavings. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountSavings. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
      ),
      'sub_status?': type('string').describe(
        'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
      ),
    }),
  )
  .output(MonetaryAccountSavingsUpdateSchema)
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
  .output(MonetaryAccountReadSchema)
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
  .output(AttachmentMonetaryAccountCreateSchema)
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
  .output(type(AttachmentMonetaryAccountContentListingSchema).array())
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
    .output(type(NoteAttachmentBunqMeFundraiserResultListingSchema).array())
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
    .output(NoteAttachmentBunqMeFundraiserResultDeleteSchema)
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
    .output(type(NoteTextBunqMeFundraiserResultListingSchema).array())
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
    .output(NoteTextBunqMeFundraiserResultDeleteSchema)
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
  .output(type(BunqMeTabListingSchema).array())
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
    }),
  )
  .output(BunqMeTabCreateSchema)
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
  .output(BunqMeTabResultResponseReadSchema)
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
    }),
  )
  .output(BunqMeTabUpdateSchema)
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
  .output(type(CurrencyConversionListingSchema).array())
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
      counterparty_alias: PointerSchema,
      currency_source: type('string').describe('The currency we are converting.'),
      currency_target: type('string').describe('The currency we are converting towards.'),
      'status?': type('string').describe('The status of the quote.'),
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
      counterparty_alias: PointerSchema,
      currency_source: type('string').describe('The currency we are converting.'),
      currency_target: type('string').describe('The currency we are converting towards.'),
      'status?': type('string').describe('The status of the quote.'),
    }),
  )
  .output(CurrencyConversionQuoteUpdateSchema)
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
  .output(CurrencyConversionReadSchema)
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
  .output(type(ExportStatementListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      date_end: type('string').describe('The end date for making statements.'),
      date_start: type('string').describe('The start date for making statements.'),
      'include_attachment?': type('boolean').describe(
        'Only for PDF exports. Includes attachments to mutations in the export, such as scanned receipts.',
      ),
      'regional_format?': type('string').describe(
        'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
      ),
      statement_format: type('string').describe(
        'The format type of statement. Allowed values: MT940, CSV, PDF.',
      ),
    }),
  )
  .output(ExportStatementCreateSchema)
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
    .output(type(ExportStatementContentListingSchema).array())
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
  .output(ExportStatementDeleteSchema)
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
  .output(type(DraftPaymentListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      entries: type(DraftPaymentEntrySchema)
        .array()
        .describe(
          'The list of entries in the DraftPayment. Each entry will result in a payment when the DraftPayment is accepted.',
        ),
      number_of_required_accepts: type('number.integer').describe(
        'The number of accepts that are required for the draft payment to receive status ACCEPTED. Currently only 1 is valid.',
      ),
      'previous_updated_timestamp?': type('string').describe(
        'The last updated_timestamp that you received for this DraftPayment. This needs to be provided to prevent race conditions.',
      ),
      'schedule?': ScheduleSchema,
      'status?': type('string').describe('The status of the DraftPayment.'),
    }),
  )
  .output(DraftPaymentCreateSchema)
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
    .output(type(NoteAttachmentDraftPaymentListingSchema).array())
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
    .output(NoteAttachmentDraftPaymentDeleteSchema)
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
  .output(type(NoteTextDraftPaymentListingSchema).array())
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
    .output(NoteTextDraftPaymentDeleteSchema)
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
      entries: type(DraftPaymentEntrySchema)
        .array()
        .describe(
          'The list of entries in the DraftPayment. Each entry will result in a payment when the DraftPayment is accepted.',
        ),
      number_of_required_accepts: type('number.integer').describe(
        'The number of accepts that are required for the draft payment to receive status ACCEPTED. Currently only 1 is valid.',
      ),
      'previous_updated_timestamp?': type('string').describe(
        'The last updated_timestamp that you received for this DraftPayment. This needs to be provided to prevent race conditions.',
      ),
      'schedule?': ScheduleSchema,
      'status?': type('string').describe('The status of the DraftPayment.'),
    }),
  )
  .output(DraftPaymentUpdateSchema)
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
  .output(ExportStatementPaymentReadSchema)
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
    .output(type(ExportStatementPaymentContentListingSchema).array())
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
  .output(type(ExportRibListingSchema).array())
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
  .output(ExportRibCreateSchema)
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
  .output(type(ExportRibContentListingSchema).array())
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
  .output(ExportRibDeleteSchema)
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
  .output(type(IdealMerchantTransactionListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'alias?': LabelMonetaryAccountSchema,
      'amount_guaranteed?': AmountSchema,
      'amount_requested?': AmountSchema,
      'counterparty_alias?': LabelMonetaryAccountSchema,
      'expiration?': type('string').describe('When the transaction will expire.'),
      'issuer?': type('string').describe('The BIC of the issuer.'),
      'issuer_authentication_url?': type('string').describe('The URL to visit to '),
      'issuer_name?': type('string').describe('The Name of the issuer.'),
      'monetary_account_id?': type('number.integer').describe(
        'The id of the monetary account this ideal merchant transaction links to.',
      ),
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
  .output(IdealMerchantTransactionCreateSchema)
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
    .output(type(NoteAttachmentIdealMerchantTransactionListingSchema).array())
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
    .output(NoteAttachmentIdealMerchantTransactionDeleteSchema)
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
    .output(type(NoteTextIdealMerchantTransactionListingSchema).array())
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
    .output(NoteTextIdealMerchantTransactionDeleteSchema)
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
  .output(IdealMerchantTransactionReadSchema)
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
  .output(type(InvoiceListingSchema).array())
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
  .output(InvoiceReadSchema)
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
  .output(type(MasterCardActionListingSchema).array())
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
  .output(MasterCardActionReadSchema)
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
    .output(type(NoteAttachmentMasterCardActionListingSchema).array())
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
    .output(NoteAttachmentMasterCardActionDeleteSchema)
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
    .output(type(NoteTextMasterCardActionListingSchema).array())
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
    .output(NoteTextMasterCardActionDeleteSchema)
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
    .output(type(MasterCardPaymentListingSchema).array())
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
  .output(type(NotificationFilterUrlMonetaryAccountListingSchema).array())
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
  .output(NotificationFilterUrlMonetaryAccountCreateSchema)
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
  .output(type(PaymentListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'address_billing?': AddressSchema,
      'address_shipping?': AddressSchema,
      'alias?': LabelMonetaryAccountSchema,
      'allow_bunqto?': type('boolean').describe(
        'Whether or not sending a bunq.to payment is allowed.',
      ),
      'amount?': AmountSchema,
      'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
        .array()
        .describe('The Attachments attached to the Payment.'),
      'balance_after_mutation?': AmountSchema,
      'batch_id?': type('number.integer').describe(
        'The id of the PaymentBatch if this Payment was part of one.',
      ),
      'bunqto_expiry?': type('string').describe('When bunq.to payment is about to expire.'),
      'bunqto_share_url?': type('string').describe('The status of the bunq.to payment.'),
      'bunqto_status?': type('string').describe('The status of the bunq.to payment.'),
      'bunqto_sub_status?': type('string').describe('The sub status of the bunq.to payment.'),
      'bunqto_time_responded?': type('string').describe(
        'The timestamp of when the bunq.to payment was responded to.',
      ),
      'counterparty_alias?': LabelMonetaryAccountSchema,
      'created?': type('string').describe('The timestamp when the Payment was done.'),
      'description?': type('string').describe(
        'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
      ),
      'geolocation?': GeolocationSchema,
      'id?': type('number.integer').describe('The id of the created Payment.'),
      'merchant_reference?': type('string').describe(
        'Optional data included with the Payment specific to the merchant.',
      ),
      'monetary_account_id?': type('number.integer').describe(
        'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
      ),
      'payment_auto_allocate_instance?': PaymentAutoAllocateInstanceSchema,
      'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
        .array()
        .describe(
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        ),
      'scheduled_id?': type('number.integer').describe(
        'The id of the JobScheduled if the Payment was scheduled.',
      ),
      'sub_type?': type('string').describe(
        'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
      ),
      'type?': type('string').describe(
        'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
      ),
      'updated?': type('string').describe(
        'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
      ),
    }),
  )
  .output(PaymentCreateSchema)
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
  .output(type(PaymentAutoAllocateListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      definition: type(PaymentAutoAllocateDefinitionSchema)
        .array()
        .describe('The definition of how the money should be allocated.'),
      payment_id: type('number.integer').describe(
        'The payment that should be used to define the triggers for the payment auto allocate.',
      ),
      type: type('string').describe('Whether a payment should be sorted ONCE or RECURRING.'),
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
      definition: type(PaymentAutoAllocateDefinitionSchema)
        .array()
        .describe('The definition of how the money should be allocated.'),
      payment_id: type('number.integer').describe(
        'The payment that should be used to define the triggers for the payment auto allocate.',
      ),
      type: type('string').describe('Whether a payment should be sorted ONCE or RECURRING.'),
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
  .output(PaymentAutoAllocateDeleteSchema)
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
    .output(type(PaymentAutoAllocateDefinitionListingSchema).array())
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
    .output(type(PaymentAutoAllocateInstanceListingSchema).array())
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
    .output(PaymentAutoAllocateInstanceReadSchema)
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
  .output(type(PaymentBatchListingSchema).array())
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
  .output(PaymentBatchUpdateSchema)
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
    .output(type(NoteAttachmentPaymentBatchListingSchema).array())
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
    .output(NoteAttachmentPaymentBatchDeleteSchema)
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
  .output(type(NoteTextPaymentBatchListingSchema).array())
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
    .output(NoteTextPaymentBatchDeleteSchema)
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
  .output(PaymentReadSchema)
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
  .output(type(NoteAttachmentPaymentListingSchema).array())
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
      attachment_id: type('number.integer').describe(
        'The reference to the uploaded file to attach to this note.',
      ),
      'description?': type('string').describe('Optional description of the attachment.'),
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
      attachment_id: type('number.integer').describe(
        'The reference to the uploaded file to attach to this note.',
      ),
      'description?': type('string').describe('Optional description of the attachment.'),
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
    .output(NoteAttachmentPaymentDeleteSchema)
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
  .output(type(NoteTextPaymentListingSchema).array())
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
  .output(NoteTextPaymentDeleteSchema)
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
  .output(type(RequestInquiryListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'address_billing?': AddressSchema,
      'address_shipping?': AddressSchema,
      'allow_amount_higher?': type('boolean').describe(
        '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
      ),
      'allow_amount_lower?': type('boolean').describe(
        '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
      ),
      allow_bunqme: type('boolean').describe(
        'Whether or not sending a bunq.me request is allowed.',
      ),
      'amount_inquired?': AmountSchema,
      'amount_responded?': AmountSchema,
      'attachment?': type(BunqIdSchema)
        .array()
        .describe('The attachments attached to the payment.'),
      'batch_id?': type('number.integer').describe(
        'The id of the batch if the request was part of a batch.',
      ),
      'bunqme_share_url?': type('string').describe('The url that points to the bunq.me request.'),
      'counterparty_alias?': LabelMonetaryAccountSchema,
      'created?': type('string').describe("The timestamp of the payment request's creation."),
      'description?': type('string').describe('The description of the inquiry.'),
      'event_id?': type('number.integer').describe(
        "The ID of the associated event if the request was made using 'split the bill'.",
      ),
      'geolocation?': GeolocationSchema,
      'id?': type('number.integer').describe('The id of the created RequestInquiry.'),
      'merchant_reference?': type('string').describe(
        "The client's custom reference that was attached to the request and the mutation.",
      ),
      'minimum_age?': type('number.integer').describe(
        'The minimum age the user accepting the RequestInquiry must have.',
      ),
      'monetary_account_id?': type('number.integer').describe(
        'The id of the monetary account the request response applies to.',
      ),
      'redirect_url?': type('string').describe(
        'The URL which the user is sent to after accepting or rejecting the Request.',
      ),
      'reference_split_the_bill?': RequestReferenceSplitTheBillAnchorObjectSchema,
      'require_address?': type('string').describe(
        'Whether or not an address must be provided on accept.',
      ),
      'scheduled_id?': type('number.integer').describe(
        'The id of the scheduled job if the request was scheduled.',
      ),
      'status?': type('string').describe('The status of the request.'),
      'time_expiry?': type('string').describe('The timestamp of when the payment request expired.'),
      'time_responded?': type('string').describe(
        'The timestamp of when the payment request was responded to.',
      ),
      'updated?': type('string').describe("The timestamp of the payment request's last update."),
      'user_alias_created?': LabelUserSchema,
      'user_alias_revoked?': LabelUserSchema,
      'want_tip?': type('boolean').describe(
        '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
      ),
    }),
  )
  .output(RequestInquiryCreateSchema)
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
  .output(type(RequestInquiryBatchListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'event_id?': type('number.integer').describe(
        "The ID of the associated event if the request batch was made using 'split the bill'.",
      ),
      'reference_split_the_bill?': RequestReferenceSplitTheBillAnchorObjectSchema,
      'request_inquiries?': type(RequestInquirySchema)
        .array()
        .describe('The list of requests that were made.'),
      'status?': type('string').describe('The status of the request.'),
      'total_amount_inquired?': AmountSchema,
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
      'event_id?': type('number.integer').describe(
        "The ID of the associated event if the request batch was made using 'split the bill'.",
      ),
      'reference_split_the_bill?': RequestReferenceSplitTheBillAnchorObjectSchema,
      'request_inquiries?': type(RequestInquirySchema)
        .array()
        .describe('The list of requests that were made.'),
      'status?': type('string').describe('The status of the request.'),
      'total_amount_inquired?': AmountSchema,
    }),
  )
  .output(RequestInquiryBatchUpdateSchema)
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
    .output(type(NoteAttachmentRequestInquiryBatchListingSchema).array())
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
    .output(NoteAttachmentRequestInquiryBatchDeleteSchema)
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
    .output(type(NoteTextRequestInquiryBatchListingSchema).array())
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
    .output(NoteTextRequestInquiryBatchDeleteSchema)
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
      'address_billing?': AddressSchema,
      'address_shipping?': AddressSchema,
      'allow_amount_higher?': type('boolean').describe(
        '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
      ),
      'allow_amount_lower?': type('boolean').describe(
        '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
      ),
      allow_bunqme: type('boolean').describe(
        'Whether or not sending a bunq.me request is allowed.',
      ),
      'amount_inquired?': AmountSchema,
      'amount_responded?': AmountSchema,
      'attachment?': type(BunqIdSchema)
        .array()
        .describe('The attachments attached to the payment.'),
      'batch_id?': type('number.integer').describe(
        'The id of the batch if the request was part of a batch.',
      ),
      'bunqme_share_url?': type('string').describe('The url that points to the bunq.me request.'),
      'counterparty_alias?': LabelMonetaryAccountSchema,
      'created?': type('string').describe("The timestamp of the payment request's creation."),
      'description?': type('string').describe('The description of the inquiry.'),
      'event_id?': type('number.integer').describe(
        "The ID of the associated event if the request was made using 'split the bill'.",
      ),
      'geolocation?': GeolocationSchema,
      'id?': type('number.integer').describe('The id of the created RequestInquiry.'),
      'merchant_reference?': type('string').describe(
        "The client's custom reference that was attached to the request and the mutation.",
      ),
      'minimum_age?': type('number.integer').describe(
        'The minimum age the user accepting the RequestInquiry must have.',
      ),
      'monetary_account_id?': type('number.integer').describe(
        'The id of the monetary account the request response applies to.',
      ),
      'redirect_url?': type('string').describe(
        'The URL which the user is sent to after accepting or rejecting the Request.',
      ),
      'reference_split_the_bill?': RequestReferenceSplitTheBillAnchorObjectSchema,
      'require_address?': type('string').describe(
        'Whether or not an address must be provided on accept.',
      ),
      'scheduled_id?': type('number.integer').describe(
        'The id of the scheduled job if the request was scheduled.',
      ),
      'status?': type('string').describe('The status of the request.'),
      'time_expiry?': type('string').describe('The timestamp of when the payment request expired.'),
      'time_responded?': type('string').describe(
        'The timestamp of when the payment request was responded to.',
      ),
      'updated?': type('string').describe("The timestamp of the payment request's last update."),
      'user_alias_created?': LabelUserSchema,
      'user_alias_revoked?': LabelUserSchema,
      'want_tip?': type('boolean').describe(
        '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
      ),
    }),
  )
  .output(RequestInquiryUpdateSchema)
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
    .output(type(NoteAttachmentRequestInquiryListingSchema).array())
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
    .output(NoteAttachmentRequestInquiryDeleteSchema)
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
    .output(type(NoteTextRequestInquiryListingSchema).array())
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
    .output(NoteTextRequestInquiryDeleteSchema)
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
  .output(type(RequestResponseListingSchema).array())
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
      'address_billing?': AddressSchema,
      'address_shipping?': AddressSchema,
      'alias?': LabelMonetaryAccountSchema,
      'amount_inquired?': AmountSchema,
      'amount_responded?': AmountSchema,
      'attachment?': type(AttachmentSchema)
        .array()
        .describe('The Attachments attached to the RequestResponse.'),
      'counterparty_alias?': LabelMonetaryAccountSchema,
      'created?': type('string').describe('The timestamp when the Request Response was created.'),
      'credit_scheme_identifier?': type('string').describe(
        'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
      ),
      'description?': type('string').describe(
        'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
      ),
      'eligible_whitelist_id?': type('number.integer').describe(
        'The whitelist id for this action or null.',
      ),
      'event_id?': type('number.integer').describe('The ID of the latest event for the request.'),
      'geolocation?': GeolocationSchema,
      'id?': type('number.integer').describe('The id of the Request Response.'),
      'mandate_identifier?': type('string').describe(
        'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
      ),
      'minimum_age?': type('number.integer').describe(
        'The minimum age the user accepting the RequestResponse must have.',
      ),
      'monetary_account_id?': type('number.integer').describe(
        'The id of the MonetaryAccount the RequestResponse was received on.',
      ),
      'redirect_url?': type('string').describe(
        'The URL which the user is sent to after accepting or rejecting the Request.',
      ),
      'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
        .array()
        .describe(
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        ),
      'require_address?': type('string').describe(
        'Whether or not an address must be provided on accept.',
      ),
      'status?': type('string').describe(
        'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
      ),
      'sub_type?': type('string').describe(
        'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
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
      'time_responded?': type('string').describe(
        'The timestamp of when the RequestResponse was responded to.',
      ),
      'type?': type('string').describe(
        'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
      ),
      'updated?': type('string').describe(
        'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
      ),
      'user_refund_requested?': LabelUserSchema,
    }),
  )
  .output(RequestResponseUpdateSchema)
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
    .output(type(NoteAttachmentRequestResponseListingSchema).array())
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
    .output(NoteAttachmentRequestResponseDeleteSchema)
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
    .output(type(NoteTextRequestResponseListingSchema).array())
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
    .output(NoteTextRequestResponseDeleteSchema)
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
  .output(type(ScheduleListingSchema).array())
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
  .output(type(SchedulePaymentListingSchema).array())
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
      'status?': type('string').describe(
        'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
      ),
    }),
  )
  .output(SchedulePaymentCreateSchema)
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
  .output(SchedulePaymentBatchCreateSchema)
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
  .output(SchedulePaymentBatchDeleteSchema)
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
    .output(type(NoteAttachmentSchedulePaymentBatchListingSchema).array())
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
    .output(NoteAttachmentSchedulePaymentBatchDeleteSchema)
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
    .output(type(NoteTextSchedulePaymentBatchListingSchema).array())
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
    .output(NoteTextSchedulePaymentBatchDeleteSchema)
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
      'status?': type('string').describe(
        'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
      ),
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
  .output(SchedulePaymentDeleteSchema)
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
    .output(type(NoteAttachmentSchedulePaymentListingSchema).array())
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
    .output(NoteAttachmentSchedulePaymentDeleteSchema)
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
    .output(type(NoteTextSchedulePaymentListingSchema).array())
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
    .output(NoteTextSchedulePaymentDeleteSchema)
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
  .output(ScheduleReadSchema)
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
  .output(type(ScheduleInstanceListingSchema).array())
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
        'error_message?': type(ErrorSchema)
          .array()
          .describe(
            'The message when the scheduled instance has run and failed due to user error.',
          ),
        'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
          .array()
          .describe(
            'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
          ),
        'result_object?': ScheduleInstanceAnchorObjectSchema,
        'scheduled_object?': ScheduleAnchorObjectSchema,
        'state?': type('string').describe(
          'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
        ),
        'time_end?': type('string').describe('The schedule end time (UTC).'),
        'time_start?': type('string').describe('The schedule start time (UTC).'),
      }),
    )
    .output(ScheduleInstanceUpdateSchema)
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
    .output(type(NoteAttachmentScheduleInstanceListingSchema).array())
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
    .output(NoteAttachmentScheduleInstanceDeleteSchema)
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
    .output(type(NoteTextScheduleInstanceListingSchema).array())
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
    .output(NoteTextScheduleInstanceDeleteSchema)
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
  .output(type(ShareInviteMonetaryAccountInquiryListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'access_type?': type('string').describe('Type of access that is in place.'),
      'alias?': LabelMonetaryAccountSchema,
      'counter_user_alias?': LabelUserSchema,
      'draft_share_invite_bank_id?': type('number.integer').describe(
        'DEPRECATED: USE `access_type` INSTEAD | The id of the draft share invite bank.',
      ),
      'end_date?': type('string').describe(
        'DEPRECATED: USE `access_type` INSTEAD | The expiration date of this share.',
      ),
      'id?': type('number.integer').describe('The id of the newly created share invite.'),
      'monetary_account_id?': type('number.integer').describe(
        'The id of the monetary account the share applies to.',
      ),
      'relationship?': type('string').describe(
        'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
      ),
      'share_detail?': ShareDetailSchema,
      'share_type?': type('string').describe(
        'DEPRECATED: USE `access_type` INSTEAD | The share type, either STANDARD or MUTUAL.',
      ),
      'start_date?': type('string').describe(
        'DEPRECATED: USE `access_type` INSTEAD | The start date of this share.',
      ),
      'status?': type('string').describe(
        'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
      ),
      'user_alias_created?': LabelUserSchema,
      'user_alias_revoked?': LabelUserSchema,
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
        'access_type?': type('string').describe('Type of access that is in place.'),
        'alias?': LabelMonetaryAccountSchema,
        'counter_user_alias?': LabelUserSchema,
        'draft_share_invite_bank_id?': type('number.integer').describe(
          'DEPRECATED: USE `access_type` INSTEAD | The id of the draft share invite bank.',
        ),
        'end_date?': type('string').describe(
          'DEPRECATED: USE `access_type` INSTEAD | The expiration date of this share.',
        ),
        'id?': type('number.integer').describe('The id of the newly created share invite.'),
        'monetary_account_id?': type('number.integer').describe(
          'The id of the monetary account the share applies to.',
        ),
        'relationship?': type('string').describe(
          'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
        ),
        'share_detail?': ShareDetailSchema,
        'share_type?': type('string').describe(
          'DEPRECATED: USE `access_type` INSTEAD | The share type, either STANDARD or MUTUAL.',
        ),
        'start_date?': type('string').describe(
          'DEPRECATED: USE `access_type` INSTEAD | The start date of this share.',
        ),
        'status?': type('string').describe(
          'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
        ),
        'user_alias_created?': LabelUserSchema,
        'user_alias_revoked?': LabelUserSchema,
      }),
    )
    .output(ShareInviteMonetaryAccountInquiryUpdateSchema)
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
  .output(type(SofortMerchantTransactionListingSchema).array())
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
  .output(SofortMerchantTransactionReadSchema)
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
    .output(type(NoteAttachmentSofortMerchantTransactionListingSchema).array())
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
    .output(NoteAttachmentSofortMerchantTransactionDeleteSchema)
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
    .output(type(NoteTextSofortMerchantTransactionListingSchema).array())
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
    .output(NoteTextSofortMerchantTransactionDeleteSchema)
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
  .output(BankSwitchServiceNetherlandsIncomingPaymentReadSchema)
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
    .output(type(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema).array())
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
    .output(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema)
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
    .output(type(NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema).array())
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
    .output(NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDTranslinkTransaction = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/translink-transaction',
    tags: ['translink-transaction'],
    description: 'Used to create translink transactions.',
    successDescription: 'Used to create translink transactions.',
  })
  .input(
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
  .output(type(TranslinkTransactionListingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDMonetaryAccountMonetaryAccountIDTranslinkTransaction = os
  .route({
    method: 'POST',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/translink-transaction',
    tags: ['translink-transaction'],
    description: 'Used to create translink transactions.',
    successDescription: 'Used to create translink transactions.',
  })
  .input(
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      description: type('string').describe('Description of the payment request.'),
      payments: type(PaymentSchema)
        .array()
        .describe('The list of payments we want to send in a single transaction.'),
      reference: type('string').describe('The request reference.'),
      type: type('string').describe(
        'Type of transaction, can be TRIP, REFUND, WITHDRAWAL or TOP_UP.',
      ),
    }),
  )
  .output(TranslinkTransactionCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDMonetaryAccountMonetaryAccountIDTranslinkTransactionItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/monetary-account/{monetary-accountID}/translink-transaction/{itemId}',
    tags: ['translink-transaction'],
    description: 'Used to create translink transactions.',
    successDescription: 'Used to create translink transactions.',
  })
  .input(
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
  .output(TranslinkTransactionReadSchema)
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
  .output(type(WhitelistSddMonetaryAccountPayingListingSchema).array())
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
  .output(WhitelistSddMonetaryAccountPayingReadSchema)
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
    .output(type(NoteAttachmentWhitelistResultListingSchema).array())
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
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
    .output(NoteAttachmentWhitelistResultDeleteSchema)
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
    .output(type(NoteTextWhitelistResultListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(NotificationFilterEmailListingSchema).array())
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
  .output(NotificationFilterEmailCreateSchema)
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(NotificationFilterPushListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(NotificationFilterUrlListingSchema).array())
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
  .output(NotificationFilterUrlCreateSchema)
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(OauthClientListingSchema).array())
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
  .output(OauthClientCreateSchema)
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
  .output(OauthClientUpdateSchema)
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
  .output(type(OauthCallbackUrlListingSchema).array())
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
  .output(OauthCallbackUrlCreateSchema)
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
  .output(OauthCallbackUrlDeleteSchema)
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(PaymentAutoAllocateUserListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(PaymentServiceProviderDraftPaymentListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      amount: AmountSchema,
      counterparty_iban: type('string').describe('The IBAN of the counterparty.'),
      counterparty_name: type('string').describe('The name of the counterparty.'),
      description: type('string').describe('Description of the payment.'),
      sender_iban: type('string').describe('The IBAN of the sender.'),
      'sender_name?': type('string').describe('The name of the sender.'),
      'status?': type('string').describe(
        'The new status of the Draft Payment. Can only be set to REJECTED or CANCELLED by update.',
      ),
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      amount: AmountSchema,
      counterparty_iban: type('string').describe('The IBAN of the counterparty.'),
      counterparty_name: type('string').describe('The name of the counterparty.'),
      description: type('string').describe('Description of the payment.'),
      sender_iban: type('string').describe('The IBAN of the sender.'),
      'sender_name?': type('string').describe('The name of the sender.'),
      'status?': type('string').describe(
        'The new status of the Draft Payment. Can only be set to REJECTED or CANCELLED by update.',
      ),
    }),
  )
  .output(PaymentServiceProviderDraftPaymentUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDRegistryRegistryIDRegistrySettlement = os
  .route({
    method: 'GET',
    path: '/user/{userID}/registry/{registryID}/registry-settlement',
    tags: ['registry-settlement'],
    description: 'Get a listing of all Slice group settlements.',
    successDescription: 'Used to settle a Slice group.',
  })
  .input(
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      registryID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(RegistrySettlementListingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIDRegistryRegistryIDRegistrySettlement = os
  .route({
    method: 'POST',
    path: '/user/{userID}/registry/{registryID}/registry-settlement',
    tags: ['registry-settlement'],
    description: 'Create a new Slice group settlement.',
    successDescription: 'Used to settle a Slice group.',
  })
  .input(
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      registryID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(RegistrySettlementCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDRegistryRegistryIDRegistrySettlementItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/registry/{registryID}/registry-settlement/{itemId}',
    tags: ['registry-settlement'],
    description: 'Get a specific Slice group settlement.',
    successDescription: 'Used to settle a Slice group.',
  })
  .input(
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      registryID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(RegistrySettlementReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDReward = os
  .route({
    method: 'GET',
    path: '/user/{userID}/reward',
    tags: ['reward'],
    description: 'Used to view Rewards.',
    successDescription: 'Used to view Rewards.',
  })
  .input(
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(RewardListingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDRewardRecipient = os
  .route({
    method: 'GET',
    path: '/user/{userID}/reward-recipient',
    tags: ['reward-recipient'],
    description: 'Used to view Rewards.',
    successDescription: 'Used to view Rewards.',
  })
  .input(
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(RewardRecipientListingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDRewardRecipientItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/reward-recipient/{itemId}',
    tags: ['reward-recipient'],
    description: 'Used to view Rewards.',
    successDescription: 'Used to view Rewards.',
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
  .output(RewardRecipientReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDRewardSender = os
  .route({
    method: 'GET',
    path: '/user/{userID}/reward-sender',
    tags: ['reward-sender'],
    description: 'Used to view Rewards.',
    successDescription: 'Used to view Rewards.',
  })
  .input(
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(RewardSenderListingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDRewardSenderItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/reward-sender/{itemId}',
    tags: ['reward-sender'],
    description: 'Used to view Rewards.',
    successDescription: 'Used to view Rewards.',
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
  .output(RewardSenderReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIDRewardItemId = os
  .route({
    method: 'GET',
    path: '/user/{userID}/reward/{itemId}',
    tags: ['reward'],
    description: 'Used to view Rewards.',
    successDescription: 'Used to view Rewards.',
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
  .output(RewardReadSchema)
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(ScheduleUserListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(ShareInviteMonetaryAccountResponseListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'access_type?': type('string').describe(
        'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
      ),
      'card_id?': type('number.integer').describe(
        'The card to link to the shared monetary account. Used only if share_detail is ShareDetailCardPayment.',
      ),
      'counter_alias?': LabelMonetaryAccountSchema,
      'created?': type('string').describe('The timestamp of the ShareInviteBankResponse creation.'),
      'description?': type('string').describe(
        'The description of this share. It is basically the monetary account description.',
      ),
      'draft_share_invite_bank_id?': type('number.integer').describe(
        'The id of the draft share invite bank.',
      ),
      'end_date?': type('string').describe('The expiration date of this share.'),
      'id?': type('number.integer').describe('The id of the ShareInviteBankResponse.'),
      'monetary_account_id?': type('number.integer').describe(
        'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
      ),
      'relation_user?': RelationUserSchema,
      'share_detail?': ShareDetailSchema,
      'share_type?': type('string').describe('The share type, either STANDARD or MUTUAL.'),
      'start_date?': type('string').describe('The start date of this share.'),
      'status?': type('string').describe(
        'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
      ),
      'updated?': type('string').describe(
        'The timestamp of the ShareInviteBankResponse last update.',
      ),
      'user_alias_cancelled?': LabelUserSchema,
    }),
  )
  .output(ShareInviteMonetaryAccountResponseUpdateSchema)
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      token: type('string').describe('The token passed from a site or read from a QR code.'),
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      token: type('string').describe('The token passed from a site or read from a QR code.'),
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(TransferwiseCurrencyListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'amount_fee?': AmountSchema,
      'amount_source?': AmountSchema,
      'amount_target?': AmountSchema,
      'created?': type('string').describe("The timestamp of the quote's creation."),
      currency_source: type('string').describe('The source currency.'),
      currency_target: type('string').describe('The target currency.'),
      'id?': type('number.integer').describe('The id of the quote.'),
      'quote_id?': type('string').describe('The quote id Transferwise needs.'),
      'rate?': type('string').describe('The rate.'),
      'time_delivery_estimate?': type('string').describe('The estimated delivery time.'),
      'time_expiry?': type('string').describe('The expiration timestamp of the quote.'),
      'updated?': type('string').describe("The timestamp of the quote's last update."),
    }),
  )
  .output(TransferwiseQuoteCreateSchema)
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'amount_source?': AmountSchema,
      'amount_target?': AmountSchema,
      currency_source: type('string').describe('The source currency.'),
      currency_target: type('string').describe('The target currency.'),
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
  .output(TransferwiseQuoteTemporaryReadSchema)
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
  .output(TransferwiseQuoteReadSchema)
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
  .output(type(TransferwiseAccountQuoteListingSchema).array())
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
      'detail?': type(TransferwiseRequirementFieldSchema)
        .array()
        .describe(
          'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
        ),
      name_account_holder: type('string').describe('The name of the account holder.'),
      type: type('string').describe(
        'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
      ),
    }),
  )
  .output(TransferwiseAccountQuoteCreateSchema)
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
  .output(type(TransferwiseAccountRequirementListingSchema).array())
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
      'detail?': type(TransferwiseRequirementFieldSchema)
        .array()
        .describe(
          'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
        ),
      name_account_holder: type('string').describe('The name of the account holder.'),
      type: type('string').describe(
        'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
      ),
    }),
  )
  .output(TransferwiseAccountRequirementCreateSchema)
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
  .output(TransferwiseAccountQuoteDeleteSchema)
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
  .output(type(TransferwiseTransferListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'transferwise-quoteID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'alias?': LabelMonetaryAccountSchema,
      'amount_source?': AmountSchema,
      'amount_target?': AmountSchema,
      'counterparty_alias?': LabelMonetaryAccountSchema,
      monetary_account_id: type('string').describe(
        'The id of the monetary account the payment should be made from.',
      ),
      'pay_in_reference?': type('string').describe('The Pay-In reference of the payment.'),
      'quote?': TransferwiseQuoteSchema,
      'rate?': type('string').describe('The rate of the payment.'),
      recipient_id: type('string').describe('The id of the target account.'),
      'reference?': type('string').describe('The reference of the payment.'),
      'status?': type('string').describe('The status.'),
      'status_transferwise?': type('string').describe('The status as Transferwise reports it.'),
      'status_transferwise_issue?': type('string').describe(
        'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
      ),
      'sub_status?': type('string').describe('The subStatus.'),
      'time_delivery_estimate?': type('string').describe('The estimated delivery time.'),
    }),
  )
  .output(TransferwiseTransferCreateSchema)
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'transferwise-quoteID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'detail?': type(TransferwiseRequirementFieldSchema)
        .array()
        .describe(
          'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
        ),
      recipient_id: type('string').describe('The id of the target account.'),
    }),
  )
  .output(TransferwiseTransferRequirementCreateSchema)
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
  .output(TransferwiseTransferReadSchema)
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(TransferwiseUserListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(TreeProgressListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(WhitelistSddListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(WhitelistSddOneOffListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'maximum_amount_per_month?': AmountSchema,
      monetary_account_paying_id: type('number.integer').describe(
        'ID of the monetary account of which you want to pay from.',
      ),
      request_id: type('number.integer').describe(
        'ID of the request for which you want to whitelist the originating SDD.',
      ),
    }),
  )
  .output(WhitelistSddOneOffCreateSchema)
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'maximum_amount_per_month?': AmountSchema,
      monetary_account_paying_id: type('number.integer').describe(
        'ID of the monetary account of which you want to pay from.',
      ),
      request_id: type('number.integer').describe(
        'ID of the request for which you want to whitelist the originating SDD.',
      ),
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
  .output(WhitelistSddOneOffDeleteSchema)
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(WhitelistSddRecurringListingSchema).array())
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'maximum_amount_per_month?': AmountSchema,
      monetary_account_paying_id: type('number.integer').describe(
        'ID of the monetary account of which you want to pay from.',
      ),
      request_id: type('number.integer').describe(
        'ID of the request for which you want to whitelist the originating SDD.',
      ),
    }),
  )
  .output(WhitelistSddRecurringCreateSchema)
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
    type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'maximum_amount_per_month?': AmountSchema,
      monetary_account_paying_id: type('number.integer').describe(
        'ID of the monetary account of which you want to pay from.',
      ),
      request_id: type('number.integer').describe(
        'ID of the request for which you want to whitelist the originating SDD.',
      ),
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
  .output(WhitelistSddRecurringDeleteSchema)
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
  .output(WhitelistSddReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
