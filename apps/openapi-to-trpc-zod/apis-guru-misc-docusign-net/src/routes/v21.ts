import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccessCodeFormatSchema,
  AccountAddressSchema,
  AccountCustomFieldsSchema,
  AccountIdentityVerificationWorkflowSchema,
  AccountMinimumPasswordLengthSchema,
  AccountNotificationSchema,
  AccountPasswordExpirePasswordDaysSchema,
  AccountPasswordLockoutDurationMinutesSchema,
  AccountPasswordLockoutDurationTypeSchema,
  AccountPasswordMinimumPasswordAgeDaysSchema,
  AccountPasswordQuestionsRequiredSchema,
  AccountPasswordStrengthTypeSchema,
  AccountRoleSettingsSchema,
  AccountSignatureSchema,
  AccountUISettingsSchema,
  AddressInformationSchema,
  AgentSchema,
  AppStoreReceiptSchema,
  ApproveSchema,
  AttachmentSchema,
  AuthenticationMethodSchema,
  BccEmailAddressSchema,
  BrandEmailContentSchema,
  BrandLinkSchema,
  BrandLogosSchema,
  BrandRequestSchema,
  BrandResourceUrlsSchema,
  BulkSendingCopySchema,
  CaptiveRecipientSchema,
  CarbonCopySchema,
  CertifiedDeliverySchema,
  CheckboxSchema,
  CloudStorageProviderSchema,
  CommentThreadSchema,
  CommissionCountySchema,
  CommissionExpirationSchema,
  CommissionNumberSchema,
  CommissionStateSchema,
  CompanySchema,
  CompositeTemplateSchema,
  ConnectCustomConfigurationSchema,
  ConnectEventDataSchema,
  ConnectSalesforceObjectSchema,
  ConnectUserObjectSchema,
  ContactSchema,
  CreditCardInformationSchema,
  CurrencySchema,
  DateSchema,
  DateSignedSchema,
  DateStampPropertiesSchema,
  DeclineSchema,
  DelayedRoutingSchema,
  DiagnosticsSettingsInformationSchema,
  DirectDebitProcessorInformationSchema,
  DocumentHtmlDisplayAnchorSchema,
  DocumentSchema,
  DocumentTemplateSchema,
  DocumentVisibilitySchema,
  DrawSchema,
  EditorSchema,
  EmailAddressSchema,
  EmailSchema,
  EmailSettingsSchema,
  EnvelopeCustomMetadataSchema,
  EnvelopeDelayRuleSchema,
  EnvelopeDocumentSchema,
  EnvelopeIdSchema,
  EnvelopeLocksSchema,
  EnvelopeMetadataSchema,
  EnvelopeRecipientsSchema,
  EnvelopeSchema,
  EnvelopeTransferRuleSchema,
  ErrorDetailsSchema,
  EventNotificationSchema,
  ExpirationsSchema,
  ExternalDocumentSourcesSchema,
  FavoriteTemplatesContentItemSchema,
  FirstNameSchema,
  FolderSchema,
  ForgottenPasswordInformationSchema,
  FormulaTabSchema,
  FullNameSchema,
  GroupSchema,
  IdCheckConfigurationSchema,
  InPersonSignerSchema,
  InitialHereSchema,
  IntermediarySchema,
  JurisdictionSchema,
  LastNameSchema,
  LinkedExternalPrimaryAccountSchema,
  ListCustomFieldSchema,
  ListSchema,
  LocalePolicySchema,
  LocalePolicyTabSchema,
  MemberSharedItemsSchema,
  MergeFieldSchema,
  NameValueSchema,
  NewAccountDefinitionSchema,
  NotarizeSchema,
  NotaryJurisdictionSchema,
  NotaryRecipientSchema,
  NotarySchema,
  NotarySealSchema,
  NoteSchema,
  NotificationDefaultSettingsSchema,
  NotificationSchema,
  NumberSchema,
  NumericalSchema,
  ParticipantSchema,
  PaymentProcessorInformationSchema,
  PhoneNumberSchema,
  PlanInformationSchema,
  PolyLineOverlaySchema,
  PowerFormRecipientSchema,
  PowerFormSchema,
  PrefillTabsSchema,
  PropertyMetadataSchema,
  RadioGroupSchema,
  RecipientRoutingSchema,
  RecipientTokenClientURLsSchema,
  RecipientViewRequestSchema,
  ReferralInformationSchema,
  RemindersSchema,
  ScheduledSendingSchema,
  SealIdentifierSchema,
  SealSignSchema,
  SenderEmailNotificationsSchema,
  SettingsMetadataSchema,
  SignHereSchema,
  SignatureGroupDefSchema,
  SignatureUserDefSchema,
  SignerAttachmentSchema,
  SignerEmailNotificationsSchema,
  SignerSchema,
  SigningGroupSchema,
  SigningGroupUserSchema,
  SmartSectionSchema,
  SsnSchema,
  TabAccountSettingsSchema,
  TabGroupSchema,
  TemplateRoleSchema,
  TextCustomFieldSchema,
  TextSchema,
  TitleSchema,
  UsageHistorySchema,
  UserAccountManagementGranularInformationSchema,
  UserInfoSchema,
  UserInformationSchema,
  UserSettingsInformationSchema,
  UserSignatureSchema,
  ViewSchema,
  WitnessSchema,
  WorkflowSchema,
  WorkflowStepSchema,
  WorkspaceItemSchema,
  WorkspaceSettingsSchema,
  WorkspaceUserSchema,
  ZipSchema,
} from '../components'

const t = initTRPC.create()

export const v21Router = t.router({
  getV21: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV21Accounts: t.procedure.input(NewAccountDefinitionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV21AccountsProvisioning: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV21AccountsAccountId: t.procedure
    .input(
      z.object({ accountId: z.string(), include_account_settings: z.string().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountId: t.procedure
    .input(z.object({ accountId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBillingCharges: t.procedure
    .input(z.object({ accountId: z.string(), include_charges: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBillingInvoices: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        from_date: z.string().exactOptional(),
        to_date: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBillingInvoicesInvoiceId: t.procedure
    .input(z.object({ accountId: z.string(), invoiceId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBillingInvoicesPastDue: t.procedure
    .input(z.object({ accountId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBillingPayments: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        from_date: z.string().exactOptional(),
        to_date: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdBillingPayments: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        paymentAmount: z
          .string()
          .meta({
            description:
              'The payment amount for the past due invoices. This value must match the pastDueBalance value retrieved using Get Past Due Invoices.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBillingPaymentsPaymentId: t.procedure
    .input(z.object({ accountId: z.string(), paymentId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBillingPlan: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        include_credit_card_information: z.string().exactOptional(),
        include_downgrade_information: z.string().exactOptional(),
        include_metadata: z.string().exactOptional(),
        include_successor_plans: z.string().exactOptional(),
        include_tax_exempt_id: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdBillingPlan: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        preview_billing_plan: z.string().exactOptional(),
        appStoreReceipt: AppStoreReceiptSchema.exactOptional(),
        billingAddress: AccountAddressSchema.exactOptional(),
        creditCardInformation: CreditCardInformationSchema.exactOptional(),
        directDebitProcessorInformation: DirectDebitProcessorInformationSchema.exactOptional(),
        downgradeReason: z
          .string()
          .meta({ description: "(Optional) The user's reason for downgrading their billing plan." })
          .exactOptional(),
        enablePreAuth: z.string().meta({ description: '' }).exactOptional(),
        enableSupport: z
          .string()
          .meta({
            description: 'When **true,** customer support is provided as part of the account plan.',
          })
          .exactOptional(),
        includedSeats: z
          .string()
          .meta({ description: 'The number of seats (users) included in the plan.' })
          .exactOptional(),
        incrementalSeats: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        paymentMethod: z
          .string()
          .meta({
            description:
              'The payment method used for the billing plan. Valid values are:\n\n- `NotSupported`\n- `CreditCard`\n- `PurchaseOrder`\n- `Premium`\n- `Freemium`\n- `FreeTrial`\n- `AppStore`\n- `DigitalExternal`\n- `DirectDebit`',
          })
          .exactOptional(),
        paymentProcessor: z.string().meta({ description: '' }).exactOptional(),
        paymentProcessorInformation: PaymentProcessorInformationSchema.exactOptional(),
        planInformation: PlanInformationSchema.exactOptional(),
        processPayment: z.string().meta({ description: '' }).exactOptional(),
        referralInformation: ReferralInformationSchema.exactOptional(),
        renewalStatus: z
          .string()
          .meta({
            description:
              'The renewal status of the account. Possible values are:\n\n- `auto`: The account automatically renews. \n- `queued_for_close`: The account will be closed at the billingPeriodEndDate. \n- queued_for_downgrade`: The account will be downgraded at the `billingPeriodEndDate`.',
          })
          .exactOptional(),
        saleDiscountAmount: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        saleDiscountFixedAmount: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        saleDiscountPercent: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        saleDiscountPeriods: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        saleDiscountSeatPriceOverride: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        taxExemptId: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBillingPlanCreditCard: t.procedure
    .input(z.object({ accountId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBillingPlanDowngrade: t.procedure
    .input(z.object({ accountId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdBillingPlanDowngrade: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        downgradeEventType: z.string().meta({ description: '' }).exactOptional(),
        planInformation: PlanInformationSchema.exactOptional(),
        promoCode: z.string().meta({ description: '' }).exactOptional(),
        saleDiscount: z.string().meta({ description: '' }).exactOptional(),
        saleDiscountPeriods: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        saleDiscountType: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdBillingPlanPurchasedEnvelopes: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        amount: z
          .string()
          .meta({ description: 'The total amount of the purchase.' })
          .exactOptional(),
        appName: z
          .string()
          .meta({ description: 'The AppName of the client application.' })
          .exactOptional(),
        currencyCode: z
          .string()
          .meta({
            description:
              'Specifies the ISO currency code of the purchase. This is based on the ISO 4217 currency code information.',
          })
          .exactOptional(),
        platform: z
          .string()
          .meta({ description: 'The Platform of the client application' })
          .exactOptional(),
        productId: z
          .string()
          .meta({ description: 'The Product ID from the AppStore.' })
          .exactOptional(),
        quantity: z
          .string()
          .meta({ description: 'The quantity of envelopes to add to the account.' })
          .exactOptional(),
        receiptData: z
          .string()
          .meta({ description: 'The encrypted Base64 encoded receipt data.' })
          .exactOptional(),
        storeName: z.string().meta({ description: 'The name of the AppStore.' }).exactOptional(),
        transactionId: z
          .string()
          .meta({ description: 'Specifies the Transaction ID from the AppStore.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBrands: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        exclude_distributor_brand: z.string().exactOptional(),
        include_logos: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdBrands: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        brandCompany: z
          .string()
          .meta({ description: 'The name of the company associated with the brand.' })
          .exactOptional(),
        brandId: z
          .string()
          .meta({ description: 'The ID used to identify a specific brand in API calls.' })
          .exactOptional(),
        brandLanguages: z
          .array(z.string())
          .meta({
            description:
              'An array of two-letter codes for the languages that you want to use with the brand. The supported languages are:\n\n- Arabic (`ar`)\n- Armenian (`hy`)\n- Bahasa Indonesia (`id`)\n- Bahasa Malay (`ms`)\n- Bulgarian (`bg`)\n- Chinese Simplified (`zh_CN`)\n- Chinese Traditional (`zh_TW`)\n- Croatian (`hr`)\n- Czech (`cs`)\n- Danish (`da`)\n- Dutch (`nl`)\n- English UK (`en_GB`)\n- English US (`en`)\n- Estonian (`et`)\n- Farsi (`fa`)\n- Finnish (`fi`)\n- French (`fr`)\n- French Canada (`fr_CA`)\n- German (`de`)\n- Greek (`el`)\n- Hebrew (`he`)\n- Hindi (`hi`)\n- Hungarian (`hu`)\n- Italian (`it`)\n- Japanese (`ja`)\n- Korean (`ko`)\n- Latvian (`lv`)\n- Lithuanian (`lt`)\n- Norwegian (`no`)\n- Polish (`pl`)\n- Portuguese (`pt`)\n- Portuguese Brasil (`pt_BR`)\n- Romanian (`ro`)\n- Russian (`ru`)\n- Serbian (`sr`)\n- Slovak (`sk`)\n- Slovenian (`sl`)\n- Spanish (`es`)\n- Spanish Latin America (`es_MX`)\n- Swedish (`sv`)\n- Thai (`th`)\n- Turkish (`tr`)\n- Ukranian (`uk`)\n- Vietnamese (`vi`)',
          })
          .exactOptional(),
        brandName: z.string().meta({ description: 'The name of the brand.' }).exactOptional(),
        colors: z
          .array(NameValueSchema)
          .meta({
            description:
              'An array of name-value pairs specifying the colors that the brand uses for the following elements:\n\n- Button background\n- Button text\n- Header background\n- Header text',
          })
          .exactOptional(),
        defaultBrandLanguage: z
          .string()
          .meta({
            description:
              'The two-letter code for the language that you want to use as the brand default. The supported languages are:\n\n- Arabic (`ar`)\n- Armenian (`hy`)\n- Bahasa Indonesia (`id`)\n- Bahasa Malay (`ms`)\n- Bulgarian (`bg`)\n- Chinese Simplified (`zh_CN`)\n- Chinese Traditional (`zh_TW`)\n- Croatian (`hr`)\n- Czech (`cs`)\n- Danish (`da`)\n- Dutch (`nl`)\n- English UK (`en_GB`)\n- English US (`en`)\n- Estonian (`et`)\n- Farsi (`fa`)\n- Finnish (`fi`)\n- French (`fr`)\n- French Canada (`fr_CA`)\n- German (`de`)\n- Greek (`el`)\n- Hebrew (`he`)\n- Hindi (`hi`)\n- Hungarian (`hu`)\n- Italian (`it`)\n- Japanese (`ja`)\n- Korean (`ko`)\n- Latvian (`lv`)\n- Lithuanian (`lt`)\n- Norwegian (`no`)\n- Polish (`pl`)\n- Portuguese (`pt`)\n- Portuguese Brasil (`pt_BR`)\n- Romanian (`ro`)\n- Russian (`ru`)\n- Serbian (`sr`)\n- Slovak (`sk`)\n- Slovenian (`sl`)\n- Spanish (`es`)\n- Spanish Latin America (`es_MX`)\n- Swedish (`sv`)\n- Thai (`th`)\n- Turkish (`tr`)\n- Ukranian (`uk`)\n- Vietnamese (`vi`)',
          })
          .exactOptional(),
        emailContent: z
          .array(BrandEmailContentSchema)
          .meta({ description: 'Deprecated.' })
          .exactOptional(),
        errorDetails: ErrorDetailsSchema.exactOptional(),
        isOverridingCompanyName: z
          .boolean()
          .meta({
            description:
              'When **true,** the `brandCompany` property is overriding the name of the company in the account settings.',
          })
          .exactOptional(),
        isSendingDefault: z
          .boolean()
          .meta({
            description:
              'When **true,** the sending brand is the default brand for sending new envelopes.',
          })
          .exactOptional(),
        isSigningDefault: z
          .boolean()
          .meta({
            description:
              'When **true,** the siging brand is the default brand for the signing experience.',
          })
          .exactOptional(),
        landingPages: z
          .array(NameValueSchema)
          .meta({
            description:
              'An array of name/value pairs specifying the pages to which the user is redirected after the following events occur:\n\n- Signing Completed\n- Viewed Exit\n- Finish Later\n- Decline\n- Session Timeout\n- Authentication Failure\n\nIf you do not specify landing pages, the DocuSign default pages are used.',
          })
          .exactOptional(),
        links: z
          .array(BrandLinkSchema)
          .meta({
            description:
              'An array of `brandLink` objects that contain information about the links that the brand uses.',
          })
          .exactOptional(),
        logos: BrandLogosSchema.exactOptional(),
        resources: BrandResourceUrlsSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdBrands: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        brands: z
          .array(BrandRequestSchema)
          .meta({ description: 'A list of brands.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBrandsBrandId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        brandId: z.string(),
        include_external_references: z.string().exactOptional(),
        include_logos: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdBrandsBrandId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        brandId: z.string(),
        replace_brand: z.string().exactOptional(),
        brandCompany: z
          .string()
          .meta({ description: 'The name of the company associated with the brand.' })
          .exactOptional(),
        brandLanguages: z
          .array(z.string())
          .meta({
            description:
              'An array of two-letter codes for the languages that you want to use with the brand. The supported languages are:\n\n- Arabic (`ar`)\n- Armenian (`hy`)\n- Bahasa Indonesia (`id`)\n- Bahasa Malay (`ms`)\n- Bulgarian (`bg`)\n- Chinese Simplified (`zh_CN`)\n- Chinese Traditional (`zh_TW`)\n- Croatian (`hr`)\n- Czech (`cs`)\n- Danish (`da`)\n- Dutch (`nl`)\n- English UK (`en_GB`)\n- English US (`en`)\n- Estonian (`et`)\n- Farsi (`fa`)\n- Finnish (`fi`)\n- French (`fr`)\n- French Canada (`fr_CA`)\n- German (`de`)\n- Greek (`el`)\n- Hebrew (`he`)\n- Hindi (`hi`)\n- Hungarian (`hu`)\n- Italian (`it`)\n- Japanese (`ja`)\n- Korean (`ko`)\n- Latvian (`lv`)\n- Lithuanian (`lt`)\n- Norwegian (`no`)\n- Polish (`pl`)\n- Portuguese (`pt`)\n- Portuguese Brasil (`pt_BR`)\n- Romanian (`ro`)\n- Russian (`ru`)\n- Serbian (`sr`)\n- Slovak (`sk`)\n- Slovenian (`sl`)\n- Spanish (`es`)\n- Spanish Latin America (`es_MX`)\n- Swedish (`sv`)\n- Thai (`th`)\n- Turkish (`tr`)\n- Ukranian (`uk`)\n- Vietnamese (`vi`)',
          })
          .exactOptional(),
        brandName: z.string().meta({ description: 'The name of the brand.' }).exactOptional(),
        colors: z
          .array(NameValueSchema)
          .meta({
            description:
              'An array of name-value pairs specifying the colors that the brand uses for the following elements:\n\n- Button background\n- Button text\n- Header background\n- Header text',
          })
          .exactOptional(),
        defaultBrandLanguage: z
          .string()
          .meta({
            description:
              'The two-letter code for the language that you want to use as the brand default. The supported languages are:\n\n- Arabic (`ar`)\n- Armenian (`hy`)\n- Bahasa Indonesia (`id`)\n- Bahasa Malay (`ms`)\n- Bulgarian (`bg`)\n- Chinese Simplified (`zh_CN`)\n- Chinese Traditional (`zh_TW`)\n- Croatian (`hr`)\n- Czech (`cs`)\n- Danish (`da`)\n- Dutch (`nl`)\n- English UK (`en_GB`)\n- English US (`en`)\n- Estonian (`et`)\n- Farsi (`fa`)\n- Finnish (`fi`)\n- French (`fr`)\n- French Canada (`fr_CA`)\n- German (`de`)\n- Greek (`el`)\n- Hebrew (`he`)\n- Hindi (`hi`)\n- Hungarian (`hu`)\n- Italian (`it`)\n- Japanese (`ja`)\n- Korean (`ko`)\n- Latvian (`lv`)\n- Lithuanian (`lt`)\n- Norwegian (`no`)\n- Polish (`pl`)\n- Portuguese (`pt`)\n- Portuguese Brasil (`pt_BR`)\n- Romanian (`ro`)\n- Russian (`ru`)\n- Serbian (`sr`)\n- Slovak (`sk`)\n- Slovenian (`sl`)\n- Spanish (`es`)\n- Spanish Latin America (`es_MX`)\n- Swedish (`sv`)\n- Thai (`th`)\n- Turkish (`tr`)\n- Ukranian (`uk`)\n- Vietnamese (`vi`)',
          })
          .exactOptional(),
        emailContent: z
          .array(BrandEmailContentSchema)
          .meta({ description: 'Deprecated.' })
          .exactOptional(),
        errorDetails: ErrorDetailsSchema.exactOptional(),
        isOverridingCompanyName: z
          .boolean()
          .meta({
            description:
              'When **true,** the `brandCompany` property is overriding the name of the company in the account settings.',
          })
          .exactOptional(),
        isSendingDefault: z
          .boolean()
          .meta({
            description:
              'When **true,** the sending brand is the default brand for sending new envelopes.',
          })
          .exactOptional(),
        isSigningDefault: z
          .boolean()
          .meta({
            description:
              'When **true,** the siging brand is the default brand for the signing experience.',
          })
          .exactOptional(),
        landingPages: z
          .array(NameValueSchema)
          .meta({
            description:
              'An array of name/value pairs specifying the pages to which the user is redirected after the following events occur:\n\n- Signing Completed\n- Viewed Exit\n- Finish Later\n- Decline\n- Session Timeout\n- Authentication Failure\n\nIf you do not specify landing pages, the DocuSign default pages are used.',
          })
          .exactOptional(),
        links: z
          .array(BrandLinkSchema)
          .meta({
            description:
              'An array of `brandLink` objects that contain information about the links that the brand uses.',
          })
          .exactOptional(),
        logos: BrandLogosSchema.exactOptional(),
        resources: BrandResourceUrlsSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdBrandsBrandId: t.procedure
    .input(z.object({ accountId: z.string(), brandId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBrandsBrandIdFile: t.procedure
    .input(z.object({ accountId: z.string(), brandId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBrandsBrandIdLogosLogoType: t.procedure
    .input(z.object({ accountId: z.string(), brandId: z.string(), logoType: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdBrandsBrandIdLogosLogoType: t.procedure
    .input(z.object({ accountId: z.string(), brandId: z.string(), logoType: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdBrandsBrandIdLogosLogoType: t.procedure
    .input(z.object({ accountId: z.string(), brandId: z.string(), logoType: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBrandsBrandIdResources: t.procedure
    .input(z.object({ accountId: z.string(), brandId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBrandsBrandIdResourcesResourceContentType: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        brandId: z.string(),
        resourceContentType: z.string(),
        langcode: z.string().exactOptional(),
        return_master: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdBrandsBrandIdResourcesResourceContentType: t.procedure
    .input(
      z.object({ accountId: z.string(), brandId: z.string(), resourceContentType: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBulkSendBatch: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        batch_ids: z.string().exactOptional(),
        count: z.string().exactOptional(),
        from_date: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        status: z.string().exactOptional(),
        to_date: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBulkSendBatchBulkSendBatchId: t.procedure
    .input(z.object({ accountId: z.string(), bulkSendBatchId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdBulkSendBatchBulkSendBatchId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        bulkSendBatchId: z.string(),
        batchName: z
          .string()
          .meta({
            description:
              'The new name of the bulk send batch.\n\nThis property is required. The maximum length of the string is 500 characters.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBulkSendBatchBulkSendBatchIdEnvelopes: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        bulkSendBatchId: z.string(),
        count: z.string().exactOptional(),
        include: z.string().exactOptional(),
        order: z.string().exactOptional(),
        order_by: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdBulkSendBatchBulkSendBatchIdBulkAction: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        bulkAction: z.string(),
        bulkSendBatchId: z.string(),
        action: z
          .string()
          .meta({
            description:
              'The action to apply. Valid values:\n\n* `Resend`\n* `Correct`\n* `Void`\n\nThis property is required and case-sensitive. The value must correspond to the `bulkAction` query parameter.\n',
          })
          .exactOptional(),
        notification: NotificationSchema.exactOptional(),
        voidReason: z
          .string()
          .meta({
            description:
              'A string explaining why the envelope is voided. This value is shown in a message to the recipients.\n\nThis property is required if `action` is `Void`.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBulkSendLists: t.procedure
    .input(z.object({ accountId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdBulkSendLists: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        bulkCopies: z
          .array(BulkSendingCopySchema)
          .meta({
            description:
              'An array of `bulkCopy` objects. Each object represents an instance or copy of an envelope and contains details such as the recipient, custom fields, tabs, and other information.',
          })
          .exactOptional(),
        listId: z.string().meta({ description: 'The GUID of the bulk send list.' }).exactOptional(),
        name: z.string().meta({ description: 'The name of the bulk send list.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBulkSendListsBulkSendListId: t.procedure
    .input(z.object({ accountId: z.string(), bulkSendListId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdBulkSendListsBulkSendListId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        bulkSendListId: z.string(),
        bulkCopies: z
          .array(BulkSendingCopySchema)
          .meta({
            description:
              'An array of `bulkCopy` objects. Each object represents an instance or copy of an envelope and contains details such as the recipient, custom fields, tabs, and other information.',
          })
          .exactOptional(),
        listId: z.string().meta({ description: 'The GUID of the bulk send list.' }).exactOptional(),
        name: z.string().meta({ description: 'The name of the bulk send list.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdBulkSendListsBulkSendListId: t.procedure
    .input(z.object({ accountId: z.string(), bulkSendListId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdBulkSendListsBulkSendListIdSend: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        bulkSendListId: z.string(),
        batchName: z
          .string()
          .meta({
            description:
              'The human-readable name of the batch. If you do not set this value, it defaults to the `name` property of the `bulkSendingList` object.\n',
          })
          .exactOptional(),
        envelopeOrTemplateId: z
          .string()
          .meta({
            description: 'The GUID of the envelope or template that you want to send in bulk.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdBulkSendListsBulkSendListIdTest: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        bulkSendListId: z.string(),
        batchName: z
          .string()
          .meta({
            description:
              'The human-readable name of the batch. If you do not set this value, it defaults to the `name` property of the `bulkSendingList` object.\n',
          })
          .exactOptional(),
        envelopeOrTemplateId: z
          .string()
          .meta({
            description: 'The GUID of the envelope or template that you want to send in bulk.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdCaptiveRecipientsRecipientPart: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        recipientPart: z.string(),
        captiveRecipients: z
          .array(CaptiveRecipientSchema)
          .meta({
            description:
              'A complex type containing information about one or more captive recipients.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdChunkedUploads: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        chunkedUploadId: z
          .string()
          .meta({
            description:
              'The ID of the chunked upload.\n\n**Note:** This property is ignored in requests, and overridden with an auto-generated value in responses.',
          })
          .exactOptional(),
        data: z
          .string()
          .meta({
            description:
              'A base64-encoded representation of the content that is used to upload the file. \n\nMaximum size: 50 MB. However, data is also subject to REST API limits regarding request sizes, and Internet Information Systems (IIS) might place further constraints on file size.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdChunkedUploadsChunkedUploadId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        chunkedUploadId: z.string(),
        include: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdChunkedUploadsChunkedUploadId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        chunkedUploadId: z.string(),
        action: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdChunkedUploadsChunkedUploadId: t.procedure
    .input(z.object({ accountId: z.string(), chunkedUploadId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdChunkedUploadsChunkedUploadIdChunkedUploadPartSeq: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        chunkedUploadId: z.string(),
        chunkedUploadPartSeq: z.string(),
        data: z
          .string()
          .meta({
            description:
              'A base64-encoded representation of the content that is used to upload the file. \n\nMaximum size: 50 MB. However, data is also subject to REST API limits regarding request sizes, and Internet Information Systems (IIS) might place further constraints on file size.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdConnect: t.procedure
    .input(z.object({ accountId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdConnect: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        allUsers: z
          .string()
          .meta({
            description:
              'When **true,** the tracked envelope and recipient events for all users, including users that are added a later time, are sent through Connect. The default value is **false.**\n\n**Note:** If this property is **false,** make sure you set the `userIds` property to a non-empty array of user IDs.',
          })
          .exactOptional(),
        allUsersExcept: z
          .string()
          .meta({
            description:
              'This flag allows you to toggle between including and excluding specified users from the configuration. When **false,** the users corresponding to the IDs in `userIds` will be included in the configuration. Conversely, when **true,** the users will be excluded from the configuration. The default value is **false.**',
          })
          .exactOptional(),
        allowEnvelopePublish: z
          .string()
          .meta({
            description:
              'Set this value to **true** to enable the webhook. The default property is **false.**',
          })
          .exactOptional(),
        allowSalesforcePublish: z
          .string()
          .meta({
            description:
              'When **true,** DocuSign sends data to the designated Salesforce account through Connect. The default value is **true.**',
          })
          .exactOptional(),
        configurationType: z
          .string()
          .meta({
            description:
              'The type of the configuration. Valid values:\n\n* `custom`: Creates an account-level configuration\n* `customrecipient`: Creates a Recipient Connect configuration\n* `salesforce`\n* `eOriginal`\n\nThis property is required.',
          })
          .exactOptional(),
        connectId: z
          .string()
          .meta({
            description:
              'The DocuSign-generated ID for the Connect configuration.\n\nThis property is read-only.',
          })
          .exactOptional(),
        deliveryMode: z
          .string()
          .meta({
            description:
              'The delivery mode of the configuration. Valid values:\n\n* `SIM`\n* `Aggregate`',
          })
          .exactOptional(),
        disabledBy: z.string().meta({ description: '' }).exactOptional(),
        enableLog: z
          .string()
          .meta({
            description:
              'When **true,** Connect logging is turned on. DocuSign recommends that you enable this functionality to help troubleshoot any issues. \n\nYou can have a maximum of 100 active logs in your account. You can view the entries in active logs in the **Logs** tab in the Connect console.',
          })
          .exactOptional(),
        envelopeEvents: z
          .array(z.string())
          .meta({
            description:
              'A list of envelope-level event statuses that will trigger Connect to send updates to the endpoint specified in the `url` property.\n\nWhen using any of [the legacy event message formats](/platform/webhooks/connect/legacy-message-formats/), you must include either the `envelopeEvents` property or the `recipientEvents` property. If you are instead using the [JSON SIM event model](]/platform/webhooks/connect/improved-json-sim-event-model/), use the `events` property.\n\nThe [possible event statuses](/platform/webhooks/connect/event-triggers/) are:\n\n* `Sent`\n* `Delivered`\n* `Completed`\n* `Declined`\n* `Voided`\n\n**Note:** These values are case-sensitive.',
          })
          .exactOptional(),
        eventData: ConnectEventDataSchema.exactOptional(),
        events: z
          .array(z.string())
          .meta({
            description:
              'A comma-separated list of envelope-level event statuses that will trigger Connect to send updates to the endpoint specified in the `urlToPublishTo` property.\n\nSet this property when you are using the [JSON SIM event model](/platform/webhooks/connect/improved-json-sim-event-model/). If you are instead using any of [the legacy event message formats](/platform/webhooks/connect/legacy-message-formats/), set either the `envelopeEvents` property or the `recipientEvents` property.\n\nThe [possible event statuses](/platform/webhooks/connect/improved-json-sim-event-model/#eventreference) are:\n\n* `envelope-created`\n* `envelope-sent`\n* `envelope-resent`\n* `envelope-delivered`\n* `envelope-completed`\n* `envelope-declined`\n* `envelope-voided`\n* `recipient-authenticationfailed`\n* `recipient-autoresponded`\n* `recipient-declined`\n* `recipient-delivered`\n* `recipient-completed`\n* `recipient-sent`\n* `recipient-resent`\n* `template-created`\n* `template-modified`\n* `template-deleted`\n* `envelope-corrected`\n* `envelope-purge`\n* `envelope-deleted`\n* `envelope-discard`\n* `recipient-reassign`\n* `recipient-delegate`\n* `recipient-finish-later`\n* `click-agreed`\n* `click-declined`\n',
          })
          .exactOptional(),
        externalFolderId: z
          .string()
          .meta({ description: 'The ID of an external folder.' })
          .exactOptional(),
        externalFolderLabel: z
          .string()
          .meta({ description: 'The label for an external folder.' })
          .exactOptional(),
        groupIds: z.array(z.string()).meta({ description: '' }).exactOptional(),
        includeCertSoapHeader: z.string().meta({ description: '' }).exactOptional(),
        includeCertificateOfCompletion: z
          .string()
          .meta({
            description:
              'When **true,** the Connect Service includes the Certificate of Completion with completed envelopes. ',
          })
          .exactOptional(),
        includeDocumentFields: z
          .string()
          .meta({
            description:
              "When **true,** the Document Fields associated with the envelope's documents are included in the notification messages. Document Fields are optional custom name-value pairs added to documents using the API. ",
          })
          .exactOptional(),
        includeDocuments: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        includeEnvelopeVoidReason: z
          .string()
          .meta({
            description:
              'When **true,** if the envelope is voided, the Connect Service notification will include the void reason, as entered by the person that voided the envelope. ',
          })
          .exactOptional(),
        includeHMAC: z.string().meta({ description: '' }).exactOptional(),
        includeOAuth: z.string().meta({ description: '' }).exactOptional(),
        includeSenderAccountasCustomField: z
          .string()
          .meta({
            description:
              'When **true,** Connect will include the sender account as Custom Field in the data.',
          })
          .exactOptional(),
        includeTimeZoneInformation: z
          .string()
          .meta({
            description: 'When **true,** Connect will include the envelope time zone information.',
          })
          .exactOptional(),
        integratorManaged: z.string().meta({ description: '' }).exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the Connect configuration.\n\nThis property is required.',
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'The password for the Connect configuration.\n\nThis property is not used for the `createHistoricalEnvelopePublishTransaction` endpoint.\n',
          })
          .exactOptional(),
        recipientEvents: z
          .array(z.string())
          .meta({
            description:
              'An array of recipient event statuses that will trigger Connect to send notifications to your webhook listener at the URL endpoint specified in the `url` property. \n\nWhen using any of [the legacy event message formats](/platform/webhooks/connect/legacy-message-formats/), you must include either the `envelopeEvents` property or the `recipientEvents` property. If you are instead using the [JSON SIM event model](/platform/webhooks/connect/improved-json-sim-event-model/), use the `events` property.\n\nThe [possible event statuses](/platform/webhooks/connect/event-triggers/) are:\n\n* `Sent`\n* `AutoResponded`\n* `Delivered`\n* `Completed`\n* `Declined`\n* `AuthenticationFailed`\n\n**Note:** These values are case-sensitive.',
          })
          .exactOptional(),
        requireMutualTls: z
          .string()
          .meta({
            description:
              'When **true,** [Mutual TLS](/platform/webhooks/mutual-tls/) authentication is enabled.',
          })
          .exactOptional(),
        requiresAcknowledgement: z
          .string()
          .meta({
            description:
              'When **true,** event delivery acknowledgements are enabled for your Connect configuration.\n\nDocuSign Connect awaits a valid 200 response from your application acknowledging that it received a message. If you do not acknowledge receiving an event notification message within 100 seconds, DocuSign treats the message as a failure and places it into a failure queue. It is imperative that you acknowledge successful receipt of Connect events as they occur by sending a 200 event back.\n\n#### When **true** and Send Individual Messages (SIM) mode is activated\n\nIf the HTTP status response to a notification message is not in the range of 200-299,\nthen the message delivery failed, and the configuration is marked as down.\n\nThe message will be queued and retried once per day.\nWhile a Connect configuration is marked down, subsequent notifications will not be tried. Instead they will be immediately queued with the reason `Pending`.\nWhen a message succeeds, all queued messages for the configuration will be tried immediately, in order.\n\nThere is a maximum of ten retries. Alternately, you can use **Republish Connect Information** to manually republish the notification.\n\n#### When **true** and SIM mode is not activated\n\nIf the HTTP Status response to a notification message is not in the range of 200-299,  then the message delivery failed, and the message is queued.\n\nThe message will be retried after at least a day the next time a subsequent message is successfully sent to this configuration (subscription).  Subsequent notifications will be tried when they occur.\nThere is a maximum of ten retries. Alternately, you can use **Republish Connect Information** to manually republish the notification.\n\n#### When **false**\n\nWhen `requiresAcknowledgement` is set to **false** and you do not acknowledge receiving an event notification message within 100 seconds, DocuSign treats the message as a failure and determines that the server is unavailable. It does not retry to send the notification message, and you must handle the failure manually.\n\n',
          })
          .exactOptional(),
        salesforceApiVersion: z
          .string()
          .meta({ description: 'The version of the Salesforce API that you are using.' })
          .exactOptional(),
        salesforceAuthcode: z.string().meta({ description: '' }).exactOptional(),
        salesforceCallBackUrl: z.string().meta({ description: '' }).exactOptional(),
        salesforceDocumentsAsContentFiles: z
          .string()
          .meta({
            description:
              'When **true,** DocuSign can use documents in your Salesforce account for sending and signing.',
          })
          .exactOptional(),
        senderOverride: z.string().meta({ description: '' }).exactOptional(),
        senderSelectableItems: z
          .array(z.string())
          .meta({
            description:
              'This property sets the items that are available for selection when adding or editing Connect objects. ',
          })
          .exactOptional(),
        sfObjects: z
          .array(ConnectSalesforceObjectSchema)
          .meta({ description: 'An array of Salesforce objects.' })
          .exactOptional(),
        signMessageWithX509Certificate: z
          .string()
          .meta({
            description:
              "When **true,** Mutual TLS will be enabled for notifications. Mutual TLS must be initiated by the listener (the customer's web server) during the TLS handshake protocol. ",
          })
          .exactOptional(),
        soapNamespace: z
          .string()
          .meta({
            description:
              'The namespace of the SOAP interface.\n\n**Note:** If `useSoapInterface` is set to **true,** you must set this value.',
          })
          .exactOptional(),
        urlToPublishTo: z
          .string()
          .meta({
            description:
              'The web address of the listener or retrieving service endpoint. It must be an HTTPS URL.',
          })
          .exactOptional(),
        useSoapInterface: z
          .string()
          .meta({
            description:
              'When **true,** the notifications are sent to your endpoint as SOAP requests. ',
          })
          .exactOptional(),
        userIds: z
          .array(z.string())
          .meta({
            description:
              'A comma-separated list of user IDs. This sets the users associated with the tracked envelope and recipient events. When a tracked event occurs for a set user, the a notification message is sent to your Connect listener.\n\nBy default, the users will be included in the configuration. If you want to exclude the users, set the `allUsersExcept` property to **true.**\n\n**Note:** If `allUsers` is set to `false`, then you must provide a list of user IDs.',
          })
          .exactOptional(),
        userName: z.string().meta({ description: 'The name of the user.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdConnect: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        allUsers: z
          .string()
          .meta({
            description:
              'When **true,** the tracked envelope and recipient events for all users, including users that are added a later time, are sent through Connect. The default value is **false.**\n\n**Note:** If this property is **false,** make sure you set the `userIds` property to a non-empty array of user IDs.',
          })
          .exactOptional(),
        allUsersExcept: z
          .string()
          .meta({
            description:
              'This flag allows you to toggle between including and excluding specified users from the configuration. When **false,** the users corresponding to the IDs in `userIds` will be included in the configuration. Conversely, when **true,** the users will be excluded from the configuration. The default value is **false.**',
          })
          .exactOptional(),
        allowEnvelopePublish: z
          .string()
          .meta({
            description:
              'Set this value to **true** to enable the webhook. The default property is **false.**',
          })
          .exactOptional(),
        allowSalesforcePublish: z
          .string()
          .meta({
            description:
              'When **true,** DocuSign sends data to the designated Salesforce account through Connect. The default value is **true.**',
          })
          .exactOptional(),
        configurationType: z
          .string()
          .meta({
            description:
              'The type of the configuration. Valid values:\n\n* `custom`: Creates an account-level configuration\n* `customrecipient`: Creates a Recipient Connect configuration\n* `salesforce`\n* `eOriginal`\n\nThis property is required.',
          })
          .exactOptional(),
        connectId: z
          .string()
          .meta({
            description:
              'The DocuSign-generated ID for the Connect configuration.\n\nThis property is read-only.',
          })
          .exactOptional(),
        deliveryMode: z
          .string()
          .meta({
            description:
              'The delivery mode of the configuration. Valid values:\n\n* `SIM`\n* `Aggregate`',
          })
          .exactOptional(),
        disabledBy: z.string().meta({ description: '' }).exactOptional(),
        enableLog: z
          .string()
          .meta({
            description:
              'When **true,** Connect logging is turned on. DocuSign recommends that you enable this functionality to help troubleshoot any issues. \n\nYou can have a maximum of 100 active logs in your account. You can view the entries in active logs in the **Logs** tab in the Connect console.',
          })
          .exactOptional(),
        envelopeEvents: z
          .array(z.string())
          .meta({
            description:
              'A list of envelope-level event statuses that will trigger Connect to send updates to the endpoint specified in the `url` property.\n\nWhen using any of [the legacy event message formats](/platform/webhooks/connect/legacy-message-formats/), you must include either the `envelopeEvents` property or the `recipientEvents` property. If you are instead using the [JSON SIM event model](]/platform/webhooks/connect/improved-json-sim-event-model/), use the `events` property.\n\nThe [possible event statuses](/platform/webhooks/connect/event-triggers/) are:\n\n* `Sent`\n* `Delivered`\n* `Completed`\n* `Declined`\n* `Voided`\n\n**Note:** These values are case-sensitive.',
          })
          .exactOptional(),
        eventData: ConnectEventDataSchema.exactOptional(),
        events: z
          .array(z.string())
          .meta({
            description:
              'A comma-separated list of envelope-level event statuses that will trigger Connect to send updates to the endpoint specified in the `urlToPublishTo` property.\n\nSet this property when you are using the [JSON SIM event model](/platform/webhooks/connect/improved-json-sim-event-model/). If you are instead using any of [the legacy event message formats](/platform/webhooks/connect/legacy-message-formats/), set either the `envelopeEvents` property or the `recipientEvents` property.\n\nThe [possible event statuses](/platform/webhooks/connect/improved-json-sim-event-model/#eventreference) are:\n\n* `envelope-created`\n* `envelope-sent`\n* `envelope-resent`\n* `envelope-delivered`\n* `envelope-completed`\n* `envelope-declined`\n* `envelope-voided`\n* `recipient-authenticationfailed`\n* `recipient-autoresponded`\n* `recipient-declined`\n* `recipient-delivered`\n* `recipient-completed`\n* `recipient-sent`\n* `recipient-resent`\n* `template-created`\n* `template-modified`\n* `template-deleted`\n* `envelope-corrected`\n* `envelope-purge`\n* `envelope-deleted`\n* `envelope-discard`\n* `recipient-reassign`\n* `recipient-delegate`\n* `recipient-finish-later`\n* `click-agreed`\n* `click-declined`\n',
          })
          .exactOptional(),
        externalFolderId: z
          .string()
          .meta({ description: 'The ID of an external folder.' })
          .exactOptional(),
        externalFolderLabel: z
          .string()
          .meta({ description: 'The label for an external folder.' })
          .exactOptional(),
        groupIds: z.array(z.string()).meta({ description: '' }).exactOptional(),
        includeCertSoapHeader: z.string().meta({ description: '' }).exactOptional(),
        includeCertificateOfCompletion: z
          .string()
          .meta({
            description:
              'When **true,** the Connect Service includes the Certificate of Completion with completed envelopes. ',
          })
          .exactOptional(),
        includeDocumentFields: z
          .string()
          .meta({
            description:
              "When **true,** the Document Fields associated with the envelope's documents are included in the notification messages. Document Fields are optional custom name-value pairs added to documents using the API. ",
          })
          .exactOptional(),
        includeDocuments: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        includeEnvelopeVoidReason: z
          .string()
          .meta({
            description:
              'When **true,** if the envelope is voided, the Connect Service notification will include the void reason, as entered by the person that voided the envelope. ',
          })
          .exactOptional(),
        includeHMAC: z.string().meta({ description: '' }).exactOptional(),
        includeOAuth: z.string().meta({ description: '' }).exactOptional(),
        includeSenderAccountasCustomField: z
          .string()
          .meta({
            description:
              'When **true,** Connect will include the sender account as Custom Field in the data.',
          })
          .exactOptional(),
        includeTimeZoneInformation: z
          .string()
          .meta({
            description: 'When **true,** Connect will include the envelope time zone information.',
          })
          .exactOptional(),
        integratorManaged: z.string().meta({ description: '' }).exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the Connect configuration.\n\nThis property is required.',
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'The password for the Connect configuration.\n\nThis property is not used for the `createHistoricalEnvelopePublishTransaction` endpoint.\n',
          })
          .exactOptional(),
        recipientEvents: z
          .array(z.string())
          .meta({
            description:
              'An array of recipient event statuses that will trigger Connect to send notifications to your webhook listener at the URL endpoint specified in the `url` property. \n\nWhen using any of [the legacy event message formats](/platform/webhooks/connect/legacy-message-formats/), you must include either the `envelopeEvents` property or the `recipientEvents` property. If you are instead using the [JSON SIM event model](/platform/webhooks/connect/improved-json-sim-event-model/), use the `events` property.\n\nThe [possible event statuses](/platform/webhooks/connect/event-triggers/) are:\n\n* `Sent`\n* `AutoResponded`\n* `Delivered`\n* `Completed`\n* `Declined`\n* `AuthenticationFailed`\n\n**Note:** These values are case-sensitive.',
          })
          .exactOptional(),
        requireMutualTls: z
          .string()
          .meta({
            description:
              'When **true,** [Mutual TLS](/platform/webhooks/mutual-tls/) authentication is enabled.',
          })
          .exactOptional(),
        requiresAcknowledgement: z
          .string()
          .meta({
            description:
              'When **true,** event delivery acknowledgements are enabled for your Connect configuration.\n\nDocuSign Connect awaits a valid 200 response from your application acknowledging that it received a message. If you do not acknowledge receiving an event notification message within 100 seconds, DocuSign treats the message as a failure and places it into a failure queue. It is imperative that you acknowledge successful receipt of Connect events as they occur by sending a 200 event back.\n\n#### When **true** and Send Individual Messages (SIM) mode is activated\n\nIf the HTTP status response to a notification message is not in the range of 200-299,\nthen the message delivery failed, and the configuration is marked as down.\n\nThe message will be queued and retried once per day.\nWhile a Connect configuration is marked down, subsequent notifications will not be tried. Instead they will be immediately queued with the reason `Pending`.\nWhen a message succeeds, all queued messages for the configuration will be tried immediately, in order.\n\nThere is a maximum of ten retries. Alternately, you can use **Republish Connect Information** to manually republish the notification.\n\n#### When **true** and SIM mode is not activated\n\nIf the HTTP Status response to a notification message is not in the range of 200-299,  then the message delivery failed, and the message is queued.\n\nThe message will be retried after at least a day the next time a subsequent message is successfully sent to this configuration (subscription).  Subsequent notifications will be tried when they occur.\nThere is a maximum of ten retries. Alternately, you can use **Republish Connect Information** to manually republish the notification.\n\n#### When **false**\n\nWhen `requiresAcknowledgement` is set to **false** and you do not acknowledge receiving an event notification message within 100 seconds, DocuSign treats the message as a failure and determines that the server is unavailable. It does not retry to send the notification message, and you must handle the failure manually.\n\n',
          })
          .exactOptional(),
        salesforceApiVersion: z
          .string()
          .meta({ description: 'The version of the Salesforce API that you are using.' })
          .exactOptional(),
        salesforceAuthcode: z.string().meta({ description: '' }).exactOptional(),
        salesforceCallBackUrl: z.string().meta({ description: '' }).exactOptional(),
        salesforceDocumentsAsContentFiles: z
          .string()
          .meta({
            description:
              'When **true,** DocuSign can use documents in your Salesforce account for sending and signing.',
          })
          .exactOptional(),
        senderOverride: z.string().meta({ description: '' }).exactOptional(),
        senderSelectableItems: z
          .array(z.string())
          .meta({
            description:
              'This property sets the items that are available for selection when adding or editing Connect objects. ',
          })
          .exactOptional(),
        sfObjects: z
          .array(ConnectSalesforceObjectSchema)
          .meta({ description: 'An array of Salesforce objects.' })
          .exactOptional(),
        signMessageWithX509Certificate: z
          .string()
          .meta({
            description:
              "When **true,** Mutual TLS will be enabled for notifications. Mutual TLS must be initiated by the listener (the customer's web server) during the TLS handshake protocol. ",
          })
          .exactOptional(),
        soapNamespace: z
          .string()
          .meta({
            description:
              'The namespace of the SOAP interface.\n\n**Note:** If `useSoapInterface` is set to **true,** you must set this value.',
          })
          .exactOptional(),
        urlToPublishTo: z
          .string()
          .meta({
            description:
              'The web address of the listener or retrieving service endpoint. It must be an HTTPS URL.',
          })
          .exactOptional(),
        useSoapInterface: z
          .string()
          .meta({
            description:
              'When **true,** the notifications are sent to your endpoint as SOAP requests. ',
          })
          .exactOptional(),
        userIds: z
          .array(z.string())
          .meta({
            description:
              'A comma-separated list of user IDs. This sets the users associated with the tracked envelope and recipient events. When a tracked event occurs for a set user, the a notification message is sent to your Connect listener.\n\nBy default, the users will be included in the configuration. If you want to exclude the users, set the `allUsersExcept` property to **true.**\n\n**Note:** If `allUsers` is set to `false`, then you must provide a list of user IDs.',
          })
          .exactOptional(),
        userName: z.string().meta({ description: 'The name of the user.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdConnectEnvelopesPublishHistorical: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        config: ConnectCustomConfigurationSchema.exactOptional(),
        envelopes: z
          .array(z.string())
          .meta({
            description:
              'An array of envelope IDs as comma-separated strings. This property is required.\n\nFor example: `["4280f274-xxxx-xxxx-xxxx-b218b7eeda08","9586h293-xxxx-xxxx-xxxx-m923b8opre71","2347w948-xxxx-xxxx-xxxx-t096b8krno89"]`',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdConnectEnvelopesRetryQueue: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeIds: z
          .array(z.string())
          .meta({
            description:
              'An array of envelope GUIDs.\n\nExample: `93be49ab-xxxx-xxxx-xxxx-f752070d71ec`\n',
          })
          .exactOptional(),
        synchronous: z
          .string()
          .meta({
            description:
              'Must be **false.** Setting this property to any other value will result in errors.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdConnectEnvelopesEnvelopeIdRetryQueue: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdConnectFailures: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        from_date: z.string().exactOptional(),
        to_date: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdConnectFailuresFailureId: t.procedure
    .input(z.object({ accountId: z.string(), failureId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdConnectLogs: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        from_date: z.string().exactOptional(),
        to_date: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdConnectLogs: t.procedure
    .input(z.object({ accountId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdConnectLogsLogId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        logId: z.string(),
        additional_info: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdConnectLogsLogId: t.procedure
    .input(z.object({ accountId: z.string(), logId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdConnectOauth: t.procedure
    .input(z.object({ accountId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdConnectOauth: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        authorizationServerUrl: z
          .string()
          .meta({
            description:
              'The token URL for your authorization server or OAuth service.\n\nThis property is required.',
          })
          .exactOptional(),
        clientId: z
          .string()
          .meta({
            description:
              'The client ID assigned to your app by your authorization server or OAuth service.\n\nThis property is required.',
          })
          .exactOptional(),
        clientSecret: z
          .string()
          .meta({
            description:
              'The secret value provided by your authorization server.\n\nThis property is required.',
          })
          .exactOptional(),
        customParameters: z.string().meta({ description: '' }).exactOptional(),
        scope: z
          .string()
          .meta({
            description:
              'The scopes that your app will request from the authorization server.\n\nThis property is optional.\n\n**Note:** If you are using Azure, this value is the application ID URI of the secified resource affixed with the `.default`. For example: `api://{{clientId}}/.default`',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdConnectOauth: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        authorizationServerUrl: z
          .string()
          .meta({
            description:
              'The token URL for your authorization server or OAuth service.\n\nThis property is required.',
          })
          .exactOptional(),
        clientId: z
          .string()
          .meta({
            description:
              'The client ID assigned to your app by your authorization server or OAuth service.\n\nThis property is required.',
          })
          .exactOptional(),
        clientSecret: z
          .string()
          .meta({
            description:
              'The secret value provided by your authorization server.\n\nThis property is required.',
          })
          .exactOptional(),
        customParameters: z.string().meta({ description: '' }).exactOptional(),
        scope: z
          .string()
          .meta({
            description:
              'The scopes that your app will request from the authorization server.\n\nThis property is optional.\n\n**Note:** If you are using Azure, this value is the application ID URI of the secified resource affixed with the `.default`. For example: `api://{{clientId}}/.default`',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdConnectOauth: t.procedure
    .input(z.object({ accountId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdConnectConnectId: t.procedure
    .input(z.object({ accountId: z.string(), connectId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdConnectConnectId: t.procedure
    .input(z.object({ accountId: z.string(), connectId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdConnectConnectIdAllUsers: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        connectId: z.string(),
        count: z.string().exactOptional(),
        domain_users_only: z.string().exactOptional(),
        email_substring: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        status: z.string().exactOptional(),
        user_name_substring: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdConnectConnectIdUsers: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        connectId: z.string(),
        count: z.string().exactOptional(),
        email_substring: z.string().exactOptional(),
        list_included_users: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        status: z.string().exactOptional(),
        user_name_substring: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdConsumerDisclosure: t.procedure
    .input(z.object({ accountId: z.string(), langCode: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdConsumerDisclosureLangCode: t.procedure
    .input(z.object({ accountId: z.string(), langCode: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdConsumerDisclosureLangCode: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        langCode: z.string(),
        include_metadata: z.string().exactOptional(),
        accountEsignId: z
          .string()
          .meta({ description: 'The GUID of the account associated with the consumer disclosure.' })
          .exactOptional(),
        allowCDWithdraw: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the customer can withdraw their consent to the consumer disclosure when they decline to sign documents. If these recipients sign documents sent to them from your account in the future, they will be required to agree to the terms in the disclosure. The default value is **false.**\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        allowCDWithdrawMetadata: SettingsMetadataSchema.exactOptional(),
        changeEmail: z
          .string()
          .meta({
            description:
              'If the customer needs to change their email address, this is the email address to which they should the change request.\n\nMaximum length: 100 characters.',
          })
          .exactOptional(),
        changeEmailOther: z
          .string()
          .meta({
            description:
              'Other information about the requirements for the user to change their email address.\n\nMaximum length: 255 characters.\n\nExample: \n\n`We do not require any other information from you to change your email address.`',
          })
          .exactOptional(),
        companyName: z
          .string()
          .meta({
            description:
              "Specifies the company name used in the disclosure. The default value is the account name.\n\nHowever, if your account uses signing brands that specify a company name, you can substitute the brand's company name by setting the `useBrand` property to **true.** Whenever an envelope is sent from the account that uses a signing brand with a specified `companyName`, that value is used in email notifications and in the signing experience.\n\n**Note:** This substitution only works if you use the default legal disclosure or if you apply the `companyName` to the merge fields in a custom ERSD. You must also set the value of the `useBrand` property to **true.**",
          })
          .exactOptional(),
        companyPhone: z
          .string()
          .meta({
            description:
              'The phone number of the company associated with the consumer disclosure, as a free-formatted string.',
          })
          .exactOptional(),
        copyCostPerPage: z
          .string()
          .meta({
            description:
              'The cost per page if the customer requests paper copies.\n\nExample: \n\n`0.0000`',
          })
          .exactOptional(),
        copyFeeCollectionMethod: z
          .string()
          .meta({
            description:
              'Specifies the fee collection method for cases in which the customer requires paper copies of the document.\n\nMaximum length: 255 characters.\n\nExample: \n\n`We will bill you for any fees at that time, if any.`',
          })
          .exactOptional(),
        copyRequestEmail: z
          .string()
          .meta({
            description:
              'The email address to which the customer should send a request for copies of a document.\n\nMaximum length: 100 characters.',
          })
          .exactOptional(),
        custom: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the consumer disclosure is a custom disclosure. The default is **false.**',
          })
          .exactOptional(),
        enableEsign: z
          .string()
          .meta({ description: 'When **true** (default), indicates that eSign is enabled.' })
          .exactOptional(),
        esignAgreement: z
          .string()
          .meta({
            description:
              'The final, assembled text of the Electronic Record and Signature Disclosure that includes the appropriate `companyName` and other specifics. It also includes the HTML tags used for formatting.',
          })
          .exactOptional(),
        esignText: z
          .string()
          .meta({
            description:
              'The template for the Electronic Record and Signature Disclosure, which contains placeholders for information such as the `companyName`. It also includes the HTML tags used for formatting.\n\n**Note:** If you are switching to or updating a custom disclosure, you can edit both the text and the HTML formatting.',
          })
          .exactOptional(),
        languageCode: z
          .string()
          .meta({
            description:
              'The code for the language version of the disclosure. The following languages are supported:\n\n- Arabic (`ar`)\n- Bulgarian (`bg`)\n- Czech (`cs`)\n- Chinese Simplified (`zh_CN`)\n- Chinese Traditional (`zh_TW`)\n- Croatian (`hr`)\n- Danish (`da`)\n- Dutch (`nl`)\n- English US (`en`)\n- English UK (`en_GB`)\n- Estonian (`et`)\n- Farsi (`fa`)\n- Finnish (`fi`)\n- French (`fr`)\n- French Canadian (`fr_CA`)\n- German (`de`)\n- Greek (`el`)\n- Hebrew (`he`)\n- Hindi (`hi`)\n- Hungarian (`hu`)\n- Bahasa Indonesian (`id`)\n- Italian (`it`)\n- Japanese (`ja`)\n- Korean (`ko`)\n- Latvian (`lv`)\n- Lithuanian (`lt`)\n- Bahasa Melayu (`ms`)\n- Norwegian (`no`)\n- Polish (`pl`)\n- Portuguese (`pt`)\n- Portuguese Brazil (`pt_BR`)\n- Romanian (`ro`)\n- Russian (`ru`)\n- Serbian (`sr`)\n- Slovak (`sk`)\n- Slovenian (`sl`)\n- Spanish (`es`)\n- Spanish Latin America (`es_MX`)\n- Swedish (`sv`)\n- Thai (`th`)\n- Turkish (`tr`)\n- Ukrainian (`uk`) \n- Vietnamese (`vi`)\n\nAdditionally, you can automatically detect the browser language being used by the viewer and display the disclosure in that language by setting the value to `browser`.',
          })
          .exactOptional(),
        mustAgreeToEsign: z
          .string()
          .meta({
            description:
              "When **true,** the  recipient must agree to the consumer disclosure. The value of this property is read-only. It is calculated based on the account setting `consumerDisclosureFrequency` and the user's actions.",
          })
          .exactOptional(),
        pdfId: z
          .string()
          .meta({
            description:
              '**Deprecated.** \n\nThe `pdfId` property in the consumer_disclosure PUT request is deprecated. For security reasons going forward, any value provided in the request packet must be ignored. ',
          })
          .exactOptional(),
        useBrand: z
          .string()
          .meta({
            description:
              'When **true,** specifies that the company name in the signing brand is used for the disclosure. Whenever an envelope is sent from the account that uses a signing brand with a specified company name, that value is used in email notifications and in the signing experience.  \n\nWhen **false** (default), or if the signing brand does not specify a company name, the account name is used instead.\n\n**Note:** This substitution only works if you use the default legal disclosure or if you apply the `companyName` to the merge fields in a custom ERSD. ',
          })
          .exactOptional(),
        useConsumerDisclosureWithinAccount: z
          .string()
          .meta({
            description:
              'When **true,** specifies that recipients in the same account as the sender must agree to eSign an Electronic Record and Signature Disclosure Statement.',
          })
          .exactOptional(),
        useConsumerDisclosureWithinAccountMetadata: SettingsMetadataSchema.exactOptional(),
        withdrawAddressLine1: z
          .string()
          .meta({
            description:
              'Contains the first address line of the postal address to which a customer can send a consent withdrawal notification.\n\nMaximum length: 100 characters. ',
          })
          .exactOptional(),
        withdrawAddressLine2: z
          .string()
          .meta({
            description:
              'Contains the second address line of the postal address to which a customer can send a consent withdrawal notification.\n\nMaximum length: 100 characters. ',
          })
          .exactOptional(),
        withdrawByEmail: z
          .string()
          .meta({
            description:
              'When **true** (default), indicates that the customer can withdraw consent by email.',
          })
          .exactOptional(),
        withdrawByMail: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the customer can withdraw consent by postal mail. The default is **false.**',
          })
          .exactOptional(),
        withdrawByPhone: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the customer can withdraw consent by phone. The default is **false.**',
          })
          .exactOptional(),
        withdrawCity: z
          .string()
          .meta({
            description:
              'Contains the city of the postal address to which a customer can send a consent withdrawal notification.\n\nMaximum length: 50 characters. ',
          })
          .exactOptional(),
        withdrawConsequences: z
          .string()
          .meta({
            description:
              'Text indicating the consequences of withdrawing consent.\n\nMaximum length: 255 characters.',
          })
          .exactOptional(),
        withdrawEmail: z
          .string()
          .meta({
            description:
              'Contains the email address to which a customer can send a consent withdrawal notification.\n\nMaximum length: 100 characters. ',
          })
          .exactOptional(),
        withdrawOther: z
          .string()
          .meta({
            description:
              'Contains any other information needed to withdraw consent.\n\nMaximum length: 255 characters.\n\nExample:\n\n`We do not need any other information from you to withdraw consent.`',
          })
          .exactOptional(),
        withdrawPhone: z
          .string()
          .meta({
            description:
              'Contains the phone number that a customer can call to register consent withdrawal notification as a free-formatted string.\n\nMaximum length: 20 characters. ',
          })
          .exactOptional(),
        withdrawPostalCode: z
          .string()
          .meta({
            description:
              'Contains the postal code of the postal address to which a customer can send a consent withdrawal notification.\n\nMaximum length: 20 characters. ',
          })
          .exactOptional(),
        withdrawState: z
          .string()
          .meta({
            description:
              'Contains the state of the postal address to which a customer can send a consent withdrawal notification.\n\nExample: `PA`',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdContacts: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        contactList: z
          .array(ContactSchema)
          .meta({ description: 'A list of contacts.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdContacts: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        contactList: z
          .array(ContactSchema)
          .meta({ description: 'A list of contacts.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdContacts: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        contactList: z
          .array(ContactSchema)
          .meta({ description: 'A list of contacts.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdContactsContactId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        contactId: z.string(),
        cloud_provider: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdContactsContactId: t.procedure
    .input(z.object({ accountId: z.string(), contactId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdCustomFields: t.procedure
    .input(z.object({ accountId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdCustomFields: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        apply_to_templates: z.string().exactOptional(),
        customFieldType: z
          .string()
          .meta({
            description:
              'The type of custom field. Valid values are:\n\n- `text` (default)\n- `list`',
          })
          .exactOptional(),
        errorDetails: ErrorDetailsSchema.exactOptional(),
        fieldId: z.string().meta({ description: 'The ID of the custom field.' }).exactOptional(),
        listItems: z
          .array(z.string())
          .meta({
            description:
              'For a list custom field, this is an array of strings that represent the items in a list. \n\nMaximum Length: 2,000 characters.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the custom field.' }).exactOptional(),
        required: z
          .string()
          .meta({ description: 'When **true,** the signer must complete the custom field.' })
          .exactOptional(),
        show: z
          .string()
          .meta({
            description:
              'When **true,** the custom field displays at the top of the Certificate of Completion.',
          })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description:
              'Specifies the value of the custom field. \n\nMaximum Length: 2,000 characters.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdCustomFieldsCustomFieldId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        customFieldId: z.string(),
        apply_to_templates: z.string().exactOptional(),
        customFieldType: z
          .string()
          .meta({
            description:
              'The type of custom field. Valid values are:\n\n- `text` (default)\n- `list`',
          })
          .exactOptional(),
        errorDetails: ErrorDetailsSchema.exactOptional(),
        fieldId: z.string().meta({ description: 'The ID of the custom field.' }).exactOptional(),
        listItems: z
          .array(z.string())
          .meta({
            description:
              'For a list custom field, this is an array of strings that represent the items in a list. \n\nMaximum Length: 2,000 characters.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the custom field.' }).exactOptional(),
        required: z
          .string()
          .meta({ description: 'When **true,** the signer must complete the custom field.' })
          .exactOptional(),
        show: z
          .string()
          .meta({
            description:
              'When **true,** the custom field displays at the top of the Certificate of Completion.',
          })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description:
              'Specifies the value of the custom field. \n\nMaximum Length: 2,000 characters.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdCustomFieldsCustomFieldId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        customFieldId: z.string(),
        apply_to_templates: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopes: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        ac_status: z.string().exactOptional(),
        block: z.string().exactOptional(),
        cdse_mode: z.string().exactOptional(),
        continuation_token: z.string().exactOptional(),
        count: z.string().exactOptional(),
        custom_field: z.string().exactOptional(),
        email: z.string().exactOptional(),
        envelope_ids: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        folder_ids: z.string().exactOptional(),
        folder_types: z.string().exactOptional(),
        from_date: z.string().exactOptional(),
        from_to_status: z.string().exactOptional(),
        include: z.string().exactOptional(),
        include_purge_information: z.string().exactOptional(),
        intersecting_folder_ids: z.string().exactOptional(),
        last_queried_date: z.string().exactOptional(),
        order: z.string().exactOptional(),
        order_by: z.string().exactOptional(),
        powerformids: z.string().exactOptional(),
        query_budget: z.string().exactOptional(),
        requester_date_format: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        status: z.string().exactOptional(),
        to_date: z.string().exactOptional(),
        transaction_ids: z.string().exactOptional(),
        user_filter: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        user_name: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopes: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        cdse_mode: z.string().exactOptional(),
        change_routing_order: z.string().exactOptional(),
        completed_documents_only: z.string().exactOptional(),
        merge_roles_on_draft: z.string().exactOptional(),
        accessControlListBase64: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        accessibility: z
          .string()
          .meta({
            description:
              'Sets the document reading zones for screen reader applications.  This element can only be used if Document Accessibility is enabled for the account.\n\n**Note:** This information is currently generated from the DocuSign web console by setting the reading zones when creating a template, exporting the reading zone string information, and adding it here.',
          })
          .exactOptional(),
        allowComments: z
          .string()
          .meta({ description: 'When **true,** comments are allowed on the envelope.' })
          .exactOptional(),
        allowMarkup: z
          .string()
          .meta({
            description:
              'When **true,** the Document Markup feature is enabled.\n\n**Note:**  To use this feature, Document Markup must be enabled at both the account and envelope levels. Only Admin users can change this setting at the account level.\n',
          })
          .exactOptional(),
        allowReassign: z
          .string()
          .meta({
            description:
              'When **true,** the recipient can redirect an envelope to a more appropriate recipient.',
          })
          .exactOptional(),
        allowRecipientRecursion: z
          .string()
          .meta({
            description:
              'When **true,** this enables the Recursive Recipients feature and allows a recipient to appear more than once in the routing order.',
          })
          .exactOptional(),
        allowViewHistory: z
          .string()
          .meta({ description: 'When **true,** users can view the history of the envelope.' })
          .exactOptional(),
        anySigner: z
          .string()
          .meta({ description: 'Deprecated. This feature has been replaced by signing groups.' })
          .exactOptional(),
        asynchronous: z
          .string()
          .meta({
            description:
              'When **true,** the envelope is queued for\nprocessing and the value of the `status` property\nis set to `Processing`. Additionally, GET status\ncalls return `Processing` until completed.\n\n\n**Note:** A `transactionId` is required for this\ncall to work correctly. When the envelope is\ncreated, the status is `Processing` and an\n`envelopeId` is not returned in the response. To\nget the `envelopeId`, use a GET envelope query by\nusing the\n[transactionId](/docs/esign-rest-api/reference/envelopes/envelopes/create/) or by checking the\nConnect notification.',
          })
          .exactOptional(),
        attachments: z
          .array(AttachmentSchema)
          .meta({
            description:
              'An array of attachment objects containing details about any envelope attachments.',
          })
          .exactOptional(),
        attachmentsUri: z
          .string()
          .meta({ description: 'The URI for retrieving the envelope attachments.' })
          .exactOptional(),
        authoritativeCopy: z
          .string()
          .meta({
            description:
              'When **true,** marks all of the documents in the envelope as authoritative copies.\n\n**Note:** You can override this value for a specific document. For example, you can set the `authoritativeCopy` property to **true** at the envelope level, but turn it off for a single document by setting the `authoritativeCopy` property for the document to **false.**',
          })
          .exactOptional(),
        authoritativeCopyDefault: z
          .string()
          .meta({
            description:
              "The default `authoritativeCopy` setting for documents in this envelope that do not have `authoritativeCopy` set.\nIf this property is not set, each document defaults to the envelope's `authoritativeCopy`.",
          })
          .exactOptional(),
        autoNavigation: z
          .string()
          .meta({ description: 'When **true,** autonavigation is set for the recipient.\n' })
          .exactOptional(),
        brandId: z
          .string()
          .meta({
            description:
              'The ID of the brand, or text and formatting, to use for the envelope. To use brands, account branding must be enabled for the account.\n\n**Note:** When creating an envelope using a branded template, include this value to ensure that the brand is applied.',
          })
          .exactOptional(),
        brandLock: z
          .string()
          .meta({
            description:
              'When **true,** the `brandId` for the envelope is locked and senders cannot change the brand used for the envelope.',
          })
          .exactOptional(),
        burnDefaultTabData: z.string().meta({ description: '' }).exactOptional(),
        certificateUri: z
          .string()
          .meta({ description: 'The URI for retrieving certificate information.' })
          .exactOptional(),
        completedDateTime: z
          .string()
          .meta({ description: 'The date and time that the envelope was completed.' })
          .exactOptional(),
        compositeTemplates: z
          .array(CompositeTemplateSchema)
          .meta({
            description:
              'A complex type that can be added to create envelopes from a combination of DocuSign templates and PDF forms. The basic envelope remains the same, while the Composite Template adds new document and template overlays into the envelope. There can be any number of Composite Template structures in the envelope.',
          })
          .exactOptional(),
        copyRecipientData: z
          .string()
          .meta({
            description:
              'This value is only applicable when copying an existing envelope. Provide the ID of the envelope to clone in `envelopeId`.\n\nWhen **true,** the recipient field values of the existing envelope are included. Only values from data entry fields, like checkboxes and radio buttons, will be copied. Fields that require an action, like signatures and initials, will not be included.',
          })
          .exactOptional(),
        createdDateTime: z
          .string()
          .meta({ description: 'The date and time that the envelope was created.' })
          .exactOptional(),
        customFields: AccountCustomFieldsSchema.exactOptional(),
        customFieldsUri: z
          .string()
          .meta({ description: 'The URI for retrieving custom fields.' })
          .exactOptional(),
        declinedDateTime: z
          .string()
          .meta({ description: 'The date and time that the recipient declined the envelope.' })
          .exactOptional(),
        deletedDateTime: z
          .string()
          .meta({ description: 'The date and time that the envelope was deleted.' })
          .exactOptional(),
        deliveredDateTime: z
          .string()
          .meta({
            description:
              'The date and time that the envelope was delivered to the recipient. This property is read-only.',
          })
          .exactOptional(),
        disableResponsiveDocument: z
          .string()
          .meta({
            description:
              'When **true,** the responsive document feature is turned off for the envelope.',
          })
          .exactOptional(),
        documentBase64: z
          .string()
          .meta({
            description:
              "The document's bytes. This field can be used to include a base64 version of the document bytes within an envelope definition instead of sending the document using a multi-part HTTP request. The maximum document size is smaller if this field is used due to the overhead of the base64 encoding.",
          })
          .exactOptional(),
        documents: z
          .array(DocumentSchema)
          .meta({
            description:
              'A complex element that contains details about the documents associated with the envelope.',
          })
          .exactOptional(),
        documentsCombinedUri: z
          .string()
          .meta({
            description:
              'The URI for retrieving all of the documents associated with the envelope as a single PDF file.',
          })
          .exactOptional(),
        documentsUri: z
          .string()
          .meta({
            description:
              'The URI for retrieving all of the documents associated with the envelope as separate files.',
          })
          .exactOptional(),
        emailBlurb: z
          .string()
          .meta({
            description:
              'This optional element holds the body of the email message that is sent to all envelope recipients. \n\nMaximum Length: 10000 characters.',
          })
          .exactOptional(),
        emailSettings: EmailSettingsSchema.exactOptional(),
        emailSubject: z
          .string()
          .meta({
            description:
              'The subject line of the email message that is sent to all recipients.\n\nFor information about adding merge field information to the email subject, see [Template Email Subject Merge Fields](/docs/esign-rest-api/reference/templates/templates/create/#template-email-subject-merge-fields).\n\n**Note:** The subject line is limited to 100 characters, including any merged fields.It is not truncated. It is an error if the text is longer than 100 characters.\n',
          })
          .exactOptional(),
        enableWetSign: z
          .string()
          .meta({
            description:
              'When **true,** the signer is allowed to print the document and sign it on paper.',
          })
          .exactOptional(),
        enforceSignerVisibility: z
          .string()
          .meta({
            description:
              'When **true,** signers can only view the documents on which they have tabs. Recipients that have an administrative role (Agent, Editor, or Intermediaries) or informational role (Certified Deliveries or Carbon Copies) can always see all of the documents in an envelope, unless they are specifically excluded by using this setting when an envelope is sent. Documents that do not have tabs are always visible to all recipients, unless they are specifically excluded by using this setting when an envelope is sent.\n\n**Note:** To use this functionality, [Document Visibility][docviz] must be enabled for the account by making the account setting `allowDocumentVisibility` **true.**\n\n[docviz]: /docs/esign-rest-api/reference/envelopes/envelopedocumentvisibility/',
          })
          .exactOptional(),
        envelopeAttachments: z
          .array(AttachmentSchema)
          .meta({
            description:
              'An array of attachment objects that provide information about the attachments that are associated with the envelope.',
          })
          .exactOptional(),
        envelopeCustomMetadata: EnvelopeCustomMetadataSchema.exactOptional(),
        envelopeDocuments: z
          .array(EnvelopeDocumentSchema)
          .meta({
            description:
              'An array containing information about the documents that are included in the envelope.',
          })
          .exactOptional(),
        envelopeId: z
          .string()
          .meta({
            description:
              'The envelope ID.\n\nWhen used as a request body in [Envelopes: create](/docs/esign-rest-api/reference/envelopes/envelopes/create/), this is the ID of the envelope to clone.',
          })
          .exactOptional(),
        envelopeIdStamping: z
          .string()
          .meta({
            description:
              'When **true,** [Envelope ID Stamping](https://support.docusign.com/en/guides/ndse-user-guide-set-advanced-document-options) is enabled.\nAfter a document or attachment is stamped with an Envelope ID,\nthe ID is seen by all recipients\nand becomes a permanent part of the document\nand cannot be removed.',
          })
          .exactOptional(),
        envelopeLocation: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        envelopeMetadata: EnvelopeMetadataSchema.exactOptional(),
        envelopeUri: z
          .string()
          .meta({ description: 'The URI for retrieving the envelope or envelopes.' })
          .exactOptional(),
        eventNotification: EventNotificationSchema.exactOptional(),
        expireAfter: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        expireDateTime: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        expireEnabled: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        externalEnvelopeId: z
          .string()
          .meta({ description: 'May contain an external identifier for the envelope.' })
          .exactOptional(),
        folders: z
          .array(FolderSchema)
          .meta({ description: 'An array of folders that the envelope belongs to.' })
          .exactOptional(),
        hasComments: z
          .string()
          .meta({
            description: 'When **true,** indicates that users have added comments to the envelope.',
          })
          .exactOptional(),
        hasFormDataChanged: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the form data associated with the envelope has changed since it was sent. When **false,** this property does not appear in the response.',
          })
          .exactOptional(),
        hasWavFile: z
          .string()
          .meta({
            description:
              'When **true,** indicates that a wave file (voice recording) is part of the envelope.',
          })
          .exactOptional(),
        holder: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        initialSentDateTime: z
          .string()
          .meta({ description: 'The date and time that the envelope was first sent.' })
          .exactOptional(),
        is21CFRPart11: z
          .string()
          .meta({
            description:
              'When **true,** indicates compliance with United States Food and Drug Administration (FDA) regulations on electronic records and electronic signatures (ERES).',
          })
          .exactOptional(),
        isDynamicEnvelope: z
          .string()
          .meta({
            description: 'When **true,** indicates that the envelope is a dynamic envelope.',
          })
          .exactOptional(),
        isSignatureProviderEnvelope: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the envelope is a signature-provided envelope.',
          })
          .exactOptional(),
        lastModifiedDateTime: z
          .string()
          .meta({ description: 'The date and time that the item was last modified.' })
          .exactOptional(),
        location: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        lockInformation: EnvelopeLocksSchema.exactOptional(),
        messageLock: z
          .string()
          .meta({
            description:
              'When **true,** prevents senders from changing the contents of `emailBlurb` and `emailSubject` properties for the envelope. \n\nAdditionally, this prevents users from making changes to the contents of `emailBlurb` and `emailSubject` properties when correcting envelopes. \n\nHowever, if the `messageLock` node is set to **true** and the `emailSubject` property is empty, senders and correctors are able to add a subject to the envelope.',
          })
          .exactOptional(),
        notification: NotificationSchema.exactOptional(),
        notificationUri: z
          .string()
          .meta({ description: 'The URI for retrieving notifications.' })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: "The user's encrypted password hash." })
          .exactOptional(),
        powerForm: PowerFormSchema.exactOptional(),
        purgeCompletedDate: z
          .string()
          .meta({ description: 'The date that a purge was completed.' })
          .exactOptional(),
        purgeRequestDate: z
          .string()
          .meta({ description: 'The date that a purge was requested.' })
          .exactOptional(),
        purgeState: z
          .string()
          .meta({
            description:
              'Initiates a purge request. Valid values are:\n\n- `documents_queued`: Places envelope documents in the purge queue.\n- `documents_and_metadata_queued`: Places envelope documents\n   and metadata in the purge queue.\n- `documents_and_metadata_and_redact_queued`: Places envelope documents\n   and metadata in the purge queue and redacts personal information.\n\n**Related topics**\n\n- [Purging documents (eSingature Concepts)](/docs/esign-rest-api/esign101/concepts/documents/purging/)\n- [Purging documents in an envelope (blog post)](https://www.docusign.com/blog/developers/purging-documents-envelope)\n',
          })
          .exactOptional(),
        recipientViewRequest: RecipientViewRequestSchema.exactOptional(),
        recipients: EnvelopeRecipientsSchema.exactOptional(),
        recipientsLock: z
          .string()
          .meta({
            description:
              'When **true,** prevents senders from changing, correcting, or deleting the recipient information for the envelope.',
          })
          .exactOptional(),
        recipientsUri: z
          .string()
          .meta({
            description:
              'Contains a URI for an endpoint that you can use to retrieve the recipients.',
          })
          .exactOptional(),
        sender: UserInfoSchema.exactOptional(),
        sentDateTime: z
          .string()
          .meta({
            description: 'The UTC DateTime when the envelope was sent. This property is read-only.',
          })
          .exactOptional(),
        signerCanSignOnMobile: z
          .string()
          .meta({
            description:
              'When **true,** recipients can sign on a mobile device.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        signingLocation: z
          .string()
          .meta({
            description:
              'Specifies the physical location where the signing takes place. It can have two enumeration values; `inPerson` and `online`. The default value is `online`.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Indicates the envelope status. Valid values when creating an envelope are: \n\n* `created`: The envelope is created as a draft. It can be modified and sent later.\n* `sent`: The envelope will be sent to the recipients after the envelope is created.\n\nYou can query these additional statuses once the recipients have interacted with the envelope.\n\n* `completed`: The recipients have finished working with the envelope: the documents are signed and all required tabs are filled in.\n* `declined`: The envelope has been declined by the recipients.\n* `delivered`: The envelope has been delivered to the recipients.\n* `signed`: The envelope has been signed by the recipients.\n* `voided`: The envelope is no longer valid and recipients cannot access or sign the envelope.\n',
          })
          .exactOptional(),
        statusChangedDateTime: z
          .string()
          .meta({ description: 'The data and time that the status changed.' })
          .exactOptional(),
        statusDateTime: z
          .string()
          .meta({
            description:
              'The DateTime that the envelope changed status (i.e. was created or sent.)',
          })
          .exactOptional(),
        templateId: z
          .string()
          .meta({
            description:
              'The ID of the template. If a value is not provided, DocuSign generates a value. ',
          })
          .exactOptional(),
        templateRoles: z
          .array(TemplateRoleSchema)
          .meta({
            description:
              "This object specifies the template recipients. Each `roleName` in the template must have a recipient assigned to it. This object is comprised of the following elements:\n\n* `email`: The recipient's email address.\n* `name`: The recipient's name.\n* `roleName`: The template roleName associated with the recipient.\n* `clientUserId`: An optional property that specifies whether the recipient is embedded or remote. If the `clientUserId` is not null, then the recipient is embedded. Note that if a `clientUserId` is used and the account settings `signerMustHaveAccount` or `signerMustLoginToSign` are **true,** an error is generated on sending.\n* `defaultRecipient`: Optional, When **true,** this recipient is the default recipient and any tabs generated by the `transformPdfFields` option are mapped to this recipient.\n* `routingOrder`: This specifies the routing order of the recipient in the envelope.\n* `accessCode`: This optional element specifies the access code a recipient has to enter to validate the identity. Maximum Length: 50 characters.\n* `inPersonSignerName`: Optional. If the template role is an in-person signer, this is the full legal name of the signer. Maximum Length: 100 characters.\n* `emailNotification`: This is an optional complex element that has a role-specific `emailSubject`, `emailBody`, and `language`. It follows the same format as the `emailNotification` property for recipients.\n* `tabs`: This property enables the tab values to be specified for matching to tabs in the template.\n",
          })
          .exactOptional(),
        templatesUri: z
          .string()
          .meta({
            description: 'The URI for retrieving any templates associated with the envelope.',
          })
          .exactOptional(),
        transactionId: z
          .string()
          .meta({
            description:
              " Used to identify an envelope. The ID is a sender-generated value and is valid in the DocuSign system for 7 days. DocuSign recommends that you use a transaction ID for offline signing to ensure that an envelope is not sent multiple times. You can use the `transactionId` property to determine an envelope's status (i.e. was it created or not) in cases where the Internet connection was lost before the envelope status was returned.",
          })
          .exactOptional(),
        useDisclosure: z
          .string()
          .meta({
            description:
              "When **true,** the disclosure is shown to recipients in accordance with the account's Electronic Record and Signature Disclosure frequency setting. When **false,** the Electronic Record and Signature Disclosure is not shown to any envelope recipients. \n\nIf the `useDisclosure` property is not set, then the account's normal disclosure setting is used and the value of the `useDisclosure` property is not returned in responses when getting envelope information.",
          })
          .exactOptional(),
        voidedDateTime: z
          .string()
          .meta({ description: 'The date and time the envelope or template was voided.' })
          .exactOptional(),
        voidedReason: z
          .string()
          .meta({
            description:
              'The reason the envelope or template was voided.\n\n**Note:** The string is truncated to the first 200 characters.\n',
          })
          .exactOptional(),
        workflow: WorkflowSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesStatus: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        ac_status: z.string().exactOptional(),
        block: z.string().exactOptional(),
        count: z.string().exactOptional(),
        email: z.string().exactOptional(),
        envelope_ids: z.string().exactOptional(),
        from_date: z.string().exactOptional(),
        from_to_status: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        status: z.string().exactOptional(),
        to_date: z.string().exactOptional(),
        transaction_ids: z.string().exactOptional(),
        user_name: z.string().exactOptional(),
        envelopeIds: z
          .array(z.string())
          .meta({
            description: 'A comma-separated list of envelope IDs to include in the results.',
          })
          .exactOptional(),
        transactionIds: z
          .array(z.string())
          .meta({
            description:
              'A comma-separated list of transaction IDs to include in the results. Note that transaction IDs are valid for seven days.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesTransferRules: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        count: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesTransferRules: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        endPosition: z
          .string()
          .meta({ description: 'The last index position in the result set. ' })
          .exactOptional(),
        envelopeTransferRules: z
          .array(EnvelopeTransferRuleSchema)
          .meta({ description: 'Contains information about a specific envelope transfer rule.' })
          .exactOptional(),
        nextUri: z
          .string()
          .meta({
            description:
              'The URI for the next chunk of records based on the search request. It is `null` if this is the last set of results for the search. ',
          })
          .exactOptional(),
        previousUri: z
          .string()
          .meta({
            description:
              'The URI for the prior chunk of records based on the search request. It is `null` if this is the first set of results for the search. ',
          })
          .exactOptional(),
        resultSetSize: z
          .string()
          .meta({
            description:
              'The number of results in this response. Because you can filter which entries are included in the response, this value is always less than or equal to the `totalSetSize`.',
          })
          .exactOptional(),
        startPosition: z
          .string()
          .meta({ description: 'The starting index position of the current result set.' })
          .exactOptional(),
        totalSetSize: z
          .string()
          .meta({
            description:
              'The total number of items in the result set. This value is always greater than or equal to the value of `resultSetSize`.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesTransferRules: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        carbonCopyOriginalOwner: z
          .string()
          .meta({
            description:
              'When **true,** the original owner is added as a carbon copy recipient after envelope transfer. The default value is **false.**',
          })
          .exactOptional(),
        enabled: z
          .string()
          .meta({ description: 'When **true,** the envelope transfer rule is active.' })
          .exactOptional(),
        envelopeTransferRuleId: z
          .string()
          .meta({
            description:
              'The ID of the envelope transfer rule. The system generates this ID when the rule is first created.',
          })
          .exactOptional(),
        eventType: z
          .string()
          .meta({
            description:
              'The type of envelope event that triggers the transfer. Valid values are:\n\n- `sent`\n- `before sent` \n- `completed`',
          })
          .exactOptional(),
        fromGroups: z
          .array(GroupSchema)
          .meta({ description: 'Information about the group that triggers the transfer.' })
          .exactOptional(),
        fromUsers: z
          .array(UserInformationSchema)
          .meta({ description: 'Information about the user who triggers the transfer.' })
          .exactOptional(),
        modifiedDate: z
          .string()
          .meta({
            description:
              'The UTC DateTime when the envelope transfer rule was last modified. This property is read-only.',
          })
          .exactOptional(),
        modifiedUser: UserInformationSchema.exactOptional(),
        toFolder: FolderSchema.exactOptional(),
        toUser: UserInformationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesTransferRulesEnvelopeTransferRuleId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeTransferRuleId: z.string(),
        carbonCopyOriginalOwner: z
          .string()
          .meta({
            description:
              'When **true,** the original owner is added as a carbon copy recipient after envelope transfer. The default value is **false.**',
          })
          .exactOptional(),
        enabled: z
          .string()
          .meta({ description: 'When **true,** the envelope transfer rule is active.' })
          .exactOptional(),
        eventType: z
          .string()
          .meta({
            description:
              'The type of envelope event that triggers the transfer. Valid values are:\n\n- `sent`\n- `before sent` \n- `completed`',
          })
          .exactOptional(),
        fromGroup: GroupSchema.exactOptional(),
        fromUser: UserInformationSchema.exactOptional(),
        modifiedDate: z
          .string()
          .meta({
            description:
              'The UTC DateTime when the envelope transfer rule was last modified. This property is read-only.',
          })
          .exactOptional(),
        modifiedUser: UserInformationSchema.exactOptional(),
        toFolder: FolderSchema.exactOptional(),
        toUser: UserInformationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesTransferRulesEnvelopeTransferRuleId: t.procedure
    .input(z.object({ accountId: z.string(), envelopeTransferRuleId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        advanced_update: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        advanced_update: z.string().exactOptional(),
        resend_envelope: z.string().exactOptional(),
        accessControlListBase64: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        allowComments: z
          .string()
          .meta({
            description:
              'When **true,** users can add comments to the documents in the envelope. For example, if a signer has a question about the text in the document, they can add a comment to the document.',
          })
          .exactOptional(),
        allowMarkup: z
          .string()
          .meta({
            description:
              'When **true,** the Document Markup feature is enabled.\n\n**Note:**  To use this feature, Document Markup must be enabled at both the account and envelope levels. Only Admin users can change this setting at the account level.\n',
          })
          .exactOptional(),
        allowReassign: z
          .string()
          .meta({
            description:
              'When **true,** the recipient can redirect an envelope to a more appropriate recipient.',
          })
          .exactOptional(),
        allowViewHistory: z
          .string()
          .meta({ description: 'When **true,** recipients can view the history of the envelope.' })
          .exactOptional(),
        anySigner: z
          .string()
          .meta({ description: 'Deprecated. This feature has been replaced by signing groups.' })
          .exactOptional(),
        asynchronous: z
          .string()
          .meta({
            description:
              'When **true,** the envelope is queued for\nprocessing and the value of the `status` property\nis set to `Processing`. Additionally, GET status\ncalls return `Processing` until completed.\n\n\n**Note:** A `transactionId` is required for this\ncall to work correctly. When the envelope is\ncreated, the status is `Processing` and an\n`envelopeId` is not returned in the response. To\nget the `envelopeId`, use a GET envelope query by\nusing the\n[transactionId](/docs/esign-rest-api/reference/envelopes/envelopes/create/) or by checking the\nConnect notification.',
          })
          .exactOptional(),
        attachmentsUri: z
          .string()
          .meta({
            description:
              'Contains a URL for retrieving the attachments that are associated with the envelope.',
          })
          .exactOptional(),
        authoritativeCopy: z
          .string()
          .meta({
            description:
              'When **true,** marks all of the documents in the envelope as authoritative copies.\n\n**Note:** You can override this value for a specific document. For example, you can set the `authoritativeCopy` property to **true** at the envelope level, but turn it off for a single document by setting the `authoritativeCopy` property for the document to **false.**',
          })
          .exactOptional(),
        authoritativeCopyDefault: z
          .string()
          .meta({
            description:
              "The default `authoritativeCopy` setting for documents in this envelope that do not have `authoritativeCopy` set.\nIf this property is not set, each document defaults to the envelope's `authoritativeCopy`.",
          })
          .exactOptional(),
        autoNavigation: z
          .string()
          .meta({ description: 'When **true,** autonavigation is set for the recipient.\n' })
          .exactOptional(),
        brandId: z.string().meta({ description: 'The ID of the brand.' }).exactOptional(),
        brandLock: z
          .string()
          .meta({
            description:
              'When **true,** the `brandId` for the envelope is locked and senders cannot change the brand used for the envelope.',
          })
          .exactOptional(),
        burnDefaultTabData: z.string().meta({ description: '' }).exactOptional(),
        certificateUri: z
          .string()
          .meta({ description: 'The URI for retrieving certificate information.' })
          .exactOptional(),
        completedDateTime: z
          .string()
          .meta({ description: 'Specifies the date and time this item was completed.' })
          .exactOptional(),
        copyRecipientData: z.string().meta({ description: '' }).exactOptional(),
        createdDateTime: z
          .string()
          .meta({ description: 'The UTC DateTime when the item was created.' })
          .exactOptional(),
        customFields: AccountCustomFieldsSchema.exactOptional(),
        customFieldsUri: z
          .string()
          .meta({ description: 'The URI for retrieving custom fields.' })
          .exactOptional(),
        declinedDateTime: z
          .string()
          .meta({
            description:
              'The date and time the recipient declined the document. This property is read-only.',
          })
          .exactOptional(),
        deletedDateTime: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        deliveredDateTime: z
          .string()
          .meta({
            description:
              'The date and time that the envelope was delivered to the recipient. This property is read-only.',
          })
          .exactOptional(),
        disableResponsiveDocument: z
          .string()
          .meta({
            description: 'When **true,** responsive documents are disabled for the envelope.',
          })
          .exactOptional(),
        documentBase64: z
          .string()
          .meta({
            description:
              "The document's bytes. This field can be used to include a base64 version of the document bytes within an envelope definition instead of sending the document using a multi-part HTTP request. The maximum document size is smaller if this field is used due to the overhead of the base64 encoding.",
          })
          .exactOptional(),
        documentsCombinedUri: z
          .string()
          .meta({
            description:
              'The URI for retrieving all of the documents associated with the envelope as a single PDF file.',
          })
          .exactOptional(),
        documentsUri: z
          .string()
          .meta({
            description:
              'The URI for retrieving all of the documents associated with the envelope as separate files.',
          })
          .exactOptional(),
        emailBlurb: z
          .string()
          .meta({
            description:
              'This is the same as the email body. If specified it is included in email body for all envelope recipients.',
          })
          .exactOptional(),
        emailSettings: EmailSettingsSchema.exactOptional(),
        emailSubject: z
          .string()
          .meta({
            description:
              'The subject line of the email message that is sent to all recipients.\n\nFor information about adding merge field information to the email subject, see [Template Email Subject Merge Fields](/docs/esign-rest-api/reference/templates/templates/create/#template-email-subject-merge-fields).\n\n**Note:** The subject line is limited to 100 characters, including any merged fields.It is not truncated. It is an error if the text is longer than 100 characters.\n',
          })
          .exactOptional(),
        enableWetSign: z
          .string()
          .meta({
            description:
              'When **true,** the signer is allowed to print the document and sign it on paper.',
          })
          .exactOptional(),
        enforceSignerVisibility: z
          .string()
          .meta({
            description:
              'When **true,** signers can only view the documents on which they have tabs. Recipients that have an administrative role (Agent, Editor, or Intermediaries) or informational role (Certified Deliveries or Carbon Copies) can always see all of the documents in an envelope, unless they are specifically excluded by using this setting when an envelope is sent. Documents that do not have tabs are always visible to all recipients, unless they are specifically excluded by using this setting when an envelope is sent.\n\n**Note:** To use this functionality, [Document Visibility][docviz] must be enabled for the account by making the account setting `allowDocumentVisibility` **true.**\n\n[docviz]: /docs/esign-rest-api/reference/envelopes/envelopedocumentvisibility/',
          })
          .exactOptional(),
        envelopeAttachments: z
          .array(AttachmentSchema)
          .meta({
            description:
              'An array of attachment objects that provide information about the attachments that are associated with the envelope.',
          })
          .exactOptional(),
        envelopeCustomMetadata: EnvelopeCustomMetadataSchema.exactOptional(),
        envelopeDocuments: z
          .array(EnvelopeDocumentSchema)
          .meta({
            description:
              'An array containing information about the documents that are included in the envelope.',
          })
          .exactOptional(),
        envelopeIdStamping: z
          .string()
          .meta({
            description:
              'When **true,** [Envelope ID Stamping](https://support.docusign.com/en/guides/ndse-user-guide-set-advanced-document-options) is enabled.\nAfter a document or attachment is stamped with an Envelope ID,\nthe ID is seen by all recipients\nand becomes a permanent part of the document\nand cannot be removed.',
          })
          .exactOptional(),
        envelopeLocation: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        envelopeMetadata: EnvelopeMetadataSchema.exactOptional(),
        envelopeUri: z
          .string()
          .meta({ description: 'The URI for retrieving the envelope or envelopes.' })
          .exactOptional(),
        expireAfter: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        expireDateTime: z
          .string()
          .meta({
            description:
              'The date and time that the envelope is set to expire. This value is determined by the `InitialSentDateTime` of the envelope and the `expireAfter` property of the `notification` object. (Note that the `expireAfter` property of the envelope itself is not used.)\n',
          })
          .exactOptional(),
        expireEnabled: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        externalEnvelopeId: z
          .string()
          .meta({ description: 'May contain an external identifier for the envelope.' })
          .exactOptional(),
        folders: z
          .array(FolderSchema)
          .meta({ description: 'A list of folder objects.' })
          .exactOptional(),
        hasComments: z
          .string()
          .meta({
            description: 'When **true,** indicates that users have added comments to the envelope.',
          })
          .exactOptional(),
        hasFormDataChanged: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the data collected through form fields on a document has changed.',
          })
          .exactOptional(),
        hasWavFile: z
          .string()
          .meta({
            description:
              'When **true,** indicates that a .wav file used for voice authentication is included in the envelope. ',
          })
          .exactOptional(),
        holder: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        initialSentDateTime: z
          .string()
          .meta({ description: 'The date and time the envelope was initially sent.' })
          .exactOptional(),
        is21CFRPart11: z
          .string()
          .meta({
            description:
              'When **true,** indicates compliance with United States Food and Drug Administration (FDA) regulations on electronic records and electronic signatures (ERES).',
          })
          .exactOptional(),
        isDynamicEnvelope: z
          .string()
          .meta({
            description: 'When **true,** indicates that the envelope is a dynamic envelope.',
          })
          .exactOptional(),
        isSignatureProviderEnvelope: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the envelope is a signature-provided envelope.',
          })
          .exactOptional(),
        lastModifiedDateTime: z
          .string()
          .meta({ description: 'The date and time that the item was last modified.' })
          .exactOptional(),
        location: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        lockInformation: EnvelopeLocksSchema.exactOptional(),
        messageLock: z
          .string()
          .meta({
            description:
              'When **true,** prevents senders from changing the contents of `emailBlurb` and `emailSubject` properties for the envelope. \n\nAdditionally, this prevents users from making changes to the contents of `emailBlurb` and `emailSubject` properties when correcting envelopes. \n\nHowever, if the `messageLock` node is set to **true** and the `emailSubject` property is empty, senders and correctors are able to add a subject to the envelope.',
          })
          .exactOptional(),
        notification: NotificationSchema.exactOptional(),
        notificationUri: z
          .string()
          .meta({ description: 'The URI for retrieving notifications.' })
          .exactOptional(),
        powerForm: PowerFormSchema.exactOptional(),
        purgeCompletedDate: z
          .string()
          .meta({ description: 'The date that a purge was completed.' })
          .exactOptional(),
        purgeRequestDate: z
          .string()
          .meta({ description: 'The date that a purge was requested.' })
          .exactOptional(),
        purgeState: z
          .string()
          .meta({
            description:
              'Shows the current purge state for the envelope. Valid values:\n\n- `unpurged`: There has been no successful request to purge documents.\n- `documents_queued`: The envelope documents have been added to the purge queue, but have not been purged.\n- `documents_dequeued`: The envelope documents have been taken out of the purge queue.\n- `documents_purged`: The envelope documents have been successfully purged.\n- `documents_and_metadata_queued`: The envelope documents and metadata have been added to the purge queue, but have not yet been purged.\n- `documents_and_metadata_purged`: The envelope documents and metadata have been successfully purged.\n- `documents_and_metadata_and_redact_queued`: The envelope documents and metadata have been added to the purge queue, but have not yet been purged, nor has personal information been redacted.\n- `documents_and_metadata_and_redact_purged`: The envelope documents and metadata have been successfully purged, and personal information has been redacted.\n\n**Related topics**\n\n- [Purging documents (eSingature Concepts)](/docs/esign-rest-api/esign101/concepts/documents/purging/)\n- [Purging documents in an envelope (blog post)](https://www.docusign.com/blog/developers/purging-documents-envelope)\n\n',
          })
          .exactOptional(),
        recipients: EnvelopeRecipientsSchema.exactOptional(),
        recipientsLock: z
          .string()
          .meta({
            description:
              'When **true,** prevents senders from changing, correcting, or deleting the recipient information for the envelope.',
          })
          .exactOptional(),
        recipientsUri: z
          .string()
          .meta({
            description:
              'Contains a URI for an endpoint that you can use to retrieve the recipients.',
          })
          .exactOptional(),
        sender: UserInfoSchema.exactOptional(),
        sentDateTime: z
          .string()
          .meta({
            description: 'The UTC DateTime when the envelope was sent. This property is read-only.',
          })
          .exactOptional(),
        signerCanSignOnMobile: z
          .string()
          .meta({
            description:
              'When **true,** recipients can sign on a mobile device.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        signingLocation: z
          .string()
          .meta({
            description:
              'Specifies the physical location where the signing takes place. It can have two enumeration values; `inPerson` and `online`. The default value is `online`.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Indicates the envelope status. Valid values are:\n\n* `completed`: The recipients have finished working with the envelope: the documents are signed and all required tabs are filled in.\n* `created`: The envelope is created as a draft. It can be modified and sent later.\n* `declined`: The envelope has been declined by the recipients.\n* `delivered`: The envelope has been delivered to the recipients.\n* `sent`: The envelope will be sent to the recipients after the envelope is created.\n* `signed`: The envelope has been signed by the recipients.\n* `voided`: The envelope is no longer valid and recipients cannot access or sign the envelope.\n',
          })
          .exactOptional(),
        statusChangedDateTime: z
          .string()
          .meta({ description: 'The data and time that the status changed.' })
          .exactOptional(),
        statusDateTime: z
          .string()
          .meta({
            description:
              'The DateTime that the envelope changed status (i.e. was created or sent.)',
          })
          .exactOptional(),
        templatesUri: z
          .string()
          .meta({ description: 'The URI for retrieving the templates.' })
          .exactOptional(),
        transactionId: z
          .string()
          .meta({
            description:
              " Used to identify an envelope.\n\n The ID is a sender-generated value and is valid in the DocuSign system for 7 days.\n It is recommended that a transaction ID is used for offline\n signing to ensure that an envelope is not sent multiple times.\n The `transactionId` property can be used determine an envelope's\n status (i.e. was it created or not) in cases where the internet c\n onnection was lost before the envelope status was returned.",
          })
          .exactOptional(),
        useDisclosure: z
          .string()
          .meta({
            description:
              "When **true,** the disclosure is shown to recipients in accordance with the account's Electronic Record and Signature Disclosure frequency setting. When **false,** the Electronic Record and Signature Disclosure is not shown to any envelope recipients. \n\nIf the `useDisclosure` property is not set, then the account's normal disclosure setting is used and the value of the `useDisclosure` property is not returned in responses when getting envelope information.",
          })
          .exactOptional(),
        voidedDateTime: z
          .string()
          .meta({ description: 'The date and time the envelope or template was voided.' })
          .exactOptional(),
        voidedReason: z
          .string()
          .meta({
            description:
              'The reason the envelope or template was voided.\n\n**Note:** The string is truncated to the first 200 characters.\n',
          })
          .exactOptional(),
        workflow: WorkflowSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdAttachments: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdAttachments: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        attachments: z
          .array(AttachmentSchema)
          .meta({ description: 'An object that contains information about the attachment.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdAttachments: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        attachments: z
          .array(AttachmentSchema)
          .meta({ description: 'An object that contains information about the attachment.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdAttachmentsAttachmentId: t.procedure
    .input(z.object({ accountId: z.string(), attachmentId: z.string(), envelopeId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdAttachmentsAttachmentId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        attachmentId: z.string(),
        envelopeId: z.string(),
        accessControl: z
          .string()
          .meta({ description: 'Valid values are `sender` and `senderAndAllRecipients`.' })
          .exactOptional(),
        attachmentType: z
          .string()
          .meta({ description: 'Specifies the type of the attachment for the recipient.' })
          .exactOptional(),
        data: z
          .string()
          .meta({
            description:
              'A Base64-encoded representation of the attachment that is used to upload and download the file. File attachments may be up to 50 MB in size.',
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description:
              'A label for the attachment. Potential values include: \n\n- `guidedForm`: [Guided forms](https://www.docusign.com/products/guided-forms) provide a step-by-step, mobile-ready experience to help signers easily complete long or complex forms.\n- `eventNotifications`: A list of envelope-level event statuses that trigger Connect to send updates to the endpoint specified in the `url` property. \n',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the attachment.' }).exactOptional(),
        remoteUrl: z
          .string()
          .meta({
            description:
              'The URL of a previously staged chunked upload. Using a chunked upload enables you to stage a large, chunkable temp file. You then use the `remoteUrl` property to reference the chunked upload as the content in attachment and document-related requests. The `remoteUrl` property cannot be used for downloads.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdAuditEvents: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdCommentsTranscript: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        encoding: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdCustomFields: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdCustomFields: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        listCustomFields: z
          .array(ListCustomFieldSchema)
          .meta({ description: 'An array of list custom fields.' })
          .exactOptional(),
        textCustomFields: z
          .array(TextCustomFieldSchema)
          .meta({ description: 'An array of text custom fields.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdCustomFields: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        listCustomFields: z
          .array(ListCustomFieldSchema)
          .meta({ description: 'An array of list custom fields.' })
          .exactOptional(),
        textCustomFields: z
          .array(TextCustomFieldSchema)
          .meta({ description: 'An array of text custom fields.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdCustomFields: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        listCustomFields: z
          .array(ListCustomFieldSchema)
          .meta({ description: 'An array of list custom fields.' })
          .exactOptional(),
        textCustomFields: z
          .array(TextCustomFieldSchema)
          .meta({ description: 'An array of text custom fields.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocuments: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        documents_by_userid: z.string().exactOptional(),
        include_docgen_formfields: z.string().exactOptional(),
        include_metadata: z.string().exactOptional(),
        include_tabs: z.string().exactOptional(),
        recipient_id: z.string().exactOptional(),
        shared_user_id: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdDocuments: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        accessControlListBase64: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        accessibility: z
          .string()
          .meta({
            description:
              'Sets the document reading zones for screen reader applications.  This element can only be used if Document Accessibility is enabled for the account.\n\n**Note:** This information is currently generated from the DocuSign web console by setting the reading zones when creating a template, exporting the reading zone string information, and adding it here.',
          })
          .exactOptional(),
        allowComments: z
          .string()
          .meta({ description: 'When **true,** comments are allowed on the envelope.' })
          .exactOptional(),
        allowMarkup: z
          .string()
          .meta({
            description:
              'When **true,** the Document Markup feature is enabled.\n\n**Note:**  To use this feature, Document Markup must be enabled at both the account and envelope levels. Only Admin users can change this setting at the account level.\n',
          })
          .exactOptional(),
        allowReassign: z
          .string()
          .meta({
            description:
              'When **true,** the recipient can redirect an envelope to a more appropriate recipient.',
          })
          .exactOptional(),
        allowRecipientRecursion: z
          .string()
          .meta({
            description:
              'When **true,** this enables the Recursive Recipients feature and allows a recipient to appear more than once in the routing order.',
          })
          .exactOptional(),
        allowViewHistory: z
          .string()
          .meta({ description: 'When **true,** users can view the history of the envelope.' })
          .exactOptional(),
        anySigner: z
          .string()
          .meta({ description: 'Deprecated. This feature has been replaced by signing groups.' })
          .exactOptional(),
        asynchronous: z
          .string()
          .meta({
            description:
              'When **true,** the envelope is queued for\nprocessing and the value of the `status` property\nis set to `Processing`. Additionally, GET status\ncalls return `Processing` until completed.\n\n\n**Note:** A `transactionId` is required for this\ncall to work correctly. When the envelope is\ncreated, the status is `Processing` and an\n`envelopeId` is not returned in the response. To\nget the `envelopeId`, use a GET envelope query by\nusing the\n[transactionId](/docs/esign-rest-api/reference/envelopes/envelopes/create/) or by checking the\nConnect notification.',
          })
          .exactOptional(),
        attachments: z
          .array(AttachmentSchema)
          .meta({
            description:
              'An array of attachment objects containing details about any envelope attachments.',
          })
          .exactOptional(),
        attachmentsUri: z
          .string()
          .meta({ description: 'The URI for retrieving the envelope attachments.' })
          .exactOptional(),
        authoritativeCopy: z
          .string()
          .meta({
            description:
              'When **true,** marks all of the documents in the envelope as authoritative copies.\n\n**Note:** You can override this value for a specific document. For example, you can set the `authoritativeCopy` property to **true** at the envelope level, but turn it off for a single document by setting the `authoritativeCopy` property for the document to **false.**',
          })
          .exactOptional(),
        authoritativeCopyDefault: z
          .string()
          .meta({
            description:
              "The default `authoritativeCopy` setting for documents in this envelope that do not have `authoritativeCopy` set.\nIf this property is not set, each document defaults to the envelope's `authoritativeCopy`.",
          })
          .exactOptional(),
        autoNavigation: z
          .string()
          .meta({ description: 'When **true,** autonavigation is set for the recipient.\n' })
          .exactOptional(),
        brandId: z
          .string()
          .meta({
            description:
              'The ID of the brand, or text and formatting, to use for the envelope. To use brands, account branding must be enabled for the account.\n\n**Note:** When creating an envelope using a branded template, include this value to ensure that the brand is applied.',
          })
          .exactOptional(),
        brandLock: z
          .string()
          .meta({
            description:
              'When **true,** the `brandId` for the envelope is locked and senders cannot change the brand used for the envelope.',
          })
          .exactOptional(),
        burnDefaultTabData: z.string().meta({ description: '' }).exactOptional(),
        certificateUri: z
          .string()
          .meta({ description: 'The URI for retrieving certificate information.' })
          .exactOptional(),
        completedDateTime: z
          .string()
          .meta({ description: 'The date and time that the envelope was completed.' })
          .exactOptional(),
        compositeTemplates: z
          .array(CompositeTemplateSchema)
          .meta({
            description:
              'A complex type that can be added to create envelopes from a combination of DocuSign templates and PDF forms. The basic envelope remains the same, while the Composite Template adds new document and template overlays into the envelope. There can be any number of Composite Template structures in the envelope.',
          })
          .exactOptional(),
        copyRecipientData: z
          .string()
          .meta({
            description:
              'This value is only applicable when copying an existing envelope. Provide the ID of the envelope to clone in `envelopeId`.\n\nWhen **true,** the recipient field values of the existing envelope are included. Only values from data entry fields, like checkboxes and radio buttons, will be copied. Fields that require an action, like signatures and initials, will not be included.',
          })
          .exactOptional(),
        createdDateTime: z
          .string()
          .meta({ description: 'The date and time that the envelope was created.' })
          .exactOptional(),
        customFields: AccountCustomFieldsSchema.exactOptional(),
        customFieldsUri: z
          .string()
          .meta({ description: 'The URI for retrieving custom fields.' })
          .exactOptional(),
        declinedDateTime: z
          .string()
          .meta({ description: 'The date and time that the recipient declined the envelope.' })
          .exactOptional(),
        deletedDateTime: z
          .string()
          .meta({ description: 'The date and time that the envelope was deleted.' })
          .exactOptional(),
        deliveredDateTime: z
          .string()
          .meta({
            description:
              'The date and time that the envelope was delivered to the recipient. This property is read-only.',
          })
          .exactOptional(),
        disableResponsiveDocument: z
          .string()
          .meta({
            description:
              'When **true,** the responsive document feature is turned off for the envelope.',
          })
          .exactOptional(),
        documentBase64: z
          .string()
          .meta({
            description:
              "The document's bytes. This field can be used to include a base64 version of the document bytes within an envelope definition instead of sending the document using a multi-part HTTP request. The maximum document size is smaller if this field is used due to the overhead of the base64 encoding.",
          })
          .exactOptional(),
        documents: z
          .array(DocumentSchema)
          .meta({
            description:
              'A complex element that contains details about the documents associated with the envelope.',
          })
          .exactOptional(),
        documentsCombinedUri: z
          .string()
          .meta({
            description:
              'The URI for retrieving all of the documents associated with the envelope as a single PDF file.',
          })
          .exactOptional(),
        documentsUri: z
          .string()
          .meta({
            description:
              'The URI for retrieving all of the documents associated with the envelope as separate files.',
          })
          .exactOptional(),
        emailBlurb: z
          .string()
          .meta({
            description:
              'This optional element holds the body of the email message that is sent to all envelope recipients. \n\nMaximum Length: 10000 characters.',
          })
          .exactOptional(),
        emailSettings: EmailSettingsSchema.exactOptional(),
        emailSubject: z
          .string()
          .meta({
            description:
              'The subject line of the email message that is sent to all recipients.\n\nFor information about adding merge field information to the email subject, see [Template Email Subject Merge Fields](/docs/esign-rest-api/reference/templates/templates/create/#template-email-subject-merge-fields).\n\n**Note:** The subject line is limited to 100 characters, including any merged fields.It is not truncated. It is an error if the text is longer than 100 characters.\n',
          })
          .exactOptional(),
        enableWetSign: z
          .string()
          .meta({
            description:
              'When **true,** the signer is allowed to print the document and sign it on paper.',
          })
          .exactOptional(),
        enforceSignerVisibility: z
          .string()
          .meta({
            description:
              'When **true,** signers can only view the documents on which they have tabs. Recipients that have an administrative role (Agent, Editor, or Intermediaries) or informational role (Certified Deliveries or Carbon Copies) can always see all of the documents in an envelope, unless they are specifically excluded by using this setting when an envelope is sent. Documents that do not have tabs are always visible to all recipients, unless they are specifically excluded by using this setting when an envelope is sent.\n\n**Note:** To use this functionality, [Document Visibility][docviz] must be enabled for the account by making the account setting `allowDocumentVisibility` **true.**\n\n[docviz]: /docs/esign-rest-api/reference/envelopes/envelopedocumentvisibility/',
          })
          .exactOptional(),
        envelopeAttachments: z
          .array(AttachmentSchema)
          .meta({
            description:
              'An array of attachment objects that provide information about the attachments that are associated with the envelope.',
          })
          .exactOptional(),
        envelopeCustomMetadata: EnvelopeCustomMetadataSchema.exactOptional(),
        envelopeDocuments: z
          .array(EnvelopeDocumentSchema)
          .meta({
            description:
              'An array containing information about the documents that are included in the envelope.',
          })
          .exactOptional(),
        envelopeIdStamping: z
          .string()
          .meta({
            description:
              'When **true,** [Envelope ID Stamping](https://support.docusign.com/en/guides/ndse-user-guide-set-advanced-document-options) is enabled.\nAfter a document or attachment is stamped with an Envelope ID,\nthe ID is seen by all recipients\nand becomes a permanent part of the document\nand cannot be removed.',
          })
          .exactOptional(),
        envelopeLocation: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        envelopeMetadata: EnvelopeMetadataSchema.exactOptional(),
        envelopeUri: z
          .string()
          .meta({ description: 'The URI for retrieving the envelope or envelopes.' })
          .exactOptional(),
        eventNotification: EventNotificationSchema.exactOptional(),
        expireAfter: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        expireDateTime: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        expireEnabled: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        externalEnvelopeId: z
          .string()
          .meta({ description: 'May contain an external identifier for the envelope.' })
          .exactOptional(),
        folders: z
          .array(FolderSchema)
          .meta({ description: 'An array of folders that the envelope belongs to.' })
          .exactOptional(),
        hasComments: z
          .string()
          .meta({
            description: 'When **true,** indicates that users have added comments to the envelope.',
          })
          .exactOptional(),
        hasFormDataChanged: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the form data associated with the envelope has changed since it was sent. When **false,** this property does not appear in the response.',
          })
          .exactOptional(),
        hasWavFile: z
          .string()
          .meta({
            description:
              'When **true,** indicates that a wave file (voice recording) is part of the envelope.',
          })
          .exactOptional(),
        holder: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        initialSentDateTime: z
          .string()
          .meta({ description: 'The date and time that the envelope was first sent.' })
          .exactOptional(),
        is21CFRPart11: z
          .string()
          .meta({
            description:
              'When **true,** indicates compliance with United States Food and Drug Administration (FDA) regulations on electronic records and electronic signatures (ERES).',
          })
          .exactOptional(),
        isDynamicEnvelope: z
          .string()
          .meta({
            description: 'When **true,** indicates that the envelope is a dynamic envelope.',
          })
          .exactOptional(),
        isSignatureProviderEnvelope: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the envelope is a signature-provided envelope.',
          })
          .exactOptional(),
        lastModifiedDateTime: z
          .string()
          .meta({ description: 'The date and time that the item was last modified.' })
          .exactOptional(),
        location: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        lockInformation: EnvelopeLocksSchema.exactOptional(),
        messageLock: z
          .string()
          .meta({
            description:
              'When **true,** prevents senders from changing the contents of `emailBlurb` and `emailSubject` properties for the envelope. \n\nAdditionally, this prevents users from making changes to the contents of `emailBlurb` and `emailSubject` properties when correcting envelopes. \n\nHowever, if the `messageLock` node is set to **true** and the `emailSubject` property is empty, senders and correctors are able to add a subject to the envelope.',
          })
          .exactOptional(),
        notification: NotificationSchema.exactOptional(),
        notificationUri: z
          .string()
          .meta({ description: 'The URI for retrieving notifications.' })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: "The user's encrypted password hash." })
          .exactOptional(),
        powerForm: PowerFormSchema.exactOptional(),
        purgeCompletedDate: z
          .string()
          .meta({ description: 'The date that a purge was completed.' })
          .exactOptional(),
        purgeRequestDate: z
          .string()
          .meta({ description: 'The date that a purge was requested.' })
          .exactOptional(),
        purgeState: z
          .string()
          .meta({
            description:
              'Initiates a purge request. Valid values are:\n\n- `documents_queued`: Places envelope documents in the purge queue.\n- `documents_and_metadata_queued`: Places envelope documents\n   and metadata in the purge queue.\n- `documents_and_metadata_and_redact_queued`: Places envelope documents\n   and metadata in the purge queue and redacts personal information.\n\n**Related topics**\n\n- [Purging documents (eSingature Concepts)](/docs/esign-rest-api/esign101/concepts/documents/purging/)\n- [Purging documents in an envelope (blog post)](https://www.docusign.com/blog/developers/purging-documents-envelope)\n',
          })
          .exactOptional(),
        recipientViewRequest: RecipientViewRequestSchema.exactOptional(),
        recipients: EnvelopeRecipientsSchema.exactOptional(),
        recipientsLock: z
          .string()
          .meta({
            description:
              'When **true,** prevents senders from changing, correcting, or deleting the recipient information for the envelope.',
          })
          .exactOptional(),
        recipientsUri: z
          .string()
          .meta({
            description:
              'Contains a URI for an endpoint that you can use to retrieve the recipients.',
          })
          .exactOptional(),
        sender: UserInfoSchema.exactOptional(),
        sentDateTime: z
          .string()
          .meta({
            description: 'The UTC DateTime when the envelope was sent. This property is read-only.',
          })
          .exactOptional(),
        signerCanSignOnMobile: z
          .string()
          .meta({
            description:
              'When **true,** recipients can sign on a mobile device.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        signingLocation: z
          .string()
          .meta({
            description:
              'Specifies the physical location where the signing takes place. It can have two enumeration values; `inPerson` and `online`. The default value is `online`.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Indicates the envelope status. Valid values when creating an envelope are: \n\n* `created`: The envelope is created as a draft. It can be modified and sent later.\n* `sent`: The envelope will be sent to the recipients after the envelope is created.\n\nYou can query these additional statuses once the recipients have interacted with the envelope.\n\n* `completed`: The recipients have finished working with the envelope: the documents are signed and all required tabs are filled in.\n* `declined`: The envelope has been declined by the recipients.\n* `delivered`: The envelope has been delivered to the recipients.\n* `signed`: The envelope has been signed by the recipients.\n* `voided`: The envelope is no longer valid and recipients cannot access or sign the envelope.\n',
          })
          .exactOptional(),
        statusChangedDateTime: z
          .string()
          .meta({ description: 'The data and time that the status changed.' })
          .exactOptional(),
        statusDateTime: z
          .string()
          .meta({
            description:
              'The DateTime that the envelope changed status (i.e. was created or sent.)',
          })
          .exactOptional(),
        templateId: z
          .string()
          .meta({
            description:
              'The ID of the template. If a value is not provided, DocuSign generates a value. ',
          })
          .exactOptional(),
        templateRoles: z
          .array(TemplateRoleSchema)
          .meta({
            description:
              "This object specifies the template recipients. Each `roleName` in the template must have a recipient assigned to it. This object is comprised of the following elements:\n\n* `email`: The recipient's email address.\n* `name`: The recipient's name.\n* `roleName`: The template roleName associated with the recipient.\n* `clientUserId`: An optional property that specifies whether the recipient is embedded or remote. If the `clientUserId` is not null, then the recipient is embedded. Note that if a `clientUserId` is used and the account settings `signerMustHaveAccount` or `signerMustLoginToSign` are **true,** an error is generated on sending.\n* `defaultRecipient`: Optional, When **true,** this recipient is the default recipient and any tabs generated by the `transformPdfFields` option are mapped to this recipient.\n* `routingOrder`: This specifies the routing order of the recipient in the envelope.\n* `accessCode`: This optional element specifies the access code a recipient has to enter to validate the identity. Maximum Length: 50 characters.\n* `inPersonSignerName`: Optional. If the template role is an in-person signer, this is the full legal name of the signer. Maximum Length: 100 characters.\n* `emailNotification`: This is an optional complex element that has a role-specific `emailSubject`, `emailBody`, and `language`. It follows the same format as the `emailNotification` property for recipients.\n* `tabs`: This property enables the tab values to be specified for matching to tabs in the template.\n",
          })
          .exactOptional(),
        templatesUri: z
          .string()
          .meta({
            description: 'The URI for retrieving any templates associated with the envelope.',
          })
          .exactOptional(),
        transactionId: z
          .string()
          .meta({
            description:
              " Used to identify an envelope. The ID is a sender-generated value and is valid in the DocuSign system for 7 days. DocuSign recommends that you use a transaction ID for offline signing to ensure that an envelope is not sent multiple times. You can use the `transactionId` property to determine an envelope's status (i.e. was it created or not) in cases where the Internet connection was lost before the envelope status was returned.",
          })
          .exactOptional(),
        useDisclosure: z
          .string()
          .meta({
            description:
              "When **true,** the disclosure is shown to recipients in accordance with the account's Electronic Record and Signature Disclosure frequency setting. When **false,** the Electronic Record and Signature Disclosure is not shown to any envelope recipients. \n\nIf the `useDisclosure` property is not set, then the account's normal disclosure setting is used and the value of the `useDisclosure` property is not returned in responses when getting envelope information.",
          })
          .exactOptional(),
        voidedDateTime: z
          .string()
          .meta({ description: 'The date and time the envelope or template was voided.' })
          .exactOptional(),
        voidedReason: z
          .string()
          .meta({
            description:
              'The reason the envelope or template was voided.\n\n**Note:** The string is truncated to the first 200 characters.\n',
          })
          .exactOptional(),
        workflow: WorkflowSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdDocuments: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        accessControlListBase64: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        accessibility: z
          .string()
          .meta({
            description:
              'Sets the document reading zones for screen reader applications.  This element can only be used if Document Accessibility is enabled for the account.\n\n**Note:** This information is currently generated from the DocuSign web console by setting the reading zones when creating a template, exporting the reading zone string information, and adding it here.',
          })
          .exactOptional(),
        allowComments: z
          .string()
          .meta({ description: 'When **true,** comments are allowed on the envelope.' })
          .exactOptional(),
        allowMarkup: z
          .string()
          .meta({
            description:
              'When **true,** the Document Markup feature is enabled.\n\n**Note:**  To use this feature, Document Markup must be enabled at both the account and envelope levels. Only Admin users can change this setting at the account level.\n',
          })
          .exactOptional(),
        allowReassign: z
          .string()
          .meta({
            description:
              'When **true,** the recipient can redirect an envelope to a more appropriate recipient.',
          })
          .exactOptional(),
        allowRecipientRecursion: z
          .string()
          .meta({
            description:
              'When **true,** this enables the Recursive Recipients feature and allows a recipient to appear more than once in the routing order.',
          })
          .exactOptional(),
        allowViewHistory: z
          .string()
          .meta({ description: 'When **true,** users can view the history of the envelope.' })
          .exactOptional(),
        anySigner: z
          .string()
          .meta({ description: 'Deprecated. This feature has been replaced by signing groups.' })
          .exactOptional(),
        asynchronous: z
          .string()
          .meta({
            description:
              'When **true,** the envelope is queued for\nprocessing and the value of the `status` property\nis set to `Processing`. Additionally, GET status\ncalls return `Processing` until completed.\n\n\n**Note:** A `transactionId` is required for this\ncall to work correctly. When the envelope is\ncreated, the status is `Processing` and an\n`envelopeId` is not returned in the response. To\nget the `envelopeId`, use a GET envelope query by\nusing the\n[transactionId](/docs/esign-rest-api/reference/envelopes/envelopes/create/) or by checking the\nConnect notification.',
          })
          .exactOptional(),
        attachments: z
          .array(AttachmentSchema)
          .meta({
            description:
              'An array of attachment objects containing details about any envelope attachments.',
          })
          .exactOptional(),
        attachmentsUri: z
          .string()
          .meta({ description: 'The URI for retrieving the envelope attachments.' })
          .exactOptional(),
        authoritativeCopy: z
          .string()
          .meta({
            description:
              'When **true,** marks all of the documents in the envelope as authoritative copies.\n\n**Note:** You can override this value for a specific document. For example, you can set the `authoritativeCopy` property to **true** at the envelope level, but turn it off for a single document by setting the `authoritativeCopy` property for the document to **false.**',
          })
          .exactOptional(),
        authoritativeCopyDefault: z
          .string()
          .meta({
            description:
              "The default `authoritativeCopy` setting for documents in this envelope that do not have `authoritativeCopy` set.\nIf this property is not set, each document defaults to the envelope's `authoritativeCopy`.",
          })
          .exactOptional(),
        autoNavigation: z
          .string()
          .meta({ description: 'When **true,** autonavigation is set for the recipient.\n' })
          .exactOptional(),
        brandId: z
          .string()
          .meta({
            description:
              'The ID of the brand, or text and formatting, to use for the envelope. To use brands, account branding must be enabled for the account.\n\n**Note:** When creating an envelope using a branded template, include this value to ensure that the brand is applied.',
          })
          .exactOptional(),
        brandLock: z
          .string()
          .meta({
            description:
              'When **true,** the `brandId` for the envelope is locked and senders cannot change the brand used for the envelope.',
          })
          .exactOptional(),
        burnDefaultTabData: z.string().meta({ description: '' }).exactOptional(),
        certificateUri: z
          .string()
          .meta({ description: 'The URI for retrieving certificate information.' })
          .exactOptional(),
        completedDateTime: z
          .string()
          .meta({ description: 'The date and time that the envelope was completed.' })
          .exactOptional(),
        compositeTemplates: z
          .array(CompositeTemplateSchema)
          .meta({
            description:
              'A complex type that can be added to create envelopes from a combination of DocuSign templates and PDF forms. The basic envelope remains the same, while the Composite Template adds new document and template overlays into the envelope. There can be any number of Composite Template structures in the envelope.',
          })
          .exactOptional(),
        copyRecipientData: z
          .string()
          .meta({
            description:
              'This value is only applicable when copying an existing envelope. Provide the ID of the envelope to clone in `envelopeId`.\n\nWhen **true,** the recipient field values of the existing envelope are included. Only values from data entry fields, like checkboxes and radio buttons, will be copied. Fields that require an action, like signatures and initials, will not be included.',
          })
          .exactOptional(),
        createdDateTime: z
          .string()
          .meta({ description: 'The date and time that the envelope was created.' })
          .exactOptional(),
        customFields: AccountCustomFieldsSchema.exactOptional(),
        customFieldsUri: z
          .string()
          .meta({ description: 'The URI for retrieving custom fields.' })
          .exactOptional(),
        declinedDateTime: z
          .string()
          .meta({ description: 'The date and time that the recipient declined the envelope.' })
          .exactOptional(),
        deletedDateTime: z
          .string()
          .meta({ description: 'The date and time that the envelope was deleted.' })
          .exactOptional(),
        deliveredDateTime: z
          .string()
          .meta({
            description:
              'The date and time that the envelope was delivered to the recipient. This property is read-only.',
          })
          .exactOptional(),
        disableResponsiveDocument: z
          .string()
          .meta({
            description:
              'When **true,** the responsive document feature is turned off for the envelope.',
          })
          .exactOptional(),
        documentBase64: z
          .string()
          .meta({
            description:
              "The document's bytes. This field can be used to include a base64 version of the document bytes within an envelope definition instead of sending the document using a multi-part HTTP request. The maximum document size is smaller if this field is used due to the overhead of the base64 encoding.",
          })
          .exactOptional(),
        documents: z
          .array(DocumentSchema)
          .meta({
            description:
              'A complex element that contains details about the documents associated with the envelope.',
          })
          .exactOptional(),
        documentsCombinedUri: z
          .string()
          .meta({
            description:
              'The URI for retrieving all of the documents associated with the envelope as a single PDF file.',
          })
          .exactOptional(),
        documentsUri: z
          .string()
          .meta({
            description:
              'The URI for retrieving all of the documents associated with the envelope as separate files.',
          })
          .exactOptional(),
        emailBlurb: z
          .string()
          .meta({
            description:
              'This optional element holds the body of the email message that is sent to all envelope recipients. \n\nMaximum Length: 10000 characters.',
          })
          .exactOptional(),
        emailSettings: EmailSettingsSchema.exactOptional(),
        emailSubject: z
          .string()
          .meta({
            description:
              'The subject line of the email message that is sent to all recipients.\n\nFor information about adding merge field information to the email subject, see [Template Email Subject Merge Fields](/docs/esign-rest-api/reference/templates/templates/create/#template-email-subject-merge-fields).\n\n**Note:** The subject line is limited to 100 characters, including any merged fields.It is not truncated. It is an error if the text is longer than 100 characters.\n',
          })
          .exactOptional(),
        enableWetSign: z
          .string()
          .meta({
            description:
              'When **true,** the signer is allowed to print the document and sign it on paper.',
          })
          .exactOptional(),
        enforceSignerVisibility: z
          .string()
          .meta({
            description:
              'When **true,** signers can only view the documents on which they have tabs. Recipients that have an administrative role (Agent, Editor, or Intermediaries) or informational role (Certified Deliveries or Carbon Copies) can always see all of the documents in an envelope, unless they are specifically excluded by using this setting when an envelope is sent. Documents that do not have tabs are always visible to all recipients, unless they are specifically excluded by using this setting when an envelope is sent.\n\n**Note:** To use this functionality, [Document Visibility][docviz] must be enabled for the account by making the account setting `allowDocumentVisibility` **true.**\n\n[docviz]: /docs/esign-rest-api/reference/envelopes/envelopedocumentvisibility/',
          })
          .exactOptional(),
        envelopeAttachments: z
          .array(AttachmentSchema)
          .meta({
            description:
              'An array of attachment objects that provide information about the attachments that are associated with the envelope.',
          })
          .exactOptional(),
        envelopeCustomMetadata: EnvelopeCustomMetadataSchema.exactOptional(),
        envelopeDocuments: z
          .array(EnvelopeDocumentSchema)
          .meta({
            description:
              'An array containing information about the documents that are included in the envelope.',
          })
          .exactOptional(),
        envelopeIdStamping: z
          .string()
          .meta({
            description:
              'When **true,** [Envelope ID Stamping](https://support.docusign.com/en/guides/ndse-user-guide-set-advanced-document-options) is enabled.\nAfter a document or attachment is stamped with an Envelope ID,\nthe ID is seen by all recipients\nand becomes a permanent part of the document\nand cannot be removed.',
          })
          .exactOptional(),
        envelopeLocation: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        envelopeMetadata: EnvelopeMetadataSchema.exactOptional(),
        envelopeUri: z
          .string()
          .meta({ description: 'The URI for retrieving the envelope or envelopes.' })
          .exactOptional(),
        eventNotification: EventNotificationSchema.exactOptional(),
        expireAfter: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        expireDateTime: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        expireEnabled: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        externalEnvelopeId: z
          .string()
          .meta({ description: 'May contain an external identifier for the envelope.' })
          .exactOptional(),
        folders: z
          .array(FolderSchema)
          .meta({ description: 'An array of folders that the envelope belongs to.' })
          .exactOptional(),
        hasComments: z
          .string()
          .meta({
            description: 'When **true,** indicates that users have added comments to the envelope.',
          })
          .exactOptional(),
        hasFormDataChanged: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the form data associated with the envelope has changed since it was sent. When **false,** this property does not appear in the response.',
          })
          .exactOptional(),
        hasWavFile: z
          .string()
          .meta({
            description:
              'When **true,** indicates that a wave file (voice recording) is part of the envelope.',
          })
          .exactOptional(),
        holder: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        initialSentDateTime: z
          .string()
          .meta({ description: 'The date and time that the envelope was first sent.' })
          .exactOptional(),
        is21CFRPart11: z
          .string()
          .meta({
            description:
              'When **true,** indicates compliance with United States Food and Drug Administration (FDA) regulations on electronic records and electronic signatures (ERES).',
          })
          .exactOptional(),
        isDynamicEnvelope: z
          .string()
          .meta({
            description: 'When **true,** indicates that the envelope is a dynamic envelope.',
          })
          .exactOptional(),
        isSignatureProviderEnvelope: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the envelope is a signature-provided envelope.',
          })
          .exactOptional(),
        lastModifiedDateTime: z
          .string()
          .meta({ description: 'The date and time that the item was last modified.' })
          .exactOptional(),
        location: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        lockInformation: EnvelopeLocksSchema.exactOptional(),
        messageLock: z
          .string()
          .meta({
            description:
              'When **true,** prevents senders from changing the contents of `emailBlurb` and `emailSubject` properties for the envelope. \n\nAdditionally, this prevents users from making changes to the contents of `emailBlurb` and `emailSubject` properties when correcting envelopes. \n\nHowever, if the `messageLock` node is set to **true** and the `emailSubject` property is empty, senders and correctors are able to add a subject to the envelope.',
          })
          .exactOptional(),
        notification: NotificationSchema.exactOptional(),
        notificationUri: z
          .string()
          .meta({ description: 'The URI for retrieving notifications.' })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: "The user's encrypted password hash." })
          .exactOptional(),
        powerForm: PowerFormSchema.exactOptional(),
        purgeCompletedDate: z
          .string()
          .meta({ description: 'The date that a purge was completed.' })
          .exactOptional(),
        purgeRequestDate: z
          .string()
          .meta({ description: 'The date that a purge was requested.' })
          .exactOptional(),
        purgeState: z
          .string()
          .meta({
            description:
              'Initiates a purge request. Valid values are:\n\n- `documents_queued`: Places envelope documents in the purge queue.\n- `documents_and_metadata_queued`: Places envelope documents\n   and metadata in the purge queue.\n- `documents_and_metadata_and_redact_queued`: Places envelope documents\n   and metadata in the purge queue and redacts personal information.\n\n**Related topics**\n\n- [Purging documents (eSingature Concepts)](/docs/esign-rest-api/esign101/concepts/documents/purging/)\n- [Purging documents in an envelope (blog post)](https://www.docusign.com/blog/developers/purging-documents-envelope)\n',
          })
          .exactOptional(),
        recipientViewRequest: RecipientViewRequestSchema.exactOptional(),
        recipients: EnvelopeRecipientsSchema.exactOptional(),
        recipientsLock: z
          .string()
          .meta({
            description:
              'When **true,** prevents senders from changing, correcting, or deleting the recipient information for the envelope.',
          })
          .exactOptional(),
        recipientsUri: z
          .string()
          .meta({
            description:
              'Contains a URI for an endpoint that you can use to retrieve the recipients.',
          })
          .exactOptional(),
        sender: UserInfoSchema.exactOptional(),
        sentDateTime: z
          .string()
          .meta({
            description: 'The UTC DateTime when the envelope was sent. This property is read-only.',
          })
          .exactOptional(),
        signerCanSignOnMobile: z
          .string()
          .meta({
            description:
              'When **true,** recipients can sign on a mobile device.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        signingLocation: z
          .string()
          .meta({
            description:
              'Specifies the physical location where the signing takes place. It can have two enumeration values; `inPerson` and `online`. The default value is `online`.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Indicates the envelope status. Valid values when creating an envelope are: \n\n* `created`: The envelope is created as a draft. It can be modified and sent later.\n* `sent`: The envelope will be sent to the recipients after the envelope is created.\n\nYou can query these additional statuses once the recipients have interacted with the envelope.\n\n* `completed`: The recipients have finished working with the envelope: the documents are signed and all required tabs are filled in.\n* `declined`: The envelope has been declined by the recipients.\n* `delivered`: The envelope has been delivered to the recipients.\n* `signed`: The envelope has been signed by the recipients.\n* `voided`: The envelope is no longer valid and recipients cannot access or sign the envelope.\n',
          })
          .exactOptional(),
        statusChangedDateTime: z
          .string()
          .meta({ description: 'The data and time that the status changed.' })
          .exactOptional(),
        statusDateTime: z
          .string()
          .meta({
            description:
              'The DateTime that the envelope changed status (i.e. was created or sent.)',
          })
          .exactOptional(),
        templateId: z
          .string()
          .meta({
            description:
              'The ID of the template. If a value is not provided, DocuSign generates a value. ',
          })
          .exactOptional(),
        templateRoles: z
          .array(TemplateRoleSchema)
          .meta({
            description:
              "This object specifies the template recipients. Each `roleName` in the template must have a recipient assigned to it. This object is comprised of the following elements:\n\n* `email`: The recipient's email address.\n* `name`: The recipient's name.\n* `roleName`: The template roleName associated with the recipient.\n* `clientUserId`: An optional property that specifies whether the recipient is embedded or remote. If the `clientUserId` is not null, then the recipient is embedded. Note that if a `clientUserId` is used and the account settings `signerMustHaveAccount` or `signerMustLoginToSign` are **true,** an error is generated on sending.\n* `defaultRecipient`: Optional, When **true,** this recipient is the default recipient and any tabs generated by the `transformPdfFields` option are mapped to this recipient.\n* `routingOrder`: This specifies the routing order of the recipient in the envelope.\n* `accessCode`: This optional element specifies the access code a recipient has to enter to validate the identity. Maximum Length: 50 characters.\n* `inPersonSignerName`: Optional. If the template role is an in-person signer, this is the full legal name of the signer. Maximum Length: 100 characters.\n* `emailNotification`: This is an optional complex element that has a role-specific `emailSubject`, `emailBody`, and `language`. It follows the same format as the `emailNotification` property for recipients.\n* `tabs`: This property enables the tab values to be specified for matching to tabs in the template.\n",
          })
          .exactOptional(),
        templatesUri: z
          .string()
          .meta({
            description: 'The URI for retrieving any templates associated with the envelope.',
          })
          .exactOptional(),
        transactionId: z
          .string()
          .meta({
            description:
              " Used to identify an envelope. The ID is a sender-generated value and is valid in the DocuSign system for 7 days. DocuSign recommends that you use a transaction ID for offline signing to ensure that an envelope is not sent multiple times. You can use the `transactionId` property to determine an envelope's status (i.e. was it created or not) in cases where the Internet connection was lost before the envelope status was returned.",
          })
          .exactOptional(),
        useDisclosure: z
          .string()
          .meta({
            description:
              "When **true,** the disclosure is shown to recipients in accordance with the account's Electronic Record and Signature Disclosure frequency setting. When **false,** the Electronic Record and Signature Disclosure is not shown to any envelope recipients. \n\nIf the `useDisclosure` property is not set, then the account's normal disclosure setting is used and the value of the `useDisclosure` property is not returned in responses when getting envelope information.",
          })
          .exactOptional(),
        voidedDateTime: z
          .string()
          .meta({ description: 'The date and time the envelope or template was voided.' })
          .exactOptional(),
        voidedReason: z
          .string()
          .meta({
            description:
              'The reason the envelope or template was voided.\n\n**Note:** The string is truncated to the first 200 characters.\n',
          })
          .exactOptional(),
        workflow: WorkflowSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        envelopeId: z.string(),
        certificate: z.string().exactOptional(),
        documents_by_userid: z.string().exactOptional(),
        encoding: z.string().exactOptional(),
        encrypt: z.string().exactOptional(),
        language: z.string().exactOptional(),
        recipient_id: z.string().exactOptional(),
        shared_user_id: z.string().exactOptional(),
        show_changes: z.string().exactOptional(),
        watermark: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentId: t.procedure
    .input(z.object({ accountId: z.string(), documentId: z.string(), envelopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdFields: t.procedure
    .input(z.object({ accountId: z.string(), documentId: z.string(), envelopeId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdFields: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        envelopeId: z.string(),
        documentFields: z
          .array(NameValueSchema)
          .meta({
            description:
              'The array of name/value custom data strings to be added to a document. Custom document field information is returned in the status, but otherwise is not used by DocuSign. The array contains the elements: \n\n* name - A string that can be a maximum of 50 characters. \n* value - A string that can be a maximum of 200 characters.\n\n*IMPORTANT*: If you are using xml, the name/value pair is contained in a nameValue element. \n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdFields: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        envelopeId: z.string(),
        documentFields: z
          .array(NameValueSchema)
          .meta({
            description:
              'The array of name/value custom data strings to be added to a document. Custom document field information is returned in the status, but otherwise is not used by DocuSign. The array contains the elements: \n\n* name - A string that can be a maximum of 50 characters. \n* value - A string that can be a maximum of 200 characters.\n\n*IMPORTANT*: If you are using xml, the name/value pair is contained in a nameValue element. \n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdFields: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        envelopeId: z.string(),
        documentFields: z
          .array(NameValueSchema)
          .meta({
            description:
              'The array of name/value custom data strings to be added to a document. Custom document field information is returned in the status, but otherwise is not used by DocuSign. The array contains the elements: \n\n* name - A string that can be a maximum of 50 characters. \n* value - A string that can be a maximum of 200 characters.\n\n*IMPORTANT*: If you are using xml, the name/value pair is contained in a nameValue element. \n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdHtmlDefinitions: t.procedure
    .input(z.object({ accountId: z.string(), documentId: z.string(), envelopeId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdPages: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        envelopeId: z.string(),
        count: z.string().exactOptional(),
        dpi: z.string().exactOptional(),
        max_height: z.string().exactOptional(),
        max_width: z.string().exactOptional(),
        nocache: z.string().exactOptional(),
        show_changes: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdPagesPageNumber: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        envelopeId: z.string(),
        pageNumber: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdPagesPageNumberPageImage: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        envelopeId: z.string(),
        pageNumber: z.string(),
        dpi: z.string().exactOptional(),
        max_height: z.string().exactOptional(),
        max_width: z.string().exactOptional(),
        show_changes: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdPagesPageNumberPageImage: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        envelopeId: z.string(),
        pageNumber: z.string(),
        password: z
          .string()
          .meta({ description: "The user's encrypted password hash." })
          .exactOptional(),
        rotate: z
          .string()
          .meta({
            description:
              'Sets the direction the page image is rotated. The possible settings are: left or right',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdPagesPageNumberTabs: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        envelopeId: z.string(),
        pageNumber: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdResponsiveHtmlPreview: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        envelopeId: z.string(),
        displayAnchorPrefix: z
          .string()
          .meta({
            description:
              'Contains text that all display anchors must start with. Using at least four characters will improve anchor processing performance.',
          })
          .exactOptional(),
        displayAnchors: z
          .array(DocumentHtmlDisplayAnchorSchema)
          .meta({
            description:
              'An object that defines how to handle a section of the HTML in signing. This property enables an incoming request to make a section of the HTML collapsible and expandable or hidden from view.\n\nA start anchor, end anchor, or both are required.\nIf the anchors are not found, the display anchor will be ignored.\n\nFor a list of the available types, see the\n[`display` property](/docs/esign-rest-api/reference/envelopes/envelopes/create/#schema__envelopedefinition_documents_htmldefinition_displayanchors_displaysettings_display)\nof the\n[`displaySettings` object.](/docs/esign-rest-api/reference/envelopes/envelopes/create/#schema__envelopedefinition_documents_htmldefinition_displayanchors_displaysettings)',
          })
          .exactOptional(),
        displayOrder: z
          .string()
          .meta({ description: 'The position on the page where the display section appears.' })
          .exactOptional(),
        displayPageNumber: z
          .string()
          .meta({ description: 'The number of the page on which the display section appears.' })
          .exactOptional(),
        documentGuid: z.string().meta({ description: 'The GUID of the document.' }).exactOptional(),
        headerLabel: z
          .string()
          .meta({
            description: 'Header text or an HTML tag to place above the responsive HTML block.',
          })
          .exactOptional(),
        maxScreenWidth: z
          .string()
          .meta({
            description:
              'If set, the responsive HTML version of the signing document will only display on screens with the specified pixel width or less. If the screen is larger than the value that you specify, the default PDF version of the content displays instead.\n\nThis setting can also be configured at the account level.\n',
          })
          .exactOptional(),
        removeEmptyTags: z
          .string()
          .meta({
            description:
              'Holds a comma-separated list of HTML tags to remove if they have no text within their node (including child nodes).',
          })
          .exactOptional(),
        showMobileOptimizedToggle: z
          .string()
          .meta({
            description:
              "When **true** (the default), the **Mobile-Friendly** toggle displays at the top of the screen on the user's mobile device. When **false,** the toggle will not be displayed.\n\nthe **Mobile-Friendly** toggle lets the user switch between the mobile-friendly and the PDF versions of a document. For example, the recipient can use this toggle to review the document using the PDF view before they finish signing.\n",
          })
          .exactOptional(),
        source: z
          .string()
          .meta({
            description:
              'Specifies the type of responsive signing that will be used with the document.\n\nIf the value of this property is valid HTML,\nand the [smart sections feature][] is enabled,\nthe HTML code is used to display the signing page:\n\n```\nsource: "<html> ... <body><p>hello world</p></body></html>"\n```\n\nIf the value of this property is the string `document`,\nthe HTML signing page is generated from the provided document.\n\n```\nsource: "document"\n```\n\n**Related topics**\n\n- [How to create a signable HTML document](/docs/esign-rest-api/how-to/creating-signable-html/)\n- [How to convert a PDF file into a signable HTML document](/docs/esign-rest-api/how-to/converting-pdf/)\n- [Responsive signing](/docs/esign-rest-api/esign101/concepts/responsive/)\n\n\n[smart sections feature]: https://support.docusign.com/s/document-item?language=en_US&bundleId=gbo1643332197980&topicId=qlx1578456478178.html&_LANG=enus',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTabs: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        envelopeId: z.string(),
        include_metadata: z.string().exactOptional(),
        page_numbers: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTabs: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        envelopeId: z.string(),
        approveTabs: z
          .array(ApproveSchema)
          .meta({
            description:
              "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        checkboxTabs: z
          .array(CheckboxSchema)
          .meta({
            description:
              'A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        commentThreadTabs: z
          .array(CommentThreadSchema)
          .meta({
            description:
              "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
          })
          .exactOptional(),
        commissionCountyTabs: z
          .array(CommissionCountySchema)
          .meta({
            description:
              "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionExpirationTabs: z
          .array(CommissionExpirationSchema)
          .meta({
            description:
              "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionNumberTabs: z
          .array(CommissionNumberSchema)
          .meta({
            description:
              "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionStateTabs: z
          .array(CommissionStateSchema)
          .meta({
            description:
              "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        companyTabs: z
          .array(CompanySchema)
          .meta({
            description:
              "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
          })
          .exactOptional(),
        currencyTabs: z.array(CurrencySchema).meta({ description: '' }).exactOptional(),
        dateSignedTabs: z
          .array(DateSignedSchema)
          .meta({
            description:
              "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        dateTabs: z
          .array(DateSchema)
          .meta({
            description:
              "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        declineTabs: z
          .array(DeclineSchema)
          .meta({
            description:
              "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        drawTabs: z
          .array(DrawSchema)
          .meta({
            description:
              'A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.',
          })
          .exactOptional(),
        emailAddressTabs: z
          .array(EmailAddressSchema)
          .meta({
            description:
              "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        emailTabs: z
          .array(EmailSchema)
          .meta({
            description:
              'A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        envelopeIdTabs: z
          .array(EnvelopeIdSchema)
          .meta({
            description:
              "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
          })
          .exactOptional(),
        firstNameTabs: z
          .array(FirstNameSchema)
          .meta({
            description:
              "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
          })
          .exactOptional(),
        formulaTabs: z
          .array(FormulaTabSchema)
          .meta({
            description:
              'A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        fullNameTabs: z
          .array(FullNameSchema)
          .meta({
            description:
              "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        initialHereTabs: z
          .array(InitialHereSchema)
          .meta({
            description:
              "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        lastNameTabs: z
          .array(LastNameSchema)
          .meta({
            description:
              "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        listTabs: z
          .array(ListSchema)
          .meta({
            description:
              "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        notarizeTabs: z
          .array(NotarizeSchema)
          .meta({
            description:
              'A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        notarySealTabs: z
          .array(NotarySealSchema)
          .meta({
            description:
              'A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/',
          })
          .exactOptional(),
        noteTabs: z
          .array(NoteSchema)
          .meta({
            description:
              'A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        numberTabs: z
          .array(NumberSchema)
          .meta({
            description:
              'A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        numericalTabs: z.array(NumericalSchema).meta({ description: '' }).exactOptional(),
        phoneNumberTabs: z
          .array(PhoneNumberSchema)
          .meta({
            description:
              'A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/',
          })
          .exactOptional(),
        polyLineOverlayTabs: z
          .array(PolyLineOverlaySchema)
          .meta({
            description:
              "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
          })
          .exactOptional(),
        prefillTabs: PrefillTabsSchema.exactOptional(),
        radioGroupTabs: z
          .array(RadioGroupSchema)
          .meta({
            description:
              'A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        signHereTabs: z
          .array(SignHereSchema)
          .meta({
            description:
              "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        signerAttachmentTabs: z
          .array(SignerAttachmentSchema)
          .meta({
            description:
              "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        smartSectionTabs: z
          .array(SmartSectionSchema)
          .meta({
            description:
              'A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.',
          })
          .exactOptional(),
        ssnTabs: z
          .array(SsnSchema)
          .meta({
            description:
              'A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        tabGroups: z
          .array(TabGroupSchema)
          .meta({
            description:
              "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
          })
          .exactOptional(),
        textTabs: z
          .array(TextSchema)
          .meta({
            description:
              'A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        titleTabs: z
          .array(TitleSchema)
          .meta({
            description:
              "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        viewTabs: z
          .array(ViewSchema)
          .meta({
            description:
              'A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        zipTabs: z
          .array(ZipSchema)
          .meta({
            description:
              'A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTabs: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        envelopeId: z.string(),
        approveTabs: z
          .array(ApproveSchema)
          .meta({
            description:
              "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        checkboxTabs: z
          .array(CheckboxSchema)
          .meta({
            description:
              'A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        commentThreadTabs: z
          .array(CommentThreadSchema)
          .meta({
            description:
              "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
          })
          .exactOptional(),
        commissionCountyTabs: z
          .array(CommissionCountySchema)
          .meta({
            description:
              "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionExpirationTabs: z
          .array(CommissionExpirationSchema)
          .meta({
            description:
              "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionNumberTabs: z
          .array(CommissionNumberSchema)
          .meta({
            description:
              "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionStateTabs: z
          .array(CommissionStateSchema)
          .meta({
            description:
              "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        companyTabs: z
          .array(CompanySchema)
          .meta({
            description:
              "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
          })
          .exactOptional(),
        currencyTabs: z.array(CurrencySchema).meta({ description: '' }).exactOptional(),
        dateSignedTabs: z
          .array(DateSignedSchema)
          .meta({
            description:
              "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        dateTabs: z
          .array(DateSchema)
          .meta({
            description:
              "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        declineTabs: z
          .array(DeclineSchema)
          .meta({
            description:
              "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        drawTabs: z
          .array(DrawSchema)
          .meta({
            description:
              'A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.',
          })
          .exactOptional(),
        emailAddressTabs: z
          .array(EmailAddressSchema)
          .meta({
            description:
              "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        emailTabs: z
          .array(EmailSchema)
          .meta({
            description:
              'A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        envelopeIdTabs: z
          .array(EnvelopeIdSchema)
          .meta({
            description:
              "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
          })
          .exactOptional(),
        firstNameTabs: z
          .array(FirstNameSchema)
          .meta({
            description:
              "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
          })
          .exactOptional(),
        formulaTabs: z
          .array(FormulaTabSchema)
          .meta({
            description:
              'A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        fullNameTabs: z
          .array(FullNameSchema)
          .meta({
            description:
              "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        initialHereTabs: z
          .array(InitialHereSchema)
          .meta({
            description:
              "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        lastNameTabs: z
          .array(LastNameSchema)
          .meta({
            description:
              "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        listTabs: z
          .array(ListSchema)
          .meta({
            description:
              "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        notarizeTabs: z
          .array(NotarizeSchema)
          .meta({
            description:
              'A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        notarySealTabs: z
          .array(NotarySealSchema)
          .meta({
            description:
              'A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/',
          })
          .exactOptional(),
        noteTabs: z
          .array(NoteSchema)
          .meta({
            description:
              'A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        numberTabs: z
          .array(NumberSchema)
          .meta({
            description:
              'A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        numericalTabs: z.array(NumericalSchema).meta({ description: '' }).exactOptional(),
        phoneNumberTabs: z
          .array(PhoneNumberSchema)
          .meta({
            description:
              'A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/',
          })
          .exactOptional(),
        polyLineOverlayTabs: z
          .array(PolyLineOverlaySchema)
          .meta({
            description:
              "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
          })
          .exactOptional(),
        prefillTabs: PrefillTabsSchema.exactOptional(),
        radioGroupTabs: z
          .array(RadioGroupSchema)
          .meta({
            description:
              'A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        signHereTabs: z
          .array(SignHereSchema)
          .meta({
            description:
              "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        signerAttachmentTabs: z
          .array(SignerAttachmentSchema)
          .meta({
            description:
              "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        smartSectionTabs: z
          .array(SmartSectionSchema)
          .meta({
            description:
              'A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.',
          })
          .exactOptional(),
        ssnTabs: z
          .array(SsnSchema)
          .meta({
            description:
              'A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        tabGroups: z
          .array(TabGroupSchema)
          .meta({
            description:
              "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
          })
          .exactOptional(),
        textTabs: z
          .array(TextSchema)
          .meta({
            description:
              'A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        titleTabs: z
          .array(TitleSchema)
          .meta({
            description:
              "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        viewTabs: z
          .array(ViewSchema)
          .meta({
            description:
              'A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        zipTabs: z
          .array(ZipSchema)
          .meta({
            description:
              'A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTabs: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        envelopeId: z.string(),
        approveTabs: z
          .array(ApproveSchema)
          .meta({
            description:
              "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        checkboxTabs: z
          .array(CheckboxSchema)
          .meta({
            description:
              'A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        commentThreadTabs: z
          .array(CommentThreadSchema)
          .meta({
            description:
              "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
          })
          .exactOptional(),
        commissionCountyTabs: z
          .array(CommissionCountySchema)
          .meta({
            description:
              "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionExpirationTabs: z
          .array(CommissionExpirationSchema)
          .meta({
            description:
              "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionNumberTabs: z
          .array(CommissionNumberSchema)
          .meta({
            description:
              "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionStateTabs: z
          .array(CommissionStateSchema)
          .meta({
            description:
              "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        companyTabs: z
          .array(CompanySchema)
          .meta({
            description:
              "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
          })
          .exactOptional(),
        currencyTabs: z.array(CurrencySchema).meta({ description: '' }).exactOptional(),
        dateSignedTabs: z
          .array(DateSignedSchema)
          .meta({
            description:
              "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        dateTabs: z
          .array(DateSchema)
          .meta({
            description:
              "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        declineTabs: z
          .array(DeclineSchema)
          .meta({
            description:
              "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        drawTabs: z
          .array(DrawSchema)
          .meta({
            description:
              'A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.',
          })
          .exactOptional(),
        emailAddressTabs: z
          .array(EmailAddressSchema)
          .meta({
            description:
              "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        emailTabs: z
          .array(EmailSchema)
          .meta({
            description:
              'A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        envelopeIdTabs: z
          .array(EnvelopeIdSchema)
          .meta({
            description:
              "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
          })
          .exactOptional(),
        firstNameTabs: z
          .array(FirstNameSchema)
          .meta({
            description:
              "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
          })
          .exactOptional(),
        formulaTabs: z
          .array(FormulaTabSchema)
          .meta({
            description:
              'A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        fullNameTabs: z
          .array(FullNameSchema)
          .meta({
            description:
              "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        initialHereTabs: z
          .array(InitialHereSchema)
          .meta({
            description:
              "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        lastNameTabs: z
          .array(LastNameSchema)
          .meta({
            description:
              "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        listTabs: z
          .array(ListSchema)
          .meta({
            description:
              "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        notarizeTabs: z
          .array(NotarizeSchema)
          .meta({
            description:
              'A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        notarySealTabs: z
          .array(NotarySealSchema)
          .meta({
            description:
              'A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/',
          })
          .exactOptional(),
        noteTabs: z
          .array(NoteSchema)
          .meta({
            description:
              'A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        numberTabs: z
          .array(NumberSchema)
          .meta({
            description:
              'A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        numericalTabs: z.array(NumericalSchema).meta({ description: '' }).exactOptional(),
        phoneNumberTabs: z
          .array(PhoneNumberSchema)
          .meta({
            description:
              'A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/',
          })
          .exactOptional(),
        polyLineOverlayTabs: z
          .array(PolyLineOverlaySchema)
          .meta({
            description:
              "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
          })
          .exactOptional(),
        prefillTabs: PrefillTabsSchema.exactOptional(),
        radioGroupTabs: z
          .array(RadioGroupSchema)
          .meta({
            description:
              'A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        signHereTabs: z
          .array(SignHereSchema)
          .meta({
            description:
              "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        signerAttachmentTabs: z
          .array(SignerAttachmentSchema)
          .meta({
            description:
              "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        smartSectionTabs: z
          .array(SmartSectionSchema)
          .meta({
            description:
              'A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.',
          })
          .exactOptional(),
        ssnTabs: z
          .array(SsnSchema)
          .meta({
            description:
              'A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        tabGroups: z
          .array(TabGroupSchema)
          .meta({
            description:
              "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
          })
          .exactOptional(),
        textTabs: z
          .array(TextSchema)
          .meta({
            description:
              'A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        titleTabs: z
          .array(TitleSchema)
          .meta({
            description:
              "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        viewTabs: z
          .array(ViewSchema)
          .meta({
            description:
              'A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        zipTabs: z
          .array(ZipSchema)
          .meta({
            description:
              'A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTemplates: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        envelopeId: z.string(),
        include: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTemplates: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        envelopeId: z.string(),
        preserve_template_recipient: z.string().exactOptional(),
        documentTemplates: z
          .array(DocumentTemplateSchema)
          .meta({ description: '' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTemplatesTemplateId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        envelopeId: z.string(),
        templateId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdEmailSettings: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdEmailSettings: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        bccEmailAddresses: z
          .array(BccEmailAddressSchema)
          .meta({
            description:
              'An array containing the email address that should receive a copy of all email communications related to an envelope for archiving purposes. Maximum Length: 100 characters.\n\nWhile this property is an array, note that it takes only a single email address.\n\n**Note:** Only users with the `canManageAccount` setting set to **true** can use this option. \n\nDocuSign verifies that the email format is correct, but does not verify that the email address is active. You can use this for archiving purposes. However, using this property overrides the BCC for Email Archive information setting for this envelope. \n\n**Example:** if your account has BCC for Email Archive set up for the email address archive@mycompany.com and you send an envelope using the BCC Email Override to send a BCC email to salesarchive@mycompany.com, then a copy of the envelope is only sent to the salesarchive@mycompany.com email address.',
          })
          .exactOptional(),
        replyEmailAddressOverride: z
          .string()
          .meta({
            description:
              'The Reply To email address to use for email replies, instead of the one that is configured at the account level. DocuSign verifies that the email address is in a correct format, but does not verify that it is active. Maximum Length: 100 characters.',
          })
          .exactOptional(),
        replyEmailNameOverride: z
          .string()
          .meta({
            description:
              'The name to associate with the Reply To email address, instead of the name that is configured at the account level. Maximum Length: 100 characters.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdEmailSettings: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        bccEmailAddresses: z
          .array(BccEmailAddressSchema)
          .meta({
            description:
              'An array containing the email address that should receive a copy of all email communications related to an envelope for archiving purposes. Maximum Length: 100 characters.\n\nWhile this property is an array, note that it takes only a single email address.\n\n**Note:** Only users with the `canManageAccount` setting set to **true** can use this option. \n\nDocuSign verifies that the email format is correct, but does not verify that the email address is active. You can use this for archiving purposes. However, using this property overrides the BCC for Email Archive information setting for this envelope. \n\n**Example:** if your account has BCC for Email Archive set up for the email address archive@mycompany.com and you send an envelope using the BCC Email Override to send a BCC email to salesarchive@mycompany.com, then a copy of the envelope is only sent to the salesarchive@mycompany.com email address.',
          })
          .exactOptional(),
        replyEmailAddressOverride: z
          .string()
          .meta({
            description:
              'The Reply To email address to use for email replies, instead of the one that is configured at the account level. DocuSign verifies that the email address is in a correct format, but does not verify that it is active. Maximum Length: 100 characters.',
          })
          .exactOptional(),
        replyEmailNameOverride: z
          .string()
          .meta({
            description:
              'The name to associate with the Reply To email address, instead of the name that is configured at the account level. Maximum Length: 100 characters.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdEmailSettings: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdFormData: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdHtmlDefinitions: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdLock: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdLock: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        lockDurationInSeconds: z
          .string()
          .meta({
            description:
              'The number of seconds to lock the envelope for editing.  Must be greater than 0 seconds.',
          })
          .exactOptional(),
        lockType: z
          .string()
          .meta({ description: 'The type of lock.  Currently `edit` is the only supported type.' })
          .exactOptional(),
        lockedByApp: z
          .string()
          .meta({
            description:
              'A friendly name of the application used to lock the envelope.  Will be used in error messages to the user when lock conflicts occur.',
          })
          .exactOptional(),
        templatePassword: z
          .string()
          .meta({
            description:
              'The [password for the template](https://support.docusign.com/en/guides/ndse-user-guide-template-passwords). If you are using a lock for a template that has a password or an envelope that is based on a template that has a password, you must enter the `templatePassword` to save the changes.',
          })
          .exactOptional(),
        useScratchPad: z
          .string()
          .meta({ description: 'When **true,** a scratchpad is used to edit information.\n ' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdLock: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        lockDurationInSeconds: z
          .string()
          .meta({
            description:
              'The number of seconds to lock the envelope for editing.  Must be greater than 0 seconds.',
          })
          .exactOptional(),
        lockType: z
          .string()
          .meta({ description: 'The type of lock.  Currently `edit` is the only supported type.' })
          .exactOptional(),
        lockedByApp: z
          .string()
          .meta({
            description:
              'A friendly name of the application used to lock the envelope.  Will be used in error messages to the user when lock conflicts occur.',
          })
          .exactOptional(),
        templatePassword: z
          .string()
          .meta({
            description:
              'The [password for the template](https://support.docusign.com/en/guides/ndse-user-guide-template-passwords). If you are using a lock for a template that has a password or an envelope that is based on a template that has a password, you must enter the `templatePassword` to save the changes.',
          })
          .exactOptional(),
        useScratchPad: z
          .string()
          .meta({ description: 'When **true,** a scratchpad is used to edit information.\n ' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdLock: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdNotification: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdNotification: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        expirations: ExpirationsSchema.exactOptional(),
        reminders: RemindersSchema.exactOptional(),
        useAccountDefaults: z
          .string()
          .meta({
            description:
              'When **true,** the account default notification settings are used for the envelope, overriding the reminders and expirations settings. When **false,** the reminders and expirations settings specified in this request are used. The default value is **false.**',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdRecipients: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        include_anchor_tab_locations: z.string().exactOptional(),
        include_extended: z.string().exactOptional(),
        include_metadata: z.string().exactOptional(),
        include_tabs: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdRecipients: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        combine_same_order_recipients: z.string().exactOptional(),
        offline_signing: z.string().exactOptional(),
        resend_envelope: z.string().exactOptional(),
        agents: z
          .array(AgentSchema)
          .meta({ description: 'A list of agent recipients assigned to the documents.' })
          .exactOptional(),
        carbonCopies: z
          .array(CarbonCopySchema)
          .meta({ description: 'A list of carbon copy recipients assigned to the documents.' })
          .exactOptional(),
        certifiedDeliveries: z
          .array(CertifiedDeliverySchema)
          .meta({
            description:
              'A complex type containing information on a recipient the must receive the completed documents for the envelope to be completed, but the recipient does not need to sign, initial, date, or add information to any of the documents.',
          })
          .exactOptional(),
        currentRoutingOrder: z
          .string()
          .meta({
            description:
              "The routing order of the current recipient. If this value equals a particular signer's routing order, it indicates that the envelope has been sent to that recipient, but he or she has not completed the required actions.",
          })
          .exactOptional(),
        editors: z
          .array(EditorSchema)
          .meta({ description: 'A list of users who can edit the envelope.' })
          .exactOptional(),
        errorDetails: ErrorDetailsSchema.exactOptional(),
        inPersonSigners: z
          .array(InPersonSignerSchema)
          .meta({
            description:
              'Specifies a signer that is in the same physical location as a DocuSign user who will act as a Signing Host for the transaction. The recipient added is the Signing Host and new separate Signer Name field appears after Sign in person is selected.',
          })
          .exactOptional(),
        intermediaries: z
          .array(IntermediarySchema)
          .meta({
            description:
              'Identifies a recipient that can, but is not required to, add name and email information for recipients at the same or subsequent level in the routing order (until subsequent Agents, Editors or Intermediaries recipient types are added).',
          })
          .exactOptional(),
        notaries: z
          .array(NotaryRecipientSchema)
          .meta({ description: 'A list of notary recipients on the envelope.' })
          .exactOptional(),
        participants: z.array(ParticipantSchema).meta({ description: '' }).exactOptional(),
        recipientCount: z
          .string()
          .meta({ description: 'The number of recipients in the envelope.' })
          .exactOptional(),
        seals: z
          .array(SealSignSchema)
          .meta({ description: 'A list of electronic seals to apply to documents.' })
          .exactOptional(),
        signers: z
          .array(SignerSchema)
          .meta({ description: 'A list of signers on the envelope.' })
          .exactOptional(),
        witnesses: z
          .array(WitnessSchema)
          .meta({ description: 'A list of signers who act as witnesses on the envelope.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdRecipients: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        resend_envelope: z.string().exactOptional(),
        agents: z
          .array(AgentSchema)
          .meta({ description: 'A list of agent recipients assigned to the documents.' })
          .exactOptional(),
        carbonCopies: z
          .array(CarbonCopySchema)
          .meta({ description: 'A list of carbon copy recipients assigned to the documents.' })
          .exactOptional(),
        certifiedDeliveries: z
          .array(CertifiedDeliverySchema)
          .meta({
            description:
              'A complex type containing information on a recipient the must receive the completed documents for the envelope to be completed, but the recipient does not need to sign, initial, date, or add information to any of the documents.',
          })
          .exactOptional(),
        currentRoutingOrder: z
          .string()
          .meta({
            description:
              "The routing order of the current recipient. If this value equals a particular signer's routing order, it indicates that the envelope has been sent to that recipient, but he or she has not completed the required actions.",
          })
          .exactOptional(),
        editors: z
          .array(EditorSchema)
          .meta({ description: 'A list of users who can edit the envelope.' })
          .exactOptional(),
        errorDetails: ErrorDetailsSchema.exactOptional(),
        inPersonSigners: z
          .array(InPersonSignerSchema)
          .meta({
            description:
              'Specifies a signer that is in the same physical location as a DocuSign user who will act as a Signing Host for the transaction. The recipient added is the Signing Host and new separate Signer Name field appears after Sign in person is selected.',
          })
          .exactOptional(),
        intermediaries: z
          .array(IntermediarySchema)
          .meta({
            description:
              'Identifies a recipient that can, but is not required to, add name and email information for recipients at the same or subsequent level in the routing order (until subsequent Agents, Editors or Intermediaries recipient types are added).',
          })
          .exactOptional(),
        notaries: z
          .array(NotaryRecipientSchema)
          .meta({ description: 'A list of notary recipients on the envelope.' })
          .exactOptional(),
        participants: z.array(ParticipantSchema).meta({ description: '' }).exactOptional(),
        recipientCount: z
          .string()
          .meta({ description: 'The number of recipients in the envelope.' })
          .exactOptional(),
        seals: z
          .array(SealSignSchema)
          .meta({ description: 'A list of electronic seals to apply to documents.' })
          .exactOptional(),
        signers: z
          .array(SignerSchema)
          .meta({ description: 'A list of signers on the envelope.' })
          .exactOptional(),
        witnesses: z
          .array(WitnessSchema)
          .meta({ description: 'A list of signers who act as witnesses on the envelope.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdRecipients: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        agents: z
          .array(AgentSchema)
          .meta({ description: 'A list of agent recipients assigned to the documents.' })
          .exactOptional(),
        carbonCopies: z
          .array(CarbonCopySchema)
          .meta({ description: 'A list of carbon copy recipients assigned to the documents.' })
          .exactOptional(),
        certifiedDeliveries: z
          .array(CertifiedDeliverySchema)
          .meta({
            description:
              'A complex type containing information on a recipient the must receive the completed documents for the envelope to be completed, but the recipient does not need to sign, initial, date, or add information to any of the documents.',
          })
          .exactOptional(),
        currentRoutingOrder: z
          .string()
          .meta({
            description:
              "The routing order of the current recipient. If this value equals a particular signer's routing order, it indicates that the envelope has been sent to that recipient, but he or she has not completed the required actions.",
          })
          .exactOptional(),
        editors: z
          .array(EditorSchema)
          .meta({ description: 'A list of users who can edit the envelope.' })
          .exactOptional(),
        errorDetails: ErrorDetailsSchema.exactOptional(),
        inPersonSigners: z
          .array(InPersonSignerSchema)
          .meta({
            description:
              'Specifies a signer that is in the same physical location as a DocuSign user who will act as a Signing Host for the transaction. The recipient added is the Signing Host and new separate Signer Name field appears after Sign in person is selected.',
          })
          .exactOptional(),
        intermediaries: z
          .array(IntermediarySchema)
          .meta({
            description:
              'Identifies a recipient that can, but is not required to, add name and email information for recipients at the same or subsequent level in the routing order (until subsequent Agents, Editors or Intermediaries recipient types are added).',
          })
          .exactOptional(),
        notaries: z
          .array(NotaryRecipientSchema)
          .meta({ description: 'A list of notary recipients on the envelope.' })
          .exactOptional(),
        participants: z.array(ParticipantSchema).meta({ description: '' }).exactOptional(),
        recipientCount: z
          .string()
          .meta({ description: 'The number of recipients in the envelope.' })
          .exactOptional(),
        seals: z
          .array(SealSignSchema)
          .meta({ description: 'A list of electronic seals to apply to documents.' })
          .exactOptional(),
        signers: z
          .array(SignerSchema)
          .meta({ description: 'A list of signers on the envelope.' })
          .exactOptional(),
        witnesses: z
          .array(WitnessSchema)
          .meta({ description: 'A list of signers who act as witnesses on the envelope.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsDocumentVisibility: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        documentVisibility: z
          .array(DocumentVisibilitySchema)
          .meta({
            description:
              'An array of `documentVisibility` objects that specifies which documents are visible to which recipients.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientId: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string(), recipientId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdConsumerDisclosure: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        recipientId: z.string(),
        langCode: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdConsumerDisclosureLangCode:
    t.procedure
      .input(
        z.object({
          accountId: z.string(),
          envelopeId: z.string(),
          langCode: z.string(),
          recipientId: z.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdDocumentVisibility: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string(), recipientId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdDocumentVisibility: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        recipientId: z.string(),
        documentVisibility: z
          .array(DocumentVisibilitySchema)
          .meta({
            description:
              'An array of `documentVisibility` objects that specifies which documents are visible to which recipients.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdIdentityProofToken: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string(), recipientId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdInitialsImage: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        recipientId: z.string(),
        include_chrome: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdInitialsImage: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string(), recipientId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdSignature: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string(), recipientId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdSignatureImage: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        recipientId: z.string(),
        include_chrome: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdSignatureImage: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string(), recipientId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdTabs: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        recipientId: z.string(),
        include_anchor_tab_locations: z.string().exactOptional(),
        include_metadata: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdTabs: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        recipientId: z.string(),
        approveTabs: z
          .array(ApproveSchema)
          .meta({
            description:
              "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        checkboxTabs: z
          .array(CheckboxSchema)
          .meta({
            description:
              'A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        commentThreadTabs: z
          .array(CommentThreadSchema)
          .meta({
            description:
              "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
          })
          .exactOptional(),
        commissionCountyTabs: z
          .array(CommissionCountySchema)
          .meta({
            description:
              "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionExpirationTabs: z
          .array(CommissionExpirationSchema)
          .meta({
            description:
              "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionNumberTabs: z
          .array(CommissionNumberSchema)
          .meta({
            description:
              "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionStateTabs: z
          .array(CommissionStateSchema)
          .meta({
            description:
              "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        companyTabs: z
          .array(CompanySchema)
          .meta({
            description:
              "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
          })
          .exactOptional(),
        currencyTabs: z.array(CurrencySchema).meta({ description: '' }).exactOptional(),
        dateSignedTabs: z
          .array(DateSignedSchema)
          .meta({
            description:
              "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        dateTabs: z
          .array(DateSchema)
          .meta({
            description:
              "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        declineTabs: z
          .array(DeclineSchema)
          .meta({
            description:
              "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        drawTabs: z
          .array(DrawSchema)
          .meta({
            description:
              'A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.',
          })
          .exactOptional(),
        emailAddressTabs: z
          .array(EmailAddressSchema)
          .meta({
            description:
              "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        emailTabs: z
          .array(EmailSchema)
          .meta({
            description:
              'A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        envelopeIdTabs: z
          .array(EnvelopeIdSchema)
          .meta({
            description:
              "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
          })
          .exactOptional(),
        firstNameTabs: z
          .array(FirstNameSchema)
          .meta({
            description:
              "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
          })
          .exactOptional(),
        formulaTabs: z
          .array(FormulaTabSchema)
          .meta({
            description:
              'A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        fullNameTabs: z
          .array(FullNameSchema)
          .meta({
            description:
              "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        initialHereTabs: z
          .array(InitialHereSchema)
          .meta({
            description:
              "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        lastNameTabs: z
          .array(LastNameSchema)
          .meta({
            description:
              "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        listTabs: z
          .array(ListSchema)
          .meta({
            description:
              "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        notarizeTabs: z
          .array(NotarizeSchema)
          .meta({
            description:
              'A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        notarySealTabs: z
          .array(NotarySealSchema)
          .meta({
            description:
              'A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/',
          })
          .exactOptional(),
        noteTabs: z
          .array(NoteSchema)
          .meta({
            description:
              'A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        numberTabs: z
          .array(NumberSchema)
          .meta({
            description:
              'A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        numericalTabs: z.array(NumericalSchema).meta({ description: '' }).exactOptional(),
        phoneNumberTabs: z
          .array(PhoneNumberSchema)
          .meta({
            description:
              'A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/',
          })
          .exactOptional(),
        polyLineOverlayTabs: z
          .array(PolyLineOverlaySchema)
          .meta({
            description:
              "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
          })
          .exactOptional(),
        prefillTabs: PrefillTabsSchema.exactOptional(),
        radioGroupTabs: z
          .array(RadioGroupSchema)
          .meta({
            description:
              'A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        signHereTabs: z
          .array(SignHereSchema)
          .meta({
            description:
              "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        signerAttachmentTabs: z
          .array(SignerAttachmentSchema)
          .meta({
            description:
              "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        smartSectionTabs: z
          .array(SmartSectionSchema)
          .meta({
            description:
              'A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.',
          })
          .exactOptional(),
        ssnTabs: z
          .array(SsnSchema)
          .meta({
            description:
              'A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        tabGroups: z
          .array(TabGroupSchema)
          .meta({
            description:
              "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
          })
          .exactOptional(),
        textTabs: z
          .array(TextSchema)
          .meta({
            description:
              'A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        titleTabs: z
          .array(TitleSchema)
          .meta({
            description:
              "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        viewTabs: z
          .array(ViewSchema)
          .meta({
            description:
              'A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        zipTabs: z
          .array(ZipSchema)
          .meta({
            description:
              'A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdTabs: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        recipientId: z.string(),
        approveTabs: z
          .array(ApproveSchema)
          .meta({
            description:
              "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        checkboxTabs: z
          .array(CheckboxSchema)
          .meta({
            description:
              'A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        commentThreadTabs: z
          .array(CommentThreadSchema)
          .meta({
            description:
              "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
          })
          .exactOptional(),
        commissionCountyTabs: z
          .array(CommissionCountySchema)
          .meta({
            description:
              "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionExpirationTabs: z
          .array(CommissionExpirationSchema)
          .meta({
            description:
              "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionNumberTabs: z
          .array(CommissionNumberSchema)
          .meta({
            description:
              "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionStateTabs: z
          .array(CommissionStateSchema)
          .meta({
            description:
              "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        companyTabs: z
          .array(CompanySchema)
          .meta({
            description:
              "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
          })
          .exactOptional(),
        currencyTabs: z.array(CurrencySchema).meta({ description: '' }).exactOptional(),
        dateSignedTabs: z
          .array(DateSignedSchema)
          .meta({
            description:
              "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        dateTabs: z
          .array(DateSchema)
          .meta({
            description:
              "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        declineTabs: z
          .array(DeclineSchema)
          .meta({
            description:
              "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        drawTabs: z
          .array(DrawSchema)
          .meta({
            description:
              'A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.',
          })
          .exactOptional(),
        emailAddressTabs: z
          .array(EmailAddressSchema)
          .meta({
            description:
              "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        emailTabs: z
          .array(EmailSchema)
          .meta({
            description:
              'A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        envelopeIdTabs: z
          .array(EnvelopeIdSchema)
          .meta({
            description:
              "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
          })
          .exactOptional(),
        firstNameTabs: z
          .array(FirstNameSchema)
          .meta({
            description:
              "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
          })
          .exactOptional(),
        formulaTabs: z
          .array(FormulaTabSchema)
          .meta({
            description:
              'A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        fullNameTabs: z
          .array(FullNameSchema)
          .meta({
            description:
              "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        initialHereTabs: z
          .array(InitialHereSchema)
          .meta({
            description:
              "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        lastNameTabs: z
          .array(LastNameSchema)
          .meta({
            description:
              "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        listTabs: z
          .array(ListSchema)
          .meta({
            description:
              "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        notarizeTabs: z
          .array(NotarizeSchema)
          .meta({
            description:
              'A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        notarySealTabs: z
          .array(NotarySealSchema)
          .meta({
            description:
              'A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/',
          })
          .exactOptional(),
        noteTabs: z
          .array(NoteSchema)
          .meta({
            description:
              'A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        numberTabs: z
          .array(NumberSchema)
          .meta({
            description:
              'A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        numericalTabs: z.array(NumericalSchema).meta({ description: '' }).exactOptional(),
        phoneNumberTabs: z
          .array(PhoneNumberSchema)
          .meta({
            description:
              'A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/',
          })
          .exactOptional(),
        polyLineOverlayTabs: z
          .array(PolyLineOverlaySchema)
          .meta({
            description:
              "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
          })
          .exactOptional(),
        prefillTabs: PrefillTabsSchema.exactOptional(),
        radioGroupTabs: z
          .array(RadioGroupSchema)
          .meta({
            description:
              'A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        signHereTabs: z
          .array(SignHereSchema)
          .meta({
            description:
              "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        signerAttachmentTabs: z
          .array(SignerAttachmentSchema)
          .meta({
            description:
              "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        smartSectionTabs: z
          .array(SmartSectionSchema)
          .meta({
            description:
              'A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.',
          })
          .exactOptional(),
        ssnTabs: z
          .array(SsnSchema)
          .meta({
            description:
              'A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        tabGroups: z
          .array(TabGroupSchema)
          .meta({
            description:
              "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
          })
          .exactOptional(),
        textTabs: z
          .array(TextSchema)
          .meta({
            description:
              'A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        titleTabs: z
          .array(TitleSchema)
          .meta({
            description:
              "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        viewTabs: z
          .array(ViewSchema)
          .meta({
            description:
              'A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        zipTabs: z
          .array(ZipSchema)
          .meta({
            description:
              'A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdTabs: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        recipientId: z.string(),
        approveTabs: z
          .array(ApproveSchema)
          .meta({
            description:
              "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        checkboxTabs: z
          .array(CheckboxSchema)
          .meta({
            description:
              'A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        commentThreadTabs: z
          .array(CommentThreadSchema)
          .meta({
            description:
              "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
          })
          .exactOptional(),
        commissionCountyTabs: z
          .array(CommissionCountySchema)
          .meta({
            description:
              "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionExpirationTabs: z
          .array(CommissionExpirationSchema)
          .meta({
            description:
              "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionNumberTabs: z
          .array(CommissionNumberSchema)
          .meta({
            description:
              "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionStateTabs: z
          .array(CommissionStateSchema)
          .meta({
            description:
              "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        companyTabs: z
          .array(CompanySchema)
          .meta({
            description:
              "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
          })
          .exactOptional(),
        currencyTabs: z.array(CurrencySchema).meta({ description: '' }).exactOptional(),
        dateSignedTabs: z
          .array(DateSignedSchema)
          .meta({
            description:
              "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        dateTabs: z
          .array(DateSchema)
          .meta({
            description:
              "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        declineTabs: z
          .array(DeclineSchema)
          .meta({
            description:
              "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        drawTabs: z
          .array(DrawSchema)
          .meta({
            description:
              'A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.',
          })
          .exactOptional(),
        emailAddressTabs: z
          .array(EmailAddressSchema)
          .meta({
            description:
              "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        emailTabs: z
          .array(EmailSchema)
          .meta({
            description:
              'A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        envelopeIdTabs: z
          .array(EnvelopeIdSchema)
          .meta({
            description:
              "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
          })
          .exactOptional(),
        firstNameTabs: z
          .array(FirstNameSchema)
          .meta({
            description:
              "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
          })
          .exactOptional(),
        formulaTabs: z
          .array(FormulaTabSchema)
          .meta({
            description:
              'A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        fullNameTabs: z
          .array(FullNameSchema)
          .meta({
            description:
              "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        initialHereTabs: z
          .array(InitialHereSchema)
          .meta({
            description:
              "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        lastNameTabs: z
          .array(LastNameSchema)
          .meta({
            description:
              "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        listTabs: z
          .array(ListSchema)
          .meta({
            description:
              "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        notarizeTabs: z
          .array(NotarizeSchema)
          .meta({
            description:
              'A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        notarySealTabs: z
          .array(NotarySealSchema)
          .meta({
            description:
              'A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/',
          })
          .exactOptional(),
        noteTabs: z
          .array(NoteSchema)
          .meta({
            description:
              'A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        numberTabs: z
          .array(NumberSchema)
          .meta({
            description:
              'A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        numericalTabs: z.array(NumericalSchema).meta({ description: '' }).exactOptional(),
        phoneNumberTabs: z
          .array(PhoneNumberSchema)
          .meta({
            description:
              'A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/',
          })
          .exactOptional(),
        polyLineOverlayTabs: z
          .array(PolyLineOverlaySchema)
          .meta({
            description:
              "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
          })
          .exactOptional(),
        prefillTabs: PrefillTabsSchema.exactOptional(),
        radioGroupTabs: z
          .array(RadioGroupSchema)
          .meta({
            description:
              'A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        signHereTabs: z
          .array(SignHereSchema)
          .meta({
            description:
              "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        signerAttachmentTabs: z
          .array(SignerAttachmentSchema)
          .meta({
            description:
              "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        smartSectionTabs: z
          .array(SmartSectionSchema)
          .meta({
            description:
              'A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.',
          })
          .exactOptional(),
        ssnTabs: z
          .array(SsnSchema)
          .meta({
            description:
              'A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        tabGroups: z
          .array(TabGroupSchema)
          .meta({
            description:
              "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
          })
          .exactOptional(),
        textTabs: z
          .array(TextSchema)
          .meta({
            description:
              'A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        titleTabs: z
          .array(TitleSchema)
          .meta({
            description:
              "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        viewTabs: z
          .array(ViewSchema)
          .meta({
            description:
              'A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        zipTabs: z
          .array(ZipSchema)
          .meta({
            description:
              'A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdViewsIdentityManualReview:
    t.procedure
      .input(z.object({ accountId: z.string(), envelopeId: z.string(), recipientId: z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdResponsiveHtmlPreview: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        displayAnchorPrefix: z
          .string()
          .meta({
            description:
              'Contains text that all display anchors must start with. Using at least four characters will improve anchor processing performance.',
          })
          .exactOptional(),
        displayAnchors: z
          .array(DocumentHtmlDisplayAnchorSchema)
          .meta({
            description:
              'An object that defines how to handle a section of the HTML in signing. This property enables an incoming request to make a section of the HTML collapsible and expandable or hidden from view.\n\nA start anchor, end anchor, or both are required.\nIf the anchors are not found, the display anchor will be ignored.\n\nFor a list of the available types, see the\n[`display` property](/docs/esign-rest-api/reference/envelopes/envelopes/create/#schema__envelopedefinition_documents_htmldefinition_displayanchors_displaysettings_display)\nof the\n[`displaySettings` object.](/docs/esign-rest-api/reference/envelopes/envelopes/create/#schema__envelopedefinition_documents_htmldefinition_displayanchors_displaysettings)',
          })
          .exactOptional(),
        displayOrder: z
          .string()
          .meta({ description: 'The position on the page where the display section appears.' })
          .exactOptional(),
        displayPageNumber: z
          .string()
          .meta({ description: 'The number of the page on which the display section appears.' })
          .exactOptional(),
        documentGuid: z.string().meta({ description: 'The GUID of the document.' }).exactOptional(),
        documentId: z
          .string()
          .meta({
            description:
              "Specifies the document ID number that the tab is placed on. This must refer to an existing Document's ID attribute.",
          })
          .exactOptional(),
        headerLabel: z
          .string()
          .meta({
            description: 'Header text or an HTML tag to place above the responsive HTML block.',
          })
          .exactOptional(),
        maxScreenWidth: z
          .string()
          .meta({
            description:
              'If set, the responsive HTML version of the signing document will only display on screens with the specified pixel width or less. If the screen is larger than the value that you specify, the default PDF version of the content displays instead.\n\nThis setting can also be configured at the account level.\n',
          })
          .exactOptional(),
        removeEmptyTags: z
          .string()
          .meta({
            description:
              'Holds a comma-separated list of HTML tags to remove if they have no text within their node (including child nodes).',
          })
          .exactOptional(),
        showMobileOptimizedToggle: z
          .string()
          .meta({
            description:
              "When **true** (the default), the **Mobile-Friendly** toggle displays at the top of the screen on the user's mobile device. When **false,** the toggle will not be displayed.\n\nthe **Mobile-Friendly** toggle lets the user switch between the mobile-friendly and the PDF versions of a document. For example, the recipient can use this toggle to review the document using the PDF view before they finish signing.\n",
          })
          .exactOptional(),
        source: z
          .string()
          .meta({
            description:
              'Specifies the type of responsive signing that will be used with the document.\n\nIf the value of this property is valid HTML,\nand the [smart sections feature][] is enabled,\nthe HTML code is used to display the signing page:\n\n```\nsource: "<html> ... <body><p>hello world</p></body></html>"\n```\n\nIf the value of this property is the string `document`,\nthe HTML signing page is generated from the provided document.\n\n```\nsource: "document"\n```\n\n**Related topics**\n\n- [How to create a signable HTML document](/docs/esign-rest-api/how-to/creating-signable-html/)\n- [How to convert a PDF file into a signable HTML document](/docs/esign-rest-api/how-to/converting-pdf/)\n- [Responsive signing](/docs/esign-rest-api/esign101/concepts/responsive/)\n\n\n[smart sections feature]: https://support.docusign.com/s/document-item?language=en_US&bundleId=gbo1643332197980&topicId=qlx1578456478178.html&_LANG=enus',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdTabsBlob: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdTabsBlob: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdTemplates: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        include: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdTemplates: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        preserve_template_recipient: z.string().exactOptional(),
        documentTemplates: z
          .array(DocumentTemplateSchema)
          .meta({ description: '' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdViewsCorrect: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        beginOnTagger: z.string().meta({ description: '' }).exactOptional(),
        returnUrl: z
          .string()
          .meta({
            description:
              '(Required) The URL to which the user should be redirected after\nthe view session has ended.\n\nMaximum Length: 470 characters. If the `returnUrl` exceeds this\nlimit, the user is redirected to a truncated URL\nBe sure to include `https://` in the URL\nor redirecting might fail on some browsers.\n\nWhen DocuSign redirects to\nthis URL, it will include an `event` query parameter that your app can use:\n\n* `send`: User corrected and sent the envelope.\n* `save`: User saved the envelope.\n* `cancel`: User canceled the transaction.\n* `error`: There was an error when performing the correct or send.\n* `sessionEnd`: The session ended before the user completed a different action.\n',
          })
          .exactOptional(),
        suppressNavigation: z
          .string()
          .meta({
            description: 'Specifies whether the window is displayed with or without dressing.',
          })
          .exactOptional(),
        viewUrl: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdViewsCorrect: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        beginOnTagger: z.string().meta({ description: '' }).exactOptional(),
        returnUrl: z
          .string()
          .meta({
            description:
              '(Required) The URL to which the user should be redirected after\nthe view session has ended.\n\nMaximum Length: 470 characters. If the `returnUrl` exceeds this\nlimit, the user is redirected to a truncated URL\nBe sure to include `https://` in the URL\nor redirecting might fail on some browsers.\n\nWhen DocuSign redirects to\nthis URL, it will include an `event` query parameter that your app can use:\n\n* `send`: User corrected and sent the envelope.\n* `save`: User saved the envelope.\n* `cancel`: User canceled the transaction.\n* `error`: There was an error when performing the correct or send.\n* `sessionEnd`: The session ended before the user completed a different action.\n',
          })
          .exactOptional(),
        suppressNavigation: z
          .string()
          .meta({
            description: 'Specifies whether the window is displayed with or without dressing.',
          })
          .exactOptional(),
        viewUrl: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdViewsEdit: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        returnUrl: z
          .string()
          .meta({
            description:
              'The URL to which the user should be redirected after the editing session is complete. It must be an absolute URL (e.g. `https://www.example.com` not `www.example.com`).\n\nThe maximum length is 470 characters. If the value exceeds this limit, the user is redirected to a truncated URL.\n\n**Note:** If this property is not provided, the user will have full access to the sending account.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdViewsRecipient: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        assertionId: z
          .string()
          .meta({
            description:
              'A unique identifier of the authentication event executed by the client application.',
          })
          .exactOptional(),
        authenticationInstant: z
          .string()
          .meta({
            description:
              'A sender-generated value that indicates the date and time that the signer was authenticated.',
          })
          .exactOptional(),
        authenticationMethod: z
          .string()
          .meta({
            description:
              'Required. Choose a value that most closely matches the technique your application used to authenticate the recipient / signer. \n\nChoose a value from this list: \n* Biometric \n* Email\n* HTTPBasicAuth\n* Kerberos\n* KnowledgeBasedAuth\n* None\n* PaperDocuments\n* Password\n* RSASecureID\n* SingleSignOn_CASiteminder\n* SingleSignOn_InfoCard\n* SingleSignOn_MicrosoftActiveDirectory\n* SingleSignOn_Other\n* SingleSignOn_Passport\n* SingleSignOn_SAML\n* Smartcard\n* SSLMutualAuth\n* X509Certificate\n\nThis information is included in the Certificate of Completion.',
          })
          .exactOptional(),
        clientURLs: RecipientTokenClientURLsSchema.exactOptional(),
        clientUserId: z
          .string()
          .meta({
            description:
              "A sender-created value. If provided, the recipient is treated as an embedded (captive) recipient or signer.\n\nUse your application's client ID (user ID) for the recipient. Doing so enables the details of your application's authentication of the recipient to be connected to the recipient's signature if the signature is disputed or repudiated.\n\nMaximum length: 100 characters.",
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description:
              '(Required) Specifies the email of the recipient. You can use either `email` and `userName` or `userId` to identify the recipient.',
          })
          .exactOptional(),
        frameAncestors: z.array(z.string()).meta({ description: '' }).exactOptional(),
        messageOrigins: z.array(z.string()).meta({ description: '' }).exactOptional(),
        pingFrequency: z
          .string()
          .meta({
            description:
              'Only used if `pingUrl` is specified. This is the interval, in seconds, between pings on the `pingUrl`.  The default is `300` seconds. Valid values are 60-1200 seconds.',
          })
          .exactOptional(),
        pingUrl: z
          .string()
          .meta({
            description:
              'The client URL that the DocuSign Signing experience should ping to indicate to the client that Signing is active. An HTTP GET call is executed against the client. The response from the client is ignored. The intent is for the client to reset its session timer when the request is received.',
          })
          .exactOptional(),
        recipientId: z
          .string()
          .meta({
            description:
              'Unique for the recipient. It is used by the tab element to indicate which recipient is to sign the Document.',
          })
          .exactOptional(),
        returnUrl: z
          .string()
          .meta({
            description:
              '(Required) The URL to which the user should be redirected\nafter the signing session has ended.\n\nMaximum Length: 470 characters. If the `returnUrl` exceeds this\nlimit, the user is redirected to a truncated URL\nBe sure to include `https://` in the URL\nor redirecting might fail on some browsers.\n\n\nWhen DocuSign redirects to\nthis URL, it will include an `event` query parameter that your app can use:\n\n* `access_code_failed`: Recipient used incorrect access code.\n* `cancel`: Recipient canceled the signing operation,\n  possibly by using the **Finish Later** option.\n* `decline`: Recipient declined to sign.\n* `exception`: A system error occurred during the signing process.\n* `fax_pending`: Recipient has a fax pending.\n* `id_check_failed`: Recipient failed an ID check.\n* `session_timeout`: The session timed out. An account can control this timeout by using the **Signer Session Timeout** option.\n* `signing_complete`: The recipient completed the signing ceremony.\n* `ttl_expired`: The Time To Live token for the envelope has expired.\n  After being successfully invoked, these tokens expire\n  after 5 minutes or if the envelope is voided.\n* `viewing_complete`: The recipient completed viewing an envelope\n  that is in a read-only/terminal state,\n  such as completed, declined, or voided.\n\n',
          })
          .exactOptional(),
        securityDomain: z
          .string()
          .meta({ description: 'The domain in which the user authenticated.' })
          .exactOptional(),
        userId: z
          .string()
          .meta({
            description:
              'The user ID of the recipient. You can use either the user ID or email and user name to identify the recipient. \n\nIf `userId` is used and a `clientUserId` is provided, the value in the `userId` property must match a `recipientId` (which you can retrieve with a GET recipients call) for the envelope. \n\nIf a `userId` is used and a `clientUserId` is not provided, the `userId` must match the user ID of the authenticating user.',
          })
          .exactOptional(),
        userName: z
          .string()
          .meta({
            description:
              'The username of the recipient. You can use either `email` and `userName` or `userId` to identify the recipient.',
          })
          .exactOptional(),
        xFrameOptions: z
          .string()
          .meta({
            description:
              'Specifies whether a browser should be allowed to render a page in a frame or IFrame. Setting this property ensures that your content is not embedded into unauthorized pages or frames.\n\nValid values are:\n\n- `deny`: The page cannot be displayed in a frame.\n- `same_origin`: The page can only be displayed in a frame on the same origin as the page itself.\n- `allow_from`: The page can only be displayed in a frame on the origin specified by the `xFrameOptionsAllowFromUrl` property.',
          })
          .exactOptional(),
        xFrameOptionsAllowFromUrl: z
          .string()
          .meta({
            description:
              'When the value of `xFrameOptions` is `allow_from`, this property specifies the origin on which the page is allowed to display in a frame. If the value of `xFrameOptions` is `allow_from`, you must include a value for this property.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdViewsRecipientPreview: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        assertionId: z
          .string()
          .meta({
            description:
              'A unique identifier of the authentication event executed by the client application.',
          })
          .exactOptional(),
        authenticationInstant: z
          .string()
          .meta({
            description:
              'A sender-generated value that indicates the date and time that the signer was authenticated.',
          })
          .exactOptional(),
        authenticationMethod: z
          .string()
          .meta({
            description:
              'Required. Choose a value that most closely matches the technique your application used to authenticate the recipient / signer. \n\nChoose a value from this list: \n* Biometric \n* Email\n* HTTPBasicAuth\n* Kerberos\n* KnowledgeBasedAuth\n* None\n* PaperDocuments\n* Password\n* RSASecureID\n* SingleSignOn_CASiteminder\n* SingleSignOn_InfoCard\n* SingleSignOn_MicrosoftActiveDirectory\n* SingleSignOn_Other\n* SingleSignOn_Passport\n* SingleSignOn_SAML\n* Smartcard\n* SSLMutualAuth\n* X509Certificate\n\nThis information is included in the Certificate of Completion.',
          })
          .exactOptional(),
        clientURLs: RecipientTokenClientURLsSchema.exactOptional(),
        pingFrequency: z
          .string()
          .meta({
            description:
              'Only used if `pingUrl` is specified. This is the interval, in seconds, between pings on the `pingUrl`.  The default is `300` seconds. Valid values are 60-1200 seconds.',
          })
          .exactOptional(),
        pingUrl: z
          .string()
          .meta({
            description:
              'The client URL that the DocuSign Signing experience should ping to indicate to the client that Signing is active. An HTTP GET call is executed against the client. The response from the client is ignored. The intent is for the client to reset its session timer when the request is received.',
          })
          .exactOptional(),
        recipientId: z
          .string()
          .meta({
            description:
              'Unique for the recipient. It is used by the tab element to indicate which recipient is to sign the Document.',
          })
          .exactOptional(),
        returnUrl: z
          .string()
          .meta({ description: 'This property is not supported.' })
          .exactOptional(),
        securityDomain: z
          .string()
          .meta({ description: 'The domain in which the user authenticated.' })
          .exactOptional(),
        xFrameOptions: z
          .string()
          .meta({
            description:
              'Specifies whether a browser should be allowed to render a page in a frame or IFrame. Setting this property ensures that your content is not embedded into unauthorized pages or frames.\n\nValid values are:\n\n- `deny`: The page cannot be displayed in a frame.\n- `same_origin`: The page can only be displayed in a frame on the same origin as the page itself.\n- `allow_from`: The page can only be displayed in a frame on the origin specified by the `xFrameOptionsAllowFromUrl` property.',
          })
          .exactOptional(),
        xFrameOptionsAllowFromUrl: z
          .string()
          .meta({
            description:
              'When the value of `xFrameOptions` is `allow_from`, this property specifies the origin on which the page is allowed to display in a frame. If the value of `xFrameOptions` is `allow_from`, you must include a value for this property.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdViewsSender: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        returnUrl: z
          .string()
          .meta({
            description:
              'The URL to which the user should be redirected after the editing session is complete. It must be an absolute URL (e.g. `https://www.example.com` not `www.example.com`).\n\nThe maximum length is 470 characters. If the value exceeds this limit, the user is redirected to a truncated URL.\n\n**Note:** If this property is not provided, the user will have full access to the sending account.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdViewsShared: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        assertionId: z
          .string()
          .meta({
            description:
              'A unique identifier of the authentication event executed by the client application.',
          })
          .exactOptional(),
        authenticationInstant: z
          .string()
          .meta({
            description:
              'A sender-generated value that indicates the date and time that the signer was authenticated.',
          })
          .exactOptional(),
        authenticationMethod: z
          .string()
          .meta({
            description:
              'Required. Choose a value that most closely matches the technique your application used to authenticate the recipient / signer. \n\nChoose a value from this list: \n* Biometric \n* Email\n* HTTPBasicAuth\n* Kerberos\n* KnowledgeBasedAuth\n* None\n* PaperDocuments\n* Password\n* RSASecureID\n* SingleSignOn_CASiteminder\n* SingleSignOn_InfoCard\n* SingleSignOn_MicrosoftActiveDirectory\n* SingleSignOn_Other\n* SingleSignOn_Passport\n* SingleSignOn_SAML\n* Smartcard\n* SSLMutualAuth\n* X509Certificate\n\nThis information is included in the Certificate of Completion.',
          })
          .exactOptional(),
        clientURLs: RecipientTokenClientURLsSchema.exactOptional(),
        clientUserId: z
          .string()
          .meta({
            description:
              "A sender-created value. If provided, the recipient is treated as an embedded (captive) recipient or signer.\n\nUse your application's client ID (user ID) for the recipient. Doing so enables the details of your application's authentication of the recipient to be connected to the recipient's signature if the signature is disputed or repudiated.\n\nMaximum length: 100 characters.",
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description:
              '(Required) Specifies the email of the recipient. You can use either `email` and `userName` or `userId` to identify the recipient.',
          })
          .exactOptional(),
        frameAncestors: z.array(z.string()).meta({ description: '' }).exactOptional(),
        messageOrigins: z.array(z.string()).meta({ description: '' }).exactOptional(),
        pingFrequency: z
          .string()
          .meta({
            description:
              'Only used if `pingUrl` is specified. This is the interval, in seconds, between pings on the `pingUrl`.  The default is `300` seconds. Valid values are 60-1200 seconds.',
          })
          .exactOptional(),
        pingUrl: z
          .string()
          .meta({
            description:
              'The client URL that the DocuSign Signing experience should ping to indicate to the client that Signing is active. An HTTP GET call is executed against the client. The response from the client is ignored. The intent is for the client to reset its session timer when the request is received.',
          })
          .exactOptional(),
        recipientId: z
          .string()
          .meta({
            description:
              'Unique for the recipient. It is used by the tab element to indicate which recipient is to sign the Document.',
          })
          .exactOptional(),
        returnUrl: z
          .string()
          .meta({
            description:
              '(Required) The URL to which the user should be redirected\nafter the signing session has ended.\n\nMaximum Length: 470 characters. If the `returnUrl` exceeds this\nlimit, the user is redirected to a truncated URL\nBe sure to include `https://` in the URL\nor redirecting might fail on some browsers.\n\n\nWhen DocuSign redirects to\nthis URL, it will include an `event` query parameter that your app can use:\n\n* `access_code_failed`: Recipient used incorrect access code.\n* `cancel`: Recipient canceled the signing operation,\n  possibly by using the **Finish Later** option.\n* `decline`: Recipient declined to sign.\n* `exception`: A system error occurred during the signing process.\n* `fax_pending`: Recipient has a fax pending.\n* `id_check_failed`: Recipient failed an ID check.\n* `session_timeout`: The session timed out. An account can control this timeout by using the **Signer Session Timeout** option.\n* `signing_complete`: The recipient completed the signing ceremony.\n* `ttl_expired`: The Time To Live token for the envelope has expired.\n  After being successfully invoked, these tokens expire\n  after 5 minutes or if the envelope is voided.\n* `viewing_complete`: The recipient completed viewing an envelope\n  that is in a read-only/terminal state,\n  such as completed, declined, or voided.\n\n',
          })
          .exactOptional(),
        securityDomain: z
          .string()
          .meta({ description: 'The domain in which the user authenticated.' })
          .exactOptional(),
        userId: z
          .string()
          .meta({
            description:
              'The user ID of the recipient. You can use either the user ID or email and user name to identify the recipient. \n\nIf `userId` is used and a `clientUserId` is provided, the value in the `userId` property must match a `recipientId` (which you can retrieve with a GET recipients call) for the envelope. \n\nIf a `userId` is used and a `clientUserId` is not provided, the `userId` must match the user ID of the authenticating user.',
          })
          .exactOptional(),
        userName: z
          .string()
          .meta({
            description:
              'The username of the recipient. You can use either `email` and `userName` or `userId` to identify the recipient.',
          })
          .exactOptional(),
        xFrameOptions: z
          .string()
          .meta({
            description:
              'Specifies whether a browser should be allowed to render a page in a frame or IFrame. Setting this property ensures that your content is not embedded into unauthorized pages or frames.\n\nValid values are:\n\n- `deny`: The page cannot be displayed in a frame.\n- `same_origin`: The page can only be displayed in a frame on the same origin as the page itself.\n- `allow_from`: The page can only be displayed in a frame on the origin specified by the `xFrameOptionsAllowFromUrl` property.',
          })
          .exactOptional(),
        xFrameOptionsAllowFromUrl: z
          .string()
          .meta({
            description:
              'When the value of `xFrameOptions` is `allow_from`, this property specifies the origin on which the page is allowed to display in a frame. If the value of `xFrameOptions` is `allow_from`, you must include a value for this property.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdWorkflow: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdWorkflow: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        currentWorkflowStepId: z
          .string()
          .meta({
            description:
              'The `workflowStepId` of the current step.\nThis is not an index into the `workflowSteps` array in this object.\nSee the `workflowStep` object.',
          })
          .exactOptional(),
        resumeDate: z
          .string()
          .meta({
            description:
              'The ISO 8601 timestamp of when the envelope is scheduled to be sent, if applicable. Its value is the maximum of the `resumeDate` property on `scheduledSending` and the `resumeDate` property on the current `workflowStep`.\n\nThis property is read-only.',
          })
          .exactOptional(),
        scheduledSending: ScheduledSendingSchema.exactOptional(),
        workflowStatus: z
          .string()
          .meta({
            description:
              'The status of the workflow:\n\n- `paused` if the workflow is paused\n- `in_progress` if the workflow is in progress',
          })
          .exactOptional(),
        workflowSteps: z
          .array(WorkflowStepSchema)
          .meta({ description: 'An array of workflow steps.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdWorkflow: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowScheduledSending: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowScheduledSending: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        bulkListId: z
          .string()
          .meta({
            description:
              'The ID of the bulk list. Set this optional value to use scheduled sending with a bulk send operation.',
          })
          .exactOptional(),
        resumeDate: z
          .string()
          .meta({
            description:
              'The timestamp of when the envelope is scheduled to be sent in ISO 8601 format.\n\nThis property is read-only.\n',
          })
          .exactOptional(),
        rules: z
          .array(EnvelopeDelayRuleSchema)
          .meta({
            description:
              'User-specified rules indicating how and when the envelope should be scheduled for sending. Only one rule may be specified.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Status of the scheduled sending job. Valid values:\n\n* `pending`: The envelope has not yet been sent and the scheduled sending delay has not been initiated.\n* `started`: The sender has initiated the sending process. The delay has not elapsed, so the envelope has not yet been sent to the first recipient.\n* `completed`: The delay has elapsed and the envelope has been sent to the first recipient.\n\nThis property is read-only.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowScheduledSending: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowSteps: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        action: z
          .string()
          .meta({
            description:
              'Indicates the action to perform. Valid values:\n\n- `pause_before`: The workflow should pause before the trigger described by `triggerOnItem` is reached.\n',
          })
          .exactOptional(),
        completedDate: z
          .string()
          .meta({
            description:
              'The timestamp of when the workflow step transitioned to `completed` status.\n\nThis property is read-only.',
          })
          .exactOptional(),
        delayedRouting: DelayedRoutingSchema.exactOptional(),
        itemId: z
          .string()
          .meta({ description: 'The unique ID of the item being triggered.' })
          .exactOptional(),
        recipientRouting: RecipientRoutingSchema.exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'The status of the step. Valid values:\n\n- `inactive`\n- `in_progress`\n- `paused`\n- `pending`\n- `completed`\n\nThis property is read-only.',
          })
          .exactOptional(),
        triggerOnItem: z
          .string()
          .meta({
            description:
              'The type of item that triggers this workflow step. Valid values:\n\n* `routing_order`',
          })
          .exactOptional(),
        triggeredDate: z
          .string()
          .meta({
            description:
              'The timestamp of when the workflow step transitioned to `in_progress` status.\n\nThis property is read-only.',
          })
          .exactOptional(),
        workflowStepId: z
          .string()
          .meta({
            description:
              'A unique identifier for this workflow step.\n\nThis property is read-only.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsWorkflowStepId: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string(), workflowStepId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsWorkflowStepId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        workflowStepId: z.string(),
        action: z
          .string()
          .meta({
            description:
              'Indicates the action to perform. Valid values:\n\n- `pause_before`: The workflow should pause before the trigger described by `triggerOnItem` is reached.\n',
          })
          .exactOptional(),
        completedDate: z
          .string()
          .meta({
            description:
              'The timestamp of when the workflow step transitioned to `completed` status.\n\nThis property is read-only.',
          })
          .exactOptional(),
        delayedRouting: DelayedRoutingSchema.exactOptional(),
        itemId: z
          .string()
          .meta({ description: 'The unique ID of the item being triggered.' })
          .exactOptional(),
        recipientRouting: RecipientRoutingSchema.exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'The status of the step. Valid values:\n\n- `inactive`\n- `in_progress`\n- `paused`\n- `pending`\n- `completed`\n\nThis property is read-only.',
          })
          .exactOptional(),
        triggerOnItem: z
          .string()
          .meta({
            description:
              'The type of item that triggers this workflow step. Valid values:\n\n* `routing_order`',
          })
          .exactOptional(),
        triggeredDate: z
          .string()
          .meta({
            description:
              'The timestamp of when the workflow step transitioned to `in_progress` status.\n\nThis property is read-only.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsWorkflowStepId: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string(), workflowStepId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsWorkflowStepIdDelayedRouting: t.procedure
    .input(z.object({ accountId: z.string(), envelopeId: z.string(), workflowStepId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsWorkflowStepIdDelayedRouting: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        workflowStepId: z.string(),
        resumeDate: z
          .string()
          .meta({
            description:
              'The ISO 8601 timestamp of when the envelope is scheduled to be sent to the recipients associated with the workflow step. This property is `null` if the workflow step has not been initiated.\n\nThis property is read-only.\n',
          })
          .exactOptional(),
        rules: z
          .array(EnvelopeDelayRuleSchema)
          .meta({
            description:
              'User-specified rules indicating how and when the envelope should sent for the workflow step and its associated recipients. Only one rule may be specified.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              "Status of the delayed routing step. Valid values:\n\n* `pending`: The workflow step has not been reached and the delay has not been initiated.\n* `started`: The workflow step has begun and the delay is in progress. The envelope has not yet been sent to the workflow step's recipients.\n* `completed`: The delay has elapsed and the envelope has been sent to the workflow step's recipients.\n\nThis property is read-only.",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsWorkflowStepIdDelayedRouting:
    t.procedure
      .input(
        z.object({ accountId: z.string(), envelopeId: z.string(), workflowStepId: z.string() }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV21AccountsAccountIdFavoriteTemplates: t.procedure
    .input(z.object({ accountId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdFavoriteTemplates: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        errorDetails: ErrorDetailsSchema.exactOptional(),
        favoriteTemplates: z
          .array(FavoriteTemplatesContentItemSchema)
          .meta({ description: 'The favorite templates acted upon by the call.' })
          .exactOptional(),
        templatesUpdatedCount: z
          .int32()
          .meta({
            description:
              'The number of templates successfully updated by the call. This property is read-only.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdFavoriteTemplates: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        errorDetails: ErrorDetailsSchema.exactOptional(),
        favoriteTemplates: z
          .array(FavoriteTemplatesContentItemSchema)
          .meta({ description: 'The favorite templates acted upon by the call.' })
          .exactOptional(),
        templatesUpdatedCount: z
          .int32()
          .meta({
            description:
              'The number of templates successfully updated by the call. This property is read-only.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdFolders: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        count: z.string().exactOptional(),
        include: z.string().exactOptional(),
        include_items: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        sub_folder_depth: z.string().exactOptional(),
        template: z.string().exactOptional(),
        user_filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdFoldersFolderId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        folderId: z.string(),
        from_date: z.string().exactOptional(),
        include_items: z.string().exactOptional(),
        owner_email: z.string().exactOptional(),
        owner_name: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        status: z.string().exactOptional(),
        to_date: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdFoldersFolderId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        folderId: z.string(),
        envelopeIds: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of envelope IDs.' })
          .exactOptional(),
        folders: z
          .array(FolderSchema)
          .meta({ description: 'A list of folder objects.' })
          .exactOptional(),
        fromFolderId: z
          .string()
          .meta({ description: ' The ID of the folder that the envelope is being moved from.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdGroups: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        count: z.string().exactOptional(),
        group_type: z.string().exactOptional(),
        include_usercount: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdGroups: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        endPosition: z
          .string()
          .meta({ description: 'The last index position in the result set. ' })
          .exactOptional(),
        groups: z
          .array(GroupSchema)
          .meta({
            description: 'A collection group objects containing information about the groups.',
          })
          .exactOptional(),
        nextUri: z
          .string()
          .meta({
            description:
              'The URI for the next chunk of records based on the search request. It is `null` if this is the last set of results for the search. ',
          })
          .exactOptional(),
        previousUri: z
          .string()
          .meta({
            description:
              'The URI for the prior chunk of records based on the search request. It is `null` if this is the first set of results for the search. ',
          })
          .exactOptional(),
        resultSetSize: z
          .string()
          .meta({
            description:
              'The number of results in this response. Because you can filter which entries are included in the response, this value is always less than or equal to the `totalSetSize`.',
          })
          .exactOptional(),
        startPosition: z
          .string()
          .meta({ description: 'The starting index position of the current result set.' })
          .exactOptional(),
        totalSetSize: z
          .string()
          .meta({
            description:
              'The total number of items in the result set. This value is always greater than or equal to the value of `resultSetSize`.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdGroups: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        endPosition: z
          .string()
          .meta({ description: 'The last index position in the result set. ' })
          .exactOptional(),
        groups: z
          .array(GroupSchema)
          .meta({
            description: 'A collection group objects containing information about the groups.',
          })
          .exactOptional(),
        nextUri: z
          .string()
          .meta({
            description:
              'The URI for the next chunk of records based on the search request. It is `null` if this is the last set of results for the search. ',
          })
          .exactOptional(),
        previousUri: z
          .string()
          .meta({
            description:
              'The URI for the prior chunk of records based on the search request. It is `null` if this is the first set of results for the search. ',
          })
          .exactOptional(),
        resultSetSize: z
          .string()
          .meta({
            description:
              'The number of results in this response. Because you can filter which entries are included in the response, this value is always less than or equal to the `totalSetSize`.',
          })
          .exactOptional(),
        startPosition: z
          .string()
          .meta({ description: 'The starting index position of the current result set.' })
          .exactOptional(),
        totalSetSize: z
          .string()
          .meta({
            description:
              'The total number of items in the result set. This value is always greater than or equal to the value of `resultSetSize`.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdGroups: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        endPosition: z
          .string()
          .meta({ description: 'The last index position in the result set. ' })
          .exactOptional(),
        groups: z
          .array(GroupSchema)
          .meta({
            description: 'A collection group objects containing information about the groups.',
          })
          .exactOptional(),
        nextUri: z
          .string()
          .meta({
            description:
              'The URI for the next chunk of records based on the search request. It is `null` if this is the last set of results for the search. ',
          })
          .exactOptional(),
        previousUri: z
          .string()
          .meta({
            description:
              'The URI for the prior chunk of records based on the search request. It is `null` if this is the first set of results for the search. ',
          })
          .exactOptional(),
        resultSetSize: z
          .string()
          .meta({
            description:
              'The number of results in this response. Because you can filter which entries are included in the response, this value is always less than or equal to the `totalSetSize`.',
          })
          .exactOptional(),
        startPosition: z
          .string()
          .meta({ description: 'The starting index position of the current result set.' })
          .exactOptional(),
        totalSetSize: z
          .string()
          .meta({
            description:
              'The total number of items in the result set. This value is always greater than or equal to the value of `resultSetSize`.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdGroupsGroupIdBrands: t.procedure
    .input(z.object({ accountId: z.string(), groupId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdGroupsGroupIdBrands: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        groupId: z.string(),
        brands: z
          .array(BrandRequestSchema)
          .meta({ description: 'A list of brands.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdGroupsGroupIdBrands: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        groupId: z.string(),
        brands: z
          .array(BrandRequestSchema)
          .meta({ description: 'A list of brands.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdGroupsGroupIdUsers: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        groupId: z.string(),
        count: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdGroupsGroupIdUsers: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        groupId: z.string(),
        users: z
          .array(UserInfoSchema)
          .meta({
            description:
              'An array of `userInfo` objects containing information about the users in the group.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdGroupsGroupIdUsers: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        groupId: z.string(),
        users: z
          .array(UserInfoSchema)
          .meta({
            description:
              'An array of `userInfo` objects containing information about the users in the group.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdIdentityVerification: t.procedure
    .input(z.object({ accountId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdPaymentGatewayAccounts: t.procedure
    .input(z.object({ accountId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdPermissionProfiles: t.procedure
    .input(z.object({ accountId: z.string(), include: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdPermissionProfiles: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        include: z.string().exactOptional(),
        modifiedByUsername: z
          .string()
          .meta({
            description: 'The username of the user who last modified the permission profile.',
          })
          .exactOptional(),
        modifiedDateTime: z
          .string()
          .meta({ description: 'The date and time when the permission profile was last modified.' })
          .exactOptional(),
        permissionProfileId: z
          .string()
          .meta({
            description:
              'The ID of the permission profile.\n\nUse [AccountPermissionProfiles: list](/docs/esign-rest-api/reference/accounts/accountpermissionprofiles/list/)\nto get a list of permission profiles and their IDs.\n\nYou can also download a CSV file of all permission profiles\nand their IDs from the **Settings > Permission Profiles** page\nof your eSignature account page.\n',
          })
          .exactOptional(),
        permissionProfileName: z
          .string()
          .meta({
            description:
              'The name of the account permission profile. \n\nExample: `Account Administrator`',
          })
          .exactOptional(),
        settings: AccountRoleSettingsSchema.exactOptional(),
        userCount: z
          .string()
          .meta({
            description:
              'The total number of users in the group associated with the account permission profile.',
          })
          .exactOptional(),
        users: z
          .array(UserInformationSchema)
          .meta({
            description:
              'A list of user objects containing information about the users who are associated with the account permission profile.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdPermissionProfilesPermissionProfileId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        permissionProfileId: z.string(),
        include: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdPermissionProfilesPermissionProfileId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        permissionProfileId: z.string(),
        include: z.string().exactOptional(),
        modifiedByUsername: z
          .string()
          .meta({
            description: 'The username of the user who last modified the permission profile.',
          })
          .exactOptional(),
        modifiedDateTime: z
          .string()
          .meta({ description: 'The date and time when the permission profile was last modified.' })
          .exactOptional(),
        permissionProfileName: z
          .string()
          .meta({
            description:
              'The name of the account permission profile. \n\nExample: `Account Administrator`',
          })
          .exactOptional(),
        settings: AccountRoleSettingsSchema.exactOptional(),
        userCount: z
          .string()
          .meta({
            description:
              'The total number of users in the group associated with the account permission profile.',
          })
          .exactOptional(),
        users: z
          .array(UserInformationSchema)
          .meta({
            description:
              'A list of user objects containing information about the users who are associated with the account permission profile.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdPermissionProfilesPermissionProfileId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        permissionProfileId: z.string(),
        move_users_to: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdPowerforms: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        from_date: z.string().exactOptional(),
        order: z.string().exactOptional(),
        order_by: z.string().exactOptional(),
        search_fields: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        to_date: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdPowerforms: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        createdBy: z
          .string()
          .meta({ description: 'The ID of the user who created the PowerForm.' })
          .exactOptional(),
        createdDateTime: z
          .string()
          .meta({ description: 'The UTC DateTime when the item was created.' })
          .exactOptional(),
        emailBody: z
          .string()
          .meta({
            description:
              'The body of the email message sent to the recipients. \n\nMaximum length: 10000 characters.',
          })
          .exactOptional(),
        emailSubject: z
          .string()
          .meta({
            description:
              'The subject line of the email message that is sent to all recipients.\n\nFor information about adding merge field information to the email subject, see [Template Email Subject Merge Fields](/docs/esign-rest-api/reference/templates/templates/create/#template-email-subject-merge-fields).\n\n**Note:** The subject line is limited to 100 characters, including any merged fields.It is not truncated. It is an error if the text is longer than 100 characters.\n',
          })
          .exactOptional(),
        envelopes: z.array(EnvelopeSchema).meta({ description: '' }).exactOptional(),
        errorDetails: ErrorDetailsSchema.exactOptional(),
        instructions: z
          .string()
          .meta({
            description:
              'The instructions that display on the landing page for the first recipient. These instructions are important if the recipient accesses the PowerForm by a method other than email. If instructions are entered, they display as an introduction after the recipient accesses the PowerForm.  Limit: 2000 characters.',
          })
          .exactOptional(),
        isActive: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the PowerForm is active and can be sent to recipients. This is the default value.\n\nWhen **false,** the PowerForm cannot be emailed or accessed by a recipient, even if they arrive at the PowerForm URL. \n\nIf a recipient attempts to sign an inactive PowerForm, an error message informs the recipient that the document is not active and suggests that they contact the sender.\n',
          })
          .exactOptional(),
        lastUsed: z
          .string()
          .meta({ description: 'The UTC DateTime when the PowerForm was last used.' })
          .exactOptional(),
        limitUseInterval: z
          .string()
          .meta({
            description:
              'The length of time before the same recipient can sign the same PowerForm. This property is used in combination with the `limitUseIntervalUnits` property.',
          })
          .exactOptional(),
        limitUseIntervalEnabled: z
          .string()
          .meta({ description: 'When **true,** the `limitUseInterval` is enabled.' })
          .exactOptional(),
        limitUseIntervalUnits: z
          .string()
          .meta({
            description:
              'The units associated with the `limitUseInterval`. Valid values are:\n\n- `minutes`\n- `hours\n- `days`\n- `weeks`\n- `months`\n\nFor example, to limit a recipient to signing once per year, set the `limitUseInterval` to 365 and the `limitUseIntervalUnits` to `days`.\n',
          })
          .exactOptional(),
        maxUseEnabled: z
          .string()
          .meta({
            description: 'When **true,** you can set a maximum number of uses for the PowerForm.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the PowerForm.' }).exactOptional(),
        powerFormId: z.string().meta({ description: 'The ID of the PowerForm.' }).exactOptional(),
        powerFormUrl: z
          .string()
          .meta({ description: 'The URL for the PowerForm.' })
          .exactOptional(),
        recipients: z
          .array(PowerFormRecipientSchema)
          .meta({
            description:
              'An array of recipient objects that provides details about the recipients of the envelope.',
          })
          .exactOptional(),
        senderName: z.string().meta({ description: "The sender's name." }).exactOptional(),
        senderUserId: z.string().meta({ description: 'The ID of the sender.' }).exactOptional(),
        signingMode: z
          .string()
          .meta({
            description:
              "The signing mode to use. Valid values are:\n \n- `email`: Verifies the recipient's identity using email authentication before the recipient can sign a document. The recipient enters their email address and then clicks **Begin Signing** to begin the signing process. The system then sends an email message with a validation code for the PowerForm to the recipient. If the recipient does not provide a valid email address, they cannot open and sign the document.  \n- `direct`: Does not require any verification. After a recipient enters their email address and clicks **Begin Signing,** a new browser tab opens and the recipient can immediately begin the signing process. Because the recipient's identity is not verified by using email authentication, we strongly recommend that you only use the `direct` signing mode when the PowerForm is accessible behind a secure portal where the recipient's identity is already authenticated, or where another form of authentication is specified for the recipient in the DocuSign template (for example, an access code, phone authentication, or ID check).  \n\n**Note:** In the account settings, `enablePowerFormDirect` must be **true** to use `direct` as the `signingMode`.",
          })
          .exactOptional(),
        templateId: z
          .string()
          .meta({ description: 'The ID of the template used to create the PowerForm.' })
          .exactOptional(),
        templateName: z
          .string()
          .meta({ description: 'The name of the template used to create the PowerForm.' })
          .exactOptional(),
        timesUsed: z
          .string()
          .meta({ description: 'The number of times the PowerForm has been used. ' })
          .exactOptional(),
        uri: z.string().meta({ description: 'The URI for the PowerForm.' }).exactOptional(),
        usesRemaining: z
          .string()
          .meta({ description: 'The number of times the PowerForm can still be used.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdPowerforms: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        powerForms: z
          .array(PowerFormSchema)
          .meta({ description: 'An array of PowerForm objects.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdPowerformsSenders: t.procedure
    .input(z.object({ accountId: z.string(), start_position: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdPowerformsPowerFormId: t.procedure
    .input(z.object({ accountId: z.string(), powerFormId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdPowerformsPowerFormId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        powerFormId: z.string(),
        createdBy: z
          .string()
          .meta({ description: 'The ID of the user who created the PowerForm.' })
          .exactOptional(),
        createdDateTime: z
          .string()
          .meta({ description: 'The UTC DateTime when the item was created.' })
          .exactOptional(),
        emailBody: z
          .string()
          .meta({
            description:
              'The body of the email message sent to the recipients. \n\nMaximum length: 10000 characters.',
          })
          .exactOptional(),
        emailSubject: z
          .string()
          .meta({
            description:
              'The subject line of the email message that is sent to all recipients.\n\nFor information about adding merge field information to the email subject, see [Template Email Subject Merge Fields](/docs/esign-rest-api/reference/templates/templates/create/#template-email-subject-merge-fields).\n\n**Note:** The subject line is limited to 100 characters, including any merged fields.It is not truncated. It is an error if the text is longer than 100 characters.\n',
          })
          .exactOptional(),
        envelopes: z.array(EnvelopeSchema).meta({ description: '' }).exactOptional(),
        errorDetails: ErrorDetailsSchema.exactOptional(),
        instructions: z
          .string()
          .meta({
            description:
              'The instructions that display on the landing page for the first recipient. These instructions are important if the recipient accesses the PowerForm by a method other than email. If instructions are entered, they display as an introduction after the recipient accesses the PowerForm.  Limit: 2000 characters.',
          })
          .exactOptional(),
        isActive: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the PowerForm is active and can be sent to recipients. This is the default value.\n\nWhen **false,** the PowerForm cannot be emailed or accessed by a recipient, even if they arrive at the PowerForm URL. \n\nIf a recipient attempts to sign an inactive PowerForm, an error message informs the recipient that the document is not active and suggests that they contact the sender.\n',
          })
          .exactOptional(),
        lastUsed: z
          .string()
          .meta({ description: 'The UTC DateTime when the PowerForm was last used.' })
          .exactOptional(),
        limitUseInterval: z
          .string()
          .meta({
            description:
              'The length of time before the same recipient can sign the same PowerForm. This property is used in combination with the `limitUseIntervalUnits` property.',
          })
          .exactOptional(),
        limitUseIntervalEnabled: z
          .string()
          .meta({ description: 'When **true,** the `limitUseInterval` is enabled.' })
          .exactOptional(),
        limitUseIntervalUnits: z
          .string()
          .meta({
            description:
              'The units associated with the `limitUseInterval`. Valid values are:\n\n- `minutes`\n- `hours\n- `days`\n- `weeks`\n- `months`\n\nFor example, to limit a recipient to signing once per year, set the `limitUseInterval` to 365 and the `limitUseIntervalUnits` to `days`.\n',
          })
          .exactOptional(),
        maxUseEnabled: z
          .string()
          .meta({
            description: 'When **true,** you can set a maximum number of uses for the PowerForm.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the PowerForm.' }).exactOptional(),
        powerFormUrl: z
          .string()
          .meta({ description: 'The URL for the PowerForm.' })
          .exactOptional(),
        recipients: z
          .array(PowerFormRecipientSchema)
          .meta({
            description:
              'An array of recipient objects that provides details about the recipients of the envelope.',
          })
          .exactOptional(),
        senderName: z.string().meta({ description: "The sender's name." }).exactOptional(),
        senderUserId: z.string().meta({ description: 'The ID of the sender.' }).exactOptional(),
        signingMode: z
          .string()
          .meta({
            description:
              "The signing mode to use. Valid values are:\n \n- `email`: Verifies the recipient's identity using email authentication before the recipient can sign a document. The recipient enters their email address and then clicks **Begin Signing** to begin the signing process. The system then sends an email message with a validation code for the PowerForm to the recipient. If the recipient does not provide a valid email address, they cannot open and sign the document.  \n- `direct`: Does not require any verification. After a recipient enters their email address and clicks **Begin Signing,** a new browser tab opens and the recipient can immediately begin the signing process. Because the recipient's identity is not verified by using email authentication, we strongly recommend that you only use the `direct` signing mode when the PowerForm is accessible behind a secure portal where the recipient's identity is already authenticated, or where another form of authentication is specified for the recipient in the DocuSign template (for example, an access code, phone authentication, or ID check).  \n\n**Note:** In the account settings, `enablePowerFormDirect` must be **true** to use `direct` as the `signingMode`.",
          })
          .exactOptional(),
        templateId: z
          .string()
          .meta({ description: 'The ID of the template used to create the PowerForm.' })
          .exactOptional(),
        templateName: z
          .string()
          .meta({ description: 'The name of the template used to create the PowerForm.' })
          .exactOptional(),
        timesUsed: z
          .string()
          .meta({ description: 'The number of times the PowerForm has been used. ' })
          .exactOptional(),
        uri: z.string().meta({ description: 'The URI for the PowerForm.' }).exactOptional(),
        usesRemaining: z
          .string()
          .meta({ description: 'The number of times the PowerForm can still be used.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdPowerformsPowerFormId: t.procedure
    .input(z.object({ accountId: z.string(), powerFormId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdPowerformsPowerFormIdFormData: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        powerFormId: z.string(),
        data_layout: z.string().exactOptional(),
        from_date: z.string().exactOptional(),
        to_date: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdRecipientNames: t.procedure
    .input(z.object({ accountId: z.string(), email: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSeals: t.procedure.input(z.object({ accountId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV21AccountsAccountIdSearchFoldersSearchFolderId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        searchFolderId: z.string(),
        all: z.string().exactOptional(),
        count: z.string().exactOptional(),
        from_date: z.string().exactOptional(),
        include_recipients: z.string().exactOptional(),
        order: z.string().exactOptional(),
        order_by: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        to_date: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSettings: t.procedure
    .input(z.object({ accountId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSettings: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        accessCodeFormat: AccessCodeFormatSchema.exactOptional(),
        accountDateTimeFormat: z
          .string()
          .meta({ description: 'UTC date/time format for the account.' })
          .exactOptional(),
        accountDateTimeFormatMetadata: SettingsMetadataSchema.exactOptional(),
        accountDefaultLanguage: z.string().meta({ description: '' }).exactOptional(),
        accountDefaultLanguageMetadata: SettingsMetadataSchema.exactOptional(),
        accountName: z.string().meta({ description: 'The name on the account.' }).exactOptional(),
        accountNameMetadata: SettingsMetadataSchema.exactOptional(),
        accountNotification: AccountNotificationSchema.exactOptional(),
        accountUISettings: AccountUISettingsSchema.exactOptional(),
        adoptSigConfig: z
          .string()
          .meta({
            description:
              'When **true,** [Signature Adoption Configuration](https://support.docusign.com/en/guides/ndse-admin-guide-signature-adopt-config) is enabled. \n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        adoptSigConfigMetadata: SettingsMetadataSchema.exactOptional(),
        advancedCorrect: z
          .string()
          .meta({
            description:
              'When **true,** the Advanced Correction feature is enabled for this account.',
          })
          .exactOptional(),
        advancedCorrectMetadata: SettingsMetadataSchema.exactOptional(),
        allowAccessCodeFormat: z
          .string()
          .meta({
            description:
              'When **true,** the configured [Access Code Format](/docs/esign-rest-api/reference/accounts/accounts/get/#accessCodeFormat) page is enabled for account administrators.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        allowAccessCodeFormatMetadata: SettingsMetadataSchema.exactOptional(),
        allowAccountManagementGranular: z
          .string()
          .meta({
            description:
              'When **true,** the account can be managed on a per-user basis.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        allowAccountManagementGranularMetadata: SettingsMetadataSchema.exactOptional(),
        allowAccountMemberNameChange: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether member names can be changed in the account.',
          })
          .exactOptional(),
        allowAccountMemberNameChangeMetadata: SettingsMetadataSchema.exactOptional(),
        allowAdvancedRecipientRoutingConditional: z
          .string()
          .meta({
            description:
              "When **true,** [Conditional Routing](https://support.docusign.com/en/guides/ndse-user-guide-conditional-recipients) is enabled for the account as part of DocuSign's Advanced Recipient Routing feature.",
          })
          .exactOptional(),
        allowAdvancedRecipientRoutingConditionalMetadata: SettingsMetadataSchema.exactOptional(),
        allowAgentNameEmailEdit: z
          .string()
          .meta({
            description:
              '  When **true,** an agent recipient can change the email addresses of recipients later in the signing order.\n',
          })
          .exactOptional(),
        allowAgentNameEmailEditMetadata: SettingsMetadataSchema.exactOptional(),
        allowAgreementActions: z.string().meta({ description: '' }).exactOptional(),
        allowAgreementActionsMetadata: SettingsMetadataSchema.exactOptional(),
        allowAgreementOrchestrationWorkflows: z.string().meta({ description: '' }).exactOptional(),
        allowAgreementOrchestrationWorkflowsMetadata: SettingsMetadataSchema.exactOptional(),
        allowAutoNavSettings: z
          .string()
          .meta({
            description: '  When **true,** auto-navigation can be enabled for this account.\n',
          })
          .exactOptional(),
        allowAutoNavSettingsMetadata: SettingsMetadataSchema.exactOptional(),
        allowAutoTagging: z
          .string()
          .meta({ description: ' When **true,** auto-tagging is enabled for the account.' })
          .exactOptional(),
        allowAutoTaggingMetadata: SettingsMetadataSchema.exactOptional(),
        allowBulkSend: z
          .string()
          .meta({
            description:
              'When **true,** bulk send functionality is enabled for the account.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        allowBulkSendMetadata: SettingsMetadataSchema.exactOptional(),
        allowCDWithdraw: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the customer can withdraw their consent to the consumer disclosure when they decline to sign documents. If these recipients sign documents sent to them from your account in the future, they will be required to agree to the terms in the disclosure. The default value is **false.**\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        allowCDWithdrawMetadata: SettingsMetadataSchema.exactOptional(),
        allowConnectHttpListenerConfigs: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether a Connect configuration can use HTTP listeners.',
          })
          .exactOptional(),
        allowConnectOAuthUI: z.string().meta({ description: '' }).exactOptional(),
        allowConnectSendFinishLater: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        allowConnectSendFinishLaterMetadata: SettingsMetadataSchema.exactOptional(),
        allowConnectUnifiedPayloadUI: z.string().meta({ description: '' }).exactOptional(),
        allowConsumerDisclosureOverride: z
          .string()
          .meta({
            description:
              'When **true,**\nthe account has the ability to change the\n[Consumer Disclosure](https://support.docusign.com/en/guides/ndse-admin-guide-legal-disclosure)\nsetting.\n',
          })
          .exactOptional(),
        allowConsumerDisclosureOverrideMetadata: SettingsMetadataSchema.exactOptional(),
        allowDataDownload: z
          .string()
          .meta({
            description:
              'When **true,** senders can download form data from the envelopes that they send.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        allowDataDownloadMetadata: SettingsMetadataSchema.exactOptional(),
        allowDelayedRouting: z
          .string()
          .meta({
            description:
              '"true" if the account has permission to use the scheduled sending feature to send envelopes at a specified datetime in the future, "false" otherwise.',
          })
          .exactOptional(),
        allowDelayedRoutingMetadata: SettingsMetadataSchema.exactOptional(),
        allowDelegatedSigning: z.string().meta({ description: '' }).exactOptional(),
        allowDelegatedSigningMetadata: SettingsMetadataSchema.exactOptional(),
        allowDocGenDocuments: z.string().meta({ description: '' }).exactOptional(),
        allowDocGenDocumentsMetadata: SettingsMetadataSchema.exactOptional(),
        allowDocumentDisclosures: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether disclosure documents can be included in envelopes.',
          })
          .exactOptional(),
        allowDocumentDisclosuresMetadata: SettingsMetadataSchema.exactOptional(),
        allowDocumentVisibility: z
          .string()
          .meta({
            description:
              'When **true,** the [Document Visibility](https://support.docusign.com/guides/ndse-user-guide-document-visibility) feature is enabled for the account.\n',
          })
          .exactOptional(),
        allowDocumentVisibilityMetadata: SettingsMetadataSchema.exactOptional(),
        allowDocumentsOnSignedEnvelopes: z
          .string()
          .meta({
            description:
              "Boolean that specifies whether notifications can include the envelope's signed document.",
          })
          .exactOptional(),
        allowDocumentsOnSignedEnvelopesMetadata: SettingsMetadataSchema.exactOptional(),
        allowEHankoStamps: z
          .string()
          .meta({
            description:
              'When **true,**\n[eHanko stamps](https://support.docusign.com/en/guides/ndse-user-guide-manage-your-stamps)\nare enabled.\n',
          })
          .exactOptional(),
        allowEHankoStampsMetadata: SettingsMetadataSchema.exactOptional(),
        allowENoteEOriginal: z
          .string()
          .meta({ description: 'Specifies whether eNote eOriginal integration is enabled.\n' })
          .exactOptional(),
        allowENoteEOriginalMetadata: SettingsMetadataSchema.exactOptional(),
        allowEnvelopeCorrect: z
          .string()
          .meta({
            description:
              'When **true,** the envelope correction feature is enabled.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        allowEnvelopeCorrectMetadata: SettingsMetadataSchema.exactOptional(),
        allowEnvelopeCustodyTransfer: z
          .string()
          .meta({
            description:
              'Specifies whether the account is able to\nmanage rules that [transfer ownership](https://support.docusign.com/en/guides/ndse-admin-guide-custody-transfer)\nof envelopes within the same account.\n\n\n\n',
          })
          .exactOptional(),
        allowEnvelopeCustodyTransferMetadata: SettingsMetadataSchema.exactOptional(),
        allowEnvelopeCustomFields: z
          .string()
          .meta({
            description:
              'Specifies whether\n[envelope custom fields](https://support.docusign.com/en/guides/ndse-user-guide-manage-custom-fields)\nare enabled.\n',
          })
          .exactOptional(),
        allowEnvelopeCustomFieldsMetadata: SettingsMetadataSchema.exactOptional(),
        allowEnvelopePublishReporting: z
          .string()
          .meta({
            description:
              'When **true,** envelope publishing reporting is enabled.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        allowEnvelopePublishReportingMetadata: SettingsMetadataSchema.exactOptional(),
        allowEnvelopeReporting: z
          .string()
          .meta({ description: 'Specifies whether the account has access to reports.\n' })
          .exactOptional(),
        allowEnvelopeReportingMetadata: SettingsMetadataSchema.exactOptional(),
        allowExpressSignerCertificate: z
          .string()
          .meta({
            description:
              'When **true,** signers are required to use Express Digital Signatures.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        allowExpressSignerCertificateMetadata: SettingsMetadataSchema.exactOptional(),
        allowExpression: z
          .string()
          .meta({
            description:
              'If the account plan does not include calculated fields, this setting allows an account to use them.\n\n',
          })
          .exactOptional(),
        allowExpressionMetadata: SettingsMetadataSchema.exactOptional(),
        allowExtendedSendingResourceFile: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether resource files can be used for extended sending.',
          })
          .exactOptional(),
        allowExtendedSendingResourceFileMetadata: SettingsMetadataSchema.exactOptional(),
        allowExternalLinkedAccounts: z.string().meta({ description: '' }).exactOptional(),
        allowExternalLinkedAccountsMetadata: SettingsMetadataSchema.exactOptional(),
        allowExternalSignaturePad: z
          .string()
          .meta({
            description:
              'When **true,** the account can\nconfigure and use signature pads for their recipients.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        allowExternalSignaturePadMetadata: SettingsMetadataSchema.exactOptional(),
        allowIDVForEUQualifiedSignatures: z.string().meta({ description: '' }).exactOptional(),
        allowIDVForEUQualifiedSignaturesMetadata: SettingsMetadataSchema.exactOptional(),
        allowIDVLevel1: z
          .string()
          .meta({
            description: 'When **true,** IDV Level 1 is allowed. The default value is **false.**',
          })
          .exactOptional(),
        allowIDVLevel1Metadata: SettingsMetadataSchema.exactOptional(),
        allowIDVLevel2: z.string().meta({ description: '' }).exactOptional(),
        allowIDVLevel2Metadata: SettingsMetadataSchema.exactOptional(),
        allowIDVLevel3: z.string().meta({ description: '' }).exactOptional(),
        allowIDVLevel3Metadata: SettingsMetadataSchema.exactOptional(),
        allowIDVPlatform: z.string().meta({ description: '' }).exactOptional(),
        allowIDVPlatformMetadata: SettingsMetadataSchema.exactOptional(),
        allowInPerson: z
          .string()
          .meta({
            description:
              'When **true,** the account administrator can enable in-person signing.\n\n**Note:** Only SysAdmin users can change this setting.\n\n',
          })
          .exactOptional(),
        allowInPersonElectronicNotary: z
          .string()
          .meta({
            description:
              'Account-level flag that determines the ability to perform In-Person Electronic Notary (IPEN) actions.\n',
          })
          .exactOptional(),
        allowInPersonElectronicNotaryMetadata: SettingsMetadataSchema.exactOptional(),
        allowInPersonMetadata: SettingsMetadataSchema.exactOptional(),
        allowManagedStamps: z
          .string()
          .meta({
            description:
              'When **true,** [Managed Stamps](https://support.docusign.com/en/guides/ndse-admin-guide-managed-stamps) are enabled.',
          })
          .exactOptional(),
        allowManagedStampsMetadata: SettingsMetadataSchema.exactOptional(),
        allowManagingEnvelopesOnBehalfOfOthers: z
          .string()
          .meta({ description: '' })
          .exactOptional(),
        allowManagingEnvelopesOnBehalfOfOthersMetadata: SettingsMetadataSchema.exactOptional(),
        allowMarkup: z
          .string()
          .meta({
            description:
              'When **true,** the Document Markup feature is enabled.\n\n**Note:**  To use this feature, Document Markup must be enabled at both the account and envelope levels. Only Admin users can change this setting at the account level.\n',
          })
          .exactOptional(),
        allowMarkupMetadata: SettingsMetadataSchema.exactOptional(),
        allowMemberTimeZone: z
          .string()
          .meta({
            description:
              'When **true,** account users can set their own\n[time zone settings](https://support.docusign.com/en/articles/How-do-I-modify-time-zone-settings-for-my-account).\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        allowMemberTimeZoneMetadata: SettingsMetadataSchema.exactOptional(),
        allowMergeFields: z
          .string()
          .meta({
            description:
              'When **true,** the account can use\n[merge fields](https://support.docusign.com/en/guides/dfs-user-guide-merge-fields-user)\nwith DocuSign for Salesforce.\n',
          })
          .exactOptional(),
        allowMergeFieldsMetadata: SettingsMetadataSchema.exactOptional(),
        allowMultipleBrandProfiles: z
          .string()
          .meta({ description: 'Specifies whether the account supports multiple brands.\n' })
          .exactOptional(),
        allowMultipleBrandProfilesMetadata: SettingsMetadataSchema.exactOptional(),
        allowMultipleSignerAttachments: z
          .string()
          .meta({
            description:
              'When **true,** recipients can\nupload multiple signer attachments with a single attachment.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        allowMultipleSignerAttachmentsMetadata: SettingsMetadataSchema.exactOptional(),
        allowNonUSPhoneAuth: z
          .string()
          .meta({
            description:
              'Specifies whether users can use\ninternational numbers\nfor phone authentication.\n',
          })
          .exactOptional(),
        allowNonUSPhoneAuthMetadata: SettingsMetadataSchema.exactOptional(),
        allowOcrOfEnvelopeDocuments: z.string().meta({ description: '' }).exactOptional(),
        allowOcrOfEnvelopeDocumentsMetadata: SettingsMetadataSchema.exactOptional(),
        allowOfflineSigning: z
          .string()
          .meta({
            description:
              'When **true,**\n[offline signing](https://support.docusign.com/articles/Offline-access-with-the-DocuSign-Mobile-App-for-iOS-iPad-iPhone-iPod-Touch)\nis enabled for the account.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        allowOfflineSigningMetadata: SettingsMetadataSchema.exactOptional(),
        allowOpenTrustSignerCertificate: z
          .string()
          .meta({
            description:
              'When **true,** senders can use OpenTrust signer certificates.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        allowOpenTrustSignerCertificateMetadata: SettingsMetadataSchema.exactOptional(),
        allowOrganizationDocusignMonitor: z.string().meta({ description: '' }).exactOptional(),
        allowOrganizationDocusignMonitorMetadata: SettingsMetadataSchema.exactOptional(),
        allowOrganizationDomainUserManagement: z.string().meta({ description: '' }).exactOptional(),
        allowOrganizationDomainUserManagementMetadata: SettingsMetadataSchema.exactOptional(),
        allowOrganizationSsoManagement: z.string().meta({ description: '' }).exactOptional(),
        allowOrganizationSsoManagementMetadata: SettingsMetadataSchema.exactOptional(),
        allowOrganizationToUseInPersonElectronicNotary: z
          .string()
          .meta({
            description:
              'Organization-level flag that determines the ability to perform In-Person Electronic Notary (IPEN) actions.\n',
          })
          .exactOptional(),
        allowOrganizationToUseInPersonElectronicNotaryMetadata:
          SettingsMetadataSchema.exactOptional(),
        allowOrganizationToUseRemoteNotary: z.string().meta({ description: '' }).exactOptional(),
        allowOrganizationToUseRemoteNotaryMetadata: SettingsMetadataSchema.exactOptional(),
        allowOrganizationToUseThirdPartyElectronicNotary: z
          .string()
          .meta({
            description:
              'Org level flag that determines the availability to perform Third Party Notary (3PN) actions.',
          })
          .exactOptional(),
        allowOrganizationToUseThirdPartyElectronicNotaryMetadata:
          SettingsMetadataSchema.exactOptional(),
        allowOrganizations: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether [DocuSign Admin](/docs/admin-api/) is enabled for the account.',
          })
          .exactOptional(),
        allowOrganizationsMetadata: SettingsMetadataSchema.exactOptional(),
        allowParticipantRecipientType: z.string().meta({ description: '' }).exactOptional(),
        allowParticipantRecipientTypeMetadata: SettingsMetadataSchema.exactOptional(),
        allowPaymentProcessing: z
          .string()
          .meta({
            description:
              'When **true,** payment processing is enabled for the account.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        allowPaymentProcessingMetadata: SettingsMetadataSchema.exactOptional(),
        allowPerformanceAnalytics: z.string().meta({ description: '' }).exactOptional(),
        allowPerformanceAnalyticsMetadata: SettingsMetadataSchema.exactOptional(),
        allowPhoneAuthOverride: z
          .string()
          .meta({
            description: 'Boolean that specifies whether users can override phone authentication.',
          })
          .exactOptional(),
        allowPhoneAuthOverrideMetadata: SettingsMetadataSchema.exactOptional(),
        allowPhoneAuthentication: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether phone authentication is enabled for the account.',
          })
          .exactOptional(),
        allowPhoneAuthenticationMetadata: SettingsMetadataSchema.exactOptional(),
        allowPrivateSigningGroups: z
          .string()
          .meta({
            description:
              'Reserved for DocuSign. This property returns the value **false** when listing account settings. This property is read-only.',
          })
          .exactOptional(),
        allowPrivateSigningGroupsMetadata: SettingsMetadataSchema.exactOptional(),
        allowRecipientConnect: z.string().meta({ description: '' }).exactOptional(),
        allowRecipientConnectMetadata: SettingsMetadataSchema.exactOptional(),
        allowReminders: z
          .string()
          .meta({
            description:
              'When **true,**\nan account administrator can to turn on reminders\nand expiration defaults for the account.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        allowRemindersMetadata: SettingsMetadataSchema.exactOptional(),
        allowRemoteNotary: z.string().meta({ description: '' }).exactOptional(),
        allowRemoteNotaryMetadata: SettingsMetadataSchema.exactOptional(),
        allowResourceFileBranding: z
          .string()
          .meta({ description: 'When **true,**\nresource files can be uploaded in branding.\n' })
          .exactOptional(),
        allowResourceFileBrandingMetadata: SettingsMetadataSchema.exactOptional(),
        allowSMSDelivery: z.string().meta({ description: '' }).exactOptional(),
        allowSMSDeliveryMetadata: SettingsMetadataSchema.exactOptional(),
        allowSafeBioPharmaSignerCertificate: z
          .string()
          .meta({
            description:
              'When **true,**\naccount administrators can\nspecify that signers are\nrequired to use SAFE-BioPharma digital signatures.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        allowSafeBioPharmaSignerCertificateMetadata: SettingsMetadataSchema.exactOptional(),
        allowScheduledSending: z
          .string()
          .meta({
            description:
              '"true" if the account has permission to use the scheduled sending feature to send envelopes at a specified datetime in the future, "false" otherwise.',
          })
          .exactOptional(),
        allowScheduledSendingMetadata: SettingsMetadataSchema.exactOptional(),
        allowSecurityAppliance: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether a DocuSign Signature Appliance can be used with the account.',
          })
          .exactOptional(),
        allowSecurityApplianceMetadata: SettingsMetadataSchema.exactOptional(),
        allowSendToCertifiedDelivery: z
          .string()
          .meta({
            description:
              'When **true,**\nthe account admin can enable the\nSend to Certified Delivery\nfeature on the account.\n',
          })
          .exactOptional(),
        allowSendToCertifiedDeliveryMetadata: SettingsMetadataSchema.exactOptional(),
        allowSendToIntermediary: z
          .string()
          .meta({
            description:
              'When **true,**\nthe account admin can enable the Send to Intermediary\nfeature on the account.\n',
          })
          .exactOptional(),
        allowSendToIntermediaryMetadata: SettingsMetadataSchema.exactOptional(),
        allowSendingEnvelopesOnBehalfOfOthers: z.string().meta({ description: '' }).exactOptional(),
        allowSendingEnvelopesOnBehalfOfOthersMetadata: SettingsMetadataSchema.exactOptional(),
        allowServerTemplates: z
          .string()
          .meta({ description: 'When **true,**\nthe account can use templates.\n' })
          .exactOptional(),
        allowServerTemplatesMetadata: SettingsMetadataSchema.exactOptional(),
        allowSetEmbeddedRecipientStartURL: z.string().meta({ description: '' }).exactOptional(),
        allowSetEmbeddedRecipientStartURLMetadata: SettingsMetadataSchema.exactOptional(),
        allowSharedTabs: z
          .string()
          .meta({
            description:
              'When **true,**\nshared tabs are enabled for the account.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        allowSharedTabsMetadata: SettingsMetadataSchema.exactOptional(),
        allowSignDocumentFromHomePage: z
          .string()
          .meta({
            description:
              'When **true,** recipients can sign documents from the home page.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        allowSignDocumentFromHomePageMetadata: SettingsMetadataSchema.exactOptional(),
        allowSignNow: z
          .string()
          .meta({
            description:
              'When **true,**\nthe account administrator can enable\nthe Sign Now feature.\n',
          })
          .exactOptional(),
        allowSignNowMetadata: z
          .string()
          .meta({
            description:
              'Metadata that indicates whether the `allowSignNow` property is editable.\n',
          })
          .exactOptional(),
        allowSignatureStamps: z
          .string()
          .meta({
            description:
              'When **true,** Signature Stamps are enabled.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        allowSignatureStampsMetadata: SettingsMetadataSchema.exactOptional(),
        allowSignerReassign: z
          .string()
          .meta({
            description:
              'When **true,** the recipient of an envelope sent from this account can reassign it to another person.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        allowSignerReassignMetadata: SettingsMetadataSchema.exactOptional(),
        allowSignerReassignOverride: z
          .string()
          .meta({
            description:
              'When **true,** an account administrator can override the ability of an envelope recipient to reassign it to another person.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        allowSignerReassignOverrideMetadata: SettingsMetadataSchema.exactOptional(),
        allowSigningExtensions: z
          .string()
          .meta({
            description: 'Boolean that specifies whether Signing and App Extensions are allowed.',
          })
          .exactOptional(),
        allowSigningExtensionsMetadata: SettingsMetadataSchema.exactOptional(),
        allowSigningGroups: z
          .string()
          .meta({
            description:
              'When **true,** the account allows signing groups. This setting is only shown in responses that list account settings. This property is read-only.',
          })
          .exactOptional(),
        allowSigningGroupsMetadata: SettingsMetadataSchema.exactOptional(),
        allowSigningInsights: z.string().meta({ description: '' }).exactOptional(),
        allowSigningInsightsMetadata: SettingsMetadataSchema.exactOptional(),
        allowSigningRadioDeselect: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether the account supports radio buttons on tabs [Radio CustomTabType](/docs/esign-soap-api/reference/sending-group/tab/).',
          })
          .exactOptional(),
        allowSigningRadioDeselectMetadata: SettingsMetadataSchema.exactOptional(),
        allowSocialIdLogin: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
        allowSocialIdLoginMetadata: SettingsMetadataSchema.exactOptional(),
        allowSupplementalDocuments: z
          .string()
          .meta({ description: 'When **true,** this user can include supplemental documents.' })
          .exactOptional(),
        allowSupplementalDocumentsMetadata: SettingsMetadataSchema.exactOptional(),
        allowThirdPartyElectronicNotary: z
          .string()
          .meta({
            description:
              'Account level flag that determines the availability to perform Third Party Notary (3PN) actions.',
          })
          .exactOptional(),
        allowThirdPartyElectronicNotaryMetadata: SettingsMetadataSchema.exactOptional(),
        allowTransactionsWorkspace: z.string().meta({ description: '' }).exactOptional(),
        allowTransactionsWorkspaceMetadata: SettingsMetadataSchema.exactOptional(),
        allowUsersToAccessDirectory: z.string().meta({ description: '' }).exactOptional(),
        allowUsersToAccessDirectoryMetadata: SettingsMetadataSchema.exactOptional(),
        allowValueInsights: z.string().meta({ description: '' }).exactOptional(),
        allowValueInsightsMetadata: SettingsMetadataSchema.exactOptional(),
        allowWebForms: z.string().meta({ description: '' }).exactOptional(),
        allowWebFormsMetadata: SettingsMetadataSchema.exactOptional(),
        allowWhatsAppDelivery: z.string().meta({ description: '' }).exactOptional(),
        allowWhatsAppDeliveryMetadata: SettingsMetadataSchema.exactOptional(),
        anchorPopulationScope: z
          .string()
          .meta({
            description:
              'This property determines how template anchor tabs are applied.\n\nValid values are:\n\n- `document`: Anchor tabs are applied only to the document that you specify. \n- `envelope`: Anchor tabs are applied to all of the documents in the envelope associated with the template.\n\n**Note:** When you are using the `anchorPopulationScope` property with a Composite Template, the value `document` is supported only with a single server template and a single inline template.\n\n',
          })
          .exactOptional(),
        anchorPopulationScopeMetadata: SettingsMetadataSchema.exactOptional(),
        anchorTagVersionedPlacementEnabled: z
          .string()
          .meta({ description: 'Reserved for DocuSign.\n' })
          .exactOptional(),
        anchorTagVersionedPlacementMetadataEnabled: SettingsMetadataSchema.exactOptional(),
        attachCompletedEnvelope: z
          .string()
          .meta({
            description:
              'When **true,** envelope documents are included as a PDF file attachment to "signing completed" emails.\n\n**Note:** Only SysAdmin users can change this setting.',
          })
          .exactOptional(),
        attachCompletedEnvelopeMetadata: SettingsMetadataSchema.exactOptional(),
        authenticationCheck: z
          .string()
          .meta({
            description:
              'Sets when authentication checks are applied for recipient envelope access. This setting only applies to the following ID checks: \n\n- Phone Authentication\n- SMS Authentication\n- Knowledge-Based ID\n\nThis setting takes one of the following options: \n\n- `initial_access`: The authentication check always applies the first time a recipient accesses the documents. Recipients are not asked to authenticate again when they access the documents from the same browser on the same device. If the recipient attempts to access the documents from a different browser or a different device, the recipient must pass authentication again. Once authenticated, that recipient is not challenged again on the new device or browser. The ability for a recipient to skip authentication for documents is limited to documents sent from the same sending account.\n- `each_access`: Authentication checks apply every time a recipient attempts to access the envelope. However, you can configure the Authentication Expiration setting to allow recipients to skip authentication when they have recently passed authentication by setting a variable time frame.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        authenticationCheckMetadata: SettingsMetadataSchema.exactOptional(),
        autoNavRule: z
          .string()
          .meta({
            description:
              'Specifies how auto-navigation works.\nValid values are:\n\n- `off`\n- `required_fields`\n- `required_and_blank_fields`\n- `all_fields`\n- `page_then_required_fields`\n- `page_then_required_and_blank_fields`\n- `page_then_all_fields`\n',
          })
          .exactOptional(),
        autoNavRuleMetadata: SettingsMetadataSchema.exactOptional(),
        autoProvisionSignerAccount: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether to automatically provision a user membership in the account for accountless recipients. (Also known as Just-in-Time provisioning.)',
          })
          .exactOptional(),
        autoProvisionSignerAccountMetadata: SettingsMetadataSchema.exactOptional(),
        bccEmailArchive: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether BCC for Email Archive is enabled for the account. BCC for Email Archive allows you to set up an archive email address so that a BCC copy of an envelope is sent only to that address.',
          })
          .exactOptional(),
        bccEmailArchiveMetadata: SettingsMetadataSchema.exactOptional(),
        betaSwitchConfiguration: z
          .string()
          .meta({ description: 'Reserved for DocuSign.\n' })
          .exactOptional(),
        betaSwitchConfigurationMetadata: SettingsMetadataSchema.exactOptional(),
        billingAddress: AddressInformationSchema.exactOptional(),
        billingAddressMetadata: SettingsMetadataSchema.exactOptional(),
        bulkSend: z
          .string()
          .meta({
            description: 'When **true,** this user can use the bulk send feature for the account.',
          })
          .exactOptional(),
        bulkSendActionResendLimit: z.string().meta({ description: '' }).exactOptional(),
        bulkSendMaxCopiesInBatch: z.string().meta({ description: '' }).exactOptional(),
        bulkSendMaxUnprocessedEnvelopesCount: z.string().meta({ description: '' }).exactOptional(),
        bulkSendMetadata: SettingsMetadataSchema.exactOptional(),
        canSelfBrandSend: z
          .string()
          .meta({
            description:
              'When **true,** account administrators can self-brand their sending console through the DocuSign console.',
          })
          .exactOptional(),
        canSelfBrandSendMetadata: SettingsMetadataSchema.exactOptional(),
        canSelfBrandSign: z
          .string()
          .meta({
            description:
              'When **true,** account administrators can self-brand their signing console through the DocuSign console.',
          })
          .exactOptional(),
        canSelfBrandSignMetadata: SettingsMetadataSchema.exactOptional(),
        canUseSalesforceOAuth: z.string().meta({ description: '' }).exactOptional(),
        canUseSalesforceOAuthMetadata: SettingsMetadataSchema.exactOptional(),
        captureVoiceRecording: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        captureVoiceRecordingMetadata: SettingsMetadataSchema.exactOptional(),
        cfr21SimplifiedSigningEnabled: z.string().meta({ description: '' }).exactOptional(),
        cfr21SimplifiedSigningEnabledMetadata: SettingsMetadataSchema.exactOptional(),
        cfrUseWideImage: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether to use a shorter/wider format when generating the CFR Part 11 signature image.',
          })
          .exactOptional(),
        cfrUseWideImageMetadata: SettingsMetadataSchema.exactOptional(),
        checkForMultipleAdminsOnAccount: z.string().meta({ description: '' }).exactOptional(),
        checkForMultipleAdminsOnAccountMetadata: SettingsMetadataSchema.exactOptional(),
        chromeSignatureEnabled: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether the signers of the envelopes from this account use a signature with a DocuSign chrome around it or not.',
          })
          .exactOptional(),
        chromeSignatureEnabledMetadata: SettingsMetadataSchema.exactOptional(),
        commentEmailShowMessageText: z
          .string()
          .meta({
            description:
              'When **true,** the text of comments is included in email notifications when a comment is posted.\n\n**Note:**  If the envelope requires additional recipient authentication, comment text is not included.',
          })
          .exactOptional(),
        commentEmailShowMessageTextMetadata: SettingsMetadataSchema.exactOptional(),
        commentsAllowEnvelopeOverride: z
          .string()
          .meta({
            description:
              'When **true** and comments are enabled for the account, senders can disable comments for an envelope through the **Advanced Options** menu that appears during the sending process.',
          })
          .exactOptional(),
        commentsAllowEnvelopeOverrideMetadata: SettingsMetadataSchema.exactOptional(),
        conditionalFieldsEnabled: z
          .string()
          .meta({
            description:
              'When **true,** conditional fields can be used in documents.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        conditionalFieldsEnabledMetadata: SettingsMetadataSchema.exactOptional(),
        consumerDisclosureFrequency: z
          .string()
          .meta({
            description:
              'Speficies how often to display the consumer disclosure.\n\nValid values are:\n\n- `once`: Per account, the supplemental document is displayed once only per `userId`. \n- `always`: Per envelope, the supplemental document is displayed once only per `userId`. \n- `each_access`: Per envelope, the supplemental document is displayed once only per `recipientId`.\n',
          })
          .exactOptional(),
        consumerDisclosureFrequencyMetadata: SettingsMetadataSchema.exactOptional(),
        convertPdfFields: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether to enable PDF form fields to get converted to DocuSign secure fields when the document is added or uploaded to an envelope.',
          })
          .exactOptional(),
        convertPdfFieldsMetadata: SettingsMetadataSchema.exactOptional(),
        dataPopulationScope: z
          .string()
          .meta({
            description:
              'Specifies how data is shared for tabs with the same tabLabel. Valid values are:\n\n- `document`: Tabs in a document with the same label populate with the same data.\n- `envelope`: Tabs in all documents in the envelope with the same label populate with the same data.\n\nThis setting applies to the following tab types: \n\n- Check box \n- Company\n- Data field\n- Drop-down list\n- Full name \n- Formula\n- Note\n- Title\n\n**Note:** Only Admin users can change this setting. Changing this setting affects envelopes that have been sent but not completed.                                                                                                                                                                                                                 ',
          })
          .exactOptional(),
        dataPopulationScopeMetadata: SettingsMetadataSchema.exactOptional(),
        disableAutoTemplateMatching: z.string().meta({ description: '' }).exactOptional(),
        disableAutoTemplateMatchingMetadata: SettingsMetadataSchema.exactOptional(),
        disableMobileApp: z
          .string()
          .meta({
            description:
              'When **true,** the mobile app distributor key is prevented from connecting for account users.',
          })
          .exactOptional(),
        disableMobileAppMetadata: SettingsMetadataSchema.exactOptional(),
        disableMobilePushNotifications: z
          .string()
          .meta({
            description:
              'When **true,** push notifications are disabled for the account.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        disableMobilePushNotificationsMetadata: SettingsMetadataSchema.exactOptional(),
        disableMobileSending: z
          .string()
          .meta({
            description:
              'When **true,** sending from a mobile application is disabled.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        disableMobileSendingMetadata: SettingsMetadataSchema.exactOptional(),
        disableMultipleSessions: z
          .string()
          .meta({
            description:
              'When **true,** account users cannot be logged into multiple sessions at the same time.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        disableMultipleSessionsMetadata: SettingsMetadataSchema.exactOptional(),
        disablePurgeNotificationsForSenderMetadata: SettingsMetadataSchema.exactOptional(),
        disableSignerCertView: z
          .string()
          .meta({ description: 'When **true,** signers cannot view certificates of completion.' })
          .exactOptional(),
        disableSignerCertViewMetadata: SettingsMetadataSchema.exactOptional(),
        disableSignerHistoryView: z
          .string()
          .meta({ description: 'When **true,** signers cannot view envelope history.' })
          .exactOptional(),
        disableSignerHistoryViewMetadata: SettingsMetadataSchema.exactOptional(),
        disableStyleSignature: z
          .string()
          .meta({
            description:
              'When **true,** the **Select Style** option is hidden from signers and they must draw their signature instead. ',
          })
          .exactOptional(),
        disableStyleSignatureMetadata: SettingsMetadataSchema.exactOptional(),
        disableUploadSignature: z
          .string()
          .meta({
            description:
              'When **true,** signers cannot upload custom image files of their signature and initials.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        disableUploadSignatureMetadata: SettingsMetadataSchema.exactOptional(),
        disableUserSharing: z
          .string()
          .meta({
            description: 'When **true,** the User Sharing feature is disabled for the account.',
          })
          .exactOptional(),
        disableUserSharingMetadata: SettingsMetadataSchema.exactOptional(),
        displayBetaSwitch: z
          .string()
          .meta({
            description: 'Boolean that specifies whether to display a Beta switch for your app.',
          })
          .exactOptional(),
        displayBetaSwitchMetadata: SettingsMetadataSchema.exactOptional(),
        documentConversionRestrictions: z
          .string()
          .meta({
            description:
              'Sets the account document upload restriction for non-account administrators. Valid values are:\n\n- `no_restrictions`: There are no restrictions on the type of documents that can be uploaded.\n- `allow_pdf_only`: Non-administrators can only upload PDF files.\n- `no_upload`: Non-administrators cannot upload files.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        documentConversionRestrictionsMetadata: SettingsMetadataSchema.exactOptional(),
        documentRetention: z
          .string()
          .meta({
            description:
              'Sets a document retention period, which controls the number of days that DocuSign retains documents after they have reached a completed,declined, or voided state. When document retention is enabled for the account, the default value is `356` days.',
          })
          .exactOptional(),
        documentRetentionMetadata: SettingsMetadataSchema.exactOptional(),
        documentRetentionPurgeTabs: z
          .string()
          .meta({
            description:
              'When **true** and `documentRetention` is set, document fields and metadata are also purged after the document retention period ends. The default value is **false.**\n\n**Note:** Only Admins can change this setting.',
          })
          .exactOptional(),
        documentVisibility: z
          .string()
          .meta({
            description:
              'Configures the Document Visibility feature for the account. Valid values are:\n\n- `Off`: Document Visibility is not active for the account.\n- `MustSignToViewUnlessSenderAccount`: Document Visibility is enabled for all envelopes sent from the account. Any member of the sending account can view all of the documents in an envelope.\n- `MustSignToViewUnlessSender`: Document Visibility is enabled for all envelopes sent from the account. Only the sender can view all of the documents in an envelope.\n- `SenderCanSetMustSignToViewUnlessSenderAccount`: The sender has the option to enable Document Visibility for an envelope. When enabled for an envelope, all of the documents within it are still visible to any member of the sending account.\nVd- `SenderCanSetMustSignToViewUnlessSender`: The sender has the option to enable Document Visibility for an envelope. When enabled for an envelope, all of the documents in the envelope are visible only to the sender.\n\n**Note:** For this configuration to take effect, `allowDocumentVisibility` must be set to **true.**',
          })
          .exactOptional(),
        documentVisibilityMetadata: SettingsMetadataSchema.exactOptional(),
        dss_SIGN_28411_EnableLeavePagePrompt_RadminOption: z
          .string()
          .meta({ description: '' })
          .exactOptional(),
        dss_SIGN_29182_SlideUpBar_RadminOption: z
          .string()
          .meta({ description: '' })
          .exactOptional(),
        emailTemplateVersion: z
          .string()
          .meta({
            description:
              "Specifies the version of the email templates used in an account. If new signing is selected in a member's Admin page, the user is updated to the newest version (1.1), the minimum version of email supported for the account.",
          })
          .exactOptional(),
        emailTemplateVersionMetadata: SettingsMetadataSchema.exactOptional(),
        enableAccessCodeGenerator: z
          .string()
          .meta({ description: 'When **true,** enables Access Code Generator on the account.' })
          .exactOptional(),
        enableAccessCodeGeneratorMetadata: SettingsMetadataSchema.exactOptional(),
        enableAdmHealthcare: z.string().meta({ description: '' }).exactOptional(),
        enableAdmHealthcareMetadata: SettingsMetadataSchema.exactOptional(),
        enableAdvancedPayments: z
          .string()
          .meta({ description: 'When **true,** enables Advanced Payments for the account.' })
          .exactOptional(),
        enableAdvancedPaymentsMetadata: SettingsMetadataSchema.exactOptional(),
        enableAdvancedPowerForms: z
          .string()
          .meta({ description: 'When **true,** enables advanced PowerForms for the account.' })
          .exactOptional(),
        enableAdvancedPowerFormsMetadata: SettingsMetadataSchema.exactOptional(),
        enableAgreementActionsForCLM: z.string().meta({ description: '' }).exactOptional(),
        enableAgreementActionsForCLMMetadata: SettingsMetadataSchema.exactOptional(),
        enableAgreementActionsForESign: z.string().meta({ description: '' }).exactOptional(),
        enableAgreementActionsForESignMetadata: SettingsMetadataSchema.exactOptional(),
        enableAutoNav: z
          .string()
          .meta({
            description:
              'When **true,** enables the account to set the AutoNav rule setting, which enables a sender to override the auto-navigation setting per envelope.\n\n**Note:** To change this setting, you must be a SysAdmin user or `EnableAutoNavByDSAdmin must be set.',
          })
          .exactOptional(),
        enableAutoNavMetadata: SettingsMetadataSchema.exactOptional(),
        enableBccDummyLink: z.string().meta({ description: '' }).exactOptional(),
        enableBccDummyLinkMetadata: SettingsMetadataSchema.exactOptional(),
        enableCalculatedFields: z
          .string()
          .meta({
            description:
              'When **true,** calculated fields are enabled for the account. \n\n**Note:** This setting can be changed only by Admin users, and only if the account-level setting `allowExpression` is set to **true.**',
          })
          .exactOptional(),
        enableCalculatedFieldsMetadata: SettingsMetadataSchema.exactOptional(),
        enableClickPlus: z.string().meta({ description: '' }).exactOptional(),
        enableClickPlusConditionalContent: z.string().meta({ description: '' }).exactOptional(),
        enableClickPlusConditionalContentMetaData: SettingsMetadataSchema.exactOptional(),
        enableClickPlusCustomFields: z.string().meta({ description: '' }).exactOptional(),
        enableClickPlusCustomFieldsMetaData: SettingsMetadataSchema.exactOptional(),
        enableClickPlusCustomStyle: z.string().meta({ description: '' }).exactOptional(),
        enableClickPlusCustomStyleMetaData: SettingsMetadataSchema.exactOptional(),
        enableClickPlusDynamicContent: z.string().meta({ description: '' }).exactOptional(),
        enableClickPlusDynamicContentMetaData: SettingsMetadataSchema.exactOptional(),
        enableClickPlusMetaData: SettingsMetadataSchema.exactOptional(),
        enableClickwraps: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether clickwraps are enabled in your app. A [clickwrap](/docs/click-api/click101/) is an iframe that you embed in your own website or app.',
          })
          .exactOptional(),
        enableClickwrapsMetadata: SettingsMetadataSchema.exactOptional(),
        enableCombinedPDFDownloadForSBS: z.string().meta({ description: '' }).exactOptional(),
        enableCommentsHistoryDownloadInSigning: z
          .string()
          .meta({ description: '' })
          .exactOptional(),
        enableCommentsHistoryDownloadInSigningMetadata: SettingsMetadataSchema.exactOptional(),
        enableContactSuggestions: z.string().meta({ description: '' }).exactOptional(),
        enableContactSuggestionsMetadata: SettingsMetadataSchema.exactOptional(),
        enableCustomerSatisfactionMetricTracking: z
          .string()
          .meta({
            description:
              'When **true,** enables customer satisfaction metric tracking for the account.',
          })
          .exactOptional(),
        enableCustomerSatisfactionMetricTrackingMetadata: SettingsMetadataSchema.exactOptional(),
        enableDSPro: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        enableDSProMetadata: SettingsMetadataSchema.exactOptional(),
        enableESignAPIHourlyLimitManagement: z.string().meta({ description: '' }).exactOptional(),
        enableESignAPIHourlyLimitManagementMetadata: SettingsMetadataSchema.exactOptional(),
        enableEnforceTlsEmailsSettingMetadata: SettingsMetadataSchema.exactOptional(),
        enableEnvelopeStampingByAccountAdmin: z
          .string()
          .meta({
            description:
              'When **true,** enables the account administrator\nto control envelope stamping for an account\n(stamping the `envelopeId` in the document margins).\n\n**Note:** This setting can be changed only\nby Admin users, and only if the account-level\nsetting `enableEnvelopeStampingByDSAdmin` is set to **true.**',
          })
          .exactOptional(),
        enableEnvelopeStampingByAccountAdminMetadata: SettingsMetadataSchema.exactOptional(),
        enableEnvelopeStampingByDSAdmin: z
          .string()
          .meta({
            description:
              'When **true,** enables the DocuSign administrator to control envelope stamping for an account (placement of the `envelopeId`).',
          })
          .exactOptional(),
        enableEnvelopeStampingByDSAdminMetadata: SettingsMetadataSchema.exactOptional(),
        enableEsignCommunities: z.string().meta({ description: '' }).exactOptional(),
        enableEsignCommunitiesMetadata: SettingsMetadataSchema.exactOptional(),
        enableIDFxAccountlessSMSAuthForPart11: z.string().meta({ description: '' }).exactOptional(),
        enableIDFxAccountlessSMSAuthForPart11Metadata: SettingsMetadataSchema.exactOptional(),
        enableIDFxIntuitKBA: z.string().meta({ description: '' }).exactOptional(),
        enableIDFxIntuitKBAMetadata: SettingsMetadataSchema.exactOptional(),
        enableIDFxPhoneAuthentication: z.string().meta({ description: '' }).exactOptional(),
        enableIDFxPhoneAuthenticationMetadata: SettingsMetadataSchema.exactOptional(),
        enableIdfxPhoneAuthSignatureAuthStatus: z
          .string()
          .meta({ description: '' })
          .exactOptional(),
        enableIdfxPhoneAuthSignatureAuthStatusMetadata: SettingsMetadataSchema.exactOptional(),
        enableInBrowserEditor: z.string().meta({ description: '' }).exactOptional(),
        enableInBrowserEditorMetadata: SettingsMetadataSchema.exactOptional(),
        enableKeyTermsSuggestionsByDocumentType: z
          .string()
          .meta({ description: '' })
          .exactOptional(),
        enableKeyTermsSuggestionsByDocumentTypeMetadata: SettingsMetadataSchema.exactOptional(),
        enablePDFAConversion: z.string().meta({ description: '' }).exactOptional(),
        enablePDFAConversionMetadata: SettingsMetadataSchema.exactOptional(),
        enableParticipantRecipientSettingMetadata: SettingsMetadataSchema.exactOptional(),
        enablePaymentProcessing: z
          .string()
          .meta({
            description:
              'When **true,** payment processing is enabled for this account.\n\n**Note:** This setting can be changed only by Admin users, and only if the account-level setting `allowPaymentProcessing` is set.',
          })
          .exactOptional(),
        enablePaymentProcessingMetadata: SettingsMetadataSchema.exactOptional(),
        enablePowerForm: z
          .string()
          .meta({
            description:
              'When **true,** enables PowerForms for the account.\n\n**Note:** Only SysAdmin users can change this setting.',
          })
          .exactOptional(),
        enablePowerFormDirect: z
          .string()
          .meta({
            description:
              'When **true,** enables direct PowerForms for an account. Direct PowerForms are in-session PowerForms.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        enablePowerFormDirectMetadata: SettingsMetadataSchema.exactOptional(),
        enablePowerFormMetadata: SettingsMetadataSchema.exactOptional(),
        enableRecipientDomainValidation: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        enableRecipientDomainValidationMetadata: SettingsMetadataSchema.exactOptional(),
        enableRecipientMayProvidePhoneNumber: z.string().meta({ description: '' }).exactOptional(),
        enableRecipientMayProvidePhoneNumberMetadata: SettingsMetadataSchema.exactOptional(),
        enableReportLinks: z
          .string()
          .meta({
            description:
              'Enables direct links to envelopes in reports for administrators in the following scopes:\n- `NoEnvelopes`\n- `AllEnvelopes`\n- `OnlyOwnEnvelopes`',
          })
          .exactOptional(),
        enableReportLinksMetadata: SettingsMetadataSchema.exactOptional(),
        enableRequireSignOnPaper: z
          .string()
          .meta({
            description:
              'When **true,** the account can use the `requireSignOnPaper` option.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        enableRequireSignOnPaperMetadata: SettingsMetadataSchema.exactOptional(),
        enableReservedDomain: z
          .string()
          .meta({
            description:
              'When **true,** account administrators can reserve a web domain and users. Domains are organization-specific reserved internet domains, such as `@exampledomain.com`. You can define policy settings for users of each reserved domain within your organization, export lists of domain users for audit purposes, and manage domain users.\n\n- Domains may be claimed by an organization.\n- When a domain is claimed by an organization, all users within that domain are added to the organization, even if they have trial or free accounts.\n- You can set domain controls for all users of the domain.\n- You can export information about your organization’s users that are associated with your reserved domains.\n\n**Note:** Only SysAdmin users can change this setting.',
          })
          .exactOptional(),
        enableReservedDomainMetadata: SettingsMetadataSchema.exactOptional(),
        enableResponsiveSigning: z
          .string()
          .meta({ description: 'When **true,** enables responsive signing.' })
          .exactOptional(),
        enableResponsiveSigningMetadata: SettingsMetadataSchema.exactOptional(),
        enableSMSAuthentication: z
          .string()
          .meta({
            description:
              'When **true,** the account can use SMS authentication.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        enableSMSAuthenticationMetadata: SettingsMetadataSchema.exactOptional(),
        enableSMSDeliveryAdditionalNotification: z
          .string()
          .meta({ description: '' })
          .exactOptional(),
        enableSMSDeliveryAdditionalNotificationMetadata: SettingsMetadataSchema.exactOptional(),
        enableSMSDeliveryPrimary: z.string().meta({ description: '' }).exactOptional(),
        enableScheduledRelease: z
          .string()
          .meta({
            description:
              'When **true,** scheduled releases are enabled. The default value is **false.**',
          })
          .exactOptional(),
        enableScheduledReleaseMetadata: SettingsMetadataSchema.exactOptional(),
        enableSearch: z.string().meta({ description: '' }).exactOptional(),
        enableSearchMetadata: SettingsMetadataSchema.exactOptional(),
        enableSearchSiteSpecificApi: z.string().meta({ description: '' }).exactOptional(),
        enableSearchSiteSpecificApiMetadata: SettingsMetadataSchema.exactOptional(),
        enableSearchUI: z.string().meta({ description: '' }).exactOptional(),
        enableSearchUIMetadata: SettingsMetadataSchema.exactOptional(),
        enableSendToAgent: z
          .string()
          .meta({
            description:
              'When **true,** this account can use the Agent recipient type.\n\n**Note:** Only SysAdmin users can change this setting.\n',
          })
          .exactOptional(),
        enableSendToAgentMetadata: SettingsMetadataSchema.exactOptional(),
        enableSendToIntermediary: z
          .string()
          .meta({
            description:
              'When **true,** this account can use the Intermediary recipient type.\n\n**Note:** Only Admin users can change this setting, and only if `allowSendToIntermediary` is set.\n',
          })
          .exactOptional(),
        enableSendToIntermediaryMetadata: SettingsMetadataSchema.exactOptional(),
        enableSendToManage: z
          .string()
          .meta({
            description:
              'When **true,** this account can use the Editor recipient type.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        enableSendToManageMetadata: SettingsMetadataSchema.exactOptional(),
        enableSendingTagsFontSettings: z
          .string()
          .meta({ description: 'When **true,** enables fonts to be set on tags for the account.' })
          .exactOptional(),
        enableSendingTagsFontSettingsMetadata: SettingsMetadataSchema.exactOptional(),
        enableSequentialSigningAPI: z
          .string()
          .meta({
            description:
              'When **true,** the account can define the routing\norder of recipients for envelopes sent by using the eSignature API.\n\n**Note:** Only SysAdmin users can change this setting.',
          })
          .exactOptional(),
        enableSequentialSigningAPIMetadata: SettingsMetadataSchema.exactOptional(),
        enableSequentialSigningUI: z
          .string()
          .meta({
            description:
              'When **true,** the account can define the routing order\nof recipients for envelopes sent by using the DocuSign application.\n\n**Note:** Only SysAdmin users can change this setting.\n',
          })
          .exactOptional(),
        enableSequentialSigningUIMetadata: SettingsMetadataSchema.exactOptional(),
        enableSignOnPaper: z
          .string()
          .meta({
            description:
              'When **true,** a sender can allow signers to use the sign on paper option.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        enableSignOnPaperMetadata: SettingsMetadataSchema.exactOptional(),
        enableSignOnPaperOverride: z
          .string()
          .meta({
            description:
              'When **true,** a user can override the default default account setting for the Sign on Paper option, which specifies whether signers can sign documents on paper as an option to signing electronically.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        enableSignOnPaperOverrideMetadata: SettingsMetadataSchema.exactOptional(),
        enableSignWithNotary: z
          .string()
          .meta({
            description:
              'When **true,** Sign with Notary functionality is enabled for the account.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        enableSignWithNotaryMetadata: SettingsMetadataSchema.exactOptional(),
        enableSignerAttachments: z
          .string()
          .meta({
            description:
              'When **true,** users can use the signing attachments feature to request attachments from signers.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        enableSignerAttachmentsMetadata: SettingsMetadataSchema.exactOptional(),
        enableSigningExtensionComments: z
          .string()
          .meta({
            description:
              'When **true,** enables comments for the account so that signers and recipients can make and respond to comments in documents belonging to the envelopes that they are sent.',
          })
          .exactOptional(),
        enableSigningExtensionCommentsMetadata: SettingsMetadataSchema.exactOptional(),
        enableSigningExtensionConversations: z
          .string()
          .meta({ description: 'When **true,** enables conversation functionality.' })
          .exactOptional(),
        enableSigningExtensionConversationsMetadata: SettingsMetadataSchema.exactOptional(),
        enableSigningOrderSettingsForAccount: z
          .string()
          .meta({
            description:
              'When **true,** switches Signing Order to On by default for new envelopes.',
          })
          .exactOptional(),
        enableSigningOrderSettingsForAccountMetadata: SettingsMetadataSchema.exactOptional(),
        enableSmartContracts: z
          .string()
          .meta({
            description:
              'When **true,** blockchain-based [Smart Contracts](https://www.docusign.com/products/blockchain) are enabled. The default value is **false.**',
          })
          .exactOptional(),
        enableSmartContractsMetadata: SettingsMetadataSchema.exactOptional(),
        enableSocialIdLogin: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
        enableSocialIdLoginMetadata: SettingsMetadataSchema.exactOptional(),
        enableStrikeThrough: z
          .string()
          .meta({ description: 'When **true,** enables strikethrough formatting in documents.' })
          .exactOptional(),
        enableStrikeThroughMetadata: SettingsMetadataSchema.exactOptional(),
        enableTransactionPoint: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        enableTransactionPointMetadata: SettingsMetadataSchema.exactOptional(),
        enableVaulting: z
          .string()
          .meta({ description: 'When **true,** Vaulting is enabled for the account.' })
          .exactOptional(),
        enableVaultingMetadata: SettingsMetadataSchema.exactOptional(),
        enableWitnessing: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        enableWitnessingMetadata: SettingsMetadataSchema.exactOptional(),
        enforceTemplateNameUniqueness: z
          .string()
          .meta({ description: 'When **true,** the template name must be unique.' })
          .exactOptional(),
        enforceTemplateNameUniquenessMetadata: SettingsMetadataSchema.exactOptional(),
        enforceTlsEmails: z.string().meta({ description: '' }).exactOptional(),
        enforceTlsEmailsMetadata: SettingsMetadataSchema.exactOptional(),
        envelopeIntegrationAllowed: z
          .string()
          .meta({
            description:
              'Shows the envelope integration rule for the account, which indicates whether custom admins can enable Connect for their accounts. Enumeration values are: \n\n- `not_allowed`\n- `full` \n\n**Note:** Only SysAdmin users can change this setting.                                                                                 ',
          })
          .exactOptional(),
        envelopeIntegrationAllowedMetadata: SettingsMetadataSchema.exactOptional(),
        envelopeIntegrationEnabled: z
          .string()
          .meta({
            description:
              'When **true,** enables Connect for an account. Note that Connect integration requires additional configuration that must be set up for it to take effect; this switch is only the on/off control for the account.\n\n**Note:** Only Admin users can change this setting, and only when `envelopeIntegrationAllowed` is set.',
          })
          .exactOptional(),
        envelopeIntegrationEnabledMetadata: SettingsMetadataSchema.exactOptional(),
        envelopeLimitsTotalDocumentSizeAllowedInMB: z
          .string()
          .meta({ description: '' })
          .exactOptional(),
        envelopeLimitsTotalDocumentSizeAllowedInMBEnabled: z
          .string()
          .meta({ description: '' })
          .exactOptional(),
        envelopeLimitsTotalDocumentSizeAllowedInMBEnabledMetadata:
          SettingsMetadataSchema.exactOptional(),
        envelopeLimitsTotalDocumentSizeAllowedInMBMetadata: SettingsMetadataSchema.exactOptional(),
        envelopeSearchMode: z.string().meta({ description: '' }).exactOptional(),
        envelopeSearchModeMetadata: SettingsMetadataSchema.exactOptional(),
        envelopeStampingDefaultValue: z
          .string()
          .meta({
            description:
              'When **true,** envelopes sent by this account automatically have the envelope ID stamped in the document margins, unless the sender selects not to have the documents stamped.',
          })
          .exactOptional(),
        envelopeStampingDefaultValueMetadata: SettingsMetadataSchema.exactOptional(),
        exitPrompt: z.string().meta({ description: '' }).exactOptional(),
        exitPromptMetadata: SettingsMetadataSchema.exactOptional(),
        expressSend: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether a member of an account can express send (without tags) or must send with tags on documents.',
          })
          .exactOptional(),
        expressSendAllowTabs: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether a member of an account can send templates without the tags being stripped out, even when the account is configured to let its users express send only (they cannot use the tagger).',
          })
          .exactOptional(),
        expressSendAllowTabsMetadata: SettingsMetadataSchema.exactOptional(),
        expressSendMetadata: SettingsMetadataSchema.exactOptional(),
        externalDocumentSources: ExternalDocumentSourcesSchema.exactOptional(),
        externalSignaturePadType: z
          .string()
          .meta({
            description:
              'Specifies the signature pad type.\nValid values are:\n\n- `none`\n- `topaz`\n- `e_padv9`\n- `e_pad_integrisign`\n- `topaz_sigplusextlite`\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        externalSignaturePadTypeMetadata: SettingsMetadataSchema.exactOptional(),
        faxOutEnabled: z
          .string()
          .meta({
            description:
              'When **true,** fax delivery to recipients is allowed for the account.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        faxOutEnabledMetadata: SettingsMetadataSchema.exactOptional(),
        finishReminder: z.string().meta({ description: '' }).exactOptional(),
        finishReminderMetadata: SettingsMetadataSchema.exactOptional(),
        guidedFormsHtmlAllowed: z
          .string()
          .meta({
            description:
              'When **true,** HTML used to implement [Guided Forms](https://www.docusign.com/products/guided-forms) is enabled for the account.',
          })
          .exactOptional(),
        guidedFormsHtmlAllowedMetadata: SettingsMetadataSchema.exactOptional(),
        guidedFormsHtmlConversionPolicy: z.string().meta({ description: '' }).exactOptional(),
        guidedFormsHtmlConversionPolicyMetadata: SettingsMetadataSchema.exactOptional(),
        hasRecipientConnectClaimedDomain: z.string().meta({ description: '' }).exactOptional(),
        hideAccountAddressInCoC: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether to hide the account address in the Certificate of Completion.',
          })
          .exactOptional(),
        hideAccountAddressInCoCMetadata: SettingsMetadataSchema.exactOptional(),
        hidePricing: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether to hide the pricing functionality for an account.',
          })
          .exactOptional(),
        hidePricingMetadata: SettingsMetadataSchema.exactOptional(),
        idCheckConfigurations: z
          .array(IdCheckConfigurationSchema)
          .meta({ description: 'A list of ID check configuration objects.' })
          .exactOptional(),
        idCheckExpire: z
          .string()
          .meta({
            description:
              "Determines when a user's authentication with the account expires. Valid values are:\n\n- `always`: Users are required to authenticate each time.\n- `variable`: If the authentication for a user is valid and falls within the value for the `idCheckExpireDays` property, the user is not required to authenticate again.\n\n**Note:** Only Admin users can change this setting.",
          })
          .exactOptional(),
        idCheckExpireDays: z
          .string()
          .meta({
            description:
              'The number of days before user authentication credentials expire. A value of `0` specifies that users must re-authenticate for each new session.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        idCheckExpireDaysMetadata: SettingsMetadataSchema.exactOptional(),
        idCheckExpireMetadata: SettingsMetadataSchema.exactOptional(),
        idCheckExpireMinutes: z
          .string()
          .meta({
            description: 'The number of minutes before user authentication credentials expire.',
          })
          .exactOptional(),
        idCheckExpireMinutesMetadata: SettingsMetadataSchema.exactOptional(),
        idCheckRequired: z
          .string()
          .meta({
            description:
              'Indicates if authentication is configured for the account. Valid values are:\n\n- `always`: Authentication checks are performed on every envelope.\n- `never`: Authentication checks are not performed on any envelopes.\n- `optional`: Authentication is configurable per envelope.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        idCheckRequiredMetadata: SettingsMetadataSchema.exactOptional(),
        identityVerification: z
          .array(AccountIdentityVerificationWorkflowSchema)
          .meta({
            description:
              "Specifies the ID Verification workflow applied on an envelope by workflow ID. <br/>See the [list](/docs/esign-rest-api/reference/accounts/identityverifications/list/) method in the [IdentityVerifications](/docs/esign-rest-api/reference/accounts/identityverifications/) resource for more information on how to retrieve workflow IDs available for an account. <br/>This can be used in addition to other [recipient authentication](https://support.docusign.com/en/guides/ndse-user-guide-recipient-authentication) methods. <br/>Note that ID Verification and ID Check are two distinct methods. ID Verification checks recipients' identity by verifying their ID while ID Check relies on data available on public records (such as current and former address).",
          })
          .exactOptional(),
        identityVerificationMetadata: SettingsMetadataSchema.exactOptional(),
        idfxKBAAuthenticationOverride: z.string().meta({ description: '' }).exactOptional(),
        idfxKBAAuthenticationOverrideMetadata: SettingsMetadataSchema.exactOptional(),
        idfxPhoneAuthenticationOverride: z.string().meta({ description: '' }).exactOptional(),
        idfxPhoneAuthenticationOverrideMetadata: SettingsMetadataSchema.exactOptional(),
        ignoreErrorIfAnchorTabNotFound: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        ignoreErrorIfAnchorTabNotFoundMetadataEnabled: SettingsMetadataSchema.exactOptional(),
        inPersonIDCheckQuestion: z
          .string()
          .meta({
            description:
              "A text field containing the question that an in-person signing host uses to collect personal information from the recipient. The recipient's response to this question is saved and can be viewed in the certificate associated with the envelope.\n\n**Note:** Only Admin users can change this setting.",
          })
          .exactOptional(),
        inPersonIDCheckQuestionMetadata: SettingsMetadataSchema.exactOptional(),
        inPersonSigningEnabled: z
          .string()
          .meta({ description: 'When **true,** in-person signing is enabled for the account.' })
          .exactOptional(),
        inPersonSigningEnabledMetadata: SettingsMetadataSchema.exactOptional(),
        inSessionEnabled: z
          .string()
          .meta({
            description:
              'When **true,** the account can send in-session (embedded) envelopes.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        inSessionEnabledMetadata: SettingsMetadataSchema.exactOptional(),
        inSessionSuppressEmails: z
          .string()
          .meta({
            description:
              'When **true,** emails are not sent to the in-session (embedded) recipients on an envelope.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        inSessionSuppressEmailsMetadata: SettingsMetadataSchema.exactOptional(),
        linkedExternalPrimaryAccounts: z
          .array(LinkedExternalPrimaryAccountSchema)
          .meta({ description: '' })
          .exactOptional(),
        maxNumberOfCustomStamps: z
          .string()
          .meta({ description: 'The maximum number of custom stamps.' })
          .exactOptional(),
        maximumSigningGroups: z
          .string()
          .meta({
            description:
              'The maximum number of signing groups allowed on the account. The default value is `50`. This setting is only shown in responses that list account settings.\n\n**Note:** Only SysAdmin users can change this setting.',
          })
          .exactOptional(),
        maximumSigningGroupsMetadata: SettingsMetadataSchema.exactOptional(),
        maximumUsersPerSigningGroup: z
          .string()
          .meta({
            description:
              'The maximum number of users per signing group. The default value is `50`. This setting is only shown in responses that list account settings.\n\n**Note:** Only SysAdmin users can change this setting.',
          })
          .exactOptional(),
        maximumUsersPerSigningGroupMetadata: SettingsMetadataSchema.exactOptional(),
        mergeMixedModeResults: z.string().meta({ description: '' }).exactOptional(),
        mergeMixedModeResultsMetadata: SettingsMetadataSchema.exactOptional(),
        mobileSessionTimeout: z
          .string()
          .meta({
            description:
              'The number of minutes of inactivity before a mobile user is automatically logged out of the system. Valid values are `1` to `120` minutes. The default value is `20` minutes.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        mobileSessionTimeoutMetadata: SettingsMetadataSchema.exactOptional(),
        numberOfActiveCustomStamps: z
          .string()
          .meta({
            description:
              'The number of active custom stamps associated with the account. DocuSign calculates this number automatically. This property is only visible to the DocuSign account manager.',
          })
          .exactOptional(),
        optInMobileSigningV02: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether to opt in for Signing v02 on Mobile Devices functionality.',
          })
          .exactOptional(),
        optInMobileSigningV02Metadata: SettingsMetadataSchema.exactOptional(),
        optOutAutoNavTextAndTabColorUpdates: z
          .string()
          .meta({
            description:
              'Boolean that allows envelope senders to opt out of the recipient signing auto-navigation feature and opt out of updating tab font color.',
          })
          .exactOptional(),
        optOutAutoNavTextAndTabColorUpdatesMetadata: SettingsMetadataSchema.exactOptional(),
        optOutNewPlatformSeal: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether to allow envelope senders to opt out of using the new platform seal.',
          })
          .exactOptional(),
        optOutNewPlatformSealPlatformMetadata: SettingsMetadataSchema.exactOptional(),
        pdfMaxChunkedUploadPartSize: z.string().meta({ description: '' }).exactOptional(),
        pdfMaxChunkedUploadPartSizeMetadata: SettingsMetadataSchema.exactOptional(),
        pdfMaxChunkedUploadTotalSize: z.string().meta({ description: '' }).exactOptional(),
        pdfMaxChunkedUploadTotalSizeMetadata: SettingsMetadataSchema.exactOptional(),
        pdfMaxIndividualUploadSize: z.string().meta({ description: '' }).exactOptional(),
        pdfMaxIndividualUploadSizeMetadata: SettingsMetadataSchema.exactOptional(),
        phoneAuthRecipientMayProvidePhoneNumber: z
          .string()
          .meta({
            description:
              'When **true,** senders can allow recipients to provide a phone number for the Phone Authentication process.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        phoneAuthRecipientMayProvidePhoneNumberMetadata: SettingsMetadataSchema.exactOptional(),
        pkiSignDownloadedPDFDocs: z
          .string()
          .meta({
            description:
              'The policy for adding a digital certificate to downloaded, printed, and emailed documents. \n\nPossible values are: \n\n- `no_sign`\n- `no_sign_allow_user_override`\n- `yes_sign` (Specifies that PDF files downloaded from the platform are signed.)\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        pkiSignDownloadedPDFDocsMetadata: SettingsMetadataSchema.exactOptional(),
        readOnlyMode: z.string().meta({ description: '' }).exactOptional(),
        readOnlyModeMetadata: SettingsMetadataSchema.exactOptional(),
        recipientSigningAutoNavigationControl: z
          .string()
          .meta({
            description:
              'When **true,** recipients receiving envelopes from this account can override auto-navigation functionality.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        recipientSigningAutoNavigationControlMetadata: SettingsMetadataSchema.exactOptional(),
        recipientsCanSignOffline: z
          .string()
          .meta({
            description:
              'When **true,**\nrecipients receiving envelopes from this account\ncan sign offline.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        recipientsCanSignOfflineMetadata: SettingsMetadataSchema.exactOptional(),
        require21CFRpt11Compliance: z
          .string()
          .meta({
            description:
              'When **true,**\nrecipients are required\nto use a 21 CFR part 11-compliant signing experience.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        require21CFRpt11ComplianceMetadata: SettingsMetadataSchema.exactOptional(),
        requireDeclineReason: z
          .string()
          .meta({
            description:
              'When **true,** signers who decline to sign an envelope sent from this account\nare required to provide a reason for declining.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        requireDeclineReasonMetadata: SettingsMetadataSchema.exactOptional(),
        requireExternalUserManagement: z
          .string()
          .meta({
            description:
              'When **true,** the account requires external management of users.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        requireExternalUserManagementMetadata: SettingsMetadataSchema.exactOptional(),
        requireSignerCertificateType: z
          .string()
          .meta({
            description:
              'Sets the Digital Signature certificate requirements for sending envelopes.\nValid values are:\n\n- `none`: A Digital Signature certificate is not required.\n- `docusign_express`: Signers must use a DocuSign Express certificate.\n- `docusign_personal`: Signers must use a DocuSign personal certificate.\n- `safe`\n- `open_trust`: Signers must use an OpenTrust certificate.\n',
          })
          .exactOptional(),
        requireSignerCertificateTypeMetadata: SettingsMetadataSchema.exactOptional(),
        rsaVeridAccountName: z
          .string()
          .meta({
            description:
              'The RSA account name.\n\n**Note:**\nOnly Admin users can change this setting. Modifying this value may disrupt\nyour ID Check capability.\nEnsure you have the correct value before changing it.\n',
          })
          .exactOptional(),
        rsaVeridPassword: z
          .string()
          .meta({
            description:
              'The password for the RSA account.\n\n\n**Note:**\nOnly Admin users can change this setting. Modifying this value may disrupt\nyour ID Check capability.\nEnsure you have the correct value before changing it.\n',
          })
          .exactOptional(),
        rsaVeridRuleset: z
          .string()
          .meta({
            description:
              'The RSA rule set used with the account.\n\n**Note:**\nOnly Admin users can change this setting. Modifying this value may disrupt\nyour ID Check capability.\nEnsure you have the correct value before changing it.\n',
          })
          .exactOptional(),
        rsaVeridUserId: z
          .string()
          .meta({
            description:
              'The user ID for the RSA account.\n\n**Note:**\nOnly Admin users can change this setting. Modifying this value may disrupt\nyour ID Check capability.\nEnsure you have the correct value before changing it.\n',
          })
          .exactOptional(),
        sbsTransactionLevel: z.string().meta({ description: '' }).exactOptional(),
        selfSignedRecipientEmailDocument: z
          .string()
          .meta({
            description:
              'Sets how self-signed documents are presented to the email recipients.\nValid values are:\n\n- `include_pdf`: A PDF of the completed document is attached to the email.\n- `include_link`: A secure link to the self-signed documents is included\n   in the email.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        selfSignedRecipientEmailDocumentMetadata: SettingsMetadataSchema.exactOptional(),
        selfSignedRecipientEmailDocumentUserOverride: z
          .string()
          .meta({
            description:
              'When **true,** the `selfSignedRecipientEmailDocument` user setting\ncan be set for an individual user.\nThe user setting overrides the account setting.\n\n**Note:** Only Admin users can change this account setting.\n',
          })
          .exactOptional(),
        selfSignedRecipientEmailDocumentUserOverrideMetadata:
          SettingsMetadataSchema.exactOptional(),
        sendLockoutRecipientNotification: z.string().meta({ description: '' }).exactOptional(),
        sendLockoutRecipientNotificationMetadata: SettingsMetadataSchema.exactOptional(),
        sendToCertifiedDeliveryEnabled: z
          .string()
          .meta({
            description:
              'When true,\nthe account can use the\ncertified deliveries recipient type.\n',
          })
          .exactOptional(),
        sendToCertifiedDeliveryEnabledMetadata: SettingsMetadataSchema.exactOptional(),
        senderCanSignInEachLocation: z
          .string()
          .meta({
            description:
              'When **true,** a signer can draw their signature in each\nlocation where a sign or initial tab exists. This functionality\nis typically used for mobile signing.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        senderCanSignInEachLocationMetadata: SettingsMetadataSchema.exactOptional(),
        senderMustAuthenticateSigning: z
          .string()
          .meta({
            description:
              'When **true,** a sender who is also a recipient of an envelope\nmust follow the authentication requirements for the envelope.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        senderMustAuthenticateSigningMetadata: SettingsMetadataSchema.exactOptional(),
        sendingTagsFontColor: z
          .string()
          .meta({
            description:
              'The account-wide default font color to use for the content of the tab.\n\nValid values are:\n\n- `Black`\n- `BrightBlue`\n- `BrightRed`\n- `DarkGreen`\n- `DarkRed`\n- `Gold`\n- `Green`\n- `NavyBlue`\n- `Purple`\n- `White`\n',
          })
          .exactOptional(),
        sendingTagsFontColorMetadata: SettingsMetadataSchema.exactOptional(),
        sendingTagsFontName: z
          .string()
          .meta({
            description:
              'The account-wide default font to be used for the tab value. Supported fonts include:\n\n- `Default`\n- `Arial`\n- `ArialNarrow`\n- `Calibri`\n- `CourierNew`\n- `Garamond`\n- `Georgia`\n- `Helvetica`\n- `LucidaConsole`\n- `MSGothic`\n- `MSMincho`\n- `OCR-A`\n- `Tahoma`\n- `TimesNewRoman`\n- `Trebuchet`\n- `Verdana`',
          })
          .exactOptional(),
        sendingTagsFontNameMetadata: SettingsMetadataSchema.exactOptional(),
        sendingTagsFontSize: z
          .string()
          .meta({
            description:
              'The account-wide default font size used for the information in the tab:\n\n- `Size7`\n- `Size8`\n- `Size9`\n- `Size10`\n- `Size11`\n- `Size12`\n- `Size14`\n- `Size16`\n- `Size18`\n- `Size20`\n- `Size22`\n- `Size24`\n- `Size26`\n- `Size28`\n- `Size36`\n- `Size48`\n- `Size72`',
          })
          .exactOptional(),
        sendingTagsFontSizeMetadata: SettingsMetadataSchema.exactOptional(),
        sessionTimeout: z
          .string()
          .meta({
            description:
              'The amount of idle activity time, in minutes, before a user is automatically logged out of the system. The minimum setting is 20 minutes and the maximum setting is 120 minutes.\n',
          })
          .exactOptional(),
        sessionTimeoutMetadata: SettingsMetadataSchema.exactOptional(),
        setRecipEmailLang: z
          .string()
          .meta({
            description:
              'When **true,** senders can set the email language to use for\neach recipient.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        setRecipEmailLangMetadata: SettingsMetadataSchema.exactOptional(),
        setRecipSignLang: z
          .string()
          .meta({
            description:
              'When **true,**\nsetting a unique language for a recipient\nnot only affects the email language, but also the signing\nlanguage they are presented with. When **false,** only the email will\nbe affected when the sender specifies a unique language for a\nrecipient.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        setRecipSignLangMetadata: SettingsMetadataSchema.exactOptional(),
        sharedTemplateFolders: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether an account can use Shared Template Folders.',
          })
          .exactOptional(),
        sharedTemplateFoldersMetadata: SettingsMetadataSchema.exactOptional(),
        showCompleteDialogInEmbeddedSession: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether complete dialogs are displayed directly within an application in embedded signing sessions.',
          })
          .exactOptional(),
        showCompleteDialogInEmbeddedSessionMetadata: SettingsMetadataSchema.exactOptional(),
        showConditionalRoutingOnSend: z
          .string()
          .meta({
            description:
              'When **true,** Conditional Routing options display to senders during the sending experience.',
          })
          .exactOptional(),
        showConditionalRoutingOnSendMetadata: SettingsMetadataSchema.exactOptional(),
        showInitialConditionalFields: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether conditional field options are initially displayed (before a user makes entries).',
          })
          .exactOptional(),
        showInitialConditionalFieldsMetadata: SettingsMetadataSchema.exactOptional(),
        showLocalizedWatermarks: z
          .string()
          .meta({
            description: 'Boolean that specifies whether localized watermarks are displayed.',
          })
          .exactOptional(),
        showLocalizedWatermarksMetadata: SettingsMetadataSchema.exactOptional(),
        showMaskedFieldsWhenDownloadingDocumentAsSender: z
          .string()
          .meta({ description: '' })
          .exactOptional(),
        showMaskedFieldsWhenDownloadingDocumentAsSenderMetadata:
          SettingsMetadataSchema.exactOptional(),
        showTutorials: z
          .string()
          .meta({ description: 'When **true,**\nshow tutorials.\n' })
          .exactOptional(),
        showTutorialsMetadata: SettingsMetadataSchema.exactOptional(),
        signDateFormat: z
          .string()
          .meta({
            description:
              'The format for the signature date. Valid values are:\n\n- `d/M/yyyy`\n- `dd-MM-yy`\n- `dd-MMM-yy`\n- `dd-MM-yyyy`\n- `dd.MM.yyyy`\n- `dd-MMM-yyyy`\n- `dd MMMM yyyy`\n- `M/d/yyyy`\n- `MM-dd-yyyy`\n- `MM/dd/yyyy`\n- `MM/dd/yy`\n- `MMM-dd-yyyy`\n- `MMM d, yyyy`\n- `MMMM d, yyyy`\n- `yyyy-MM-dd`\n- `yyyy-MMM-dd`\n- `yyyy/MM/dd`\n- `yyyy MMMM d`\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        signDateFormatMetadata: SettingsMetadataSchema.exactOptional(),
        signDateTimeAccountLanguageOverride: z.string().meta({ description: '' }).exactOptional(),
        signDateTimeAccountLanguageOverrideMetadata: SettingsMetadataSchema.exactOptional(),
        signDateTimeAccountTimezoneOverride: z.string().meta({ description: '' }).exactOptional(),
        signDateTimeAccountTimezoneOverrideMetadata: SettingsMetadataSchema.exactOptional(),
        signTimeFormat: z
          .string()
          .meta({
            description:
              'The format for the signature time. Valid values are:\n\n- `none`\n- `HH:mm`\n- `h:mm`\n- `HH:mm:ss`\n- `h:mm:ss`\n',
          })
          .exactOptional(),
        signTimeFormatMetadata: SettingsMetadataSchema.exactOptional(),
        signTimeShowAmPm: z
          .string()
          .meta({ description: 'When **true,**\nthe time shows the AM or PM indicator.\n' })
          .exactOptional(),
        signTimeShowAmPmMetadata: SettingsMetadataSchema.exactOptional(),
        signatureProviders: z
          .array(z.string())
          .meta({
            description: 'Names of electronic or digital signature providers that can be used.',
          })
          .exactOptional(),
        signatureProvidersMetadata: SettingsMetadataSchema.exactOptional(),
        signerAttachCertificateToEnvelopePDF: z
          .string()
          .meta({
            description:
              'When **true,**\nthe Certificate of Completion is included in the PDF of the envelope documents\nwhen it is downloaded.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        signerAttachCertificateToEnvelopePDFMetadata: SettingsMetadataSchema.exactOptional(),
        signerAttachConcat: z
          .string()
          .meta({
            description:
              'When **true,** signer attachments are added to the parent document\nthat contains the attachment.\nThe default behavior creates\na new document in the envelope for every signer attachment.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        signerAttachConcatMetadata: SettingsMetadataSchema.exactOptional(),
        signerCanCreateAccount: z
          .string()
          .meta({
            description:
              'When **true,**\na signer can create a DocuSign account\nafter signing.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        signerCanCreateAccountMetadata: SettingsMetadataSchema.exactOptional(),
        signerCanSignOnMobile: z
          .string()
          .meta({
            description:
              'When **true,** recipients can sign on a mobile device.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        signerCanSignOnMobileMetadata: SettingsMetadataSchema.exactOptional(),
        signerInSessionUseEnvelopeCompleteEmail: z
          .string()
          .meta({
            description:
              'When **true,** an "envelope complete" email is sent to an in-session\n(embedded) or offline signer after DocuSign processes the envelope\nif in-session emails are not suppressed.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        signerInSessionUseEnvelopeCompleteEmailMetadata: SettingsMetadataSchema.exactOptional(),
        signerLoginRequirements: z
          .string()
          .meta({
            description:
              'Sets the login requirements for signers. Valid values are:\n\n- `login_not_required`: Signers are not required to log in.\n- `login_required_if_account_holder`: If the signer has a DocuSign account,\n  they must log in to sign the document.\n- `login_required_per_session`: The sender cannot send an envelope to anyone\n  who does not have a DocuSign account.\n- `login_required_per_envelope`: The sender cannot send an envelope to anyone\n  who does not have a DocuSign account, and the signer must also log in for\n  each envelope they will sign.\n\n\n**Note:** Only Admin users can change this setting. If you use Direct PowerForms\nor captive (embedded signers), the "Account required" settings are bypassed for\nthose signers. If your workflow requires that the signer have an account,\nyou should not use those methods.\n',
          })
          .exactOptional(),
        signerLoginRequirementsMetadata: SettingsMetadataSchema.exactOptional(),
        signerMustHaveAccount: z
          .string()
          .meta({
            description:
              'When **true,** senders can only send an envelope to a recipient\nthat has a DocuSign account.\n\n**Note:** Only Account Administrators can change this setting.\n',
          })
          .exactOptional(),
        signerMustHaveAccountMetadata: SettingsMetadataSchema.exactOptional(),
        signerMustLoginToSign: z
          .string()
          .meta({
            description:
              'When **true,**\nsigners must log in to the DocuSign platform to sign an envelope.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        signerMustLoginToSignMetadata: SettingsMetadataSchema.exactOptional(),
        signerShowSecureFieldInitialValues: z
          .string()
          .meta({
            description:
              'When **true,** the initial values of all SecureFields are written\nto the document when it is sent.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        signerShowSecureFieldInitialValuesMetadata: SettingsMetadataSchema.exactOptional(),
        signingSessionTimeout: z
          .string()
          .meta({
            description:
              'The number of minutes\nthat a signing session stays\nalive without any activity.\n',
          })
          .exactOptional(),
        signingSessionTimeoutMetadata: SettingsMetadataSchema.exactOptional(),
        signingUiVersion: z
          .string()
          .meta({ description: 'Reserved for DocuSign.\n' })
          .exactOptional(),
        signingUiVersionMetadata: SettingsMetadataSchema.exactOptional(),
        simplifiedSendingEnabled: z
          .string()
          .meta({
            description:
              'When **true,** simplified sending is enabled for the account. The default value is **false.**',
          })
          .exactOptional(),
        simplifiedSendingEnabledMetadata: SettingsMetadataSchema.exactOptional(),
        singleSignOnEnabled: z
          .string()
          .meta({ description: 'When **true,**\nsingle sign-on (SSO) is enabled.\n' })
          .exactOptional(),
        singleSignOnEnabledMetadata: SettingsMetadataSchema.exactOptional(),
        skipAuthCompletedEnvelopes: z
          .string()
          .meta({
            description:
              'When **true,**\ndo not require authentication prompt for viewing completed envelopes\n',
          })
          .exactOptional(),
        skipAuthCompletedEnvelopesMetadata: SettingsMetadataSchema.exactOptional(),
        socialIdRecipAuth: z
          .string()
          .meta({
            description:
              'When **true,**\nrecipients can use\n[social ids](https://support.docusign.com/guides/signer-authentication)\nwhen signing\n',
          })
          .exactOptional(),
        socialIdRecipAuthMetadata: SettingsMetadataSchema.exactOptional(),
        specifyDocumentVisibility: z
          .string()
          .meta({
            description:
              'When **true,** senders can specify the visibility of the documents in an envelope at the recipient level.\n',
          })
          .exactOptional(),
        specifyDocumentVisibilityMetadata: SettingsMetadataSchema.exactOptional(),
        startInAdvancedCorrect: z
          .string()
          .meta({
            description:
              'When **true,**\nwhen initiating correction of an in-flight envelope\nthe sender starts in advanced correct mode.\n',
          })
          .exactOptional(),
        startInAdvancedCorrectMetadata: SettingsMetadataSchema.exactOptional(),
        supplementalDocumentsMustAccept: z
          .string()
          .meta({
            description:
              'When **true,** account users must accept supplemental documents when signing.',
          })
          .exactOptional(),
        supplementalDocumentsMustAcceptMetadata: SettingsMetadataSchema.exactOptional(),
        supplementalDocumentsMustRead: z
          .string()
          .meta({
            description:
              'When **true,** account users must both view and accept supplemental documents when signing.',
          })
          .exactOptional(),
        supplementalDocumentsMustReadMetadata: SettingsMetadataSchema.exactOptional(),
        supplementalDocumentsMustView: z
          .string()
          .meta({
            description:
              'When **true,** account users must view supplemental documents when signing.',
          })
          .exactOptional(),
        supplementalDocumentsMustViewMetadata: SettingsMetadataSchema.exactOptional(),
        suppressCertificateEnforcement: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether or not API calls require a x509 cert in the header of the call.',
          })
          .exactOptional(),
        suppressCertificateEnforcementMetadata: SettingsMetadataSchema.exactOptional(),
        tabAccountSettings: TabAccountSettingsSchema.exactOptional(),
        timezoneOffsetAPI: z
          .string()
          .meta({
            description:
              'Specifies the time zone\nto use with the API.\n\nValid values are:\n\n- `TZ_01_AfghanistanStandardTime`\n- `TZ_02_AlaskanStandardTime`\n- `TZ_03_ArabStandardTime`\n- `TZ_04_ArabianStandardTime`\n- `TZ_05_ArabicStandardTime`\n- `TZ_06_ArgentinaStandardTime`\n- `TZ_07_AtlanticStandardTime`\n- `TZ_08_AUS_CentralStandardTime`\n- `TZ_09_AUS_EasternStandardTime`\n- `TZ_10_AzerbaijanStandardTime`\n- `TZ_11_AzoresStandardTime`\n- `TZ_12_BangladeshStandardTime`\n- `TZ_13_CanadaCentralStandardTime`\n- `TZ_14_CapeVerdeStandardTime`\n- `TZ_15_CaucasusStandardTime`\n- `TZ_16_CentralAustraliaStandardTime`\n- `TZ_17_CentralAmericaStandardTime`\n- `TZ_18_CentralAsiaStandardTime`\n- `TZ_19_CentralBrazilianStandardTime`\n- `TZ_20_CentralEuropeStandardTime`\n- `TZ_21_CentralEuropeanStandardTime`\n- `TZ_22_CentralPacificStandardTime`\n- `TZ_23_CentralStandardTime`\n- `TZ_24_CentralStandardTimeMexico`\n- `TZ_25_ChinaStandardTime`\n- `TZ_26_DatelineStandardTime`\n- `TZ_27_E_AfricaStandardTime`\n- `TZ_28_E_AustraliaStandardTime`\n- `TZ_29_E_EuropeStandardTime`\n- `TZ_30_E_SouthAmericaStandardTime`\n- `TZ_31_EasternStandardTime`\n- `TZ_32_EgyptStandardTime`\n- `TZ_33_EkaterinburgStandardTime`\n- `TZ_34_FijiStandardTime`\n- `TZ_35_FLE_StandardTime`\n- `TZ_36_GeorgianStandardTime`\n- `TZ_37_GMT_StandardTime`\n- `TZ_38_GreenlandStandardTime`\n- `TZ_39_GreenwichStandardTime`\n- `TZ_40_GTB_StandardTime`\n- `TZ_41_HawaiianStandardTime`\n- `TZ_42_IndiaStandardTime`\n- `TZ_43_IranStandardTime`\n- `TZ_44_IsraelStandardTime`\n- `TZ_45_JordanStandardTime`\n- `TZ_46_KaliningradStandardTime`\n- `TZ_47_KamchatkaStandardTime`\n- `TZ_48_KoreaStandardTime`\n- `TZ_49_MagadanStandardTime`\n- `TZ_50_MauritiusStandardTime`\n- `TZ_51_MidAtlanticStandardTime`\n- `TZ_52_MiddleEastStandardTime`\n- `TZ_53_MontevideoStandardTime`\n- `TZ_54_MoroccoStandardTime`\n- `TZ_55_MountainStandardTime`\n- `TZ_56_MountainStandardTimeMMexico`\n- `TZ_57_MyanmarStandardTime`\n- `TZ_58_N_CentralAsiaStandardTime`\n- `TZ_59_NamibiaStandardTime`\n- `TZ_60_NepalStandardTime`\n- `TZ_61_NewZealandStandardTime`\n- `TZ_62_NewfoundlandStandardTime`\n- `TZ_63_NorthAsiaEastStandardTime`\n- `TZ_64_NorthAsiaStandardTime`\n- `TZ_65_PacificSAStandardTime`\n- `TZ_66_PacificStandardTime`\n- `TZ_67_PacificStandardTimeMexico`\n- `TZ_68_PakistanStandardTime`\n- `TZ_69_ParaguayStandardTime`\n- `TZ_70_RomanceStandardTime`\n- `TZ_71_RussianStandardTime`\n- `TZ_72_SAEasternStandardTime`\n- `TZ_73_SAPacificStandardTime`\n- `TZ_74_SAWesternStandardTime`\n- `TZ_75_SamoaStandardTime`\n- `TZ_76_SE_AsiaStandardTime`\n- `TZ_77_SingaporeStandardTime`\n- `TZ_78_SouthAfricaStandardTime`\n- `TZ_79_SriLankaStandardTime`\n- `TZ_80_SyriaStandardTime`\n- `TZ_81_TaipeiStandardTime`\n- `TZ_82_TasmaniaStandardTime`\n- `TZ_83_TokyoStandardTime`\n- `TZ_84_TongaStandardTime`\n- `TZ_85_TurkeyStandardTime`\n- `TZ_86_UlaanbaatarStandardTime`\n- `TZ_87_US_EasternStandardTime`\n- `TZ_88_USMountainStandardTime`\n- `TZ_89_VenezuelaStandardTime`\n- `TZ_90_VladivostokStandardTime`\n- `TZ_91_W_AustraliaStandardTime`\n- `TZ_92_W_CentralAfricaStandardTime`\n- `TZ_93_W_EuropeStandardTime`\n- `TZ_94_WestAsiaStandardTime`\n- `TZ_95_WestPacificStandardTime`\n- `TZ_96_YakutskStandardTime`\n',
          })
          .exactOptional(),
        timezoneOffsetAPIMetadata: SettingsMetadataSchema.exactOptional(),
        timezoneOffsetUI: z
          .string()
          .meta({
            description:
              'Specifies the time zone\nto use in the UI.\n\nValid values are:\n\n- `TZ_01_AfghanistanStandardTime`\n- `TZ_02_AlaskanStandardTime`\n- `TZ_03_ArabStandardTime`\n- `TZ_04_ArabianStandardTime`\n- `TZ_05_ArabicStandardTime`\n- `TZ_06_ArgentinaStandardTime`\n- `TZ_07_AtlanticStandardTime`\n- `TZ_08_AUS_CentralStandardTime`\n- `TZ_09_AUS_EasternStandardTime`\n- `TZ_10_AzerbaijanStandardTime`\n- `TZ_11_AzoresStandardTime`\n- `TZ_12_BangladeshStandardTime`\n- `TZ_13_CanadaCentralStandardTime`\n- `TZ_14_CapeVerdeStandardTime`\n- `TZ_15_CaucasusStandardTime`\n- `TZ_16_CentralAustraliaStandardTime`\n- `TZ_17_CentralAmericaStandardTime`\n- `TZ_18_CentralAsiaStandardTime`\n- `TZ_19_CentralBrazilianStandardTime`\n- `TZ_20_CentralEuropeStandardTime`\n- `TZ_21_CentralEuropeanStandardTime`\n- `TZ_22_CentralPacificStandardTime`\n- `TZ_23_CentralStandardTime`\n- `TZ_24_CentralStandardTimeMexico`\n- `TZ_25_ChinaStandardTime`\n- `TZ_26_DatelineStandardTime`\n- `TZ_27_E_AfricaStandardTime`\n- `TZ_28_E_AustraliaStandardTime`\n- `TZ_29_E_EuropeStandardTime`\n- `TZ_30_E_SouthAmericaStandardTime`\n- `TZ_31_EasternStandardTime`\n- `TZ_32_EgyptStandardTime`\n- `TZ_33_EkaterinburgStandardTime`\n- `TZ_34_FijiStandardTime`\n- `TZ_35_FLE_StandardTime`\n- `TZ_36_GeorgianStandardTime`\n- `TZ_37_GMT_StandardTime`\n- `TZ_38_GreenlandStandardTime`\n- `TZ_39_GreenwichStandardTime`\n- `TZ_40_GTB_StandardTime`\n- `TZ_41_HawaiianStandardTime`\n- `TZ_42_IndiaStandardTime`\n- `TZ_43_IranStandardTime`\n- `TZ_44_IsraelStandardTime`\n- `TZ_45_JordanStandardTime`\n- `TZ_46_KaliningradStandardTime`\n- `TZ_47_KamchatkaStandardTime`\n- `TZ_48_KoreaStandardTime`\n- `TZ_49_MagadanStandardTime`\n- `TZ_50_MauritiusStandardTime`\n- `TZ_51_MidAtlanticStandardTime`\n- `TZ_52_MiddleEastStandardTime`\n- `TZ_53_MontevideoStandardTime`\n- `TZ_54_MoroccoStandardTime`\n- `TZ_55_MountainStandardTime`\n- `TZ_56_MountainStandardTimeMMexico`\n- `TZ_57_MyanmarStandardTime`\n- `TZ_58_N_CentralAsiaStandardTime`\n- `TZ_59_NamibiaStandardTime`\n- `TZ_60_NepalStandardTime`\n- `TZ_61_NewZealandStandardTime`\n- `TZ_62_NewfoundlandStandardTime`\n- `TZ_63_NorthAsiaEastStandardTime`\n- `TZ_64_NorthAsiaStandardTime`\n- `TZ_65_PacificSAStandardTime`\n- `TZ_66_PacificStandardTime`\n- `TZ_67_PacificStandardTimeMexico`\n- `TZ_68_PakistanStandardTime`\n- `TZ_69_ParaguayStandardTime`\n- `TZ_70_RomanceStandardTime`\n- `TZ_71_RussianStandardTime`\n- `TZ_72_SAEasternStandardTime`\n- `TZ_73_SAPacificStandardTime`\n- `TZ_74_SAWesternStandardTime`\n- `TZ_75_SamoaStandardTime`\n- `TZ_76_SE_AsiaStandardTime`\n- `TZ_77_SingaporeStandardTime`\n- `TZ_78_SouthAfricaStandardTime`\n- `TZ_79_SriLankaStandardTime`\n- `TZ_80_SyriaStandardTime`\n- `TZ_81_TaipeiStandardTime`\n- `TZ_82_TasmaniaStandardTime`\n- `TZ_83_TokyoStandardTime`\n- `TZ_84_TongaStandardTime`\n- `TZ_85_TurkeyStandardTime`\n- `TZ_86_UlaanbaatarStandardTime`\n- `TZ_87_US_EasternStandardTime`\n- `TZ_88_USMountainStandardTime`\n- `TZ_89_VenezuelaStandardTime`\n- `TZ_90_VladivostokStandardTime`\n- `TZ_91_W_AustraliaStandardTime`\n- `TZ_92_W_CentralAfricaStandardTime`\n- `TZ_93_W_EuropeStandardTime`\n- `TZ_94_WestAsiaStandardTime`\n- `TZ_95_WestPacificStandardTime`\n- `TZ_96_YakutskStandardTime`\n',
          })
          .exactOptional(),
        timezoneOffsetUIMetadata: SettingsMetadataSchema.exactOptional(),
        universalSignatureOptIn: z
          .string()
          .meta({ description: 'Reserved for DocuSign.\n' })
          .exactOptional(),
        useAccountLevelEmail: z
          .string()
          .meta({ description: 'Reserved for DocuSign.\n' })
          .exactOptional(),
        useAccountLevelEmailMetadata: SettingsMetadataSchema.exactOptional(),
        useConsumerDisclosure: z
          .string()
          .meta({
            description:
              'When **true,** the account uses an Electronic Record and\nSignature Disclosure Statement.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        useConsumerDisclosureMetadata: SettingsMetadataSchema.exactOptional(),
        useConsumerDisclosureWithinAccount: z
          .string()
          .meta({
            description:
              'When **true,** specifies that recipients in the same account as the sender must agree to eSign an Electronic Record and Signature Disclosure Statement.',
          })
          .exactOptional(),
        useConsumerDisclosureWithinAccountMetadata: SettingsMetadataSchema.exactOptional(),
        useDerivedKeys: z
          .string()
          .meta({ description: 'Reserved for DocuSign.\n' })
          .exactOptional(),
        useDerivedKeysMetadata: SettingsMetadataSchema.exactOptional(),
        useDocuSignExpressSignerCertificate: z
          .string()
          .meta({
            description:
              'When **true,**\nsigners\nare required to use Express Digital Signatures.\n',
          })
          .exactOptional(),
        useDocuSignExpressSignerCertificateMetadata: SettingsMetadataSchema.exactOptional(),
        useEnvelopeSearchMixedMode: z.string().meta({ description: '' }).exactOptional(),
        useEnvelopeSearchMixedModeMetadata: SettingsMetadataSchema.exactOptional(),
        useMultiAppGroupsData: z.string().meta({ description: '' }).exactOptional(),
        useMultiAppGroupsDataMetadata: SettingsMetadataSchema.exactOptional(),
        useNewBlobForPdf: z
          .string()
          .meta({ description: 'Reserved for DocuSign.\n' })
          .exactOptional(),
        useNewBlobForPdfMetadata: SettingsMetadataSchema.exactOptional(),
        useNewEnvelopeSearch: z.string().meta({ description: '' }).exactOptional(),
        useNewEnvelopeSearchMetadata: SettingsMetadataSchema.exactOptional(),
        useSAFESignerCertificates: z
          .string()
          .meta({
            description: 'When **true,**\nsigners are\nrequired to use SAFE digital signatures.\n',
          })
          .exactOptional(),
        useSAFESignerCertificatesMetadata: SettingsMetadataSchema.exactOptional(),
        useSignatureProviderPlatform: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether the account uses the digital signature provider platform to eSign.',
          })
          .exactOptional(),
        useSignatureProviderPlatformMetadata: SettingsMetadataSchema.exactOptional(),
        useSmartContractsV1: z.string().meta({ description: '' }).exactOptional(),
        usesAPI: z
          .string()
          .meta({
            description:
              'When **true,**\nthe account can use the API.\n\n**Note:** Only SysAdmin users can change this setting.\n',
          })
          .exactOptional(),
        usesAPIMetadata: SettingsMetadataSchema.exactOptional(),
        validationsAllowed: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether validations on recipient email domains are allowed.',
          })
          .exactOptional(),
        validationsAllowedMetadata: SettingsMetadataSchema.exactOptional(),
        validationsBrand: z
          .string()
          .meta({ description: 'Valid values are:\n\n- `docusign`\n- `account`\n' })
          .exactOptional(),
        validationsBrandMetadata: SettingsMetadataSchema.exactOptional(),
        validationsCadence: z
          .string()
          .meta({ description: 'Valid values are:\n\n- `none`\n- `monthly`\n' })
          .exactOptional(),
        validationsCadenceMetadata: SettingsMetadataSchema.exactOptional(),
        validationsEnabled: z
          .string()
          .meta({ description: 'When **true,**\nenables validations.\n' })
          .exactOptional(),
        validationsEnabledMetadata: SettingsMetadataSchema.exactOptional(),
        validationsReport: z
          .string()
          .meta({ description: 'Valid values are:\n\n- `none`\n- `life_sciences_part11`\n' })
          .exactOptional(),
        validationsReportMetadata: SettingsMetadataSchema.exactOptional(),
        waterMarkEnabled: z
          .string()
          .meta({
            description:
              'When **true,**\nthe\n[watermark feature](https://support.docusign.com/en/articles/How-do-I-manage-the-watermark-for-In-Process-envelopes-sent-from-my-account)\nis enabled for the account.\n',
          })
          .exactOptional(),
        waterMarkEnabledMetadata: SettingsMetadataSchema.exactOptional(),
        writeReminderToEnvelopeHistory: z
          .string()
          .meta({
            description: 'When **true,**\nsent reminders are included in the envelope history.',
          })
          .exactOptional(),
        writeReminderToEnvelopeHistoryMetadata: SettingsMetadataSchema.exactOptional(),
        wurflMinAllowableScreenSize: z
          .string()
          .meta({ description: 'The smallest screen allowed.' })
          .exactOptional(),
        wurflMinAllowableScreenSizeMetadata: SettingsMetadataSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSettingsBccEmailArchives: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        count: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdSettingsBccEmailArchives: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        bccEmailArchiveId: z
          .string()
          .meta({ description: 'The ID of the BCC email archive configuration.' })
          .exactOptional(),
        created: z
          .string()
          .meta({
            description: 'The UTC DateTime when the BCC email archive configuration was created.',
          })
          .exactOptional(),
        createdBy: UserInfoSchema.exactOptional(),
        email: z
          .string()
          .meta({
            description:
              'The BCC email address to use for archiving DocuSign messages.\n\nExample: customer_bcc@example.com',
          })
          .exactOptional(),
        emailNotificationId: z
          .string()
          .meta({
            description: 'The GUID of the activation email message sent to the BCC email address.',
          })
          .exactOptional(),
        modified: z
          .string()
          .meta({
            description:
              'The UTC DateTime when the BCC email archive configuration was last modified.',
          })
          .exactOptional(),
        modifiedBy: UserInfoSchema.exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'The status of the BCC email address. Possible values are:\n\n- `activation_sent`: An activation link has been sent to the BCC email address.\n- `active`: The BCC email address is actively used for archiving.\n- `closed`: The BCC email address is no longer used for archiving.',
          })
          .exactOptional(),
        uri: z
          .string()
          .meta({ description: 'The helper URI for retrieving the BCC email archive.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSettingsBccEmailArchivesBccEmailArchiveId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        bccEmailArchiveId: z.string(),
        count: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdSettingsBccEmailArchivesBccEmailArchiveId: t.procedure
    .input(z.object({ accountId: z.string(), bccEmailArchiveId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSettingsEnoteConfiguration: t.procedure
    .input(z.object({ accountId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSettingsEnoteConfiguration: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        apiKey: z.string().meta({ description: '' }).exactOptional(),
        connectConfigured: z
          .string()
          .meta({
            description:
              'When **false,** the user must configure Connect and eOriginal for the integration to work.',
          })
          .exactOptional(),
        eNoteConfigured: z
          .string()
          .meta({
            description:
              'When **false,** the user must configure eNote for the feature to work.\n\n**Note:** In the account settings, `allowENoteEOriginal` must be set to **true** to make changes to the configuration.',
          })
          .exactOptional(),
        organization: z
          .string()
          .meta({ description: 'The name of the organization.' })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: "The user's encrypted password hash." })
          .exactOptional(),
        userName: z.string().meta({ description: "The user's username." }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdSettingsEnoteConfiguration: t.procedure
    .input(z.object({ accountId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSettingsEnvelopePurgeConfiguration: t.procedure
    .input(z.object({ accountId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSettingsEnvelopePurgeConfiguration: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        purgeEnvelopes: z
          .string()
          .meta({ description: 'When **true,** purging is enabled.' })
          .exactOptional(),
        redactPII: z
          .string()
          .meta({
            description:
              'When **true,** the system also redacts personally identifiable information (PII).\n\n**Note:** To redact PII, you must also set the property `removeTabsAndEnvelopeAttachments` to **true.**',
          })
          .exactOptional(),
        removeTabsAndEnvelopeAttachments: z
          .string()
          .meta({
            description:
              'When **true,** the system also purges the tabs and attachments associated with the envelopes. ',
          })
          .exactOptional(),
        retentionDays: z
          .string()
          .meta({
            description:
              'The number of days to retain envelope documents before purging them. This value must be a number between `0` and `999`.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSettingsNotificationDefaults: t.procedure
    .input(z.object({ accountId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSettingsNotificationDefaults: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        apiEmailNotifications: NotificationDefaultSettingsSchema.exactOptional(),
        emailNotifications: NotificationDefaultSettingsSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSettingsPasswordRules: t.procedure
    .input(z.object({ accountId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSettingsPasswordRules: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        expirePassword: z
          .string()
          .meta({ description: 'When **true,** passwords expire. The default value is `false`.' })
          .exactOptional(),
        expirePasswordDays: z
          .string()
          .meta({
            description:
              'The number of days before passwords expire. To use this property, the `expirePassword` property must be set to **true.**',
          })
          .exactOptional(),
        expirePasswordDaysMetadata: AccountPasswordExpirePasswordDaysSchema.exactOptional(),
        lockoutDurationMinutes: z
          .string()
          .meta({
            description:
              'The number of minutes a user is locked out of the system after three failed login attempts. The default value is `2`.',
          })
          .exactOptional(),
        lockoutDurationMinutesMetadata: AccountPasswordLockoutDurationMinutesSchema.exactOptional(),
        lockoutDurationType: z
          .string()
          .meta({
            description:
              'The interval associated with the user lockout after a failed login attempt.\n\nPossible values are:\n\n- `minutes` (default)\n- `hours`\n- `days`',
          })
          .exactOptional(),
        lockoutDurationTypeMetadata: AccountPasswordLockoutDurationTypeSchema.exactOptional(),
        minimumPasswordAgeDays: z
          .string()
          .meta({
            description:
              'The minimum number of days after a password is set before it can be changed. This value can be `0` or more days. The default value is `0`.',
          })
          .exactOptional(),
        minimumPasswordAgeDaysMetadata: AccountPasswordMinimumPasswordAgeDaysSchema.exactOptional(),
        minimumPasswordLength: z
          .string()
          .meta({
            description:
              'The minimum number of characters in the password. This value must be a number between `6` and `15`. The default value is `6`.',
          })
          .exactOptional(),
        minimumPasswordLengthMetadata: AccountMinimumPasswordLengthSchema.exactOptional(),
        passwordIncludeDigit: z
          .string()
          .meta({
            description:
              'When **true,** passwords must include a digit. The default value is `false`.',
          })
          .exactOptional(),
        passwordIncludeDigitOrSpecialCharacter: z
          .string()
          .meta({
            description:
              'When **true,** passwords must include either a digit or a special character. The default value is `false`.\n\n**Note:** Passwords cannot include angle brackets (`<` `>`) or spaces.',
          })
          .exactOptional(),
        passwordIncludeLowerCase: z
          .string()
          .meta({
            description:
              'When **true,** passwords must include a lowercase letter. The default value is `false`.',
          })
          .exactOptional(),
        passwordIncludeSpecialCharacter: z
          .string()
          .meta({
            description:
              'When **true,** passwords must include a special character. The default value is `false`.\n\n**Note:** Passwords cannot include angle brackets (`<` `>`) or spaces.',
          })
          .exactOptional(),
        passwordIncludeUpperCase: z
          .string()
          .meta({
            description:
              'When **true,** passwords must include an uppercase letter. The default value is `false`.',
          })
          .exactOptional(),
        passwordStrengthType: z
          .string()
          .meta({
            description:
              'The type of password strength. Possible values are:\n\n- `basic`: The minimum password length is 6 characters with no other password requirements.\n- `medium`: The minimum password length is 7 characters. Passwords must also have one uppercase letter, one lowercase letter, and one number or special character.\n- `strong`: The minimum password length is 9 characters. Passwords must also have one uppercase letter, one lowercase letter, one number, and one special character.\n- `custom`: This option enables you to customize password requirements, including the following properties:\n\n   - `minimumPasswordLength`\n   - `minimumPasswordAgeDays`\n   - `passwordIncludeDigit`\n   - `passwordIncludeDigitOrSpecialCharacter`\n   - `passwordIncludeLowerCase`\n   - `passwordIncludeSpecialCharacter`\n   - `passwordIncludeUpperCase`\n   - `questionsRequired`',
          })
          .exactOptional(),
        passwordStrengthTypeMetadata: AccountPasswordStrengthTypeSchema.exactOptional(),
        questionsRequired: z
          .string()
          .meta({
            description:
              'The number of security questions required to confirm the user’s identity before the user can reset their password. The default value is `0`.',
          })
          .exactOptional(),
        questionsRequiredMetadata: AccountPasswordQuestionsRequiredSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSettingsTabs: t.procedure
    .input(z.object({ accountId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSettingsTabs: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        allowTabOrder: z
          .string()
          .meta({
            description:
              'When **true,** account users can set a tab order for the signing process.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        allowTabOrderMetadata: SettingsMetadataSchema.exactOptional(),
        approveDeclineTabsEnabled: z
          .string()
          .meta({ description: 'When **true,** approve and decline tabs are enabled.' })
          .exactOptional(),
        approveDeclineTabsMetadata: SettingsMetadataSchema.exactOptional(),
        calculatedFieldsEnabled: z
          .string()
          .meta({
            description:
              'When **true,** [calculated fields](https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields) are enabled for tabs.',
          })
          .exactOptional(),
        calculatedFieldsMetadata: SettingsMetadataSchema.exactOptional(),
        checkBoxTabsMetadata: SettingsMetadataSchema.exactOptional(),
        checkboxTabsEnabled: z
          .string()
          .meta({ description: 'When **true,** checkbox tabs are enabled.' })
          .exactOptional(),
        currencyTabsEnabled: z.string().meta({ description: '' }).exactOptional(),
        currencyTabsMetadata: SettingsMetadataSchema.exactOptional(),
        dataFieldRegexEnabled: z
          .string()
          .meta({
            description:
              'When **true,** regular expressions are enabled for tabs that contain data fields.',
          })
          .exactOptional(),
        dataFieldRegexMetadata: SettingsMetadataSchema.exactOptional(),
        dataFieldSizeEnabled: z
          .string()
          .meta({
            description: 'When **true,** setting character limits for input fields is enabled.',
          })
          .exactOptional(),
        dataFieldSizeMetadata: SettingsMetadataSchema.exactOptional(),
        drawTabsEnabled: z.string().meta({ description: '' }).exactOptional(),
        drawTabsMetadata: SettingsMetadataSchema.exactOptional(),
        firstLastEmailTabsEnabled: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        firstLastEmailTabsMetadata: SettingsMetadataSchema.exactOptional(),
        listTabsEnabled: z
          .string()
          .meta({ description: 'When **true,** list tabs are enabled.' })
          .exactOptional(),
        listTabsMetadata: SettingsMetadataSchema.exactOptional(),
        noteTabsEnabled: z
          .string()
          .meta({ description: 'When **true,** note tabs are enabled.' })
          .exactOptional(),
        noteTabsMetadata: SettingsMetadataSchema.exactOptional(),
        prefillTabsEnabled: z.string().meta({ description: '' }).exactOptional(),
        prefillTabsMetadata: SettingsMetadataSchema.exactOptional(),
        radioTabsEnabled: z
          .string()
          .meta({ description: 'When **true,** radio button tabs are enabled.' })
          .exactOptional(),
        radioTabsMetadata: SettingsMetadataSchema.exactOptional(),
        savingCustomTabsEnabled: z
          .string()
          .meta({ description: 'When **true,** saving custom tabs is enabled.' })
          .exactOptional(),
        savingCustomTabsMetadata: SettingsMetadataSchema.exactOptional(),
        senderToChangeTabAssignmentsEnabled: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        senderToChangeTabAssignmentsMetadata: SettingsMetadataSchema.exactOptional(),
        sharedCustomTabsEnabled: z
          .string()
          .meta({ description: 'When **true,** shared custom tabs are enabled.' })
          .exactOptional(),
        sharedCustomTabsMetadata: SettingsMetadataSchema.exactOptional(),
        tabDataLabelEnabled: z
          .string()
          .meta({
            description:
              'When **true,** [data\nlabels](https://support.docusign.com/en/videos/Data-Labels) are enabled.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        tabDataLabelMetadata: SettingsMetadataSchema.exactOptional(),
        tabLocationEnabled: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        tabLocationMetadata: SettingsMetadataSchema.exactOptional(),
        tabLockingEnabled: z
          .string()
          .meta({
            description:
              'When **true,** tab locking is enabled.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        tabLockingMetadata: SettingsMetadataSchema.exactOptional(),
        tabScaleEnabled: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        tabScaleMetadata: SettingsMetadataSchema.exactOptional(),
        tabTextFormattingEnabled: z
          .string()
          .meta({
            description:
              'When **true,** text formatting (such as font type, font size,\nfont color, bold, italic, and underline) is enabled for tabs that\nsupport formatting.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        tabTextFormattingMetadata: SettingsMetadataSchema.exactOptional(),
        textTabsEnabled: z
          .string()
          .meta({ description: 'When **true,** text tabs are enabled.' })
          .exactOptional(),
        textTabsMetadata: SettingsMetadataSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSharedAccess: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        count: z.string().exactOptional(),
        envelopes_not_shared_user_status: z.string().exactOptional(),
        folder_ids: z.string().exactOptional(),
        item_type: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        shared: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        user_ids: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSharedAccess: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        item_type: z.string().exactOptional(),
        preserve_existing_shared_access: z.string().exactOptional(),
        user_ids: z.string().exactOptional(),
        endPosition: z
          .string()
          .meta({ description: 'The last index position in the result set. ' })
          .exactOptional(),
        errorDetails: ErrorDetailsSchema.exactOptional(),
        nextUri: z
          .string()
          .meta({
            description:
              'The URI for the next chunk of records based on the search request. It is `null` if this is the last set of results for the search. ',
          })
          .exactOptional(),
        previousUri: z
          .string()
          .meta({
            description:
              'The URI for the prior chunk of records based on the search request. It is `null` if this is the first set of results for the search. ',
          })
          .exactOptional(),
        resultSetSize: z
          .string()
          .meta({
            description:
              'The number of results in this response. Because you can filter which entries are included in the response, this value is always less than or equal to the `totalSetSize`.',
          })
          .exactOptional(),
        sharedAccess: z
          .array(MemberSharedItemsSchema)
          .meta({
            description:
              'A list of shared access information of envelope and templates for the users specified in the request.',
          })
          .exactOptional(),
        startPosition: z
          .string()
          .meta({ description: 'The starting index position of the current result set.' })
          .exactOptional(),
        totalSetSize: z
          .string()
          .meta({
            description:
              'The total number of items in the result set. This value is always greater than or equal to the value of `resultSetSize`.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSignatureProviders: t.procedure
    .input(z.object({ accountId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSignatures: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        stamp_format: z.string().exactOptional(),
        stamp_name: z.string().exactOptional(),
        stamp_type: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSignatures: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        accountSignatures: z
          .array(AccountSignatureSchema)
          .meta({ description: '' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdSignatures: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        decode_only: z.string().exactOptional(),
        accountSignatures: z
          .array(AccountSignatureSchema)
          .meta({ description: '' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSignaturesSignatureId: t.procedure
    .input(z.object({ accountId: z.string(), signatureId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSignaturesSignatureId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        signatureId: z.string(),
        close_existing_signature: z.string().exactOptional(),
        dateStampProperties: DateStampPropertiesSchema.exactOptional(),
        disallowUserResizeStamp: z
          .string()
          .meta({ description: 'When **true,** users may not resize the stamp.' })
          .exactOptional(),
        externalID: z
          .string()
          .meta({
            description: "Optionally specify an external identifier for the user's signature.",
          })
          .exactOptional(),
        imageType: z
          .string()
          .meta({
            description:
              'Specificies the type of image. Valid values:\n\n- `stamp_image`\n- `signature_image`\n- `initials_image`',
          })
          .exactOptional(),
        isDefault: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether the signature is the default signature for the user.',
          })
          .exactOptional(),
        nrdsId: z
          .string()
          .meta({
            description:
              'The National Association of Realtors (NAR) membership ID for a user who is a realtor.',
          })
          .exactOptional(),
        nrdsLastName: z.string().meta({ description: "The realtor's last name." }).exactOptional(),
        phoneticName: z
          .string()
          .meta({ description: 'The phonetic spelling of the `signatureName`.' })
          .exactOptional(),
        signatureFont: z
          .string()
          .meta({
            description:
              'The font type to use for the signature if the signature is not drawn. The following font styles  are supported. The quotes are to indicate that these values are strings, not `enums`.\n\n- `"1_DocuSign"`\n- `"2_DocuSign"`\n- `"3_DocuSign"`\n- `"4_DocuSign"`\n- `"5_DocuSign"`\n- `"6_DocuSign"`\n- `"7_DocuSign"`\n- `"8_DocuSign"`\n- `"Mistral"`\n- `"Rage Italic"`\n',
          })
          .exactOptional(),
        signatureGroups: z.array(SignatureGroupDefSchema).meta({ description: '' }).exactOptional(),
        signatureInitials: z
          .string()
          .meta({ description: "Specifies the user's signature in initials format." })
          .exactOptional(),
        signatureName: z
          .string()
          .meta({ description: "Specifies the user's signature name." })
          .exactOptional(),
        signatureType: z
          .string()
          .meta({ description: 'Specifies the type of signature.' })
          .exactOptional(),
        signatureUsers: z.array(SignatureUserDefSchema).meta({ description: '' }).exactOptional(),
        stampFormat: z
          .string()
          .meta({
            description:
              "The format of a stamp. Valid values are:\n\n- `NameHanko`: The stamp represents only the signer's name.\n- `NameDateHanko`: The stamp represents the signer's name and the date. ",
          })
          .exactOptional(),
        stampSizeMM: z
          .string()
          .meta({
            description:
              'The physical height of the stamp image (in millimeters) that the stamp vendor recommends for displaying the image in PDF documents.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdSignaturesSignatureId: t.procedure
    .input(z.object({ accountId: z.string(), signatureId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSignaturesSignatureIdImageType: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        imageType: z.string(),
        signatureId: z.string(),
        include_chrome: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSignaturesSignatureIdImageType: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        imageType: z.string(),
        signatureId: z.string(),
        transparent_png: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdSignaturesSignatureIdImageType: t.procedure
    .input(z.object({ accountId: z.string(), imageType: z.string(), signatureId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSigningGroups: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        group_type: z.string().exactOptional(),
        include_users: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSigningGroups: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        groups: z
          .array(SigningGroupSchema)
          .meta({
            description: 'A collection group objects containing information about the groups.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdSigningGroups: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        groups: z
          .array(SigningGroupSchema)
          .meta({
            description: 'A collection group objects containing information about the groups.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdSigningGroups: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        groups: z
          .array(SigningGroupSchema)
          .meta({
            description: 'A collection group objects containing information about the groups.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSigningGroupsSigningGroupId: t.procedure
    .input(z.object({ accountId: z.string(), signingGroupId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSigningGroupsSigningGroupId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        signingGroupId: z.string(),
        created: z
          .string()
          .meta({
            description:
              'The UTC DateTime when the signing group was created. This property is read-only.',
          })
          .exactOptional(),
        createdBy: z
          .string()
          .meta({
            description:
              'The name of the user who created the signing group. This property is read-only.',
          })
          .exactOptional(),
        errorDetails: ErrorDetailsSchema.exactOptional(),
        groupEmail: z
          .string()
          .meta({
            description:
              'The email address for the signing group. You can use a group email address to email all of the group members at the same time.',
          })
          .exactOptional(),
        groupName: z.string().meta({ description: 'The name of the group.' }).exactOptional(),
        groupType: z
          .string()
          .meta({
            description:
              'The type of the group. The only valid value for this request is `sharedSigningGroup`.',
          })
          .exactOptional(),
        modified: z
          .string()
          .meta({
            description:
              'The UTC DateTime when the signing group was last modified. This property is read-only.',
          })
          .exactOptional(),
        modifiedBy: z
          .string()
          .meta({
            description:
              'The user ID (GUID) of the user who last modified this user record. This property is read-only.',
          })
          .exactOptional(),
        users: z
          .array(SigningGroupUserSchema)
          .meta({ description: 'User management information.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSigningGroupsSigningGroupIdUsers: t.procedure
    .input(z.object({ accountId: z.string(), signingGroupId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSigningGroupsSigningGroupIdUsers: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        signingGroupId: z.string(),
        users: z
          .array(SigningGroupUserSchema)
          .meta({ description: 'User management information.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdSigningGroupsSigningGroupIdUsers: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        signingGroupId: z.string(),
        users: z
          .array(SigningGroupUserSchema)
          .meta({ description: 'User management information.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSupportedLanguages: t.procedure
    .input(z.object({ accountId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTabDefinitions: t.procedure
    .input(z.object({ accountId: z.string(), custom_tab_only: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTabDefinitions: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        anchor: z
          .string()
          .meta({
            description:
              'An optional string that is used to auto-match tabs to strings located in the documents of an envelope.',
          })
          .exactOptional(),
        anchorCaseSensitive: z
          .string()
          .meta({
            description:
              'This property controls how [anchor tabs][AnchorTabs] are placed. When **true,** the text string in a document must match the case of the `anchorString` property for an anchor tab to be created. The default value is **false.**\n\nFor example, when set to **true,** if the anchor string is `DocuSign`, then `DocuSign` will match but `Docusign`, `docusign`, `DoCuSiGn`, etc. will not match. When **false,** `DocuSign`, `Docusign`, `docusign`, `DoCuSiGn`, etc. will all match.\n\nThis functionality uses the following rules:\n\n- Unless punctuation is specified in the `anchorString`, this functionality ignores punctuation and the following characters:\n\n  $~><|^+=\n\n  For example, the `anchorString` `water` will match on the string `Fetch a pail of water.`\n\n- Strings embedded in other strings are ignored during the matching process.\n\n- In words that have dashes, the parts separated by dashes are treated as distinct words.\n\n  Example: If the anchor string is `forget`, then an anchor tab is placed on the `forget` in `forget-me-not`, even when `anchorMatchWholeWord` is set to **true.**\n\n- Letters with accent marks are treated as distinct characters from their unaccented counterparts.\n\n- For single-character anchor strings, if the two characters appear right next to each other in the document, a single anchor tab is placed for both of them.\n\n  Example: If the anchor string is `i`, then only one anchor tab is placed in `skiing`.\n\n- Unlike punctuation, numbers are not ignored when finding anchor words.\n\n  Example: If the anchor string is `cat`, then `-cat-` is matched but `1cat2` is not when `anchorMatchWholeWord` is set to **true** (its default value).\n\n**Note:** You can only specify the value of this property in POST requests.\n\n[AnchorTabs]: /docs/esign-rest-api/esign101/concepts/tabs/auto-place/',
          })
          .exactOptional(),
        anchorHorizontalAlignment: z
          .string()
          .meta({
            description:
              'This property controls how [anchor tabs][AnchorTabs] are aligned in relation to the anchor text. Possible values are :\n\n- `left`: Aligns the left side of the tab with the beginning of the first character of the matching anchor word. This is the default value.\n- `right`: Aligns the tab’s left side with the last character of the matching anchor word.\n\n**Note:** You can only specify the value of this property in POST requests.\n\n[AnchorTabs]: /docs/esign-rest-api/esign101/concepts/tabs/auto-place/\n',
          })
          .exactOptional(),
        anchorIgnoreIfNotPresent: z
          .string()
          .meta({
            description:
              'When **true,** this tab is ignored if the `anchorString` is not found in the document.',
          })
          .exactOptional(),
        anchorMatchWholeWord: z
          .string()
          .meta({
            description:
              'When **true,** the text string in a document must match the value of the `anchorString` property in its entirety for an [anchor tab][AnchorTab] to be created. The default value is **false.**\n\nFor example, when set to **true,** if the input is `man` then `man` will match but `manpower`, `fireman`, and `penmanship` will not. When **false,** if the input is `man` then `man`, `manpower`, `fireman`, and `penmanship` will all match.\n\nThis functionality uses the following rules:\n\n- Unless punctuation is specified in the `anchorString`, this functionality ignores punctuation and the following characters:\n\n  $~><|^+=\n\n  For example, the `anchorString` `water` will match on the string `Fetch a pail of water.`\n\n- Strings embedded in other strings are ignored during the matching process.\n\n- In words that have dashes, the parts separated by dashes are treated as distinct words.\n\n  Example: If the anchor string is `forget`, then an anchor tab is placed on the `forget` in `forget-me-not`, even when `anchorMatchWholeWord` is set to **true.**\n\n- Letters with accent marks are treated as distinct characters from their unaccented counterparts.\n\n- For single-character anchor strings, if the two characters appear right next to each other in the document, a single anchor tab is placed for both of them.\n\n  Example: If the anchor string is `i`, then only one anchor tab is placed in `skiing`.\n\n- Unlike punctuation, numbers are not ignored when finding anchor words.\n\n  Example: If the anchor string is `cat`, then `-cat-` is matched but `1cat2` is not when `anchorMatchWholeWord` is set to **true** (its default value).\n\n\n**Note:** You can only specify the value of this property in POST requests.\n\n[AnchorTab]: /docs/esign-rest-api/esign101/concepts/tabs/auto-place/\n',
          })
          .exactOptional(),
        anchorUnits: z
          .string()
          .meta({
            description:
              'Specifies units of the `anchorXOffset` and `anchorYOffset`. Valid units are:\n\n- `pixels` (default)\n- `inches`\n- `mms`\n- `cms`\n',
          })
          .exactOptional(),
        anchorXOffset: z
          .string()
          .meta({
            description:
              'Specifies the X axis location of the tab in `anchorUnits` relative to the `anchorString`.\n',
          })
          .exactOptional(),
        anchorYOffset: z
          .string()
          .meta({
            description:
              'Specifies the Y axis location of the tab in `anchorUnits` relative to the `anchorString`.\n',
          })
          .exactOptional(),
        bold: z
          .string()
          .meta({ description: 'When **true,** the information in the tab is bold.' })
          .exactOptional(),
        collaborative: z.string().meta({ description: '' }).exactOptional(),
        concealValueOnDocument: z
          .string()
          .meta({
            description:
              'When **true,** the field appears normally while the recipient is adding or modifying the information in the field, but the data is not visible (the characters are hidden by asterisks) to any other signer or the sender.\n\nWhen an envelope is completed the information is only available to the sender through the Form Data link in the DocuSign Console. The information on the downloaded document remains masked by asterisks.\n\nThis setting applies only to text boxes and does not affect list boxes, radio buttons, or check boxes.',
          })
          .exactOptional(),
        createdByDisplayName: z
          .string()
          .meta({ description: 'The user name of the DocuSign user who created this object.' })
          .exactOptional(),
        createdByUserId: z
          .string()
          .meta({ description: 'The userId of the DocuSign user who created this object.' })
          .exactOptional(),
        customTabId: z
          .string()
          .meta({
            description:
              'The DocuSign generated custom tab ID for the custom tab to be applied. This can only be used when adding new tabs for a recipient. When used, the new tab inherits all the custom tab properties.',
          })
          .exactOptional(),
        disableAutoSize: z
          .string()
          .meta({
            description:
              'When **true,** disables the auto sizing of single line text boxes in the signing screen when the signer enters data. If disabled users will only be able enter as much data as the text box can hold. By default this is false. This property only affects single line text boxes.',
          })
          .exactOptional(),
        editable: z
          .string()
          .meta({
            description:
              'When **true,** the custom tab is editable. Otherwise the custom tab cannot be modified.',
          })
          .exactOptional(),
        font: z
          .string()
          .meta({
            description:
              'The font to be used for the tab value. Supported fonts include:\n\n- Default\n- Arial\n- ArialNarrow\n- Calibri\n- CourierNew\n- Garamond\n- Georgia\n- Helvetica\n- LucidaConsole\n- MSGothic\n- MSMincho\n- OCR-A\n- Tahoma\n- TimesNewRoman\n- Trebuchet\n- Verdana\n',
          })
          .exactOptional(),
        fontColor: z
          .string()
          .meta({
            description:
              'The font color to use for the information in the tab. Possible values are: \n\n- Black\n- BrightBlue\n- BrightRed\n- DarkGreen\n- DarkRed\n- Gold\n- Green\n- NavyBlue\n- Purple\n- White\n',
          })
          .exactOptional(),
        fontSize: z
          .string()
          .meta({
            description:
              'The font size used for the information in the tab. Possible values are:\n\n- Size7\n- Size8\n- Size9\n- Size10\n- Size11\n- Size12\n- Size14\n- Size16\n- Size18\n- Size20\n- Size22\n- Size24\n- Size26\n- Size28\n- Size36\n- Size48\n- Size72',
          })
          .exactOptional(),
        height: z
          .string()
          .meta({ description: 'The height of the tab in pixels.' })
          .exactOptional(),
        includedInEmail: z
          .string()
          .meta({
            description:
              'When **true,** the tab is included in e-mails related to the envelope on which it exists. This applies to only specific tabs.',
          })
          .exactOptional(),
        initialValue: z
          .string()
          .meta({ description: 'The original value of the tab.' })
          .exactOptional(),
        italic: z
          .string()
          .meta({ description: 'When **true,** the information in the tab is italic.' })
          .exactOptional(),
        items: z
          .array(z.string())
          .meta({
            description:
              'If the tab is a list, this represents the values that are possible for the tab.',
          })
          .exactOptional(),
        lastModified: z
          .string()
          .meta({
            description:
              'The UTC DateTime this object was last modified. This is in ISO 8601 format.',
          })
          .exactOptional(),
        lastModifiedByDisplayName: z
          .string()
          .meta({
            description: 'The User Name of the DocuSign user who last modified this object.',
          })
          .exactOptional(),
        lastModifiedByUserId: z
          .string()
          .meta({ description: 'The userId of the DocuSign user who last modified this object.' })
          .exactOptional(),
        localePolicy: LocalePolicyTabSchema.exactOptional(),
        locked: z
          .string()
          .meta({
            description: 'When **true,** the signer cannot change the data of the custom tab.',
          })
          .exactOptional(),
        maxNumericalValue: z.string().meta({ description: '' }).exactOptional(),
        maximumLength: z
          .string()
          .meta({
            description: 'The maximum number of entry characters supported by the custom tab.',
          })
          .exactOptional(),
        mergeField: MergeFieldSchema.exactOptional(),
        minNumericalValue: z.string().meta({ description: '' }).exactOptional(),
        name: z.string().meta({ description: '' }).exactOptional(),
        numericalValue: z.string().meta({ description: '' }).exactOptional(),
        paymentItemCode: z
          .string()
          .meta({
            description:
              'If the custom tab is for a payment request, this is the external code for the item associated with the charge. For example, this might be your product id.\n\nExample: `SHAK1`\n\nMaximum Length: 100 characters.',
          })
          .exactOptional(),
        paymentItemDescription: z
          .string()
          .meta({
            description:
              'If the custom tab is for a payment request, this is the description of the item associated with the charge.\n\nExample: `The Danish play by Shakespeare`\n\nMaximum Length: 100 characters.',
          })
          .exactOptional(),
        paymentItemName: z
          .string()
          .meta({
            description:
              'If the custom tab is for a payment request, this is the name of the item associated with the charge.\n\nMaximum Length: 100 characters.\n\nExample: `Hamlet`',
          })
          .exactOptional(),
        requireAll: z
          .string()
          .meta({
            description:
              'When **true** and shared is true, information must be entered in this field to complete the envelope. ',
          })
          .exactOptional(),
        requireInitialOnSharedChange: z
          .string()
          .meta({
            description:
              'Optional element for field markup. When **true,** the signer is required to initial when they modify a shared field.',
          })
          .exactOptional(),
        required: z
          .string()
          .meta({ description: 'When **true,** the signer is required to fill out this tab.' })
          .exactOptional(),
        scaleValue: z
          .string()
          .meta({
            description:
              'Sets the size of the tab. This field accepts values from `0.5` to `1.0`, where `1.0` represents full size and `0.5` is 50% of full size.',
          })
          .exactOptional(),
        selected: z
          .string()
          .meta({ description: 'When **true,** the radio button is selected.' })
          .exactOptional(),
        shared: z
          .string()
          .meta({ description: 'When **true,** this custom tab is shared.' })
          .exactOptional(),
        signatureProviderId: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        stampType: z
          .string()
          .meta({
            description:
              'The type of stamp. Valid values are:\n\n- `signature`: A signature image. This is the default value.\n- `stamp`: A stamp image.\n- null',
          })
          .exactOptional(),
        stampTypeMetadata: PropertyMetadataSchema.exactOptional(),
        tabLabel: z
          .string()
          .meta({
            description:
              'The label associated with the tab. This value may be an empty string.\nIf no value is provided, the tab type is used as the value.\n\nMaximum Length: 500 characters.\n',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'The type of this tab. Values are: Approve, CheckBox, Company, Date, DateSigned,\tDecline, Email,\tEmailAddress, EnvelopeId, FirstName, Formula, FullName,\tInitialHere, InitialHereOptional, LastName, List, Note, Number,\tRadio, SignerAttachment, SignHere, SignHereOptional, Ssn, Text, Title, Zip5, or Zip5Dash4.',
          })
          .exactOptional(),
        underline: z
          .string()
          .meta({ description: 'When **true,** the information in the tab is underlined.' })
          .exactOptional(),
        validationMessage: z
          .string()
          .meta({
            description:
              'The message displayed if the custom tab fails input validation (either custom of embedded).',
          })
          .exactOptional(),
        validationPattern: z
          .string()
          .meta({ description: 'A regular expression used to validate input for the tab.' })
          .exactOptional(),
        validationType: z.string().meta({ description: '' }).exactOptional(),
        width: z.string().meta({ description: 'The width of the tab in pixels.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTabDefinitionsCustomTabId: t.procedure
    .input(z.object({ accountId: z.string(), customTabId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTabDefinitionsCustomTabId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        customTabId: z.string(),
        anchor: z
          .string()
          .meta({
            description:
              'An optional string that is used to auto-match tabs to strings located in the documents of an envelope.',
          })
          .exactOptional(),
        anchorCaseSensitive: z
          .string()
          .meta({
            description:
              'This property controls how [anchor tabs][AnchorTabs] are placed. When **true,** the text string in a document must match the case of the `anchorString` property for an anchor tab to be created. The default value is **false.**\n\nFor example, when set to **true,** if the anchor string is `DocuSign`, then `DocuSign` will match but `Docusign`, `docusign`, `DoCuSiGn`, etc. will not match. When **false,** `DocuSign`, `Docusign`, `docusign`, `DoCuSiGn`, etc. will all match.\n\nThis functionality uses the following rules:\n\n- Unless punctuation is specified in the `anchorString`, this functionality ignores punctuation and the following characters:\n\n  $~><|^+=\n\n  For example, the `anchorString` `water` will match on the string `Fetch a pail of water.`\n\n- Strings embedded in other strings are ignored during the matching process.\n\n- In words that have dashes, the parts separated by dashes are treated as distinct words.\n\n  Example: If the anchor string is `forget`, then an anchor tab is placed on the `forget` in `forget-me-not`, even when `anchorMatchWholeWord` is set to **true.**\n\n- Letters with accent marks are treated as distinct characters from their unaccented counterparts.\n\n- For single-character anchor strings, if the two characters appear right next to each other in the document, a single anchor tab is placed for both of them.\n\n  Example: If the anchor string is `i`, then only one anchor tab is placed in `skiing`.\n\n- Unlike punctuation, numbers are not ignored when finding anchor words.\n\n  Example: If the anchor string is `cat`, then `-cat-` is matched but `1cat2` is not when `anchorMatchWholeWord` is set to **true** (its default value).\n\n**Note:** You can only specify the value of this property in POST requests.\n\n[AnchorTabs]: /docs/esign-rest-api/esign101/concepts/tabs/auto-place/',
          })
          .exactOptional(),
        anchorHorizontalAlignment: z
          .string()
          .meta({
            description:
              'This property controls how [anchor tabs][AnchorTabs] are aligned in relation to the anchor text. Possible values are :\n\n- `left`: Aligns the left side of the tab with the beginning of the first character of the matching anchor word. This is the default value.\n- `right`: Aligns the tab’s left side with the last character of the matching anchor word.\n\n**Note:** You can only specify the value of this property in POST requests.\n\n[AnchorTabs]: /docs/esign-rest-api/esign101/concepts/tabs/auto-place/\n',
          })
          .exactOptional(),
        anchorIgnoreIfNotPresent: z
          .string()
          .meta({
            description:
              'When **true,** this tab is ignored if the `anchorString` is not found in the document.',
          })
          .exactOptional(),
        anchorMatchWholeWord: z
          .string()
          .meta({
            description:
              'When **true,** the text string in a document must match the value of the `anchorString` property in its entirety for an [anchor tab][AnchorTab] to be created. The default value is **false.**\n\nFor example, when set to **true,** if the input is `man` then `man` will match but `manpower`, `fireman`, and `penmanship` will not. When **false,** if the input is `man` then `man`, `manpower`, `fireman`, and `penmanship` will all match.\n\nThis functionality uses the following rules:\n\n- Unless punctuation is specified in the `anchorString`, this functionality ignores punctuation and the following characters:\n\n  $~><|^+=\n\n  For example, the `anchorString` `water` will match on the string `Fetch a pail of water.`\n\n- Strings embedded in other strings are ignored during the matching process.\n\n- In words that have dashes, the parts separated by dashes are treated as distinct words.\n\n  Example: If the anchor string is `forget`, then an anchor tab is placed on the `forget` in `forget-me-not`, even when `anchorMatchWholeWord` is set to **true.**\n\n- Letters with accent marks are treated as distinct characters from their unaccented counterparts.\n\n- For single-character anchor strings, if the two characters appear right next to each other in the document, a single anchor tab is placed for both of them.\n\n  Example: If the anchor string is `i`, then only one anchor tab is placed in `skiing`.\n\n- Unlike punctuation, numbers are not ignored when finding anchor words.\n\n  Example: If the anchor string is `cat`, then `-cat-` is matched but `1cat2` is not when `anchorMatchWholeWord` is set to **true** (its default value).\n\n\n**Note:** You can only specify the value of this property in POST requests.\n\n[AnchorTab]: /docs/esign-rest-api/esign101/concepts/tabs/auto-place/\n',
          })
          .exactOptional(),
        anchorUnits: z
          .string()
          .meta({
            description:
              'Specifies units of the `anchorXOffset` and `anchorYOffset`. Valid units are:\n\n- `pixels` (default)\n- `inches`\n- `mms`\n- `cms`\n',
          })
          .exactOptional(),
        anchorXOffset: z
          .string()
          .meta({
            description:
              'Specifies the X axis location of the tab in `anchorUnits` relative to the `anchorString`.\n',
          })
          .exactOptional(),
        anchorYOffset: z
          .string()
          .meta({
            description:
              'Specifies the Y axis location of the tab in `anchorUnits` relative to the `anchorString`.\n',
          })
          .exactOptional(),
        bold: z
          .string()
          .meta({ description: 'When **true,** the information in the tab is bold.' })
          .exactOptional(),
        collaborative: z.string().meta({ description: '' }).exactOptional(),
        concealValueOnDocument: z
          .string()
          .meta({
            description:
              'When **true,** the field appears normally while the recipient is adding or modifying the information in the field, but the data is not visible (the characters are hidden by asterisks) to any other signer or the sender.\n\nWhen an envelope is completed the information is only available to the sender through the Form Data link in the DocuSign Console. The information on the downloaded document remains masked by asterisks.\n\nThis setting applies only to text boxes and does not affect list boxes, radio buttons, or check boxes.',
          })
          .exactOptional(),
        createdByDisplayName: z
          .string()
          .meta({ description: 'The user name of the DocuSign user who created this object.' })
          .exactOptional(),
        createdByUserId: z
          .string()
          .meta({ description: 'The userId of the DocuSign user who created this object.' })
          .exactOptional(),
        disableAutoSize: z
          .string()
          .meta({
            description:
              'When **true,** disables the auto sizing of single line text boxes in the signing screen when the signer enters data. If disabled users will only be able enter as much data as the text box can hold. By default this is false. This property only affects single line text boxes.',
          })
          .exactOptional(),
        editable: z
          .string()
          .meta({
            description:
              'When **true,** the custom tab is editable. Otherwise the custom tab cannot be modified.',
          })
          .exactOptional(),
        font: z
          .string()
          .meta({
            description:
              'The font to be used for the tab value. Supported fonts include:\n\n- Default\n- Arial\n- ArialNarrow\n- Calibri\n- CourierNew\n- Garamond\n- Georgia\n- Helvetica\n- LucidaConsole\n- MSGothic\n- MSMincho\n- OCR-A\n- Tahoma\n- TimesNewRoman\n- Trebuchet\n- Verdana\n',
          })
          .exactOptional(),
        fontColor: z
          .string()
          .meta({
            description:
              'The font color to use for the information in the tab. Possible values are: \n\n- Black\n- BrightBlue\n- BrightRed\n- DarkGreen\n- DarkRed\n- Gold\n- Green\n- NavyBlue\n- Purple\n- White\n',
          })
          .exactOptional(),
        fontSize: z
          .string()
          .meta({
            description:
              'The font size used for the information in the tab. Possible values are:\n\n- Size7\n- Size8\n- Size9\n- Size10\n- Size11\n- Size12\n- Size14\n- Size16\n- Size18\n- Size20\n- Size22\n- Size24\n- Size26\n- Size28\n- Size36\n- Size48\n- Size72',
          })
          .exactOptional(),
        height: z
          .string()
          .meta({ description: 'The height of the tab in pixels.' })
          .exactOptional(),
        includedInEmail: z
          .string()
          .meta({
            description:
              'When **true,** the tab is included in e-mails related to the envelope on which it exists. This applies to only specific tabs.',
          })
          .exactOptional(),
        initialValue: z
          .string()
          .meta({ description: 'The original value of the tab.' })
          .exactOptional(),
        italic: z
          .string()
          .meta({ description: 'When **true,** the information in the tab is italic.' })
          .exactOptional(),
        items: z
          .array(z.string())
          .meta({
            description:
              'If the tab is a list, this represents the values that are possible for the tab.',
          })
          .exactOptional(),
        lastModified: z
          .string()
          .meta({
            description:
              'The UTC DateTime this object was last modified. This is in ISO 8601 format.',
          })
          .exactOptional(),
        lastModifiedByDisplayName: z
          .string()
          .meta({
            description: 'The User Name of the DocuSign user who last modified this object.',
          })
          .exactOptional(),
        lastModifiedByUserId: z
          .string()
          .meta({ description: 'The userId of the DocuSign user who last modified this object.' })
          .exactOptional(),
        localePolicy: LocalePolicyTabSchema.exactOptional(),
        locked: z
          .string()
          .meta({
            description: 'When **true,** the signer cannot change the data of the custom tab.',
          })
          .exactOptional(),
        maxNumericalValue: z.string().meta({ description: '' }).exactOptional(),
        maximumLength: z
          .string()
          .meta({
            description: 'The maximum number of entry characters supported by the custom tab.',
          })
          .exactOptional(),
        mergeField: MergeFieldSchema.exactOptional(),
        minNumericalValue: z.string().meta({ description: '' }).exactOptional(),
        name: z.string().meta({ description: '' }).exactOptional(),
        numericalValue: z.string().meta({ description: '' }).exactOptional(),
        paymentItemCode: z
          .string()
          .meta({
            description:
              'If the custom tab is for a payment request, this is the external code for the item associated with the charge. For example, this might be your product id.\n\nExample: `SHAK1`\n\nMaximum Length: 100 characters.',
          })
          .exactOptional(),
        paymentItemDescription: z
          .string()
          .meta({
            description:
              'If the custom tab is for a payment request, this is the description of the item associated with the charge.\n\nExample: `The Danish play by Shakespeare`\n\nMaximum Length: 100 characters.',
          })
          .exactOptional(),
        paymentItemName: z
          .string()
          .meta({
            description:
              'If the custom tab is for a payment request, this is the name of the item associated with the charge.\n\nMaximum Length: 100 characters.\n\nExample: `Hamlet`',
          })
          .exactOptional(),
        requireAll: z
          .string()
          .meta({
            description:
              'When **true** and shared is true, information must be entered in this field to complete the envelope. ',
          })
          .exactOptional(),
        requireInitialOnSharedChange: z
          .string()
          .meta({
            description:
              'Optional element for field markup. When **true,** the signer is required to initial when they modify a shared field.',
          })
          .exactOptional(),
        required: z
          .string()
          .meta({ description: 'When **true,** the signer is required to fill out this tab.' })
          .exactOptional(),
        scaleValue: z
          .string()
          .meta({
            description:
              'Sets the size of the tab. This field accepts values from `0.5` to `1.0`, where `1.0` represents full size and `0.5` is 50% of full size.',
          })
          .exactOptional(),
        selected: z
          .string()
          .meta({ description: 'When **true,** the radio button is selected.' })
          .exactOptional(),
        shared: z
          .string()
          .meta({ description: 'When **true,** this custom tab is shared.' })
          .exactOptional(),
        signatureProviderId: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        stampType: z
          .string()
          .meta({
            description:
              'The type of stamp. Valid values are:\n\n- `signature`: A signature image. This is the default value.\n- `stamp`: A stamp image.\n- null',
          })
          .exactOptional(),
        stampTypeMetadata: PropertyMetadataSchema.exactOptional(),
        tabLabel: z
          .string()
          .meta({
            description:
              'The label associated with the tab. This value may be an empty string.\nIf no value is provided, the tab type is used as the value.\n\nMaximum Length: 500 characters.\n',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'The type of this tab. Values are: Approve, CheckBox, Company, Date, DateSigned,\tDecline, Email,\tEmailAddress, EnvelopeId, FirstName, Formula, FullName,\tInitialHere, InitialHereOptional, LastName, List, Note, Number,\tRadio, SignerAttachment, SignHere, SignHereOptional, Ssn, Text, Title, Zip5, or Zip5Dash4.',
          })
          .exactOptional(),
        underline: z
          .string()
          .meta({ description: 'When **true,** the information in the tab is underlined.' })
          .exactOptional(),
        validationMessage: z
          .string()
          .meta({
            description:
              'The message displayed if the custom tab fails input validation (either custom of embedded).',
          })
          .exactOptional(),
        validationPattern: z
          .string()
          .meta({ description: 'A regular expression used to validate input for the tab.' })
          .exactOptional(),
        validationType: z.string().meta({ description: '' }).exactOptional(),
        width: z.string().meta({ description: 'The width of the tab in pixels.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTabDefinitionsCustomTabId: t.procedure
    .input(z.object({ accountId: z.string(), customTabId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplates: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        count: z.string().exactOptional(),
        created_from_date: z.string().exactOptional(),
        created_to_date: z.string().exactOptional(),
        folder_ids: z.string().exactOptional(),
        folder_types: z.string().exactOptional(),
        from_date: z.string().exactOptional(),
        include: z.string().exactOptional(),
        is_deleted_template_only: z.string().exactOptional(),
        is_download: z.string().exactOptional(),
        modified_from_date: z.string().exactOptional(),
        modified_to_date: z.string().exactOptional(),
        order: z.string().exactOptional(),
        order_by: z.string().exactOptional(),
        search_fields: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        shared_by_me: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        template_ids: z.string().exactOptional(),
        to_date: z.string().exactOptional(),
        used_from_date: z.string().exactOptional(),
        used_to_date: z.string().exactOptional(),
        user_filter: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTemplates: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        accessControlListBase64: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        allowComments: z
          .string()
          .meta({
            description:
              'When **true,** users can add comments to the documents in the envelope. For example, if a signer has a question about the text in the document, they can add a comment to the document.',
          })
          .exactOptional(),
        allowMarkup: z
          .string()
          .meta({
            description:
              'When **true,** the Document Markup feature is enabled.\n\n**Note:**  To use this feature, Document Markup must be enabled at both the account and envelope levels. Only Admin users can change this setting at the account level.\n',
          })
          .exactOptional(),
        allowReassign: z
          .string()
          .meta({
            description:
              'When **true,** the recipient can redirect an envelope to a more appropriate recipient.',
          })
          .exactOptional(),
        allowViewHistory: z
          .string()
          .meta({ description: 'When **true,** recipients can view the history of the envelope.' })
          .exactOptional(),
        anySigner: z
          .string()
          .meta({ description: 'Deprecated. This feature has been replaced by signing groups.' })
          .exactOptional(),
        asynchronous: z
          .string()
          .meta({
            description:
              'When **true,** the envelope is queued for\nprocessing and the value of the `status` property\nis set to `Processing`. Additionally, GET status\ncalls return `Processing` until completed.\n\n\n**Note:** A `transactionId` is required for this\ncall to work correctly. When the envelope is\ncreated, the status is `Processing` and an\n`envelopeId` is not returned in the response. To\nget the `envelopeId`, use a GET envelope query by\nusing the\n[transactionId](/docs/esign-rest-api/reference/envelopes/envelopes/create/) or by checking the\nConnect notification.',
          })
          .exactOptional(),
        attachmentsUri: z
          .string()
          .meta({
            description:
              'Contains a URL for retrieving the attachments that are associated with the envelope.',
          })
          .exactOptional(),
        authoritativeCopy: z
          .string()
          .meta({
            description:
              'When **true,** marks all of the documents in the envelope as authoritative copies.\n\n**Note:** You can override this value for a specific document. For example, you can set the `authoritativeCopy` property to **true** at the envelope level, but turn it off for a single document by setting the `authoritativeCopy` property for the document to **false.**',
          })
          .exactOptional(),
        authoritativeCopyDefault: z
          .string()
          .meta({
            description:
              "The default `authoritativeCopy` setting for documents in this envelope that do not have `authoritativeCopy` set.\nIf this property is not set, each document defaults to the envelope's `authoritativeCopy`.",
          })
          .exactOptional(),
        autoMatch: z
          .string()
          .meta({
            description:
              'By default, templates that have been used within\nthe last 60 days are included in auto-matching.\n\nBy explicitly setting `autoMatch`,\nyou can permanently include or exclude the template\nin auto matching.\n\nWhen **true** the template is included in auto-matching\nregardless of when it was last used.\n\nWhen **false** the template is never included in auto-matching.',
          })
          .exactOptional(),
        autoMatchSpecifiedByUser: z
          .string()
          .meta({
            description:
              'When **true,** the template has been explicitly included in or excluded from auto-matching. The default is false.\nThis is a read-only property.',
          })
          .exactOptional(),
        autoNavigation: z
          .string()
          .meta({ description: 'When **true,** autonavigation is set for the recipient.\n' })
          .exactOptional(),
        brandId: z.string().meta({ description: 'The ID of the brand.' }).exactOptional(),
        brandLock: z
          .string()
          .meta({
            description:
              'When **true,** the `brandId` for the envelope is locked and senders cannot change the brand used for the envelope.',
          })
          .exactOptional(),
        burnDefaultTabData: z.string().meta({ description: '' }).exactOptional(),
        certificateUri: z
          .string()
          .meta({ description: 'The URI for retrieving certificate information.' })
          .exactOptional(),
        completedDateTime: z
          .string()
          .meta({ description: 'Specifies the date and time this item was completed.' })
          .exactOptional(),
        copyRecipientData: z.string().meta({ description: '' }).exactOptional(),
        created: z
          .string()
          .meta({
            description: 'The UTC DateTime when the workspace user authorization was created.',
          })
          .exactOptional(),
        createdDateTime: z
          .string()
          .meta({ description: 'The UTC DateTime when the item was created.' })
          .exactOptional(),
        customFields: AccountCustomFieldsSchema.exactOptional(),
        customFieldsUri: z
          .string()
          .meta({ description: 'The URI for retrieving custom fields.' })
          .exactOptional(),
        declinedDateTime: z
          .string()
          .meta({
            description:
              'The date and time the recipient declined the document. This property is read-only.',
          })
          .exactOptional(),
        deletedDateTime: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        deliveredDateTime: z
          .string()
          .meta({
            description:
              'The date and time that the envelope was delivered to the recipient. This property is read-only.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A sender-defined description of the line item.\n' })
          .exactOptional(),
        disableResponsiveDocument: z
          .string()
          .meta({
            description: 'When **true,** responsive documents are disabled for the envelope.',
          })
          .exactOptional(),
        documentBase64: z
          .string()
          .meta({
            description:
              "The document's bytes. This field can be used to include a base64 version of the document bytes within an envelope definition instead of sending the document using a multi-part HTTP request. The maximum document size is smaller if this field is used due to the overhead of the base64 encoding.",
          })
          .exactOptional(),
        documents: z
          .array(DocumentSchema)
          .meta({
            description:
              'A complex element that contains details about the documents associated with the envelope.',
          })
          .exactOptional(),
        documentsCombinedUri: z
          .string()
          .meta({
            description:
              'The URI for retrieving all of the documents associated with the envelope as a single PDF file.',
          })
          .exactOptional(),
        documentsUri: z
          .string()
          .meta({
            description:
              'The URI for retrieving all of the documents associated with the envelope as separate files.',
          })
          .exactOptional(),
        emailBlurb: z
          .string()
          .meta({
            description:
              'This is the same as the email body. If the sender enters an email blurb, it is included in the email body for all envelope recipients.',
          })
          .exactOptional(),
        emailSettings: EmailSettingsSchema.exactOptional(),
        emailSubject: z
          .string()
          .meta({
            description:
              'The subject line of the email message that is sent to all recipients.\n\nFor information about adding merge field information to the email subject, see [Template Email Subject Merge Fields](/docs/esign-rest-api/reference/templates/templates/create/#template-email-subject-merge-fields).\n\n**Note:** The subject line is limited to 100 characters, including any merged fields.It is not truncated. It is an error if the text is longer than 100 characters.\n',
          })
          .exactOptional(),
        enableWetSign: z
          .string()
          .meta({
            description:
              'When **true,** the signer is allowed to print the document and sign it on paper.',
          })
          .exactOptional(),
        enforceSignerVisibility: z
          .string()
          .meta({
            description:
              'When **true,** signers can only view the documents on which they have tabs. Recipients that have an administrative role (Agent, Editor, or Intermediaries) or informational role (Certified Deliveries or Carbon Copies) can always see all of the documents in an envelope, unless they are specifically excluded by using this setting when an envelope is sent. Documents that do not have tabs are always visible to all recipients, unless they are specifically excluded by using this setting when an envelope is sent.\n\n**Note:** To use this functionality, [Document Visibility][docviz] must be enabled for the account by making the account setting `allowDocumentVisibility` **true.**\n\n[docviz]: /docs/esign-rest-api/reference/envelopes/envelopedocumentvisibility/',
          })
          .exactOptional(),
        envelopeAttachments: z
          .array(AttachmentSchema)
          .meta({
            description:
              'An array of attachment objects that provide information about the attachments that are associated with the envelope.',
          })
          .exactOptional(),
        envelopeCustomMetadata: EnvelopeCustomMetadataSchema.exactOptional(),
        envelopeDocuments: z
          .array(EnvelopeDocumentSchema)
          .meta({
            description:
              'An array containing information about the documents that are included in the envelope.',
          })
          .exactOptional(),
        envelopeId: z
          .string()
          .meta({
            description:
              'The envelope ID of an envelope that you want to use as\nthe basis for the template. The state of the envelope\ncan be `draft`, `sent`, or `completed`.\n\n',
          })
          .exactOptional(),
        envelopeIdStamping: z
          .string()
          .meta({
            description:
              'When **true,** [Envelope ID Stamping](https://support.docusign.com/en/guides/ndse-user-guide-set-advanced-document-options) is enabled.\nAfter a document or attachment is stamped with an Envelope ID,\nthe ID is seen by all recipients\nand becomes a permanent part of the document\nand cannot be removed.',
          })
          .exactOptional(),
        envelopeLocation: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        envelopeMetadata: EnvelopeMetadataSchema.exactOptional(),
        envelopeUri: z
          .string()
          .meta({ description: 'The URI for retrieving the envelope or envelopes.' })
          .exactOptional(),
        expireAfter: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        expireDateTime: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        expireEnabled: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        externalEnvelopeId: z
          .string()
          .meta({ description: 'May contain an external identifier for the envelope.' })
          .exactOptional(),
        favoritedByMe: z.string().meta({ description: '' }).exactOptional(),
        folderId: z.string().meta({ description: 'The ID of the folder.' }).exactOptional(),
        folderIds: z.array(z.string()).meta({ description: '' }).exactOptional(),
        folderName: z.string().meta({ description: '' }).exactOptional(),
        folders: z
          .array(FolderSchema)
          .meta({ description: 'A list of folder objects.' })
          .exactOptional(),
        hasComments: z
          .string()
          .meta({
            description: 'When **true,** indicates that users have added comments to the envelope.',
          })
          .exactOptional(),
        hasFormDataChanged: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the data collected through form fields on a document has changed.',
          })
          .exactOptional(),
        hasWavFile: z
          .string()
          .meta({
            description:
              'When **true,** indicates that a .wav file used for voice authentication is included in the envelope. ',
          })
          .exactOptional(),
        holder: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        initialSentDateTime: z
          .string()
          .meta({ description: 'The date and time the envelope was initially sent.' })
          .exactOptional(),
        is21CFRPart11: z
          .string()
          .meta({
            description:
              'When **true,** indicates compliance with United States Food and Drug Administration (FDA) regulations on electronic records and electronic signatures (ERES).',
          })
          .exactOptional(),
        isDocGenTemplate: z.string().meta({ description: '' }).exactOptional(),
        isDynamicEnvelope: z
          .string()
          .meta({
            description: 'When **true,** indicates that the envelope is a dynamic envelope.',
          })
          .exactOptional(),
        isSignatureProviderEnvelope: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the envelope is a signature-provided envelope.',
          })
          .exactOptional(),
        lastModified: z
          .string()
          .meta({
            description:
              'The UTC date and time that the comment was last updated.\n\n**Note:** This can only be done by the creator.',
          })
          .exactOptional(),
        lastModifiedBy: UserInfoSchema.exactOptional(),
        lastModifiedDateTime: z
          .string()
          .meta({ description: 'The date and time that the item was last modified.' })
          .exactOptional(),
        lastUsed: z.string().meta({ description: '' }).exactOptional(),
        location: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        lockInformation: EnvelopeLocksSchema.exactOptional(),
        messageLock: z
          .string()
          .meta({
            description:
              'When **true,** prevents senders from changing the contents of `emailBlurb` and `emailSubject` properties for the envelope. \n\nAdditionally, this prevents users from making changes to the contents of `emailBlurb` and `emailSubject` properties when correcting envelopes. \n\nHowever, if the `messageLock` node is set to **true** and the `emailSubject` property is empty, senders and correctors are able to add a subject to the envelope.',
          })
          .exactOptional(),
        name: z.string().meta({ description: '' }).exactOptional(),
        newPassword: z.string().meta({ description: "The user's new password." }).exactOptional(),
        notification: NotificationSchema.exactOptional(),
        notificationUri: z
          .string()
          .meta({ description: 'The URI for retrieving notifications.' })
          .exactOptional(),
        owner: UserInfoSchema.exactOptional(),
        pageCount: z
          .string()
          .meta({
            description:
              'An integer value specifying the number of document pages in the template. ',
          })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: "The user's encrypted password hash." })
          .exactOptional(),
        passwordProtected: z.string().meta({ description: '' }).exactOptional(),
        powerForm: PowerFormSchema.exactOptional(),
        powerForms: z
          .array(PowerFormSchema)
          .meta({ description: 'An array of PowerForm objects.' })
          .exactOptional(),
        purgeCompletedDate: z
          .string()
          .meta({ description: 'The date that a purge was completed.' })
          .exactOptional(),
        purgeRequestDate: z
          .string()
          .meta({ description: 'The date that a purge was requested.' })
          .exactOptional(),
        purgeState: z
          .string()
          .meta({
            description:
              'Shows the current purge state for the envelope. Valid values:\n\n- `unpurged`: There has been no successful request to purge documents.\n- `documents_queued`: The envelope documents have been added to the purge queue, but have not been purged.\n- `documents_dequeued`: The envelope documents have been taken out of the purge queue.\n- `documents_purged`: The envelope documents have been successfully purged.\n- `documents_and_metadata_queued`: The envelope documents and metadata have been added to the purge queue, but have not yet been purged.\n- `documents_and_metadata_purged`: The envelope documents and metadata have been successfully purged.\n- `documents_and_metadata_and_redact_queued`: The envelope documents and metadata have been added to the purge queue, but have not yet been purged, nor has personal information been redacted.\n- `documents_and_metadata_and_redact_purged`: The envelope documents and metadata have been successfully purged, and personal information has been redacted.\n\n**Related topics**\n\n- [Purging documents (eSingature Concepts)](/docs/esign-rest-api/esign101/concepts/documents/purging/)\n- [Purging documents in an envelope (blog post)](https://www.docusign.com/blog/developers/purging-documents-envelope)\n\n',
          })
          .exactOptional(),
        recipients: EnvelopeRecipientsSchema.exactOptional(),
        recipientsLock: z
          .string()
          .meta({
            description:
              'When **true,** prevents senders from changing, correcting, or deleting the recipient information for the envelope.',
          })
          .exactOptional(),
        recipientsUri: z
          .string()
          .meta({
            description:
              'Contains a URI for an endpoint that you can use to retrieve the recipients.',
          })
          .exactOptional(),
        sender: UserInfoSchema.exactOptional(),
        sentDateTime: z
          .string()
          .meta({
            description: 'The UTC DateTime when the envelope was sent. This property is read-only.',
          })
          .exactOptional(),
        shared: z
          .string()
          .meta({
            description:
              'When **true,** indicates the template is shared with the **Everyone** group,\nwhich includes all users on the account.\n\nWhen **false,** the template is shared only with the groups you specify.\n',
          })
          .exactOptional(),
        signerCanSignOnMobile: z
          .string()
          .meta({
            description:
              'When **true,** recipients can sign on a mobile device.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        signingLocation: z
          .string()
          .meta({
            description:
              'Specifies the physical location where the signing takes place. It can have two enumeration values; `inPerson` and `online`. The default value is `online`.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Indicates the envelope status. Valid values are:\n\n* `completed`: The recipients have finished working with the envelope: the documents are signed and all required tabs are filled in.\n* `created`: The envelope is created as a draft. It can be modified and sent later.\n* `declined`: The envelope has been declined by the recipients.\n* `delivered`: The envelope has been delivered to the recipients.\n* `sent`: The envelope will be sent to the recipients after the envelope is created.\n* `signed`: The envelope has been signed by the recipients.\n* `voided`: The envelope is no longer valid and recipients cannot access or sign the envelope.\n',
          })
          .exactOptional(),
        statusChangedDateTime: z
          .string()
          .meta({ description: 'The data and time that the status changed.' })
          .exactOptional(),
        statusDateTime: z
          .string()
          .meta({
            description:
              'The DateTime that the envelope changed status (i.e. was created or sent.)',
          })
          .exactOptional(),
        templateId: z
          .string()
          .meta({
            description:
              'The unique identifier of the template. If this is not provided, DocuSign will generate a value. ',
          })
          .exactOptional(),
        templatesUri: z
          .string()
          .meta({ description: 'The URI for retrieving the templates.' })
          .exactOptional(),
        transactionId: z
          .string()
          .meta({
            description:
              " Used to identify an envelope.\n\n The ID is a sender-generated value and is valid in the DocuSign system for 7 days.\n It is recommended that a transaction ID is used for offline\n signing to ensure that an envelope is not sent multiple times.\n The `transactionId` property can be used determine an envelope's\n status (i.e. was it created or not) in cases where the internet c\n onnection was lost before the envelope status was returned.",
          })
          .exactOptional(),
        uri: z.string().meta({ description: 'A URI containing the user ID.' }).exactOptional(),
        useDisclosure: z
          .string()
          .meta({
            description:
              "When **true,** the disclosure is shown to recipients in accordance with the account's Electronic Record and Signature Disclosure frequency setting. When **false,** the Electronic Record and Signature Disclosure is not shown to any envelope recipients. \n\nIf the `useDisclosure` property is not set, then the account's normal disclosure setting is used and the value of the `useDisclosure` property is not returned in responses when getting envelope information.",
          })
          .exactOptional(),
        voidedDateTime: z
          .string()
          .meta({ description: 'The date and time the envelope or template was voided.' })
          .exactOptional(),
        voidedReason: z
          .string()
          .meta({
            description:
              'The reason the envelope or template was voided.\n\n**Note:** The string is truncated to the first 200 characters.\n',
          })
          .exactOptional(),
        workflow: WorkflowSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        include: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        accessControlListBase64: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        allowComments: z
          .string()
          .meta({
            description:
              'When **true,** users can add comments to the documents in the envelope. For example, if a signer has a question about the text in the document, they can add a comment to the document.',
          })
          .exactOptional(),
        allowMarkup: z
          .string()
          .meta({
            description:
              'When **true,** the Document Markup feature is enabled.\n\n**Note:**  To use this feature, Document Markup must be enabled at both the account and envelope levels. Only Admin users can change this setting at the account level.\n',
          })
          .exactOptional(),
        allowReassign: z
          .string()
          .meta({
            description:
              'When **true,** the recipient can redirect an envelope to a more appropriate recipient.',
          })
          .exactOptional(),
        allowViewHistory: z
          .string()
          .meta({ description: 'When **true,** recipients can view the history of the envelope.' })
          .exactOptional(),
        anySigner: z
          .string()
          .meta({ description: 'Deprecated. This feature has been replaced by signing groups.' })
          .exactOptional(),
        asynchronous: z
          .string()
          .meta({
            description:
              'When **true,** the envelope is queued for\nprocessing and the value of the `status` property\nis set to `Processing`. Additionally, GET status\ncalls return `Processing` until completed.\n\n\n**Note:** A `transactionId` is required for this\ncall to work correctly. When the envelope is\ncreated, the status is `Processing` and an\n`envelopeId` is not returned in the response. To\nget the `envelopeId`, use a GET envelope query by\nusing the\n[transactionId](/docs/esign-rest-api/reference/envelopes/envelopes/create/) or by checking the\nConnect notification.',
          })
          .exactOptional(),
        attachmentsUri: z
          .string()
          .meta({
            description:
              'Contains a URL for retrieving the attachments that are associated with the envelope.',
          })
          .exactOptional(),
        authoritativeCopy: z
          .string()
          .meta({
            description:
              'When **true,** marks all of the documents in the envelope as authoritative copies.\n\n**Note:** You can override this value for a specific document. For example, you can set the `authoritativeCopy` property to **true** at the envelope level, but turn it off for a single document by setting the `authoritativeCopy` property for the document to **false.**',
          })
          .exactOptional(),
        authoritativeCopyDefault: z
          .string()
          .meta({
            description:
              "The default `authoritativeCopy` setting for documents in this envelope that do not have `authoritativeCopy` set.\nIf this property is not set, each document defaults to the envelope's `authoritativeCopy`.",
          })
          .exactOptional(),
        autoMatch: z
          .string()
          .meta({
            description:
              'By default, templates that have been used within\nthe last 60 days are included in auto-matching.\n\nBy explicitly setting `autoMatch`,\nyou can permanently include or exclude the template\nin auto matching.\n\nWhen **true** the template is included in auto-matching\nregardless of when it was last used.\n\nWhen **false** the template is never included in auto-matching.',
          })
          .exactOptional(),
        autoMatchSpecifiedByUser: z
          .string()
          .meta({
            description:
              'When **true,** the template has been explicitly included in or excluded from auto-matching. The default is false.\nThis is a read-only property.',
          })
          .exactOptional(),
        autoNavigation: z
          .string()
          .meta({ description: 'When **true,** autonavigation is set for the recipient.\n' })
          .exactOptional(),
        brandId: z.string().meta({ description: 'The ID of the brand.' }).exactOptional(),
        brandLock: z
          .string()
          .meta({
            description:
              'When **true,** the `brandId` for the envelope is locked and senders cannot change the brand used for the envelope.',
          })
          .exactOptional(),
        burnDefaultTabData: z.string().meta({ description: '' }).exactOptional(),
        certificateUri: z
          .string()
          .meta({ description: 'The URI for retrieving certificate information.' })
          .exactOptional(),
        completedDateTime: z
          .string()
          .meta({ description: 'Specifies the date and time this item was completed.' })
          .exactOptional(),
        copyRecipientData: z.string().meta({ description: '' }).exactOptional(),
        created: z
          .string()
          .meta({
            description: 'The UTC DateTime when the workspace user authorization was created.',
          })
          .exactOptional(),
        createdDateTime: z
          .string()
          .meta({ description: 'The UTC DateTime when the item was created.' })
          .exactOptional(),
        customFields: AccountCustomFieldsSchema.exactOptional(),
        customFieldsUri: z
          .string()
          .meta({ description: 'The URI for retrieving custom fields.' })
          .exactOptional(),
        declinedDateTime: z
          .string()
          .meta({
            description:
              'The date and time the recipient declined the document. This property is read-only.',
          })
          .exactOptional(),
        deletedDateTime: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        deliveredDateTime: z
          .string()
          .meta({
            description:
              'The date and time that the envelope was delivered to the recipient. This property is read-only.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A sender-defined description of the line item.\n' })
          .exactOptional(),
        disableResponsiveDocument: z
          .string()
          .meta({
            description: 'When **true,** responsive documents are disabled for the envelope.',
          })
          .exactOptional(),
        documentBase64: z
          .string()
          .meta({
            description:
              "The document's bytes. This field can be used to include a base64 version of the document bytes within an envelope definition instead of sending the document using a multi-part HTTP request. The maximum document size is smaller if this field is used due to the overhead of the base64 encoding.",
          })
          .exactOptional(),
        documents: z
          .array(DocumentSchema)
          .meta({
            description:
              'A complex element that contains details about the documents associated with the envelope.',
          })
          .exactOptional(),
        documentsCombinedUri: z
          .string()
          .meta({
            description:
              'The URI for retrieving all of the documents associated with the envelope as a single PDF file.',
          })
          .exactOptional(),
        documentsUri: z
          .string()
          .meta({
            description:
              'The URI for retrieving all of the documents associated with the envelope as separate files.',
          })
          .exactOptional(),
        emailBlurb: z
          .string()
          .meta({
            description:
              'This is the same as the email body. If the sender enters an email blurb, it is included in the email body for all envelope recipients.',
          })
          .exactOptional(),
        emailSettings: EmailSettingsSchema.exactOptional(),
        emailSubject: z
          .string()
          .meta({
            description:
              'The subject line of the email message that is sent to all recipients.\n\nFor information about adding merge field information to the email subject, see [Template Email Subject Merge Fields](/docs/esign-rest-api/reference/templates/templates/create/#template-email-subject-merge-fields).\n\n**Note:** The subject line is limited to 100 characters, including any merged fields.It is not truncated. It is an error if the text is longer than 100 characters.\n',
          })
          .exactOptional(),
        enableWetSign: z
          .string()
          .meta({
            description:
              'When **true,** the signer is allowed to print the document and sign it on paper.',
          })
          .exactOptional(),
        enforceSignerVisibility: z
          .string()
          .meta({
            description:
              'When **true,** signers can only view the documents on which they have tabs. Recipients that have an administrative role (Agent, Editor, or Intermediaries) or informational role (Certified Deliveries or Carbon Copies) can always see all of the documents in an envelope, unless they are specifically excluded by using this setting when an envelope is sent. Documents that do not have tabs are always visible to all recipients, unless they are specifically excluded by using this setting when an envelope is sent.\n\n**Note:** To use this functionality, [Document Visibility][docviz] must be enabled for the account by making the account setting `allowDocumentVisibility` **true.**\n\n[docviz]: /docs/esign-rest-api/reference/envelopes/envelopedocumentvisibility/',
          })
          .exactOptional(),
        envelopeAttachments: z
          .array(AttachmentSchema)
          .meta({
            description:
              'An array of attachment objects that provide information about the attachments that are associated with the envelope.',
          })
          .exactOptional(),
        envelopeCustomMetadata: EnvelopeCustomMetadataSchema.exactOptional(),
        envelopeDocuments: z
          .array(EnvelopeDocumentSchema)
          .meta({
            description:
              'An array containing information about the documents that are included in the envelope.',
          })
          .exactOptional(),
        envelopeId: z
          .string()
          .meta({
            description:
              'The envelope ID of an envelope that you want to use as\nthe basis for the template. The state of the envelope\ncan be `draft`, `sent`, or `completed`.\n\n',
          })
          .exactOptional(),
        envelopeIdStamping: z
          .string()
          .meta({
            description:
              'When **true,** [Envelope ID Stamping](https://support.docusign.com/en/guides/ndse-user-guide-set-advanced-document-options) is enabled.\nAfter a document or attachment is stamped with an Envelope ID,\nthe ID is seen by all recipients\nand becomes a permanent part of the document\nand cannot be removed.',
          })
          .exactOptional(),
        envelopeLocation: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        envelopeMetadata: EnvelopeMetadataSchema.exactOptional(),
        envelopeUri: z
          .string()
          .meta({ description: 'The URI for retrieving the envelope or envelopes.' })
          .exactOptional(),
        expireAfter: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        expireDateTime: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        expireEnabled: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        externalEnvelopeId: z
          .string()
          .meta({ description: 'May contain an external identifier for the envelope.' })
          .exactOptional(),
        favoritedByMe: z.string().meta({ description: '' }).exactOptional(),
        folderId: z.string().meta({ description: 'The ID of the folder.' }).exactOptional(),
        folderIds: z.array(z.string()).meta({ description: '' }).exactOptional(),
        folderName: z.string().meta({ description: '' }).exactOptional(),
        folders: z
          .array(FolderSchema)
          .meta({ description: 'A list of folder objects.' })
          .exactOptional(),
        hasComments: z
          .string()
          .meta({
            description: 'When **true,** indicates that users have added comments to the envelope.',
          })
          .exactOptional(),
        hasFormDataChanged: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the data collected through form fields on a document has changed.',
          })
          .exactOptional(),
        hasWavFile: z
          .string()
          .meta({
            description:
              'When **true,** indicates that a .wav file used for voice authentication is included in the envelope. ',
          })
          .exactOptional(),
        holder: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        initialSentDateTime: z
          .string()
          .meta({ description: 'The date and time the envelope was initially sent.' })
          .exactOptional(),
        is21CFRPart11: z
          .string()
          .meta({
            description:
              'When **true,** indicates compliance with United States Food and Drug Administration (FDA) regulations on electronic records and electronic signatures (ERES).',
          })
          .exactOptional(),
        isDocGenTemplate: z.string().meta({ description: '' }).exactOptional(),
        isDynamicEnvelope: z
          .string()
          .meta({
            description: 'When **true,** indicates that the envelope is a dynamic envelope.',
          })
          .exactOptional(),
        isSignatureProviderEnvelope: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the envelope is a signature-provided envelope.',
          })
          .exactOptional(),
        lastModified: z
          .string()
          .meta({
            description:
              'The UTC date and time that the comment was last updated.\n\n**Note:** This can only be done by the creator.',
          })
          .exactOptional(),
        lastModifiedBy: UserInfoSchema.exactOptional(),
        lastModifiedDateTime: z
          .string()
          .meta({ description: 'The date and time that the item was last modified.' })
          .exactOptional(),
        lastUsed: z.string().meta({ description: '' }).exactOptional(),
        location: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        lockInformation: EnvelopeLocksSchema.exactOptional(),
        messageLock: z
          .string()
          .meta({
            description:
              'When **true,** prevents senders from changing the contents of `emailBlurb` and `emailSubject` properties for the envelope. \n\nAdditionally, this prevents users from making changes to the contents of `emailBlurb` and `emailSubject` properties when correcting envelopes. \n\nHowever, if the `messageLock` node is set to **true** and the `emailSubject` property is empty, senders and correctors are able to add a subject to the envelope.',
          })
          .exactOptional(),
        name: z.string().meta({ description: '' }).exactOptional(),
        newPassword: z.string().meta({ description: "The user's new password." }).exactOptional(),
        notification: NotificationSchema.exactOptional(),
        notificationUri: z
          .string()
          .meta({ description: 'The URI for retrieving notifications.' })
          .exactOptional(),
        owner: UserInfoSchema.exactOptional(),
        pageCount: z
          .string()
          .meta({
            description:
              'An integer value specifying the number of document pages in the template. ',
          })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: "The user's encrypted password hash." })
          .exactOptional(),
        passwordProtected: z.string().meta({ description: '' }).exactOptional(),
        powerForm: PowerFormSchema.exactOptional(),
        powerForms: z
          .array(PowerFormSchema)
          .meta({ description: 'An array of PowerForm objects.' })
          .exactOptional(),
        purgeCompletedDate: z
          .string()
          .meta({ description: 'The date that a purge was completed.' })
          .exactOptional(),
        purgeRequestDate: z
          .string()
          .meta({ description: 'The date that a purge was requested.' })
          .exactOptional(),
        purgeState: z
          .string()
          .meta({
            description:
              'Shows the current purge state for the envelope. Valid values:\n\n- `unpurged`: There has been no successful request to purge documents.\n- `documents_queued`: The envelope documents have been added to the purge queue, but have not been purged.\n- `documents_dequeued`: The envelope documents have been taken out of the purge queue.\n- `documents_purged`: The envelope documents have been successfully purged.\n- `documents_and_metadata_queued`: The envelope documents and metadata have been added to the purge queue, but have not yet been purged.\n- `documents_and_metadata_purged`: The envelope documents and metadata have been successfully purged.\n- `documents_and_metadata_and_redact_queued`: The envelope documents and metadata have been added to the purge queue, but have not yet been purged, nor has personal information been redacted.\n- `documents_and_metadata_and_redact_purged`: The envelope documents and metadata have been successfully purged, and personal information has been redacted.\n\n**Related topics**\n\n- [Purging documents (eSingature Concepts)](/docs/esign-rest-api/esign101/concepts/documents/purging/)\n- [Purging documents in an envelope (blog post)](https://www.docusign.com/blog/developers/purging-documents-envelope)\n\n',
          })
          .exactOptional(),
        recipients: EnvelopeRecipientsSchema.exactOptional(),
        recipientsLock: z
          .string()
          .meta({
            description:
              'When **true,** prevents senders from changing, correcting, or deleting the recipient information for the envelope.',
          })
          .exactOptional(),
        recipientsUri: z
          .string()
          .meta({
            description:
              'Contains a URI for an endpoint that you can use to retrieve the recipients.',
          })
          .exactOptional(),
        sender: UserInfoSchema.exactOptional(),
        sentDateTime: z
          .string()
          .meta({
            description: 'The UTC DateTime when the envelope was sent. This property is read-only.',
          })
          .exactOptional(),
        shared: z
          .string()
          .meta({
            description:
              'When **true,** indicates the template is shared with the **Everyone** group,\nwhich includes all users on the account.\n\nWhen **false,** the template is shared only with the groups you specify.\n',
          })
          .exactOptional(),
        signerCanSignOnMobile: z
          .string()
          .meta({
            description:
              'When **true,** recipients can sign on a mobile device.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        signingLocation: z
          .string()
          .meta({
            description:
              'Specifies the physical location where the signing takes place. It can have two enumeration values; `inPerson` and `online`. The default value is `online`.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Indicates the envelope status. Valid values are:\n\n* `completed`: The recipients have finished working with the envelope: the documents are signed and all required tabs are filled in.\n* `created`: The envelope is created as a draft. It can be modified and sent later.\n* `declined`: The envelope has been declined by the recipients.\n* `delivered`: The envelope has been delivered to the recipients.\n* `sent`: The envelope will be sent to the recipients after the envelope is created.\n* `signed`: The envelope has been signed by the recipients.\n* `voided`: The envelope is no longer valid and recipients cannot access or sign the envelope.\n',
          })
          .exactOptional(),
        statusChangedDateTime: z
          .string()
          .meta({ description: 'The data and time that the status changed.' })
          .exactOptional(),
        statusDateTime: z
          .string()
          .meta({
            description:
              'The DateTime that the envelope changed status (i.e. was created or sent.)',
          })
          .exactOptional(),
        templatesUri: z
          .string()
          .meta({ description: 'The URI for retrieving the templates.' })
          .exactOptional(),
        transactionId: z
          .string()
          .meta({
            description:
              " Used to identify an envelope.\n\n The ID is a sender-generated value and is valid in the DocuSign system for 7 days.\n It is recommended that a transaction ID is used for offline\n signing to ensure that an envelope is not sent multiple times.\n The `transactionId` property can be used determine an envelope's\n status (i.e. was it created or not) in cases where the internet c\n onnection was lost before the envelope status was returned.",
          })
          .exactOptional(),
        uri: z.string().meta({ description: 'A URI containing the user ID.' }).exactOptional(),
        useDisclosure: z
          .string()
          .meta({
            description:
              "When **true,** the disclosure is shown to recipients in accordance with the account's Electronic Record and Signature Disclosure frequency setting. When **false,** the Electronic Record and Signature Disclosure is not shown to any envelope recipients. \n\nIf the `useDisclosure` property is not set, then the account's normal disclosure setting is used and the value of the `useDisclosure` property is not returned in responses when getting envelope information.",
          })
          .exactOptional(),
        voidedDateTime: z
          .string()
          .meta({ description: 'The date and time the envelope or template was voided.' })
          .exactOptional(),
        voidedReason: z
          .string()
          .meta({
            description:
              'The reason the envelope or template was voided.\n\n**Note:** The string is truncated to the first 200 characters.\n',
          })
          .exactOptional(),
        workflow: WorkflowSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdCustomFields: t.procedure
    .input(z.object({ accountId: z.string(), templateId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdCustomFields: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        listCustomFields: z
          .array(ListCustomFieldSchema)
          .meta({ description: 'An array of list custom fields.' })
          .exactOptional(),
        textCustomFields: z
          .array(TextCustomFieldSchema)
          .meta({ description: 'An array of text custom fields.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTemplatesTemplateIdCustomFields: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        listCustomFields: z
          .array(ListCustomFieldSchema)
          .meta({ description: 'An array of list custom fields.' })
          .exactOptional(),
        textCustomFields: z
          .array(TextCustomFieldSchema)
          .meta({ description: 'An array of text custom fields.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdCustomFields: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        listCustomFields: z
          .array(ListCustomFieldSchema)
          .meta({ description: 'An array of list custom fields.' })
          .exactOptional(),
        textCustomFields: z
          .array(TextCustomFieldSchema)
          .meta({ description: 'An array of text custom fields.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdDocuments: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        include_tabs: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdDocuments: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        accessControlListBase64: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        accessibility: z
          .string()
          .meta({
            description:
              'Sets the document reading zones for screen reader applications.  This element can only be used if Document Accessibility is enabled for the account.\n\n**Note:** This information is currently generated from the DocuSign web console by setting the reading zones when creating a template, exporting the reading zone string information, and adding it here.',
          })
          .exactOptional(),
        allowComments: z
          .string()
          .meta({ description: 'When **true,** comments are allowed on the envelope.' })
          .exactOptional(),
        allowMarkup: z
          .string()
          .meta({
            description:
              'When **true,** the Document Markup feature is enabled.\n\n**Note:**  To use this feature, Document Markup must be enabled at both the account and envelope levels. Only Admin users can change this setting at the account level.\n',
          })
          .exactOptional(),
        allowReassign: z
          .string()
          .meta({
            description:
              'When **true,** the recipient can redirect an envelope to a more appropriate recipient.',
          })
          .exactOptional(),
        allowRecipientRecursion: z
          .string()
          .meta({
            description:
              'When **true,** this enables the Recursive Recipients feature and allows a recipient to appear more than once in the routing order.',
          })
          .exactOptional(),
        allowViewHistory: z
          .string()
          .meta({ description: 'When **true,** users can view the history of the envelope.' })
          .exactOptional(),
        anySigner: z
          .string()
          .meta({ description: 'Deprecated. This feature has been replaced by signing groups.' })
          .exactOptional(),
        asynchronous: z
          .string()
          .meta({
            description:
              'When **true,** the envelope is queued for\nprocessing and the value of the `status` property\nis set to `Processing`. Additionally, GET status\ncalls return `Processing` until completed.\n\n\n**Note:** A `transactionId` is required for this\ncall to work correctly. When the envelope is\ncreated, the status is `Processing` and an\n`envelopeId` is not returned in the response. To\nget the `envelopeId`, use a GET envelope query by\nusing the\n[transactionId](/docs/esign-rest-api/reference/envelopes/envelopes/create/) or by checking the\nConnect notification.',
          })
          .exactOptional(),
        attachments: z
          .array(AttachmentSchema)
          .meta({
            description:
              'An array of attachment objects containing details about any envelope attachments.',
          })
          .exactOptional(),
        attachmentsUri: z
          .string()
          .meta({ description: 'The URI for retrieving the envelope attachments.' })
          .exactOptional(),
        authoritativeCopy: z
          .string()
          .meta({
            description:
              'When **true,** marks all of the documents in the envelope as authoritative copies.\n\n**Note:** You can override this value for a specific document. For example, you can set the `authoritativeCopy` property to **true** at the envelope level, but turn it off for a single document by setting the `authoritativeCopy` property for the document to **false.**',
          })
          .exactOptional(),
        authoritativeCopyDefault: z
          .string()
          .meta({
            description:
              "The default `authoritativeCopy` setting for documents in this envelope that do not have `authoritativeCopy` set.\nIf this property is not set, each document defaults to the envelope's `authoritativeCopy`.",
          })
          .exactOptional(),
        autoNavigation: z
          .string()
          .meta({ description: 'When **true,** autonavigation is set for the recipient.\n' })
          .exactOptional(),
        brandId: z
          .string()
          .meta({
            description:
              'The ID of the brand, or text and formatting, to use for the envelope. To use brands, account branding must be enabled for the account.\n\n**Note:** When creating an envelope using a branded template, include this value to ensure that the brand is applied.',
          })
          .exactOptional(),
        brandLock: z
          .string()
          .meta({
            description:
              'When **true,** the `brandId` for the envelope is locked and senders cannot change the brand used for the envelope.',
          })
          .exactOptional(),
        burnDefaultTabData: z.string().meta({ description: '' }).exactOptional(),
        certificateUri: z
          .string()
          .meta({ description: 'The URI for retrieving certificate information.' })
          .exactOptional(),
        completedDateTime: z
          .string()
          .meta({ description: 'The date and time that the envelope was completed.' })
          .exactOptional(),
        compositeTemplates: z
          .array(CompositeTemplateSchema)
          .meta({
            description:
              'A complex type that can be added to create envelopes from a combination of DocuSign templates and PDF forms. The basic envelope remains the same, while the Composite Template adds new document and template overlays into the envelope. There can be any number of Composite Template structures in the envelope.',
          })
          .exactOptional(),
        copyRecipientData: z
          .string()
          .meta({
            description:
              'This value is only applicable when copying an existing envelope. Provide the ID of the envelope to clone in `envelopeId`.\n\nWhen **true,** the recipient field values of the existing envelope are included. Only values from data entry fields, like checkboxes and radio buttons, will be copied. Fields that require an action, like signatures and initials, will not be included.',
          })
          .exactOptional(),
        createdDateTime: z
          .string()
          .meta({ description: 'The date and time that the envelope was created.' })
          .exactOptional(),
        customFields: AccountCustomFieldsSchema.exactOptional(),
        customFieldsUri: z
          .string()
          .meta({ description: 'The URI for retrieving custom fields.' })
          .exactOptional(),
        declinedDateTime: z
          .string()
          .meta({ description: 'The date and time that the recipient declined the envelope.' })
          .exactOptional(),
        deletedDateTime: z
          .string()
          .meta({ description: 'The date and time that the envelope was deleted.' })
          .exactOptional(),
        deliveredDateTime: z
          .string()
          .meta({
            description:
              'The date and time that the envelope was delivered to the recipient. This property is read-only.',
          })
          .exactOptional(),
        disableResponsiveDocument: z
          .string()
          .meta({
            description:
              'When **true,** the responsive document feature is turned off for the envelope.',
          })
          .exactOptional(),
        documentBase64: z
          .string()
          .meta({
            description:
              "The document's bytes. This field can be used to include a base64 version of the document bytes within an envelope definition instead of sending the document using a multi-part HTTP request. The maximum document size is smaller if this field is used due to the overhead of the base64 encoding.",
          })
          .exactOptional(),
        documents: z
          .array(DocumentSchema)
          .meta({
            description:
              'A complex element that contains details about the documents associated with the envelope.',
          })
          .exactOptional(),
        documentsCombinedUri: z
          .string()
          .meta({
            description:
              'The URI for retrieving all of the documents associated with the envelope as a single PDF file.',
          })
          .exactOptional(),
        documentsUri: z
          .string()
          .meta({
            description:
              'The URI for retrieving all of the documents associated with the envelope as separate files.',
          })
          .exactOptional(),
        emailBlurb: z
          .string()
          .meta({
            description:
              'This optional element holds the body of the email message that is sent to all envelope recipients. \n\nMaximum Length: 10000 characters.',
          })
          .exactOptional(),
        emailSettings: EmailSettingsSchema.exactOptional(),
        emailSubject: z
          .string()
          .meta({
            description:
              'The subject line of the email message that is sent to all recipients.\n\nFor information about adding merge field information to the email subject, see [Template Email Subject Merge Fields](/docs/esign-rest-api/reference/templates/templates/create/#template-email-subject-merge-fields).\n\n**Note:** The subject line is limited to 100 characters, including any merged fields.It is not truncated. It is an error if the text is longer than 100 characters.\n',
          })
          .exactOptional(),
        enableWetSign: z
          .string()
          .meta({
            description:
              'When **true,** the signer is allowed to print the document and sign it on paper.',
          })
          .exactOptional(),
        enforceSignerVisibility: z
          .string()
          .meta({
            description:
              'When **true,** signers can only view the documents on which they have tabs. Recipients that have an administrative role (Agent, Editor, or Intermediaries) or informational role (Certified Deliveries or Carbon Copies) can always see all of the documents in an envelope, unless they are specifically excluded by using this setting when an envelope is sent. Documents that do not have tabs are always visible to all recipients, unless they are specifically excluded by using this setting when an envelope is sent.\n\n**Note:** To use this functionality, [Document Visibility][docviz] must be enabled for the account by making the account setting `allowDocumentVisibility` **true.**\n\n[docviz]: /docs/esign-rest-api/reference/envelopes/envelopedocumentvisibility/',
          })
          .exactOptional(),
        envelopeAttachments: z
          .array(AttachmentSchema)
          .meta({
            description:
              'An array of attachment objects that provide information about the attachments that are associated with the envelope.',
          })
          .exactOptional(),
        envelopeCustomMetadata: EnvelopeCustomMetadataSchema.exactOptional(),
        envelopeDocuments: z
          .array(EnvelopeDocumentSchema)
          .meta({
            description:
              'An array containing information about the documents that are included in the envelope.',
          })
          .exactOptional(),
        envelopeId: z
          .string()
          .meta({
            description:
              'The envelope ID.\n\nWhen used as a request body in [Envelopes: create](/docs/esign-rest-api/reference/envelopes/envelopes/create/), this is the ID of the envelope to clone.',
          })
          .exactOptional(),
        envelopeIdStamping: z
          .string()
          .meta({
            description:
              'When **true,** [Envelope ID Stamping](https://support.docusign.com/en/guides/ndse-user-guide-set-advanced-document-options) is enabled.\nAfter a document or attachment is stamped with an Envelope ID,\nthe ID is seen by all recipients\nand becomes a permanent part of the document\nand cannot be removed.',
          })
          .exactOptional(),
        envelopeLocation: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        envelopeMetadata: EnvelopeMetadataSchema.exactOptional(),
        envelopeUri: z
          .string()
          .meta({ description: 'The URI for retrieving the envelope or envelopes.' })
          .exactOptional(),
        eventNotification: EventNotificationSchema.exactOptional(),
        expireAfter: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        expireDateTime: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        expireEnabled: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        externalEnvelopeId: z
          .string()
          .meta({ description: 'May contain an external identifier for the envelope.' })
          .exactOptional(),
        folders: z
          .array(FolderSchema)
          .meta({ description: 'An array of folders that the envelope belongs to.' })
          .exactOptional(),
        hasComments: z
          .string()
          .meta({
            description: 'When **true,** indicates that users have added comments to the envelope.',
          })
          .exactOptional(),
        hasFormDataChanged: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the form data associated with the envelope has changed since it was sent. When **false,** this property does not appear in the response.',
          })
          .exactOptional(),
        hasWavFile: z
          .string()
          .meta({
            description:
              'When **true,** indicates that a wave file (voice recording) is part of the envelope.',
          })
          .exactOptional(),
        holder: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        initialSentDateTime: z
          .string()
          .meta({ description: 'The date and time that the envelope was first sent.' })
          .exactOptional(),
        is21CFRPart11: z
          .string()
          .meta({
            description:
              'When **true,** indicates compliance with United States Food and Drug Administration (FDA) regulations on electronic records and electronic signatures (ERES).',
          })
          .exactOptional(),
        isDynamicEnvelope: z
          .string()
          .meta({
            description: 'When **true,** indicates that the envelope is a dynamic envelope.',
          })
          .exactOptional(),
        isSignatureProviderEnvelope: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the envelope is a signature-provided envelope.',
          })
          .exactOptional(),
        lastModifiedDateTime: z
          .string()
          .meta({ description: 'The date and time that the item was last modified.' })
          .exactOptional(),
        location: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        lockInformation: EnvelopeLocksSchema.exactOptional(),
        messageLock: z
          .string()
          .meta({
            description:
              'When **true,** prevents senders from changing the contents of `emailBlurb` and `emailSubject` properties for the envelope. \n\nAdditionally, this prevents users from making changes to the contents of `emailBlurb` and `emailSubject` properties when correcting envelopes. \n\nHowever, if the `messageLock` node is set to **true** and the `emailSubject` property is empty, senders and correctors are able to add a subject to the envelope.',
          })
          .exactOptional(),
        notification: NotificationSchema.exactOptional(),
        notificationUri: z
          .string()
          .meta({ description: 'The URI for retrieving notifications.' })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: "The user's encrypted password hash." })
          .exactOptional(),
        powerForm: PowerFormSchema.exactOptional(),
        purgeCompletedDate: z
          .string()
          .meta({ description: 'The date that a purge was completed.' })
          .exactOptional(),
        purgeRequestDate: z
          .string()
          .meta({ description: 'The date that a purge was requested.' })
          .exactOptional(),
        purgeState: z
          .string()
          .meta({
            description:
              'Initiates a purge request. Valid values are:\n\n- `documents_queued`: Places envelope documents in the purge queue.\n- `documents_and_metadata_queued`: Places envelope documents\n   and metadata in the purge queue.\n- `documents_and_metadata_and_redact_queued`: Places envelope documents\n   and metadata in the purge queue and redacts personal information.\n\n**Related topics**\n\n- [Purging documents (eSingature Concepts)](/docs/esign-rest-api/esign101/concepts/documents/purging/)\n- [Purging documents in an envelope (blog post)](https://www.docusign.com/blog/developers/purging-documents-envelope)\n',
          })
          .exactOptional(),
        recipientViewRequest: RecipientViewRequestSchema.exactOptional(),
        recipients: EnvelopeRecipientsSchema.exactOptional(),
        recipientsLock: z
          .string()
          .meta({
            description:
              'When **true,** prevents senders from changing, correcting, or deleting the recipient information for the envelope.',
          })
          .exactOptional(),
        recipientsUri: z
          .string()
          .meta({
            description:
              'Contains a URI for an endpoint that you can use to retrieve the recipients.',
          })
          .exactOptional(),
        sender: UserInfoSchema.exactOptional(),
        sentDateTime: z
          .string()
          .meta({
            description: 'The UTC DateTime when the envelope was sent. This property is read-only.',
          })
          .exactOptional(),
        signerCanSignOnMobile: z
          .string()
          .meta({
            description:
              'When **true,** recipients can sign on a mobile device.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        signingLocation: z
          .string()
          .meta({
            description:
              'Specifies the physical location where the signing takes place. It can have two enumeration values; `inPerson` and `online`. The default value is `online`.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Indicates the envelope status. Valid values when creating an envelope are: \n\n* `created`: The envelope is created as a draft. It can be modified and sent later.\n* `sent`: The envelope will be sent to the recipients after the envelope is created.\n\nYou can query these additional statuses once the recipients have interacted with the envelope.\n\n* `completed`: The recipients have finished working with the envelope: the documents are signed and all required tabs are filled in.\n* `declined`: The envelope has been declined by the recipients.\n* `delivered`: The envelope has been delivered to the recipients.\n* `signed`: The envelope has been signed by the recipients.\n* `voided`: The envelope is no longer valid and recipients cannot access or sign the envelope.\n',
          })
          .exactOptional(),
        statusChangedDateTime: z
          .string()
          .meta({ description: 'The data and time that the status changed.' })
          .exactOptional(),
        statusDateTime: z
          .string()
          .meta({
            description:
              'The DateTime that the envelope changed status (i.e. was created or sent.)',
          })
          .exactOptional(),
        templateRoles: z
          .array(TemplateRoleSchema)
          .meta({
            description:
              "This object specifies the template recipients. Each `roleName` in the template must have a recipient assigned to it. This object is comprised of the following elements:\n\n* `email`: The recipient's email address.\n* `name`: The recipient's name.\n* `roleName`: The template roleName associated with the recipient.\n* `clientUserId`: An optional property that specifies whether the recipient is embedded or remote. If the `clientUserId` is not null, then the recipient is embedded. Note that if a `clientUserId` is used and the account settings `signerMustHaveAccount` or `signerMustLoginToSign` are **true,** an error is generated on sending.\n* `defaultRecipient`: Optional, When **true,** this recipient is the default recipient and any tabs generated by the `transformPdfFields` option are mapped to this recipient.\n* `routingOrder`: This specifies the routing order of the recipient in the envelope.\n* `accessCode`: This optional element specifies the access code a recipient has to enter to validate the identity. Maximum Length: 50 characters.\n* `inPersonSignerName`: Optional. If the template role is an in-person signer, this is the full legal name of the signer. Maximum Length: 100 characters.\n* `emailNotification`: This is an optional complex element that has a role-specific `emailSubject`, `emailBody`, and `language`. It follows the same format as the `emailNotification` property for recipients.\n* `tabs`: This property enables the tab values to be specified for matching to tabs in the template.\n",
          })
          .exactOptional(),
        templatesUri: z
          .string()
          .meta({
            description: 'The URI for retrieving any templates associated with the envelope.',
          })
          .exactOptional(),
        transactionId: z
          .string()
          .meta({
            description:
              " Used to identify an envelope. The ID is a sender-generated value and is valid in the DocuSign system for 7 days. DocuSign recommends that you use a transaction ID for offline signing to ensure that an envelope is not sent multiple times. You can use the `transactionId` property to determine an envelope's status (i.e. was it created or not) in cases where the Internet connection was lost before the envelope status was returned.",
          })
          .exactOptional(),
        useDisclosure: z
          .string()
          .meta({
            description:
              "When **true,** the disclosure is shown to recipients in accordance with the account's Electronic Record and Signature Disclosure frequency setting. When **false,** the Electronic Record and Signature Disclosure is not shown to any envelope recipients. \n\nIf the `useDisclosure` property is not set, then the account's normal disclosure setting is used and the value of the `useDisclosure` property is not returned in responses when getting envelope information.",
          })
          .exactOptional(),
        voidedDateTime: z
          .string()
          .meta({ description: 'The date and time the envelope or template was voided.' })
          .exactOptional(),
        voidedReason: z
          .string()
          .meta({
            description:
              'The reason the envelope or template was voided.\n\n**Note:** The string is truncated to the first 200 characters.\n',
          })
          .exactOptional(),
        workflow: WorkflowSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdDocuments: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        accessControlListBase64: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        accessibility: z
          .string()
          .meta({
            description:
              'Sets the document reading zones for screen reader applications.  This element can only be used if Document Accessibility is enabled for the account.\n\n**Note:** This information is currently generated from the DocuSign web console by setting the reading zones when creating a template, exporting the reading zone string information, and adding it here.',
          })
          .exactOptional(),
        allowComments: z
          .string()
          .meta({ description: 'When **true,** comments are allowed on the envelope.' })
          .exactOptional(),
        allowMarkup: z
          .string()
          .meta({
            description:
              'When **true,** the Document Markup feature is enabled.\n\n**Note:**  To use this feature, Document Markup must be enabled at both the account and envelope levels. Only Admin users can change this setting at the account level.\n',
          })
          .exactOptional(),
        allowReassign: z
          .string()
          .meta({
            description:
              'When **true,** the recipient can redirect an envelope to a more appropriate recipient.',
          })
          .exactOptional(),
        allowRecipientRecursion: z
          .string()
          .meta({
            description:
              'When **true,** this enables the Recursive Recipients feature and allows a recipient to appear more than once in the routing order.',
          })
          .exactOptional(),
        allowViewHistory: z
          .string()
          .meta({ description: 'When **true,** users can view the history of the envelope.' })
          .exactOptional(),
        anySigner: z
          .string()
          .meta({ description: 'Deprecated. This feature has been replaced by signing groups.' })
          .exactOptional(),
        asynchronous: z
          .string()
          .meta({
            description:
              'When **true,** the envelope is queued for\nprocessing and the value of the `status` property\nis set to `Processing`. Additionally, GET status\ncalls return `Processing` until completed.\n\n\n**Note:** A `transactionId` is required for this\ncall to work correctly. When the envelope is\ncreated, the status is `Processing` and an\n`envelopeId` is not returned in the response. To\nget the `envelopeId`, use a GET envelope query by\nusing the\n[transactionId](/docs/esign-rest-api/reference/envelopes/envelopes/create/) or by checking the\nConnect notification.',
          })
          .exactOptional(),
        attachments: z
          .array(AttachmentSchema)
          .meta({
            description:
              'An array of attachment objects containing details about any envelope attachments.',
          })
          .exactOptional(),
        attachmentsUri: z
          .string()
          .meta({ description: 'The URI for retrieving the envelope attachments.' })
          .exactOptional(),
        authoritativeCopy: z
          .string()
          .meta({
            description:
              'When **true,** marks all of the documents in the envelope as authoritative copies.\n\n**Note:** You can override this value for a specific document. For example, you can set the `authoritativeCopy` property to **true** at the envelope level, but turn it off for a single document by setting the `authoritativeCopy` property for the document to **false.**',
          })
          .exactOptional(),
        authoritativeCopyDefault: z
          .string()
          .meta({
            description:
              "The default `authoritativeCopy` setting for documents in this envelope that do not have `authoritativeCopy` set.\nIf this property is not set, each document defaults to the envelope's `authoritativeCopy`.",
          })
          .exactOptional(),
        autoNavigation: z
          .string()
          .meta({ description: 'When **true,** autonavigation is set for the recipient.\n' })
          .exactOptional(),
        brandId: z
          .string()
          .meta({
            description:
              'The ID of the brand, or text and formatting, to use for the envelope. To use brands, account branding must be enabled for the account.\n\n**Note:** When creating an envelope using a branded template, include this value to ensure that the brand is applied.',
          })
          .exactOptional(),
        brandLock: z
          .string()
          .meta({
            description:
              'When **true,** the `brandId` for the envelope is locked and senders cannot change the brand used for the envelope.',
          })
          .exactOptional(),
        burnDefaultTabData: z.string().meta({ description: '' }).exactOptional(),
        certificateUri: z
          .string()
          .meta({ description: 'The URI for retrieving certificate information.' })
          .exactOptional(),
        completedDateTime: z
          .string()
          .meta({ description: 'The date and time that the envelope was completed.' })
          .exactOptional(),
        compositeTemplates: z
          .array(CompositeTemplateSchema)
          .meta({
            description:
              'A complex type that can be added to create envelopes from a combination of DocuSign templates and PDF forms. The basic envelope remains the same, while the Composite Template adds new document and template overlays into the envelope. There can be any number of Composite Template structures in the envelope.',
          })
          .exactOptional(),
        copyRecipientData: z
          .string()
          .meta({
            description:
              'This value is only applicable when copying an existing envelope. Provide the ID of the envelope to clone in `envelopeId`.\n\nWhen **true,** the recipient field values of the existing envelope are included. Only values from data entry fields, like checkboxes and radio buttons, will be copied. Fields that require an action, like signatures and initials, will not be included.',
          })
          .exactOptional(),
        createdDateTime: z
          .string()
          .meta({ description: 'The date and time that the envelope was created.' })
          .exactOptional(),
        customFields: AccountCustomFieldsSchema.exactOptional(),
        customFieldsUri: z
          .string()
          .meta({ description: 'The URI for retrieving custom fields.' })
          .exactOptional(),
        declinedDateTime: z
          .string()
          .meta({ description: 'The date and time that the recipient declined the envelope.' })
          .exactOptional(),
        deletedDateTime: z
          .string()
          .meta({ description: 'The date and time that the envelope was deleted.' })
          .exactOptional(),
        deliveredDateTime: z
          .string()
          .meta({
            description:
              'The date and time that the envelope was delivered to the recipient. This property is read-only.',
          })
          .exactOptional(),
        disableResponsiveDocument: z
          .string()
          .meta({
            description:
              'When **true,** the responsive document feature is turned off for the envelope.',
          })
          .exactOptional(),
        documentBase64: z
          .string()
          .meta({
            description:
              "The document's bytes. This field can be used to include a base64 version of the document bytes within an envelope definition instead of sending the document using a multi-part HTTP request. The maximum document size is smaller if this field is used due to the overhead of the base64 encoding.",
          })
          .exactOptional(),
        documents: z
          .array(DocumentSchema)
          .meta({
            description:
              'A complex element that contains details about the documents associated with the envelope.',
          })
          .exactOptional(),
        documentsCombinedUri: z
          .string()
          .meta({
            description:
              'The URI for retrieving all of the documents associated with the envelope as a single PDF file.',
          })
          .exactOptional(),
        documentsUri: z
          .string()
          .meta({
            description:
              'The URI for retrieving all of the documents associated with the envelope as separate files.',
          })
          .exactOptional(),
        emailBlurb: z
          .string()
          .meta({
            description:
              'This optional element holds the body of the email message that is sent to all envelope recipients. \n\nMaximum Length: 10000 characters.',
          })
          .exactOptional(),
        emailSettings: EmailSettingsSchema.exactOptional(),
        emailSubject: z
          .string()
          .meta({
            description:
              'The subject line of the email message that is sent to all recipients.\n\nFor information about adding merge field information to the email subject, see [Template Email Subject Merge Fields](/docs/esign-rest-api/reference/templates/templates/create/#template-email-subject-merge-fields).\n\n**Note:** The subject line is limited to 100 characters, including any merged fields.It is not truncated. It is an error if the text is longer than 100 characters.\n',
          })
          .exactOptional(),
        enableWetSign: z
          .string()
          .meta({
            description:
              'When **true,** the signer is allowed to print the document and sign it on paper.',
          })
          .exactOptional(),
        enforceSignerVisibility: z
          .string()
          .meta({
            description:
              'When **true,** signers can only view the documents on which they have tabs. Recipients that have an administrative role (Agent, Editor, or Intermediaries) or informational role (Certified Deliveries or Carbon Copies) can always see all of the documents in an envelope, unless they are specifically excluded by using this setting when an envelope is sent. Documents that do not have tabs are always visible to all recipients, unless they are specifically excluded by using this setting when an envelope is sent.\n\n**Note:** To use this functionality, [Document Visibility][docviz] must be enabled for the account by making the account setting `allowDocumentVisibility` **true.**\n\n[docviz]: /docs/esign-rest-api/reference/envelopes/envelopedocumentvisibility/',
          })
          .exactOptional(),
        envelopeAttachments: z
          .array(AttachmentSchema)
          .meta({
            description:
              'An array of attachment objects that provide information about the attachments that are associated with the envelope.',
          })
          .exactOptional(),
        envelopeCustomMetadata: EnvelopeCustomMetadataSchema.exactOptional(),
        envelopeDocuments: z
          .array(EnvelopeDocumentSchema)
          .meta({
            description:
              'An array containing information about the documents that are included in the envelope.',
          })
          .exactOptional(),
        envelopeId: z
          .string()
          .meta({
            description:
              'The envelope ID.\n\nWhen used as a request body in [Envelopes: create](/docs/esign-rest-api/reference/envelopes/envelopes/create/), this is the ID of the envelope to clone.',
          })
          .exactOptional(),
        envelopeIdStamping: z
          .string()
          .meta({
            description:
              'When **true,** [Envelope ID Stamping](https://support.docusign.com/en/guides/ndse-user-guide-set-advanced-document-options) is enabled.\nAfter a document or attachment is stamped with an Envelope ID,\nthe ID is seen by all recipients\nand becomes a permanent part of the document\nand cannot be removed.',
          })
          .exactOptional(),
        envelopeLocation: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        envelopeMetadata: EnvelopeMetadataSchema.exactOptional(),
        envelopeUri: z
          .string()
          .meta({ description: 'The URI for retrieving the envelope or envelopes.' })
          .exactOptional(),
        eventNotification: EventNotificationSchema.exactOptional(),
        expireAfter: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        expireDateTime: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        expireEnabled: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        externalEnvelopeId: z
          .string()
          .meta({ description: 'May contain an external identifier for the envelope.' })
          .exactOptional(),
        folders: z
          .array(FolderSchema)
          .meta({ description: 'An array of folders that the envelope belongs to.' })
          .exactOptional(),
        hasComments: z
          .string()
          .meta({
            description: 'When **true,** indicates that users have added comments to the envelope.',
          })
          .exactOptional(),
        hasFormDataChanged: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the form data associated with the envelope has changed since it was sent. When **false,** this property does not appear in the response.',
          })
          .exactOptional(),
        hasWavFile: z
          .string()
          .meta({
            description:
              'When **true,** indicates that a wave file (voice recording) is part of the envelope.',
          })
          .exactOptional(),
        holder: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        initialSentDateTime: z
          .string()
          .meta({ description: 'The date and time that the envelope was first sent.' })
          .exactOptional(),
        is21CFRPart11: z
          .string()
          .meta({
            description:
              'When **true,** indicates compliance with United States Food and Drug Administration (FDA) regulations on electronic records and electronic signatures (ERES).',
          })
          .exactOptional(),
        isDynamicEnvelope: z
          .string()
          .meta({
            description: 'When **true,** indicates that the envelope is a dynamic envelope.',
          })
          .exactOptional(),
        isSignatureProviderEnvelope: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the envelope is a signature-provided envelope.',
          })
          .exactOptional(),
        lastModifiedDateTime: z
          .string()
          .meta({ description: 'The date and time that the item was last modified.' })
          .exactOptional(),
        location: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        lockInformation: EnvelopeLocksSchema.exactOptional(),
        messageLock: z
          .string()
          .meta({
            description:
              'When **true,** prevents senders from changing the contents of `emailBlurb` and `emailSubject` properties for the envelope. \n\nAdditionally, this prevents users from making changes to the contents of `emailBlurb` and `emailSubject` properties when correcting envelopes. \n\nHowever, if the `messageLock` node is set to **true** and the `emailSubject` property is empty, senders and correctors are able to add a subject to the envelope.',
          })
          .exactOptional(),
        notification: NotificationSchema.exactOptional(),
        notificationUri: z
          .string()
          .meta({ description: 'The URI for retrieving notifications.' })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: "The user's encrypted password hash." })
          .exactOptional(),
        powerForm: PowerFormSchema.exactOptional(),
        purgeCompletedDate: z
          .string()
          .meta({ description: 'The date that a purge was completed.' })
          .exactOptional(),
        purgeRequestDate: z
          .string()
          .meta({ description: 'The date that a purge was requested.' })
          .exactOptional(),
        purgeState: z
          .string()
          .meta({
            description:
              'Initiates a purge request. Valid values are:\n\n- `documents_queued`: Places envelope documents in the purge queue.\n- `documents_and_metadata_queued`: Places envelope documents\n   and metadata in the purge queue.\n- `documents_and_metadata_and_redact_queued`: Places envelope documents\n   and metadata in the purge queue and redacts personal information.\n\n**Related topics**\n\n- [Purging documents (eSingature Concepts)](/docs/esign-rest-api/esign101/concepts/documents/purging/)\n- [Purging documents in an envelope (blog post)](https://www.docusign.com/blog/developers/purging-documents-envelope)\n',
          })
          .exactOptional(),
        recipientViewRequest: RecipientViewRequestSchema.exactOptional(),
        recipients: EnvelopeRecipientsSchema.exactOptional(),
        recipientsLock: z
          .string()
          .meta({
            description:
              'When **true,** prevents senders from changing, correcting, or deleting the recipient information for the envelope.',
          })
          .exactOptional(),
        recipientsUri: z
          .string()
          .meta({
            description:
              'Contains a URI for an endpoint that you can use to retrieve the recipients.',
          })
          .exactOptional(),
        sender: UserInfoSchema.exactOptional(),
        sentDateTime: z
          .string()
          .meta({
            description: 'The UTC DateTime when the envelope was sent. This property is read-only.',
          })
          .exactOptional(),
        signerCanSignOnMobile: z
          .string()
          .meta({
            description:
              'When **true,** recipients can sign on a mobile device.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        signingLocation: z
          .string()
          .meta({
            description:
              'Specifies the physical location where the signing takes place. It can have two enumeration values; `inPerson` and `online`. The default value is `online`.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Indicates the envelope status. Valid values when creating an envelope are: \n\n* `created`: The envelope is created as a draft. It can be modified and sent later.\n* `sent`: The envelope will be sent to the recipients after the envelope is created.\n\nYou can query these additional statuses once the recipients have interacted with the envelope.\n\n* `completed`: The recipients have finished working with the envelope: the documents are signed and all required tabs are filled in.\n* `declined`: The envelope has been declined by the recipients.\n* `delivered`: The envelope has been delivered to the recipients.\n* `signed`: The envelope has been signed by the recipients.\n* `voided`: The envelope is no longer valid and recipients cannot access or sign the envelope.\n',
          })
          .exactOptional(),
        statusChangedDateTime: z
          .string()
          .meta({ description: 'The data and time that the status changed.' })
          .exactOptional(),
        statusDateTime: z
          .string()
          .meta({
            description:
              'The DateTime that the envelope changed status (i.e. was created or sent.)',
          })
          .exactOptional(),
        templateRoles: z
          .array(TemplateRoleSchema)
          .meta({
            description:
              "This object specifies the template recipients. Each `roleName` in the template must have a recipient assigned to it. This object is comprised of the following elements:\n\n* `email`: The recipient's email address.\n* `name`: The recipient's name.\n* `roleName`: The template roleName associated with the recipient.\n* `clientUserId`: An optional property that specifies whether the recipient is embedded or remote. If the `clientUserId` is not null, then the recipient is embedded. Note that if a `clientUserId` is used and the account settings `signerMustHaveAccount` or `signerMustLoginToSign` are **true,** an error is generated on sending.\n* `defaultRecipient`: Optional, When **true,** this recipient is the default recipient and any tabs generated by the `transformPdfFields` option are mapped to this recipient.\n* `routingOrder`: This specifies the routing order of the recipient in the envelope.\n* `accessCode`: This optional element specifies the access code a recipient has to enter to validate the identity. Maximum Length: 50 characters.\n* `inPersonSignerName`: Optional. If the template role is an in-person signer, this is the full legal name of the signer. Maximum Length: 100 characters.\n* `emailNotification`: This is an optional complex element that has a role-specific `emailSubject`, `emailBody`, and `language`. It follows the same format as the `emailNotification` property for recipients.\n* `tabs`: This property enables the tab values to be specified for matching to tabs in the template.\n",
          })
          .exactOptional(),
        templatesUri: z
          .string()
          .meta({
            description: 'The URI for retrieving any templates associated with the envelope.',
          })
          .exactOptional(),
        transactionId: z
          .string()
          .meta({
            description:
              " Used to identify an envelope. The ID is a sender-generated value and is valid in the DocuSign system for 7 days. DocuSign recommends that you use a transaction ID for offline signing to ensure that an envelope is not sent multiple times. You can use the `transactionId` property to determine an envelope's status (i.e. was it created or not) in cases where the Internet connection was lost before the envelope status was returned.",
          })
          .exactOptional(),
        useDisclosure: z
          .string()
          .meta({
            description:
              "When **true,** the disclosure is shown to recipients in accordance with the account's Electronic Record and Signature Disclosure frequency setting. When **false,** the Electronic Record and Signature Disclosure is not shown to any envelope recipients. \n\nIf the `useDisclosure` property is not set, then the account's normal disclosure setting is used and the value of the `useDisclosure` property is not returned in responses when getting envelope information.",
          })
          .exactOptional(),
        voidedDateTime: z
          .string()
          .meta({ description: 'The date and time the envelope or template was voided.' })
          .exactOptional(),
        voidedReason: z
          .string()
          .meta({
            description:
              'The reason the envelope or template was voided.\n\n**Note:** The string is truncated to the first 200 characters.\n',
          })
          .exactOptional(),
        workflow: WorkflowSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        templateId: z.string(),
        encrypt: z.string().exactOptional(),
        show_changes: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        templateId: z.string(),
        is_envelope_definition: z.string().exactOptional(),
        accessControlListBase64: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        accessibility: z
          .string()
          .meta({
            description:
              'Sets the document reading zones for screen reader applications.  This element can only be used if Document Accessibility is enabled for the account.\n\n**Note:** This information is currently generated from the DocuSign web console by setting the reading zones when creating a template, exporting the reading zone string information, and adding it here.',
          })
          .exactOptional(),
        allowComments: z
          .string()
          .meta({ description: 'When **true,** comments are allowed on the envelope.' })
          .exactOptional(),
        allowMarkup: z
          .string()
          .meta({
            description:
              'When **true,** the Document Markup feature is enabled.\n\n**Note:**  To use this feature, Document Markup must be enabled at both the account and envelope levels. Only Admin users can change this setting at the account level.\n',
          })
          .exactOptional(),
        allowReassign: z
          .string()
          .meta({
            description:
              'When **true,** the recipient can redirect an envelope to a more appropriate recipient.',
          })
          .exactOptional(),
        allowRecipientRecursion: z
          .string()
          .meta({
            description:
              'When **true,** this enables the Recursive Recipients feature and allows a recipient to appear more than once in the routing order.',
          })
          .exactOptional(),
        allowViewHistory: z
          .string()
          .meta({ description: 'When **true,** users can view the history of the envelope.' })
          .exactOptional(),
        anySigner: z
          .string()
          .meta({ description: 'Deprecated. This feature has been replaced by signing groups.' })
          .exactOptional(),
        asynchronous: z
          .string()
          .meta({
            description:
              'When **true,** the envelope is queued for\nprocessing and the value of the `status` property\nis set to `Processing`. Additionally, GET status\ncalls return `Processing` until completed.\n\n\n**Note:** A `transactionId` is required for this\ncall to work correctly. When the envelope is\ncreated, the status is `Processing` and an\n`envelopeId` is not returned in the response. To\nget the `envelopeId`, use a GET envelope query by\nusing the\n[transactionId](/docs/esign-rest-api/reference/envelopes/envelopes/create/) or by checking the\nConnect notification.',
          })
          .exactOptional(),
        attachments: z
          .array(AttachmentSchema)
          .meta({
            description:
              'An array of attachment objects containing details about any envelope attachments.',
          })
          .exactOptional(),
        attachmentsUri: z
          .string()
          .meta({ description: 'The URI for retrieving the envelope attachments.' })
          .exactOptional(),
        authoritativeCopy: z
          .string()
          .meta({
            description:
              'When **true,** marks all of the documents in the envelope as authoritative copies.\n\n**Note:** You can override this value for a specific document. For example, you can set the `authoritativeCopy` property to **true** at the envelope level, but turn it off for a single document by setting the `authoritativeCopy` property for the document to **false.**',
          })
          .exactOptional(),
        authoritativeCopyDefault: z
          .string()
          .meta({
            description:
              "The default `authoritativeCopy` setting for documents in this envelope that do not have `authoritativeCopy` set.\nIf this property is not set, each document defaults to the envelope's `authoritativeCopy`.",
          })
          .exactOptional(),
        autoNavigation: z
          .string()
          .meta({ description: 'When **true,** autonavigation is set for the recipient.\n' })
          .exactOptional(),
        brandId: z
          .string()
          .meta({
            description:
              'The ID of the brand, or text and formatting, to use for the envelope. To use brands, account branding must be enabled for the account.\n\n**Note:** When creating an envelope using a branded template, include this value to ensure that the brand is applied.',
          })
          .exactOptional(),
        brandLock: z
          .string()
          .meta({
            description:
              'When **true,** the `brandId` for the envelope is locked and senders cannot change the brand used for the envelope.',
          })
          .exactOptional(),
        burnDefaultTabData: z.string().meta({ description: '' }).exactOptional(),
        certificateUri: z
          .string()
          .meta({ description: 'The URI for retrieving certificate information.' })
          .exactOptional(),
        completedDateTime: z
          .string()
          .meta({ description: 'The date and time that the envelope was completed.' })
          .exactOptional(),
        compositeTemplates: z
          .array(CompositeTemplateSchema)
          .meta({
            description:
              'A complex type that can be added to create envelopes from a combination of DocuSign templates and PDF forms. The basic envelope remains the same, while the Composite Template adds new document and template overlays into the envelope. There can be any number of Composite Template structures in the envelope.',
          })
          .exactOptional(),
        copyRecipientData: z
          .string()
          .meta({
            description:
              'This value is only applicable when copying an existing envelope. Provide the ID of the envelope to clone in `envelopeId`.\n\nWhen **true,** the recipient field values of the existing envelope are included. Only values from data entry fields, like checkboxes and radio buttons, will be copied. Fields that require an action, like signatures and initials, will not be included.',
          })
          .exactOptional(),
        createdDateTime: z
          .string()
          .meta({ description: 'The date and time that the envelope was created.' })
          .exactOptional(),
        customFields: AccountCustomFieldsSchema.exactOptional(),
        customFieldsUri: z
          .string()
          .meta({ description: 'The URI for retrieving custom fields.' })
          .exactOptional(),
        declinedDateTime: z
          .string()
          .meta({ description: 'The date and time that the recipient declined the envelope.' })
          .exactOptional(),
        deletedDateTime: z
          .string()
          .meta({ description: 'The date and time that the envelope was deleted.' })
          .exactOptional(),
        deliveredDateTime: z
          .string()
          .meta({
            description:
              'The date and time that the envelope was delivered to the recipient. This property is read-only.',
          })
          .exactOptional(),
        disableResponsiveDocument: z
          .string()
          .meta({
            description:
              'When **true,** the responsive document feature is turned off for the envelope.',
          })
          .exactOptional(),
        documentBase64: z
          .string()
          .meta({
            description:
              "The document's bytes. This field can be used to include a base64 version of the document bytes within an envelope definition instead of sending the document using a multi-part HTTP request. The maximum document size is smaller if this field is used due to the overhead of the base64 encoding.",
          })
          .exactOptional(),
        documents: z
          .array(DocumentSchema)
          .meta({
            description:
              'A complex element that contains details about the documents associated with the envelope.',
          })
          .exactOptional(),
        documentsCombinedUri: z
          .string()
          .meta({
            description:
              'The URI for retrieving all of the documents associated with the envelope as a single PDF file.',
          })
          .exactOptional(),
        documentsUri: z
          .string()
          .meta({
            description:
              'The URI for retrieving all of the documents associated with the envelope as separate files.',
          })
          .exactOptional(),
        emailBlurb: z
          .string()
          .meta({
            description:
              'This optional element holds the body of the email message that is sent to all envelope recipients. \n\nMaximum Length: 10000 characters.',
          })
          .exactOptional(),
        emailSettings: EmailSettingsSchema.exactOptional(),
        emailSubject: z
          .string()
          .meta({
            description:
              'The subject line of the email message that is sent to all recipients.\n\nFor information about adding merge field information to the email subject, see [Template Email Subject Merge Fields](/docs/esign-rest-api/reference/templates/templates/create/#template-email-subject-merge-fields).\n\n**Note:** The subject line is limited to 100 characters, including any merged fields.It is not truncated. It is an error if the text is longer than 100 characters.\n',
          })
          .exactOptional(),
        enableWetSign: z
          .string()
          .meta({
            description:
              'When **true,** the signer is allowed to print the document and sign it on paper.',
          })
          .exactOptional(),
        enforceSignerVisibility: z
          .string()
          .meta({
            description:
              'When **true,** signers can only view the documents on which they have tabs. Recipients that have an administrative role (Agent, Editor, or Intermediaries) or informational role (Certified Deliveries or Carbon Copies) can always see all of the documents in an envelope, unless they are specifically excluded by using this setting when an envelope is sent. Documents that do not have tabs are always visible to all recipients, unless they are specifically excluded by using this setting when an envelope is sent.\n\n**Note:** To use this functionality, [Document Visibility][docviz] must be enabled for the account by making the account setting `allowDocumentVisibility` **true.**\n\n[docviz]: /docs/esign-rest-api/reference/envelopes/envelopedocumentvisibility/',
          })
          .exactOptional(),
        envelopeAttachments: z
          .array(AttachmentSchema)
          .meta({
            description:
              'An array of attachment objects that provide information about the attachments that are associated with the envelope.',
          })
          .exactOptional(),
        envelopeCustomMetadata: EnvelopeCustomMetadataSchema.exactOptional(),
        envelopeDocuments: z
          .array(EnvelopeDocumentSchema)
          .meta({
            description:
              'An array containing information about the documents that are included in the envelope.',
          })
          .exactOptional(),
        envelopeId: z
          .string()
          .meta({
            description:
              'The envelope ID.\n\nWhen used as a request body in [Envelopes: create](/docs/esign-rest-api/reference/envelopes/envelopes/create/), this is the ID of the envelope to clone.',
          })
          .exactOptional(),
        envelopeIdStamping: z
          .string()
          .meta({
            description:
              'When **true,** [Envelope ID Stamping](https://support.docusign.com/en/guides/ndse-user-guide-set-advanced-document-options) is enabled.\nAfter a document or attachment is stamped with an Envelope ID,\nthe ID is seen by all recipients\nand becomes a permanent part of the document\nand cannot be removed.',
          })
          .exactOptional(),
        envelopeLocation: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        envelopeMetadata: EnvelopeMetadataSchema.exactOptional(),
        envelopeUri: z
          .string()
          .meta({ description: 'The URI for retrieving the envelope or envelopes.' })
          .exactOptional(),
        eventNotification: EventNotificationSchema.exactOptional(),
        expireAfter: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        expireDateTime: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        expireEnabled: z
          .string()
          .meta({
            description:
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
          })
          .exactOptional(),
        externalEnvelopeId: z
          .string()
          .meta({ description: 'May contain an external identifier for the envelope.' })
          .exactOptional(),
        folders: z
          .array(FolderSchema)
          .meta({ description: 'An array of folders that the envelope belongs to.' })
          .exactOptional(),
        hasComments: z
          .string()
          .meta({
            description: 'When **true,** indicates that users have added comments to the envelope.',
          })
          .exactOptional(),
        hasFormDataChanged: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the form data associated with the envelope has changed since it was sent. When **false,** this property does not appear in the response.',
          })
          .exactOptional(),
        hasWavFile: z
          .string()
          .meta({
            description:
              'When **true,** indicates that a wave file (voice recording) is part of the envelope.',
          })
          .exactOptional(),
        holder: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        initialSentDateTime: z
          .string()
          .meta({ description: 'The date and time that the envelope was first sent.' })
          .exactOptional(),
        is21CFRPart11: z
          .string()
          .meta({
            description:
              'When **true,** indicates compliance with United States Food and Drug Administration (FDA) regulations on electronic records and electronic signatures (ERES).',
          })
          .exactOptional(),
        isDynamicEnvelope: z
          .string()
          .meta({
            description: 'When **true,** indicates that the envelope is a dynamic envelope.',
          })
          .exactOptional(),
        isSignatureProviderEnvelope: z
          .string()
          .meta({
            description:
              'When **true,** indicates that the envelope is a signature-provided envelope.',
          })
          .exactOptional(),
        lastModifiedDateTime: z
          .string()
          .meta({ description: 'The date and time that the item was last modified.' })
          .exactOptional(),
        location: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        lockInformation: EnvelopeLocksSchema.exactOptional(),
        messageLock: z
          .string()
          .meta({
            description:
              'When **true,** prevents senders from changing the contents of `emailBlurb` and `emailSubject` properties for the envelope. \n\nAdditionally, this prevents users from making changes to the contents of `emailBlurb` and `emailSubject` properties when correcting envelopes. \n\nHowever, if the `messageLock` node is set to **true** and the `emailSubject` property is empty, senders and correctors are able to add a subject to the envelope.',
          })
          .exactOptional(),
        notification: NotificationSchema.exactOptional(),
        notificationUri: z
          .string()
          .meta({ description: 'The URI for retrieving notifications.' })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: "The user's encrypted password hash." })
          .exactOptional(),
        powerForm: PowerFormSchema.exactOptional(),
        purgeCompletedDate: z
          .string()
          .meta({ description: 'The date that a purge was completed.' })
          .exactOptional(),
        purgeRequestDate: z
          .string()
          .meta({ description: 'The date that a purge was requested.' })
          .exactOptional(),
        purgeState: z
          .string()
          .meta({
            description:
              'Initiates a purge request. Valid values are:\n\n- `documents_queued`: Places envelope documents in the purge queue.\n- `documents_and_metadata_queued`: Places envelope documents\n   and metadata in the purge queue.\n- `documents_and_metadata_and_redact_queued`: Places envelope documents\n   and metadata in the purge queue and redacts personal information.\n\n**Related topics**\n\n- [Purging documents (eSingature Concepts)](/docs/esign-rest-api/esign101/concepts/documents/purging/)\n- [Purging documents in an envelope (blog post)](https://www.docusign.com/blog/developers/purging-documents-envelope)\n',
          })
          .exactOptional(),
        recipientViewRequest: RecipientViewRequestSchema.exactOptional(),
        recipients: EnvelopeRecipientsSchema.exactOptional(),
        recipientsLock: z
          .string()
          .meta({
            description:
              'When **true,** prevents senders from changing, correcting, or deleting the recipient information for the envelope.',
          })
          .exactOptional(),
        recipientsUri: z
          .string()
          .meta({
            description:
              'Contains a URI for an endpoint that you can use to retrieve the recipients.',
          })
          .exactOptional(),
        sender: UserInfoSchema.exactOptional(),
        sentDateTime: z
          .string()
          .meta({
            description: 'The UTC DateTime when the envelope was sent. This property is read-only.',
          })
          .exactOptional(),
        signerCanSignOnMobile: z
          .string()
          .meta({
            description:
              'When **true,** recipients can sign on a mobile device.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        signingLocation: z
          .string()
          .meta({
            description:
              'Specifies the physical location where the signing takes place. It can have two enumeration values; `inPerson` and `online`. The default value is `online`.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Indicates the envelope status. Valid values when creating an envelope are: \n\n* `created`: The envelope is created as a draft. It can be modified and sent later.\n* `sent`: The envelope will be sent to the recipients after the envelope is created.\n\nYou can query these additional statuses once the recipients have interacted with the envelope.\n\n* `completed`: The recipients have finished working with the envelope: the documents are signed and all required tabs are filled in.\n* `declined`: The envelope has been declined by the recipients.\n* `delivered`: The envelope has been delivered to the recipients.\n* `signed`: The envelope has been signed by the recipients.\n* `voided`: The envelope is no longer valid and recipients cannot access or sign the envelope.\n',
          })
          .exactOptional(),
        statusChangedDateTime: z
          .string()
          .meta({ description: 'The data and time that the status changed.' })
          .exactOptional(),
        statusDateTime: z
          .string()
          .meta({
            description:
              'The DateTime that the envelope changed status (i.e. was created or sent.)',
          })
          .exactOptional(),
        templateRoles: z
          .array(TemplateRoleSchema)
          .meta({
            description:
              "This object specifies the template recipients. Each `roleName` in the template must have a recipient assigned to it. This object is comprised of the following elements:\n\n* `email`: The recipient's email address.\n* `name`: The recipient's name.\n* `roleName`: The template roleName associated with the recipient.\n* `clientUserId`: An optional property that specifies whether the recipient is embedded or remote. If the `clientUserId` is not null, then the recipient is embedded. Note that if a `clientUserId` is used and the account settings `signerMustHaveAccount` or `signerMustLoginToSign` are **true,** an error is generated on sending.\n* `defaultRecipient`: Optional, When **true,** this recipient is the default recipient and any tabs generated by the `transformPdfFields` option are mapped to this recipient.\n* `routingOrder`: This specifies the routing order of the recipient in the envelope.\n* `accessCode`: This optional element specifies the access code a recipient has to enter to validate the identity. Maximum Length: 50 characters.\n* `inPersonSignerName`: Optional. If the template role is an in-person signer, this is the full legal name of the signer. Maximum Length: 100 characters.\n* `emailNotification`: This is an optional complex element that has a role-specific `emailSubject`, `emailBody`, and `language`. It follows the same format as the `emailNotification` property for recipients.\n* `tabs`: This property enables the tab values to be specified for matching to tabs in the template.\n",
          })
          .exactOptional(),
        templatesUri: z
          .string()
          .meta({
            description: 'The URI for retrieving any templates associated with the envelope.',
          })
          .exactOptional(),
        transactionId: z
          .string()
          .meta({
            description:
              " Used to identify an envelope. The ID is a sender-generated value and is valid in the DocuSign system for 7 days. DocuSign recommends that you use a transaction ID for offline signing to ensure that an envelope is not sent multiple times. You can use the `transactionId` property to determine an envelope's status (i.e. was it created or not) in cases where the Internet connection was lost before the envelope status was returned.",
          })
          .exactOptional(),
        useDisclosure: z
          .string()
          .meta({
            description:
              "When **true,** the disclosure is shown to recipients in accordance with the account's Electronic Record and Signature Disclosure frequency setting. When **false,** the Electronic Record and Signature Disclosure is not shown to any envelope recipients. \n\nIf the `useDisclosure` property is not set, then the account's normal disclosure setting is used and the value of the `useDisclosure` property is not returned in responses when getting envelope information.",
          })
          .exactOptional(),
        voidedDateTime: z
          .string()
          .meta({ description: 'The date and time the envelope or template was voided.' })
          .exactOptional(),
        voidedReason: z
          .string()
          .meta({
            description:
              'The reason the envelope or template was voided.\n\n**Note:** The string is truncated to the first 200 characters.\n',
          })
          .exactOptional(),
        workflow: WorkflowSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdFields: t.procedure
    .input(z.object({ accountId: z.string(), documentId: z.string(), templateId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdFields: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        templateId: z.string(),
        documentFields: z
          .array(NameValueSchema)
          .meta({
            description:
              'The array of name/value custom data strings to be added to a document. Custom document field information is returned in the status, but otherwise is not used by DocuSign. The array contains the elements: \n\n* `name`: A string that can be a maximum of 50 characters. \n* `value`: A string that can be a maximum of 200 characters.\n\nIf you are using XML, the name/value pair is contained in a `nameValue` element. \n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdFields: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        templateId: z.string(),
        documentFields: z
          .array(NameValueSchema)
          .meta({
            description:
              'The array of name/value custom data strings to be added to a document. Custom document field information is returned in the status, but otherwise is not used by DocuSign. The array contains the elements: \n\n* `name`: A string that can be a maximum of 50 characters. \n* `value`: A string that can be a maximum of 200 characters.\n\nIf you are using XML, the name/value pair is contained in a `nameValue` element. \n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdFields: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        templateId: z.string(),
        documentFields: z
          .array(NameValueSchema)
          .meta({
            description:
              'The array of name/value custom data strings to be added to a document. Custom document field information is returned in the status, but otherwise is not used by DocuSign. The array contains the elements: \n\n* `name`: A string that can be a maximum of 50 characters. \n* `value`: A string that can be a maximum of 200 characters.\n\nIf you are using XML, the name/value pair is contained in a `nameValue` element. \n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdHtmlDefinitions: t.procedure
    .input(z.object({ accountId: z.string(), documentId: z.string(), templateId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdPages: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        templateId: z.string(),
        count: z.string().exactOptional(),
        dpi: z.string().exactOptional(),
        max_height: z.string().exactOptional(),
        max_width: z.string().exactOptional(),
        nocache: z.string().exactOptional(),
        show_changes: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdPagesPageNumber: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        pageNumber: z.string(),
        templateId: z.string(),
        password: z
          .string()
          .meta({ description: "The user's encrypted password hash." })
          .exactOptional(),
        rotate: z
          .string()
          .meta({
            description:
              'Sets the direction the page image is rotated. The possible settings are: left or right',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdPagesPageNumberPageImage: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        pageNumber: z.string(),
        templateId: z.string(),
        dpi: z.string().exactOptional(),
        max_height: z.string().exactOptional(),
        max_width: z.string().exactOptional(),
        show_changes: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdPagesPageNumberPageImage: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        pageNumber: z.string(),
        templateId: z.string(),
        password: z
          .string()
          .meta({ description: "The user's encrypted password hash." })
          .exactOptional(),
        rotate: z
          .string()
          .meta({
            description:
              'Sets the direction the page image is rotated. The possible settings are: left or right',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdPagesPageNumberTabs: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        pageNumber: z.string(),
        templateId: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdResponsiveHtmlPreview: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        templateId: z.string(),
        displayAnchorPrefix: z
          .string()
          .meta({
            description:
              'Contains text that all display anchors must start with. Using at least four characters will improve anchor processing performance.',
          })
          .exactOptional(),
        displayAnchors: z
          .array(DocumentHtmlDisplayAnchorSchema)
          .meta({
            description:
              'An object that defines how to handle a section of the HTML in signing. This property enables an incoming request to make a section of the HTML collapsible and expandable or hidden from view.\n\nA start anchor, end anchor, or both are required.\nIf the anchors are not found, the display anchor will be ignored.\n\nFor a list of the available types, see the\n[`display` property](/docs/esign-rest-api/reference/envelopes/envelopes/create/#schema__envelopedefinition_documents_htmldefinition_displayanchors_displaysettings_display)\nof the\n[`displaySettings` object.](/docs/esign-rest-api/reference/envelopes/envelopes/create/#schema__envelopedefinition_documents_htmldefinition_displayanchors_displaysettings)',
          })
          .exactOptional(),
        displayOrder: z
          .string()
          .meta({ description: 'The position on the page where the display section appears.' })
          .exactOptional(),
        displayPageNumber: z
          .string()
          .meta({ description: 'The number of the page on which the display section appears.' })
          .exactOptional(),
        documentGuid: z.string().meta({ description: 'The GUID of the document.' }).exactOptional(),
        headerLabel: z
          .string()
          .meta({
            description: 'Header text or an HTML tag to place above the responsive HTML block.',
          })
          .exactOptional(),
        maxScreenWidth: z
          .string()
          .meta({
            description:
              'If set, the responsive HTML version of the signing document will only display on screens with the specified pixel width or less. If the screen is larger than the value that you specify, the default PDF version of the content displays instead.\n\nThis setting can also be configured at the account level.\n',
          })
          .exactOptional(),
        removeEmptyTags: z
          .string()
          .meta({
            description:
              'Holds a comma-separated list of HTML tags to remove if they have no text within their node (including child nodes).',
          })
          .exactOptional(),
        showMobileOptimizedToggle: z
          .string()
          .meta({
            description:
              "When **true** (the default), the **Mobile-Friendly** toggle displays at the top of the screen on the user's mobile device. When **false,** the toggle will not be displayed.\n\nthe **Mobile-Friendly** toggle lets the user switch between the mobile-friendly and the PDF versions of a document. For example, the recipient can use this toggle to review the document using the PDF view before they finish signing.\n",
          })
          .exactOptional(),
        source: z
          .string()
          .meta({
            description:
              'Specifies the type of responsive signing that will be used with the document.\n\nIf the value of this property is valid HTML,\nand the [smart sections feature][] is enabled,\nthe HTML code is used to display the signing page:\n\n```\nsource: "<html> ... <body><p>hello world</p></body></html>"\n```\n\nIf the value of this property is the string `document`,\nthe HTML signing page is generated from the provided document.\n\n```\nsource: "document"\n```\n\n**Related topics**\n\n- [How to create a signable HTML document](/docs/esign-rest-api/how-to/creating-signable-html/)\n- [How to convert a PDF file into a signable HTML document](/docs/esign-rest-api/how-to/converting-pdf/)\n- [Responsive signing](/docs/esign-rest-api/esign101/concepts/responsive/)\n\n\n[smart sections feature]: https://support.docusign.com/s/document-item?language=en_US&bundleId=gbo1643332197980&topicId=qlx1578456478178.html&_LANG=enus',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdTabs: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        templateId: z.string(),
        page_numbers: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdTabs: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        templateId: z.string(),
        approveTabs: z
          .array(ApproveSchema)
          .meta({
            description:
              "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        checkboxTabs: z
          .array(CheckboxSchema)
          .meta({
            description:
              'A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        commentThreadTabs: z
          .array(CommentThreadSchema)
          .meta({
            description:
              "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
          })
          .exactOptional(),
        commissionCountyTabs: z
          .array(CommissionCountySchema)
          .meta({
            description:
              "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionExpirationTabs: z
          .array(CommissionExpirationSchema)
          .meta({
            description:
              "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionNumberTabs: z
          .array(CommissionNumberSchema)
          .meta({
            description:
              "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionStateTabs: z
          .array(CommissionStateSchema)
          .meta({
            description:
              "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        companyTabs: z
          .array(CompanySchema)
          .meta({
            description:
              "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
          })
          .exactOptional(),
        currencyTabs: z.array(CurrencySchema).meta({ description: '' }).exactOptional(),
        dateSignedTabs: z
          .array(DateSignedSchema)
          .meta({
            description:
              "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        dateTabs: z
          .array(DateSchema)
          .meta({
            description:
              "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        declineTabs: z
          .array(DeclineSchema)
          .meta({
            description:
              "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        drawTabs: z
          .array(DrawSchema)
          .meta({
            description:
              'A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.',
          })
          .exactOptional(),
        emailAddressTabs: z
          .array(EmailAddressSchema)
          .meta({
            description:
              "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        emailTabs: z
          .array(EmailSchema)
          .meta({
            description:
              'A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        envelopeIdTabs: z
          .array(EnvelopeIdSchema)
          .meta({
            description:
              "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
          })
          .exactOptional(),
        firstNameTabs: z
          .array(FirstNameSchema)
          .meta({
            description:
              "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
          })
          .exactOptional(),
        formulaTabs: z
          .array(FormulaTabSchema)
          .meta({
            description:
              'A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        fullNameTabs: z
          .array(FullNameSchema)
          .meta({
            description:
              "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        initialHereTabs: z
          .array(InitialHereSchema)
          .meta({
            description:
              "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        lastNameTabs: z
          .array(LastNameSchema)
          .meta({
            description:
              "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        listTabs: z
          .array(ListSchema)
          .meta({
            description:
              "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        notarizeTabs: z
          .array(NotarizeSchema)
          .meta({
            description:
              'A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        notarySealTabs: z
          .array(NotarySealSchema)
          .meta({
            description:
              'A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/',
          })
          .exactOptional(),
        noteTabs: z
          .array(NoteSchema)
          .meta({
            description:
              'A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        numberTabs: z
          .array(NumberSchema)
          .meta({
            description:
              'A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        numericalTabs: z.array(NumericalSchema).meta({ description: '' }).exactOptional(),
        phoneNumberTabs: z
          .array(PhoneNumberSchema)
          .meta({
            description:
              'A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/',
          })
          .exactOptional(),
        polyLineOverlayTabs: z
          .array(PolyLineOverlaySchema)
          .meta({
            description:
              "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
          })
          .exactOptional(),
        prefillTabs: PrefillTabsSchema.exactOptional(),
        radioGroupTabs: z
          .array(RadioGroupSchema)
          .meta({
            description:
              'A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        signHereTabs: z
          .array(SignHereSchema)
          .meta({
            description:
              "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        signerAttachmentTabs: z
          .array(SignerAttachmentSchema)
          .meta({
            description:
              "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        smartSectionTabs: z
          .array(SmartSectionSchema)
          .meta({
            description:
              'A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.',
          })
          .exactOptional(),
        ssnTabs: z
          .array(SsnSchema)
          .meta({
            description:
              'A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        tabGroups: z
          .array(TabGroupSchema)
          .meta({
            description:
              "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
          })
          .exactOptional(),
        textTabs: z
          .array(TextSchema)
          .meta({
            description:
              'A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        titleTabs: z
          .array(TitleSchema)
          .meta({
            description:
              "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        viewTabs: z
          .array(ViewSchema)
          .meta({
            description:
              'A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        zipTabs: z
          .array(ZipSchema)
          .meta({
            description:
              'A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdTabs: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        templateId: z.string(),
        approveTabs: z
          .array(ApproveSchema)
          .meta({
            description:
              "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        checkboxTabs: z
          .array(CheckboxSchema)
          .meta({
            description:
              'A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        commentThreadTabs: z
          .array(CommentThreadSchema)
          .meta({
            description:
              "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
          })
          .exactOptional(),
        commissionCountyTabs: z
          .array(CommissionCountySchema)
          .meta({
            description:
              "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionExpirationTabs: z
          .array(CommissionExpirationSchema)
          .meta({
            description:
              "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionNumberTabs: z
          .array(CommissionNumberSchema)
          .meta({
            description:
              "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionStateTabs: z
          .array(CommissionStateSchema)
          .meta({
            description:
              "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        companyTabs: z
          .array(CompanySchema)
          .meta({
            description:
              "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
          })
          .exactOptional(),
        currencyTabs: z.array(CurrencySchema).meta({ description: '' }).exactOptional(),
        dateSignedTabs: z
          .array(DateSignedSchema)
          .meta({
            description:
              "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        dateTabs: z
          .array(DateSchema)
          .meta({
            description:
              "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        declineTabs: z
          .array(DeclineSchema)
          .meta({
            description:
              "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        drawTabs: z
          .array(DrawSchema)
          .meta({
            description:
              'A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.',
          })
          .exactOptional(),
        emailAddressTabs: z
          .array(EmailAddressSchema)
          .meta({
            description:
              "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        emailTabs: z
          .array(EmailSchema)
          .meta({
            description:
              'A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        envelopeIdTabs: z
          .array(EnvelopeIdSchema)
          .meta({
            description:
              "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
          })
          .exactOptional(),
        firstNameTabs: z
          .array(FirstNameSchema)
          .meta({
            description:
              "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
          })
          .exactOptional(),
        formulaTabs: z
          .array(FormulaTabSchema)
          .meta({
            description:
              'A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        fullNameTabs: z
          .array(FullNameSchema)
          .meta({
            description:
              "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        initialHereTabs: z
          .array(InitialHereSchema)
          .meta({
            description:
              "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        lastNameTabs: z
          .array(LastNameSchema)
          .meta({
            description:
              "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        listTabs: z
          .array(ListSchema)
          .meta({
            description:
              "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        notarizeTabs: z
          .array(NotarizeSchema)
          .meta({
            description:
              'A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        notarySealTabs: z
          .array(NotarySealSchema)
          .meta({
            description:
              'A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/',
          })
          .exactOptional(),
        noteTabs: z
          .array(NoteSchema)
          .meta({
            description:
              'A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        numberTabs: z
          .array(NumberSchema)
          .meta({
            description:
              'A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        numericalTabs: z.array(NumericalSchema).meta({ description: '' }).exactOptional(),
        phoneNumberTabs: z
          .array(PhoneNumberSchema)
          .meta({
            description:
              'A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/',
          })
          .exactOptional(),
        polyLineOverlayTabs: z
          .array(PolyLineOverlaySchema)
          .meta({
            description:
              "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
          })
          .exactOptional(),
        prefillTabs: PrefillTabsSchema.exactOptional(),
        radioGroupTabs: z
          .array(RadioGroupSchema)
          .meta({
            description:
              'A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        signHereTabs: z
          .array(SignHereSchema)
          .meta({
            description:
              "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        signerAttachmentTabs: z
          .array(SignerAttachmentSchema)
          .meta({
            description:
              "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        smartSectionTabs: z
          .array(SmartSectionSchema)
          .meta({
            description:
              'A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.',
          })
          .exactOptional(),
        ssnTabs: z
          .array(SsnSchema)
          .meta({
            description:
              'A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        tabGroups: z
          .array(TabGroupSchema)
          .meta({
            description:
              "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
          })
          .exactOptional(),
        textTabs: z
          .array(TextSchema)
          .meta({
            description:
              'A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        titleTabs: z
          .array(TitleSchema)
          .meta({
            description:
              "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        viewTabs: z
          .array(ViewSchema)
          .meta({
            description:
              'A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        zipTabs: z
          .array(ZipSchema)
          .meta({
            description:
              'A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdTabs: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        templateId: z.string(),
        approveTabs: z
          .array(ApproveSchema)
          .meta({
            description:
              "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        checkboxTabs: z
          .array(CheckboxSchema)
          .meta({
            description:
              'A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        commentThreadTabs: z
          .array(CommentThreadSchema)
          .meta({
            description:
              "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
          })
          .exactOptional(),
        commissionCountyTabs: z
          .array(CommissionCountySchema)
          .meta({
            description:
              "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionExpirationTabs: z
          .array(CommissionExpirationSchema)
          .meta({
            description:
              "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionNumberTabs: z
          .array(CommissionNumberSchema)
          .meta({
            description:
              "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionStateTabs: z
          .array(CommissionStateSchema)
          .meta({
            description:
              "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        companyTabs: z
          .array(CompanySchema)
          .meta({
            description:
              "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
          })
          .exactOptional(),
        currencyTabs: z.array(CurrencySchema).meta({ description: '' }).exactOptional(),
        dateSignedTabs: z
          .array(DateSignedSchema)
          .meta({
            description:
              "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        dateTabs: z
          .array(DateSchema)
          .meta({
            description:
              "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        declineTabs: z
          .array(DeclineSchema)
          .meta({
            description:
              "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        drawTabs: z
          .array(DrawSchema)
          .meta({
            description:
              'A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.',
          })
          .exactOptional(),
        emailAddressTabs: z
          .array(EmailAddressSchema)
          .meta({
            description:
              "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        emailTabs: z
          .array(EmailSchema)
          .meta({
            description:
              'A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        envelopeIdTabs: z
          .array(EnvelopeIdSchema)
          .meta({
            description:
              "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
          })
          .exactOptional(),
        firstNameTabs: z
          .array(FirstNameSchema)
          .meta({
            description:
              "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
          })
          .exactOptional(),
        formulaTabs: z
          .array(FormulaTabSchema)
          .meta({
            description:
              'A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        fullNameTabs: z
          .array(FullNameSchema)
          .meta({
            description:
              "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        initialHereTabs: z
          .array(InitialHereSchema)
          .meta({
            description:
              "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        lastNameTabs: z
          .array(LastNameSchema)
          .meta({
            description:
              "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        listTabs: z
          .array(ListSchema)
          .meta({
            description:
              "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        notarizeTabs: z
          .array(NotarizeSchema)
          .meta({
            description:
              'A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        notarySealTabs: z
          .array(NotarySealSchema)
          .meta({
            description:
              'A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/',
          })
          .exactOptional(),
        noteTabs: z
          .array(NoteSchema)
          .meta({
            description:
              'A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        numberTabs: z
          .array(NumberSchema)
          .meta({
            description:
              'A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        numericalTabs: z.array(NumericalSchema).meta({ description: '' }).exactOptional(),
        phoneNumberTabs: z
          .array(PhoneNumberSchema)
          .meta({
            description:
              'A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/',
          })
          .exactOptional(),
        polyLineOverlayTabs: z
          .array(PolyLineOverlaySchema)
          .meta({
            description:
              "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
          })
          .exactOptional(),
        prefillTabs: PrefillTabsSchema.exactOptional(),
        radioGroupTabs: z
          .array(RadioGroupSchema)
          .meta({
            description:
              'A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        signHereTabs: z
          .array(SignHereSchema)
          .meta({
            description:
              "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        signerAttachmentTabs: z
          .array(SignerAttachmentSchema)
          .meta({
            description:
              "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        smartSectionTabs: z
          .array(SmartSectionSchema)
          .meta({
            description:
              'A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.',
          })
          .exactOptional(),
        ssnTabs: z
          .array(SsnSchema)
          .meta({
            description:
              'A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        tabGroups: z
          .array(TabGroupSchema)
          .meta({
            description:
              "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
          })
          .exactOptional(),
        textTabs: z
          .array(TextSchema)
          .meta({
            description:
              'A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        titleTabs: z
          .array(TitleSchema)
          .meta({
            description:
              "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        viewTabs: z
          .array(ViewSchema)
          .meta({
            description:
              'A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        zipTabs: z
          .array(ZipSchema)
          .meta({
            description:
              'A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdHtmlDefinitions: t.procedure
    .input(z.object({ accountId: z.string(), templateId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdLock: t.procedure
    .input(z.object({ accountId: z.string(), templateId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdLock: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        lockDurationInSeconds: z
          .string()
          .meta({
            description:
              'The number of seconds to lock the envelope for editing.  Must be greater than 0 seconds.',
          })
          .exactOptional(),
        lockType: z
          .string()
          .meta({ description: 'The type of lock.  Currently `edit` is the only supported type.' })
          .exactOptional(),
        lockedByApp: z
          .string()
          .meta({
            description:
              'A friendly name of the application used to lock the envelope.  Will be used in error messages to the user when lock conflicts occur.',
          })
          .exactOptional(),
        templatePassword: z
          .string()
          .meta({
            description:
              'The [password for the template](https://support.docusign.com/en/guides/ndse-user-guide-template-passwords). If you are using a lock for a template that has a password or an envelope that is based on a template that has a password, you must enter the `templatePassword` to save the changes.',
          })
          .exactOptional(),
        useScratchPad: z
          .string()
          .meta({ description: 'When **true,** a scratchpad is used to edit information.\n ' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTemplatesTemplateIdLock: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        lockDurationInSeconds: z
          .string()
          .meta({
            description:
              'The number of seconds to lock the envelope for editing.  Must be greater than 0 seconds.',
          })
          .exactOptional(),
        lockType: z
          .string()
          .meta({ description: 'The type of lock.  Currently `edit` is the only supported type.' })
          .exactOptional(),
        lockedByApp: z
          .string()
          .meta({
            description:
              'A friendly name of the application used to lock the envelope.  Will be used in error messages to the user when lock conflicts occur.',
          })
          .exactOptional(),
        templatePassword: z
          .string()
          .meta({
            description:
              'The [password for the template](https://support.docusign.com/en/guides/ndse-user-guide-template-passwords). If you are using a lock for a template that has a password or an envelope that is based on a template that has a password, you must enter the `templatePassword` to save the changes.',
          })
          .exactOptional(),
        useScratchPad: z
          .string()
          .meta({ description: 'When **true,** a scratchpad is used to edit information.\n ' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdLock: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        lockDurationInSeconds: z
          .string()
          .meta({
            description:
              'The number of seconds to lock the envelope for editing.  Must be greater than 0 seconds.',
          })
          .exactOptional(),
        lockType: z
          .string()
          .meta({ description: 'The type of lock.  Currently `edit` is the only supported type.' })
          .exactOptional(),
        lockedByApp: z
          .string()
          .meta({
            description:
              'A friendly name of the application used to lock the envelope.  Will be used in error messages to the user when lock conflicts occur.',
          })
          .exactOptional(),
        templatePassword: z
          .string()
          .meta({
            description:
              'The [password for the template](https://support.docusign.com/en/guides/ndse-user-guide-template-passwords). If you are using a lock for a template that has a password or an envelope that is based on a template that has a password, you must enter the `templatePassword` to save the changes.',
          })
          .exactOptional(),
        useScratchPad: z
          .string()
          .meta({ description: 'When **true,** a scratchpad is used to edit information.\n ' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdNotification: t.procedure
    .input(z.object({ accountId: z.string(), templateId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdNotification: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        expirations: ExpirationsSchema.exactOptional(),
        password: z
          .string()
          .meta({ description: "The user's encrypted password hash." })
          .exactOptional(),
        reminders: RemindersSchema.exactOptional(),
        useAccountDefaults: z
          .string()
          .meta({
            description:
              'When **true,** the account default notification settings are used for the envelope, overriding the reminders and expirations settings. When **false,** the reminders and expirations settings specified in this request are used. The default value is **false.**',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdRecipients: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        include_anchor_tab_locations: z.string().exactOptional(),
        include_extended: z.string().exactOptional(),
        include_tabs: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdRecipients: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        resend_envelope: z.string().exactOptional(),
        agents: z
          .array(AgentSchema)
          .meta({ description: 'A list of agent recipients assigned to the documents.' })
          .exactOptional(),
        carbonCopies: z
          .array(CarbonCopySchema)
          .meta({ description: 'A list of carbon copy recipients assigned to the documents.' })
          .exactOptional(),
        certifiedDeliveries: z
          .array(CertifiedDeliverySchema)
          .meta({
            description:
              'A complex type containing information on a recipient the must receive the completed documents for the envelope to be completed, but the recipient does not need to sign, initial, date, or add information to any of the documents.',
          })
          .exactOptional(),
        currentRoutingOrder: z
          .string()
          .meta({
            description:
              "The routing order of the current recipient. If this value equals a particular signer's routing order, it indicates that the envelope has been sent to that recipient, but he or she has not completed the required actions.",
          })
          .exactOptional(),
        editors: z
          .array(EditorSchema)
          .meta({ description: 'A list of users who can edit the envelope.' })
          .exactOptional(),
        errorDetails: ErrorDetailsSchema.exactOptional(),
        inPersonSigners: z
          .array(InPersonSignerSchema)
          .meta({
            description:
              'Specifies a signer that is in the same physical location as a DocuSign user who will act as a Signing Host for the transaction. The recipient added is the Signing Host and new separate Signer Name field appears after Sign in person is selected.',
          })
          .exactOptional(),
        intermediaries: z
          .array(IntermediarySchema)
          .meta({
            description:
              'Identifies a recipient that can, but is not required to, add name and email information for recipients at the same or subsequent level in the routing order (until subsequent Agents, Editors or Intermediaries recipient types are added).',
          })
          .exactOptional(),
        notaries: z
          .array(NotaryRecipientSchema)
          .meta({ description: 'A list of notary recipients on the envelope.' })
          .exactOptional(),
        participants: z.array(ParticipantSchema).meta({ description: '' }).exactOptional(),
        recipientCount: z
          .string()
          .meta({
            description:
              'The list of recipient event statuses that will trigger Connect to send updates to the url. It can be a two-part list with:\n\n* recipientEventStatusCode - The recipient status, this can be Sent, Delivered, Completed, Declined, AuthenticationFailed, and AutoResponded.\n* includeDocuments - When **true,** the envelope time zone information is included in the message.',
          })
          .exactOptional(),
        seals: z
          .array(SealSignSchema)
          .meta({
            description:
              'Specifies one or more electronic seals to apply on documents. For more information on Electronic Seals , see https://support.docusign.com/en/guides/ndse-user-guide-apply-electronic-seals',
          })
          .exactOptional(),
        signers: z
          .array(SignerSchema)
          .meta({ description: 'A list of signers on the envelope.' })
          .exactOptional(),
        witnesses: z
          .array(WitnessSchema)
          .meta({ description: 'A list of signers who act as witnesses on the envelope.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTemplatesTemplateIdRecipients: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        resend_envelope: z.string().exactOptional(),
        agents: z
          .array(AgentSchema)
          .meta({ description: 'A list of agent recipients assigned to the documents.' })
          .exactOptional(),
        carbonCopies: z
          .array(CarbonCopySchema)
          .meta({ description: 'A list of carbon copy recipients assigned to the documents.' })
          .exactOptional(),
        certifiedDeliveries: z
          .array(CertifiedDeliverySchema)
          .meta({
            description:
              'A complex type containing information on a recipient the must receive the completed documents for the envelope to be completed, but the recipient does not need to sign, initial, date, or add information to any of the documents.',
          })
          .exactOptional(),
        currentRoutingOrder: z
          .string()
          .meta({
            description:
              "The routing order of the current recipient. If this value equals a particular signer's routing order, it indicates that the envelope has been sent to that recipient, but he or she has not completed the required actions.",
          })
          .exactOptional(),
        editors: z
          .array(EditorSchema)
          .meta({ description: 'A list of users who can edit the envelope.' })
          .exactOptional(),
        errorDetails: ErrorDetailsSchema.exactOptional(),
        inPersonSigners: z
          .array(InPersonSignerSchema)
          .meta({
            description:
              'Specifies a signer that is in the same physical location as a DocuSign user who will act as a Signing Host for the transaction. The recipient added is the Signing Host and new separate Signer Name field appears after Sign in person is selected.',
          })
          .exactOptional(),
        intermediaries: z
          .array(IntermediarySchema)
          .meta({
            description:
              'Identifies a recipient that can, but is not required to, add name and email information for recipients at the same or subsequent level in the routing order (until subsequent Agents, Editors or Intermediaries recipient types are added).',
          })
          .exactOptional(),
        notaries: z
          .array(NotaryRecipientSchema)
          .meta({ description: 'A list of notary recipients on the envelope.' })
          .exactOptional(),
        participants: z.array(ParticipantSchema).meta({ description: '' }).exactOptional(),
        recipientCount: z
          .string()
          .meta({
            description:
              'The list of recipient event statuses that will trigger Connect to send updates to the url. It can be a two-part list with:\n\n* recipientEventStatusCode - The recipient status, this can be Sent, Delivered, Completed, Declined, AuthenticationFailed, and AutoResponded.\n* includeDocuments - When **true,** the envelope time zone information is included in the message.',
          })
          .exactOptional(),
        seals: z
          .array(SealSignSchema)
          .meta({
            description:
              'Specifies one or more electronic seals to apply on documents. For more information on Electronic Seals , see https://support.docusign.com/en/guides/ndse-user-guide-apply-electronic-seals',
          })
          .exactOptional(),
        signers: z
          .array(SignerSchema)
          .meta({ description: 'A list of signers on the envelope.' })
          .exactOptional(),
        witnesses: z
          .array(WitnessSchema)
          .meta({ description: 'A list of signers who act as witnesses on the envelope.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdRecipients: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        agents: z
          .array(AgentSchema)
          .meta({ description: 'A list of agent recipients assigned to the documents.' })
          .exactOptional(),
        carbonCopies: z
          .array(CarbonCopySchema)
          .meta({ description: 'A list of carbon copy recipients assigned to the documents.' })
          .exactOptional(),
        certifiedDeliveries: z
          .array(CertifiedDeliverySchema)
          .meta({
            description:
              'A complex type containing information on a recipient the must receive the completed documents for the envelope to be completed, but the recipient does not need to sign, initial, date, or add information to any of the documents.',
          })
          .exactOptional(),
        currentRoutingOrder: z
          .string()
          .meta({
            description:
              "The routing order of the current recipient. If this value equals a particular signer's routing order, it indicates that the envelope has been sent to that recipient, but he or she has not completed the required actions.",
          })
          .exactOptional(),
        editors: z
          .array(EditorSchema)
          .meta({ description: 'A list of users who can edit the envelope.' })
          .exactOptional(),
        errorDetails: ErrorDetailsSchema.exactOptional(),
        inPersonSigners: z
          .array(InPersonSignerSchema)
          .meta({
            description:
              'Specifies a signer that is in the same physical location as a DocuSign user who will act as a Signing Host for the transaction. The recipient added is the Signing Host and new separate Signer Name field appears after Sign in person is selected.',
          })
          .exactOptional(),
        intermediaries: z
          .array(IntermediarySchema)
          .meta({
            description:
              'Identifies a recipient that can, but is not required to, add name and email information for recipients at the same or subsequent level in the routing order (until subsequent Agents, Editors or Intermediaries recipient types are added).',
          })
          .exactOptional(),
        notaries: z
          .array(NotaryRecipientSchema)
          .meta({ description: 'A list of notary recipients on the envelope.' })
          .exactOptional(),
        participants: z.array(ParticipantSchema).meta({ description: '' }).exactOptional(),
        recipientCount: z
          .string()
          .meta({
            description:
              'The list of recipient event statuses that will trigger Connect to send updates to the url. It can be a two-part list with:\n\n* recipientEventStatusCode - The recipient status, this can be Sent, Delivered, Completed, Declined, AuthenticationFailed, and AutoResponded.\n* includeDocuments - When **true,** the envelope time zone information is included in the message.',
          })
          .exactOptional(),
        seals: z
          .array(SealSignSchema)
          .meta({
            description:
              'Specifies one or more electronic seals to apply on documents. For more information on Electronic Seals , see https://support.docusign.com/en/guides/ndse-user-guide-apply-electronic-seals',
          })
          .exactOptional(),
        signers: z
          .array(SignerSchema)
          .meta({ description: 'A list of signers on the envelope.' })
          .exactOptional(),
        witnesses: z
          .array(WitnessSchema)
          .meta({ description: 'A list of signers who act as witnesses on the envelope.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdRecipientsDocumentVisibility: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        documentVisibility: z
          .array(DocumentVisibilitySchema)
          .meta({
            description:
              'An array of `documentVisibility` objects that specifies which documents are visible to which recipients.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        recipientId: z.string(),
        templateId: z.string(),
        agents: z
          .array(AgentSchema)
          .meta({ description: 'A list of agent recipients assigned to the documents.' })
          .exactOptional(),
        carbonCopies: z
          .array(CarbonCopySchema)
          .meta({ description: 'A list of carbon copy recipients assigned to the documents.' })
          .exactOptional(),
        certifiedDeliveries: z
          .array(CertifiedDeliverySchema)
          .meta({
            description:
              'A complex type containing information on a recipient the must receive the completed documents for the envelope to be completed, but the recipient does not need to sign, initial, date, or add information to any of the documents.',
          })
          .exactOptional(),
        currentRoutingOrder: z
          .string()
          .meta({
            description:
              "The routing order of the current recipient. If this value equals a particular signer's routing order, it indicates that the envelope has been sent to that recipient, but he or she has not completed the required actions.",
          })
          .exactOptional(),
        editors: z
          .array(EditorSchema)
          .meta({ description: 'A list of users who can edit the envelope.' })
          .exactOptional(),
        errorDetails: ErrorDetailsSchema.exactOptional(),
        inPersonSigners: z
          .array(InPersonSignerSchema)
          .meta({
            description:
              'Specifies a signer that is in the same physical location as a DocuSign user who will act as a Signing Host for the transaction. The recipient added is the Signing Host and new separate Signer Name field appears after Sign in person is selected.',
          })
          .exactOptional(),
        intermediaries: z
          .array(IntermediarySchema)
          .meta({
            description:
              'Identifies a recipient that can, but is not required to, add name and email information for recipients at the same or subsequent level in the routing order (until subsequent Agents, Editors or Intermediaries recipient types are added).',
          })
          .exactOptional(),
        notaries: z
          .array(NotaryRecipientSchema)
          .meta({ description: 'A list of notary recipients on the envelope.' })
          .exactOptional(),
        participants: z.array(ParticipantSchema).meta({ description: '' }).exactOptional(),
        recipientCount: z
          .string()
          .meta({
            description:
              'The list of recipient event statuses that will trigger Connect to send updates to the url. It can be a two-part list with:\n\n* recipientEventStatusCode - The recipient status, this can be Sent, Delivered, Completed, Declined, AuthenticationFailed, and AutoResponded.\n* includeDocuments - When **true,** the envelope time zone information is included in the message.',
          })
          .exactOptional(),
        seals: z
          .array(SealSignSchema)
          .meta({
            description:
              'Specifies one or more electronic seals to apply on documents. For more information on Electronic Seals , see https://support.docusign.com/en/guides/ndse-user-guide-apply-electronic-seals',
          })
          .exactOptional(),
        signers: z
          .array(SignerSchema)
          .meta({ description: 'A list of signers on the envelope.' })
          .exactOptional(),
        witnesses: z
          .array(WitnessSchema)
          .meta({ description: 'A list of signers who act as witnesses on the envelope.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdBulkRecipients: t.procedure
    .input(z.object({ accountId: z.string(), recipientId: z.string(), templateId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdDocumentVisibility: t.procedure
    .input(z.object({ accountId: z.string(), recipientId: z.string(), templateId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdDocumentVisibility: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        recipientId: z.string(),
        templateId: z.string(),
        documentVisibility: z
          .array(DocumentVisibilitySchema)
          .meta({
            description:
              'An array of `documentVisibility` objects that specifies which documents are visible to which recipients.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdTabs: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        recipientId: z.string(),
        templateId: z.string(),
        include_anchor_tab_locations: z.string().exactOptional(),
        include_metadata: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdTabs: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        recipientId: z.string(),
        templateId: z.string(),
        approveTabs: z
          .array(ApproveSchema)
          .meta({
            description:
              "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        checkboxTabs: z
          .array(CheckboxSchema)
          .meta({
            description:
              'A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        commentThreadTabs: z
          .array(CommentThreadSchema)
          .meta({
            description:
              "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
          })
          .exactOptional(),
        commissionCountyTabs: z
          .array(CommissionCountySchema)
          .meta({
            description:
              "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionExpirationTabs: z
          .array(CommissionExpirationSchema)
          .meta({
            description:
              "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionNumberTabs: z
          .array(CommissionNumberSchema)
          .meta({
            description:
              "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionStateTabs: z
          .array(CommissionStateSchema)
          .meta({
            description:
              "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        companyTabs: z
          .array(CompanySchema)
          .meta({
            description:
              "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
          })
          .exactOptional(),
        currencyTabs: z.array(CurrencySchema).meta({ description: '' }).exactOptional(),
        dateSignedTabs: z
          .array(DateSignedSchema)
          .meta({
            description:
              "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        dateTabs: z
          .array(DateSchema)
          .meta({
            description:
              "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        declineTabs: z
          .array(DeclineSchema)
          .meta({
            description:
              "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        drawTabs: z
          .array(DrawSchema)
          .meta({
            description:
              'A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.',
          })
          .exactOptional(),
        emailAddressTabs: z
          .array(EmailAddressSchema)
          .meta({
            description:
              "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        emailTabs: z
          .array(EmailSchema)
          .meta({
            description:
              'A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        envelopeIdTabs: z
          .array(EnvelopeIdSchema)
          .meta({
            description:
              "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
          })
          .exactOptional(),
        firstNameTabs: z
          .array(FirstNameSchema)
          .meta({
            description:
              "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
          })
          .exactOptional(),
        formulaTabs: z
          .array(FormulaTabSchema)
          .meta({
            description:
              'A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        fullNameTabs: z
          .array(FullNameSchema)
          .meta({
            description:
              "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        initialHereTabs: z
          .array(InitialHereSchema)
          .meta({
            description:
              "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        lastNameTabs: z
          .array(LastNameSchema)
          .meta({
            description:
              "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        listTabs: z
          .array(ListSchema)
          .meta({
            description:
              "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        notarizeTabs: z
          .array(NotarizeSchema)
          .meta({
            description:
              'A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        notarySealTabs: z
          .array(NotarySealSchema)
          .meta({
            description:
              'A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/',
          })
          .exactOptional(),
        noteTabs: z
          .array(NoteSchema)
          .meta({
            description:
              'A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        numberTabs: z
          .array(NumberSchema)
          .meta({
            description:
              'A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        numericalTabs: z.array(NumericalSchema).meta({ description: '' }).exactOptional(),
        phoneNumberTabs: z
          .array(PhoneNumberSchema)
          .meta({
            description:
              'A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/',
          })
          .exactOptional(),
        polyLineOverlayTabs: z
          .array(PolyLineOverlaySchema)
          .meta({
            description:
              "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
          })
          .exactOptional(),
        prefillTabs: PrefillTabsSchema.exactOptional(),
        radioGroupTabs: z
          .array(RadioGroupSchema)
          .meta({
            description:
              'A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        signHereTabs: z
          .array(SignHereSchema)
          .meta({
            description:
              "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        signerAttachmentTabs: z
          .array(SignerAttachmentSchema)
          .meta({
            description:
              "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        smartSectionTabs: z
          .array(SmartSectionSchema)
          .meta({
            description:
              'A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.',
          })
          .exactOptional(),
        ssnTabs: z
          .array(SsnSchema)
          .meta({
            description:
              'A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        tabGroups: z
          .array(TabGroupSchema)
          .meta({
            description:
              "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
          })
          .exactOptional(),
        textTabs: z
          .array(TextSchema)
          .meta({
            description:
              'A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        titleTabs: z
          .array(TitleSchema)
          .meta({
            description:
              "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        viewTabs: z
          .array(ViewSchema)
          .meta({
            description:
              'A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        zipTabs: z
          .array(ZipSchema)
          .meta({
            description:
              'A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdTabs: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        recipientId: z.string(),
        templateId: z.string(),
        approveTabs: z
          .array(ApproveSchema)
          .meta({
            description:
              "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        checkboxTabs: z
          .array(CheckboxSchema)
          .meta({
            description:
              'A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        commentThreadTabs: z
          .array(CommentThreadSchema)
          .meta({
            description:
              "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
          })
          .exactOptional(),
        commissionCountyTabs: z
          .array(CommissionCountySchema)
          .meta({
            description:
              "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionExpirationTabs: z
          .array(CommissionExpirationSchema)
          .meta({
            description:
              "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionNumberTabs: z
          .array(CommissionNumberSchema)
          .meta({
            description:
              "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionStateTabs: z
          .array(CommissionStateSchema)
          .meta({
            description:
              "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        companyTabs: z
          .array(CompanySchema)
          .meta({
            description:
              "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
          })
          .exactOptional(),
        currencyTabs: z.array(CurrencySchema).meta({ description: '' }).exactOptional(),
        dateSignedTabs: z
          .array(DateSignedSchema)
          .meta({
            description:
              "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        dateTabs: z
          .array(DateSchema)
          .meta({
            description:
              "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        declineTabs: z
          .array(DeclineSchema)
          .meta({
            description:
              "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        drawTabs: z
          .array(DrawSchema)
          .meta({
            description:
              'A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.',
          })
          .exactOptional(),
        emailAddressTabs: z
          .array(EmailAddressSchema)
          .meta({
            description:
              "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        emailTabs: z
          .array(EmailSchema)
          .meta({
            description:
              'A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        envelopeIdTabs: z
          .array(EnvelopeIdSchema)
          .meta({
            description:
              "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
          })
          .exactOptional(),
        firstNameTabs: z
          .array(FirstNameSchema)
          .meta({
            description:
              "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
          })
          .exactOptional(),
        formulaTabs: z
          .array(FormulaTabSchema)
          .meta({
            description:
              'A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        fullNameTabs: z
          .array(FullNameSchema)
          .meta({
            description:
              "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        initialHereTabs: z
          .array(InitialHereSchema)
          .meta({
            description:
              "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        lastNameTabs: z
          .array(LastNameSchema)
          .meta({
            description:
              "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        listTabs: z
          .array(ListSchema)
          .meta({
            description:
              "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        notarizeTabs: z
          .array(NotarizeSchema)
          .meta({
            description:
              'A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        notarySealTabs: z
          .array(NotarySealSchema)
          .meta({
            description:
              'A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/',
          })
          .exactOptional(),
        noteTabs: z
          .array(NoteSchema)
          .meta({
            description:
              'A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        numberTabs: z
          .array(NumberSchema)
          .meta({
            description:
              'A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        numericalTabs: z.array(NumericalSchema).meta({ description: '' }).exactOptional(),
        phoneNumberTabs: z
          .array(PhoneNumberSchema)
          .meta({
            description:
              'A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/',
          })
          .exactOptional(),
        polyLineOverlayTabs: z
          .array(PolyLineOverlaySchema)
          .meta({
            description:
              "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
          })
          .exactOptional(),
        prefillTabs: PrefillTabsSchema.exactOptional(),
        radioGroupTabs: z
          .array(RadioGroupSchema)
          .meta({
            description:
              'A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        signHereTabs: z
          .array(SignHereSchema)
          .meta({
            description:
              "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        signerAttachmentTabs: z
          .array(SignerAttachmentSchema)
          .meta({
            description:
              "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        smartSectionTabs: z
          .array(SmartSectionSchema)
          .meta({
            description:
              'A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.',
          })
          .exactOptional(),
        ssnTabs: z
          .array(SsnSchema)
          .meta({
            description:
              'A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        tabGroups: z
          .array(TabGroupSchema)
          .meta({
            description:
              "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
          })
          .exactOptional(),
        textTabs: z
          .array(TextSchema)
          .meta({
            description:
              'A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        titleTabs: z
          .array(TitleSchema)
          .meta({
            description:
              "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        viewTabs: z
          .array(ViewSchema)
          .meta({
            description:
              'A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        zipTabs: z
          .array(ZipSchema)
          .meta({
            description:
              'A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdTabs: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        recipientId: z.string(),
        templateId: z.string(),
        approveTabs: z
          .array(ApproveSchema)
          .meta({
            description:
              "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        checkboxTabs: z
          .array(CheckboxSchema)
          .meta({
            description:
              'A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        commentThreadTabs: z
          .array(CommentThreadSchema)
          .meta({
            description:
              "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
          })
          .exactOptional(),
        commissionCountyTabs: z
          .array(CommissionCountySchema)
          .meta({
            description:
              "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionExpirationTabs: z
          .array(CommissionExpirationSchema)
          .meta({
            description:
              "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionNumberTabs: z
          .array(CommissionNumberSchema)
          .meta({
            description:
              "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        commissionStateTabs: z
          .array(CommissionStateSchema)
          .meta({
            description:
              "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
          })
          .exactOptional(),
        companyTabs: z
          .array(CompanySchema)
          .meta({
            description:
              "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
          })
          .exactOptional(),
        currencyTabs: z.array(CurrencySchema).meta({ description: '' }).exactOptional(),
        dateSignedTabs: z
          .array(DateSignedSchema)
          .meta({
            description:
              "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        dateTabs: z
          .array(DateSchema)
          .meta({
            description:
              "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        declineTabs: z
          .array(DeclineSchema)
          .meta({
            description:
              "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        drawTabs: z
          .array(DrawSchema)
          .meta({
            description:
              'A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.',
          })
          .exactOptional(),
        emailAddressTabs: z
          .array(EmailAddressSchema)
          .meta({
            description:
              "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        emailTabs: z
          .array(EmailSchema)
          .meta({
            description:
              'A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        envelopeIdTabs: z
          .array(EnvelopeIdSchema)
          .meta({
            description:
              "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
          })
          .exactOptional(),
        firstNameTabs: z
          .array(FirstNameSchema)
          .meta({
            description:
              "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
          })
          .exactOptional(),
        formulaTabs: z
          .array(FormulaTabSchema)
          .meta({
            description:
              'A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        fullNameTabs: z
          .array(FullNameSchema)
          .meta({
            description:
              "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        initialHereTabs: z
          .array(InitialHereSchema)
          .meta({
            description:
              "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        lastNameTabs: z
          .array(LastNameSchema)
          .meta({
            description:
              "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        listTabs: z
          .array(ListSchema)
          .meta({
            description:
              "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        notarizeTabs: z
          .array(NotarizeSchema)
          .meta({
            description:
              'A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        notarySealTabs: z
          .array(NotarySealSchema)
          .meta({
            description:
              'A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/',
          })
          .exactOptional(),
        noteTabs: z
          .array(NoteSchema)
          .meta({
            description:
              'A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        numberTabs: z
          .array(NumberSchema)
          .meta({
            description:
              'A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        numericalTabs: z.array(NumericalSchema).meta({ description: '' }).exactOptional(),
        phoneNumberTabs: z
          .array(PhoneNumberSchema)
          .meta({
            description:
              'A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/',
          })
          .exactOptional(),
        polyLineOverlayTabs: z
          .array(PolyLineOverlaySchema)
          .meta({
            description:
              "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
          })
          .exactOptional(),
        prefillTabs: PrefillTabsSchema.exactOptional(),
        radioGroupTabs: z
          .array(RadioGroupSchema)
          .meta({
            description:
              'A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        signHereTabs: z
          .array(SignHereSchema)
          .meta({
            description:
              "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        signerAttachmentTabs: z
          .array(SignerAttachmentSchema)
          .meta({
            description:
              "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        smartSectionTabs: z
          .array(SmartSectionSchema)
          .meta({
            description:
              'A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.',
          })
          .exactOptional(),
        ssnTabs: z
          .array(SsnSchema)
          .meta({
            description:
              'A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        tabGroups: z
          .array(TabGroupSchema)
          .meta({
            description:
              "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
          })
          .exactOptional(),
        textTabs: z
          .array(TextSchema)
          .meta({
            description:
              'A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        titleTabs: z
          .array(TitleSchema)
          .meta({
            description:
              "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
          })
          .exactOptional(),
        viewTabs: z
          .array(ViewSchema)
          .meta({
            description:
              'A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
        zipTabs: z
          .array(ZipSchema)
          .meta({
            description:
              'A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTemplatesTemplateIdResponsiveHtmlPreview: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        displayAnchorPrefix: z
          .string()
          .meta({
            description:
              'Contains text that all display anchors must start with. Using at least four characters will improve anchor processing performance.',
          })
          .exactOptional(),
        displayAnchors: z
          .array(DocumentHtmlDisplayAnchorSchema)
          .meta({
            description:
              'An object that defines how to handle a section of the HTML in signing. This property enables an incoming request to make a section of the HTML collapsible and expandable or hidden from view.\n\nA start anchor, end anchor, or both are required.\nIf the anchors are not found, the display anchor will be ignored.\n\nFor a list of the available types, see the\n[`display` property](/docs/esign-rest-api/reference/envelopes/envelopes/create/#schema__envelopedefinition_documents_htmldefinition_displayanchors_displaysettings_display)\nof the\n[`displaySettings` object.](/docs/esign-rest-api/reference/envelopes/envelopes/create/#schema__envelopedefinition_documents_htmldefinition_displayanchors_displaysettings)',
          })
          .exactOptional(),
        displayOrder: z
          .string()
          .meta({ description: 'The position on the page where the display section appears.' })
          .exactOptional(),
        displayPageNumber: z
          .string()
          .meta({ description: 'The number of the page on which the display section appears.' })
          .exactOptional(),
        documentGuid: z.string().meta({ description: 'The GUID of the document.' }).exactOptional(),
        documentId: z
          .string()
          .meta({
            description:
              "Specifies the document ID number that the tab is placed on. This must refer to an existing Document's ID attribute.",
          })
          .exactOptional(),
        headerLabel: z
          .string()
          .meta({
            description: 'Header text or an HTML tag to place above the responsive HTML block.',
          })
          .exactOptional(),
        maxScreenWidth: z
          .string()
          .meta({
            description:
              'If set, the responsive HTML version of the signing document will only display on screens with the specified pixel width or less. If the screen is larger than the value that you specify, the default PDF version of the content displays instead.\n\nThis setting can also be configured at the account level.\n',
          })
          .exactOptional(),
        removeEmptyTags: z
          .string()
          .meta({
            description:
              'Holds a comma-separated list of HTML tags to remove if they have no text within their node (including child nodes).',
          })
          .exactOptional(),
        showMobileOptimizedToggle: z
          .string()
          .meta({
            description:
              "When **true** (the default), the **Mobile-Friendly** toggle displays at the top of the screen on the user's mobile device. When **false,** the toggle will not be displayed.\n\nthe **Mobile-Friendly** toggle lets the user switch between the mobile-friendly and the PDF versions of a document. For example, the recipient can use this toggle to review the document using the PDF view before they finish signing.\n",
          })
          .exactOptional(),
        source: z
          .string()
          .meta({
            description:
              'Specifies the type of responsive signing that will be used with the document.\n\nIf the value of this property is valid HTML,\nand the [smart sections feature][] is enabled,\nthe HTML code is used to display the signing page:\n\n```\nsource: "<html> ... <body><p>hello world</p></body></html>"\n```\n\nIf the value of this property is the string `document`,\nthe HTML signing page is generated from the provided document.\n\n```\nsource: "document"\n```\n\n**Related topics**\n\n- [How to create a signable HTML document](/docs/esign-rest-api/how-to/creating-signable-html/)\n- [How to convert a PDF file into a signable HTML document](/docs/esign-rest-api/how-to/converting-pdf/)\n- [Responsive signing](/docs/esign-rest-api/esign101/concepts/responsive/)\n\n\n[smart sections feature]: https://support.docusign.com/s/document-item?language=en_US&bundleId=gbo1643332197980&topicId=qlx1578456478178.html&_LANG=enus',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTemplatesTemplateIdViewsEdit: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        returnUrl: z
          .string()
          .meta({
            description:
              'The URL to which the user should be redirected after the editing session is complete. It must be an absolute URL (e.g. `https://www.example.com` not `www.example.com`).\n\nThe maximum length is 470 characters. If the value exceeds this limit, the user is redirected to a truncated URL.\n\n**Note:** If this property is not provided, the user will have full access to the sending account.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTemplatesTemplateIdViewsRecipientPreview: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        assertionId: z
          .string()
          .meta({
            description:
              'A unique identifier of the authentication event executed by the client application.',
          })
          .exactOptional(),
        authenticationInstant: z
          .string()
          .meta({
            description:
              'A sender-generated value that indicates the date and time that the signer was authenticated.',
          })
          .exactOptional(),
        authenticationMethod: z
          .string()
          .meta({
            description:
              'Required. Choose a value that most closely matches the technique your application used to authenticate the recipient / signer. \n\nChoose a value from this list: \n* Biometric \n* Email\n* HTTPBasicAuth\n* Kerberos\n* KnowledgeBasedAuth\n* None\n* PaperDocuments\n* Password\n* RSASecureID\n* SingleSignOn_CASiteminder\n* SingleSignOn_InfoCard\n* SingleSignOn_MicrosoftActiveDirectory\n* SingleSignOn_Other\n* SingleSignOn_Passport\n* SingleSignOn_SAML\n* Smartcard\n* SSLMutualAuth\n* X509Certificate\n\nThis information is included in the Certificate of Completion.',
          })
          .exactOptional(),
        clientURLs: RecipientTokenClientURLsSchema.exactOptional(),
        pingFrequency: z
          .string()
          .meta({
            description:
              'Only used if `pingUrl` is specified. This is the interval, in seconds, between pings on the `pingUrl`.  The default is `300` seconds. Valid values are 60-1200 seconds.',
          })
          .exactOptional(),
        pingUrl: z
          .string()
          .meta({
            description:
              'The client URL that the DocuSign Signing experience should ping to indicate to the client that Signing is active. An HTTP GET call is executed against the client. The response from the client is ignored. The intent is for the client to reset its session timer when the request is received.',
          })
          .exactOptional(),
        recipientId: z
          .string()
          .meta({
            description:
              'Unique for the recipient. It is used by the tab element to indicate which recipient is to sign the Document.',
          })
          .exactOptional(),
        returnUrl: z
          .string()
          .meta({ description: 'This property is not supported.' })
          .exactOptional(),
        securityDomain: z
          .string()
          .meta({ description: 'The domain in which the user authenticated.' })
          .exactOptional(),
        xFrameOptions: z
          .string()
          .meta({
            description:
              'Specifies whether a browser should be allowed to render a page in a frame or IFrame. Setting this property ensures that your content is not embedded into unauthorized pages or frames.\n\nValid values are:\n\n- `deny`: The page cannot be displayed in a frame.\n- `same_origin`: The page can only be displayed in a frame on the same origin as the page itself.\n- `allow_from`: The page can only be displayed in a frame on the origin specified by the `xFrameOptionsAllowFromUrl` property.',
          })
          .exactOptional(),
        xFrameOptionsAllowFromUrl: z
          .string()
          .meta({
            description:
              'When the value of `xFrameOptions` is `allow_from`, this property specifies the origin on which the page is allowed to display in a frame. If the value of `xFrameOptions` is `allow_from`, you must include a value for this property.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdWorkflow: t.procedure
    .input(z.object({ accountId: z.string(), templateId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdWorkflow: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        currentWorkflowStepId: z
          .string()
          .meta({
            description:
              'The `workflowStepId` of the current step.\nThis is not an index into the `workflowSteps` array in this object.\nSee the `workflowStep` object.',
          })
          .exactOptional(),
        resumeDate: z
          .string()
          .meta({
            description:
              'The ISO 8601 timestamp of when the envelope is scheduled to be sent, if applicable. Its value is the maximum of the `resumeDate` property on `scheduledSending` and the `resumeDate` property on the current `workflowStep`.\n\nThis property is read-only.',
          })
          .exactOptional(),
        scheduledSending: ScheduledSendingSchema.exactOptional(),
        workflowStatus: z
          .string()
          .meta({
            description:
              'The status of the workflow:\n\n- `paused` if the workflow is paused\n- `in_progress` if the workflow is in progress',
          })
          .exactOptional(),
        workflowSteps: z
          .array(WorkflowStepSchema)
          .meta({ description: 'An array of workflow steps.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdWorkflow: t.procedure
    .input(z.object({ accountId: z.string(), templateId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdWorkflowScheduledSending: t.procedure
    .input(z.object({ accountId: z.string(), templateId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdWorkflowScheduledSending: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        bulkListId: z
          .string()
          .meta({
            description:
              'The ID of the bulk list. Set this optional value to use scheduled sending with a bulk send operation.',
          })
          .exactOptional(),
        resumeDate: z
          .string()
          .meta({
            description:
              'The timestamp of when the envelope is scheduled to be sent in ISO 8601 format.\n\nThis property is read-only.\n',
          })
          .exactOptional(),
        rules: z
          .array(EnvelopeDelayRuleSchema)
          .meta({
            description:
              'User-specified rules indicating how and when the envelope should be scheduled for sending. Only one rule may be specified.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Status of the scheduled sending job. Valid values:\n\n* `pending`: The envelope has not yet been sent and the scheduled sending delay has not been initiated.\n* `started`: The sender has initiated the sending process. The delay has not elapsed, so the envelope has not yet been sent to the first recipient.\n* `completed`: The delay has elapsed and the envelope has been sent to the first recipient.\n\nThis property is read-only.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdWorkflowScheduledSending: t.procedure
    .input(z.object({ accountId: z.string(), templateId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTemplatesTemplateIdWorkflowSteps: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        action: z
          .string()
          .meta({
            description:
              'Indicates the action to perform. Valid values:\n\n- `pause_before`: The workflow should pause before the trigger described by `triggerOnItem` is reached.\n',
          })
          .exactOptional(),
        completedDate: z
          .string()
          .meta({
            description:
              'The timestamp of when the workflow step transitioned to `completed` status.\n\nThis property is read-only.',
          })
          .exactOptional(),
        delayedRouting: DelayedRoutingSchema.exactOptional(),
        itemId: z
          .string()
          .meta({ description: 'The unique ID of the item being triggered.' })
          .exactOptional(),
        recipientRouting: RecipientRoutingSchema.exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'The status of the step. Valid values:\n\n- `inactive`\n- `in_progress`\n- `paused`\n- `pending`\n- `completed`\n\nThis property is read-only.',
          })
          .exactOptional(),
        triggerOnItem: z
          .string()
          .meta({
            description:
              'The type of item that triggers this workflow step. Valid values:\n\n* `routing_order`',
          })
          .exactOptional(),
        triggeredDate: z
          .string()
          .meta({
            description:
              'The timestamp of when the workflow step transitioned to `in_progress` status.\n\nThis property is read-only.',
          })
          .exactOptional(),
        workflowStepId: z
          .string()
          .meta({
            description:
              'A unique identifier for this workflow step.\n\nThis property is read-only.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsWorkflowStepId: t.procedure
    .input(z.object({ accountId: z.string(), templateId: z.string(), workflowStepId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsWorkflowStepId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        workflowStepId: z.string(),
        action: z
          .string()
          .meta({
            description:
              'Indicates the action to perform. Valid values:\n\n- `pause_before`: The workflow should pause before the trigger described by `triggerOnItem` is reached.\n',
          })
          .exactOptional(),
        completedDate: z
          .string()
          .meta({
            description:
              'The timestamp of when the workflow step transitioned to `completed` status.\n\nThis property is read-only.',
          })
          .exactOptional(),
        delayedRouting: DelayedRoutingSchema.exactOptional(),
        itemId: z
          .string()
          .meta({ description: 'The unique ID of the item being triggered.' })
          .exactOptional(),
        recipientRouting: RecipientRoutingSchema.exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'The status of the step. Valid values:\n\n- `inactive`\n- `in_progress`\n- `paused`\n- `pending`\n- `completed`\n\nThis property is read-only.',
          })
          .exactOptional(),
        triggerOnItem: z
          .string()
          .meta({
            description:
              'The type of item that triggers this workflow step. Valid values:\n\n* `routing_order`',
          })
          .exactOptional(),
        triggeredDate: z
          .string()
          .meta({
            description:
              'The timestamp of when the workflow step transitioned to `in_progress` status.\n\nThis property is read-only.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsWorkflowStepId: t.procedure
    .input(z.object({ accountId: z.string(), templateId: z.string(), workflowStepId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsWorkflowStepIdDelayedRouting: t.procedure
    .input(z.object({ accountId: z.string(), templateId: z.string(), workflowStepId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsWorkflowStepIdDelayedRouting: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        workflowStepId: z.string(),
        resumeDate: z
          .string()
          .meta({
            description:
              'The ISO 8601 timestamp of when the envelope is scheduled to be sent to the recipients associated with the workflow step. This property is `null` if the workflow step has not been initiated.\n\nThis property is read-only.\n',
          })
          .exactOptional(),
        rules: z
          .array(EnvelopeDelayRuleSchema)
          .meta({
            description:
              'User-specified rules indicating how and when the envelope should sent for the workflow step and its associated recipients. Only one rule may be specified.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              "Status of the delayed routing step. Valid values:\n\n* `pending`: The workflow step has not been reached and the delay has not been initiated.\n* `started`: The workflow step has begun and the delay is in progress. The envelope has not yet been sent to the workflow step's recipients.\n* `completed`: The delay has elapsed and the envelope has been sent to the workflow step's recipients.\n\nThis property is read-only.",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsWorkflowStepIdDelayedRouting:
    t.procedure
      .input(
        z.object({ accountId: z.string(), templateId: z.string(), workflowStepId: z.string() }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putV21AccountsAccountIdTemplatesTemplateIdTemplatePart: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        templatePart: z.string(),
        endPosition: z
          .string()
          .meta({ description: 'The last index position in the result set. ' })
          .exactOptional(),
        groups: z
          .array(GroupSchema)
          .meta({
            description: 'A collection group objects containing information about the groups.',
          })
          .exactOptional(),
        nextUri: z
          .string()
          .meta({
            description:
              'The URI for the next chunk of records based on the search request. It is `null` if this is the last set of results for the search. ',
          })
          .exactOptional(),
        previousUri: z
          .string()
          .meta({
            description:
              'The URI for the prior chunk of records based on the search request. It is `null` if this is the first set of results for the search. ',
          })
          .exactOptional(),
        resultSetSize: z
          .string()
          .meta({
            description:
              'The number of results in this response. Because you can filter which entries are included in the response, this value is always less than or equal to the `totalSetSize`.',
          })
          .exactOptional(),
        startPosition: z
          .string()
          .meta({ description: 'The starting index position of the current result set.' })
          .exactOptional(),
        totalSetSize: z
          .string()
          .meta({
            description:
              'The total number of items in the result set. This value is always greater than or equal to the value of `resultSetSize`.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdTemplatePart: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        templateId: z.string(),
        templatePart: z.string(),
        endPosition: z
          .string()
          .meta({ description: 'The last index position in the result set. ' })
          .exactOptional(),
        groups: z
          .array(GroupSchema)
          .meta({
            description: 'A collection group objects containing information about the groups.',
          })
          .exactOptional(),
        nextUri: z
          .string()
          .meta({
            description:
              'The URI for the next chunk of records based on the search request. It is `null` if this is the last set of results for the search. ',
          })
          .exactOptional(),
        previousUri: z
          .string()
          .meta({
            description:
              'The URI for the prior chunk of records based on the search request. It is `null` if this is the first set of results for the search. ',
          })
          .exactOptional(),
        resultSetSize: z
          .string()
          .meta({
            description:
              'The number of results in this response. Because you can filter which entries are included in the response, this value is always less than or equal to the `totalSetSize`.',
          })
          .exactOptional(),
        startPosition: z
          .string()
          .meta({ description: 'The starting index position of the current result set.' })
          .exactOptional(),
        totalSetSize: z
          .string()
          .meta({
            description:
              'The total number of items in the result set. This value is always greater than or equal to the value of `resultSetSize`.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUnsupportedFileTypes: t.procedure
    .input(z.object({ accountId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsers: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        additional_info: z.string().exactOptional(),
        alternate_admins_only: z.string().exactOptional(),
        count: z.string().exactOptional(),
        domain_users_only: z.string().exactOptional(),
        email: z.string().exactOptional(),
        email_substring: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        include_usersettings_for_csv: z.string().exactOptional(),
        login_status: z.string().exactOptional(),
        not_group_id: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        status: z.string().exactOptional(),
        user_name_substring: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdUsers: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        allow_all_languages: z.string().exactOptional(),
        endPosition: z
          .string()
          .meta({ description: 'The last index position in the result set. ' })
          .exactOptional(),
        nextUri: z
          .string()
          .meta({
            description:
              'The URI for the next chunk of records based on the search request. It is `null` if this is the last set of results for the search. ',
          })
          .exactOptional(),
        previousUri: z
          .string()
          .meta({
            description:
              'The URI for the prior chunk of records based on the search request. It is `null` if this is the first set of results for the search. ',
          })
          .exactOptional(),
        resultSetSize: z
          .string()
          .meta({
            description:
              'The number of results in this response. Because you can filter which entries are included in the response, this value is always less than or equal to the `totalSetSize`.',
          })
          .exactOptional(),
        startPosition: z
          .string()
          .meta({ description: 'The starting index position of the current result set.' })
          .exactOptional(),
        totalSetSize: z
          .string()
          .meta({
            description:
              'The total number of items in the result set. This value is always greater than or equal to the value of `resultSetSize`.',
          })
          .exactOptional(),
        users: z
          .array(UserInformationSchema)
          .meta({ description: 'User management information.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdUsers: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        newUsers: z
          .array(UserInformationSchema)
          .meta({ description: 'A list of one or more new users.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdUsers: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        delete: z.string().exactOptional(),
        users: z
          .array(UserInfoSchema)
          .meta({
            description:
              'An array of `userInfo` objects containing information about the users in the group.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsersUserId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        userId: z.string(),
        additional_info: z.string().exactOptional(),
        email: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdUsersUserId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        userId: z.string(),
        allow_all_languages: z.string().exactOptional(),
        activationAccessCode: z
          .string()
          .meta({ description: 'Access code provided to the user to activate the account.' })
          .exactOptional(),
        company: z
          .string()
          .meta({ description: "The name of the user's company." })
          .exactOptional(),
        connectConfigurations: z
          .array(ConnectUserObjectSchema)
          .meta({ description: "Object representing the user's custom Connect configuration." })
          .exactOptional(),
        countryCode: z
          .string()
          .meta({ description: "The three-letter code for the user's country." })
          .exactOptional(),
        createdDateTime: z
          .string()
          .meta({ description: 'The UTC DateTime when the item was created.' })
          .exactOptional(),
        customSettings: z
          .array(NameValueSchema)
          .meta({ description: 'The name/value pair information for the user custom setting.' })
          .exactOptional(),
        defaultAccountId: z
          .string()
          .meta({ description: 'The default account ID associated with the user.' })
          .exactOptional(),
        email: z.string().meta({ description: "The user's email address." }).exactOptional(),
        enableConnectForUser: z
          .string()
          .meta({
            description:
              'Boolean value that specifies whether the user is enabled for updates from DocuSign Connect.',
          })
          .exactOptional(),
        errorDetails: ErrorDetailsSchema.exactOptional(),
        firstName: z
          .string()
          .meta({ description: "The user's first name. \nMaximum Length: 50 characters." })
          .exactOptional(),
        forgottenPasswordInfo: ForgottenPasswordInformationSchema.exactOptional(),
        groupList: z
          .array(GroupSchema)
          .meta({
            description:
              "A list of the group information for groups to add the user to.\nUse [UserGroups: listGroups](/docs/esign-rest-api/reference/usergroups/groups/list/) to get information about groups.\n\nWhen setting a user's group, only the `groupId` is required.\n",
          })
          .exactOptional(),
        hasRemoteNotary: z.boolean().meta({ description: '' }).exactOptional(),
        homeAddress: AddressInformationSchema.exactOptional(),
        initialsImageUri: z
          .string()
          .meta({ description: "The URI for retrieving the image of the user's initials." })
          .exactOptional(),
        isAdmin: z
          .string()
          .meta({
            description: 'Determines if the feature set is actively set as part of the plan.',
          })
          .exactOptional(),
        isAlternateAdmin: z.string().meta({ description: '' }).exactOptional(),
        isNAREnabled: z
          .string()
          .meta({
            description:
              'When **true,** National Association of Realtors (NAR) signature logos are enabled for the user.',
          })
          .exactOptional(),
        jobTitle: z.string().meta({ description: "The user's job title." }).exactOptional(),
        lastLogin: z
          .string()
          .meta({ description: 'The date and time when the user last logged in to the system.' })
          .exactOptional(),
        lastName: z
          .string()
          .meta({ description: "The user's last name. \nMaximum Length: 50 characters." })
          .exactOptional(),
        loginStatus: z
          .string()
          .meta({
            description:
              'Boolean value that indicates whether the user is currently logged in or not.',
          })
          .exactOptional(),
        middleName: z
          .string()
          .meta({ description: "The user's middle name. \nLimit: 50 characters." })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: "The user's encrypted password hash." })
          .exactOptional(),
        passwordExpiration: z
          .string()
          .meta({
            description:
              "If password expiration is enabled, the date-time when the user's password expires.",
          })
          .exactOptional(),
        permissionProfileId: z
          .string()
          .meta({
            description:
              'The ID of the permission profile.\n\nUse [AccountPermissionProfiles: list](/docs/esign-rest-api/reference/accounts/accountpermissionprofiles/list/)\nto get a list of permission profiles and their IDs.\n\nYou can also download a CSV file of all permission profiles\nand their IDs from the **Settings > Permission Profiles** page\nof your eSignature account page.\n',
          })
          .exactOptional(),
        permissionProfileName: z
          .string()
          .meta({
            description:
              'The name of the account permission profile. \n\nExample: `Account Administrator`',
          })
          .exactOptional(),
        profileImageUri: z
          .string()
          .meta({ description: "The URL for retrieving the user's profile image." })
          .exactOptional(),
        sendActivationEmail: z
          .string()
          .meta({
            description:
              'This field is no longer supported for most accounts. To create an eSignature user without sending an activation email, use the Admin API by following [these steps](/docs/admin-api/how-to/create-active-user/).',
          })
          .exactOptional(),
        sendActivationOnInvalidLogin: z
          .string()
          .meta({
            description:
              "When **true,** specifies that an additional activation email be sent if user's log on fails before the account is activated.",
          })
          .exactOptional(),
        signatureImageUri: z
          .string()
          .meta({
            description: "An endpoint URI that you can use to retrieve the user's signature image.",
          })
          .exactOptional(),
        subscribe: z.string().meta({ description: '' }).exactOptional(),
        suffixName: z
          .string()
          .meta({
            description:
              "The suffix for the user's name, such as Jr, IV, PhD, etc.\n\nLimit: 50 characters. ",
          })
          .exactOptional(),
        title: z.string().meta({ description: 'The title of the user.' }).exactOptional(),
        uri: z.string().meta({ description: 'A URI containing the user ID.' }).exactOptional(),
        userAddedToAccountDateTime: z
          .string()
          .meta({ description: 'The date and time that the user was added to the account.' })
          .exactOptional(),
        userName: z.string().meta({ description: 'The name of the user.' }).exactOptional(),
        userProfileLastModifiedDate: z
          .string()
          .meta({ description: "The date and time that the user's profile was last modified." })
          .exactOptional(),
        userSettings: UserSettingsInformationSchema.exactOptional(),
        userStatus: z
          .string()
          .meta({
            description:
              "Status of the user's account. One of:\n\n- `ActivationRequired`\n- `ActivationSent`\n- `Active`\n- `Closed`\n- `Disabled`\n",
          })
          .exactOptional(),
        userType: z
          .string()
          .meta({ description: 'The type of user, for example `CompanyUser`.' })
          .exactOptional(),
        workAddress: AddressInformationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsersUserIdCloudStorage: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        userId: z.string(),
        redirectUrl: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdUsersUserIdCloudStorage: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        userId: z.string(),
        storageProviders: z
          .array(CloudStorageProviderSchema)
          .meta({
            description: 'An Array containing the storage providers associated with the user.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdUsersUserIdCloudStorage: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        userId: z.string(),
        storageProviders: z
          .array(CloudStorageProviderSchema)
          .meta({
            description: 'An Array containing the storage providers associated with the user.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsersUserIdCloudStorageServiceId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        serviceId: z.string(),
        userId: z.string(),
        redirectUrl: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdUsersUserIdCloudStorageServiceId: t.procedure
    .input(z.object({ accountId: z.string(), serviceId: z.string(), userId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsersUserIdCloudStorageServiceIdFolders: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        serviceId: z.string(),
        userId: z.string(),
        cloud_storage_folder_path: z.string().exactOptional(),
        count: z.string().exactOptional(),
        order: z.string().exactOptional(),
        order_by: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsersUserIdCloudStorageServiceIdFoldersFolderId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        folderId: z.string(),
        serviceId: z.string(),
        userId: z.string(),
        cloud_storage_folder_path: z.string().exactOptional(),
        cloud_storage_folderid_plain: z.string().exactOptional(),
        count: z.string().exactOptional(),
        order: z.string().exactOptional(),
        order_by: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsersUserIdCustomSettings: t.procedure
    .input(z.object({ accountId: z.string(), userId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdUsersUserIdCustomSettings: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        userId: z.string(),
        customSettings: z
          .array(NameValueSchema)
          .meta({ description: 'The name/value pair information for the user custom setting.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdUsersUserIdCustomSettings: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        userId: z.string(),
        customSettings: z
          .array(NameValueSchema)
          .meta({ description: 'The name/value pair information for the user custom setting.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsersUserIdProfile: t.procedure
    .input(z.object({ accountId: z.string(), userId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdUsersUserIdProfile: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        userId: z.string(),
        address: AddressInformationSchema.exactOptional(),
        authenticationMethods: z
          .array(AuthenticationMethodSchema)
          .meta({
            description:
              'Indicates the authentication methods that the user uses. These properties cannot be modified by the PUT operation. ',
          })
          .exactOptional(),
        companyName: z
          .string()
          .meta({ description: "The name of the user's company." })
          .exactOptional(),
        displayOrganizationInfo: z
          .string()
          .meta({
            description:
              " When **true,** the user's company and title information display on the ID card. ",
          })
          .exactOptional(),
        displayPersonalInfo: z
          .string()
          .meta({
            description:
              "When **true,** the user's address and phone number display on the ID card.",
          })
          .exactOptional(),
        displayProfile: z
          .string()
          .meta({
            description:
              "When **true,** the user's ID card can be viewed from signed documents and envelope history.",
          })
          .exactOptional(),
        displayUsageHistory: z
          .string()
          .meta({
            description: "When **true,** the user's usage information displays on the ID card.",
          })
          .exactOptional(),
        profileImageUri: z
          .string()
          .meta({ description: "The URL for retrieving the user's profile image." })
          .exactOptional(),
        title: z.string().meta({ description: 'The title of the user.' }).exactOptional(),
        usageHistory: UsageHistorySchema.exactOptional(),
        userDetails: UserInformationSchema.exactOptional(),
        userProfileLastModifiedDate: z
          .string()
          .meta({ description: "The date and time that the user's profile was last modified." })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsersUserIdProfileImage: t.procedure
    .input(
      z.object({ accountId: z.string(), userId: z.string(), encoding: z.string().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdUsersUserIdProfileImage: t.procedure
    .input(z.object({ accountId: z.string(), userId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdUsersUserIdProfileImage: t.procedure
    .input(z.object({ accountId: z.string(), userId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsersUserIdSettings: t.procedure
    .input(z.object({ accountId: z.string(), userId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdUsersUserIdSettings: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        userId: z.string(),
        allow_all_languages: z.string().exactOptional(),
        accountManagementGranular: UserAccountManagementGranularInformationSchema.exactOptional(),
        adminOnly: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        adminOnlyMetadata: SettingsMetadataSchema.exactOptional(),
        allowAutoTagging: z
          .string()
          .meta({
            description:
              'When **true,** the API returns suggested tabs for documents for this user.',
          })
          .exactOptional(),
        allowEnvelopeTransferTo: z
          .string()
          .meta({
            description:
              'When **true,** this user can participate in envelope transfers on the account.',
          })
          .exactOptional(),
        allowEnvelopeTransferToMetadata: SettingsMetadataSchema.exactOptional(),
        allowEsealRecipients: z
          .string()
          .meta({
            description:
              'When **true,** this user can create [electronic seal recipients][eseal].\n\n[eseal]: /docs/esign-rest-api/reference/envelopes/enveloperecipients/#seal-recipient',
          })
          .exactOptional(),
        allowEsealRecipientsMetadata: SettingsMetadataSchema.exactOptional(),
        allowPowerFormsAdminToAccessAllPowerFormEnvelope: z
          .string()
          .meta({
            description:
              'When **true** and this user is an administrator, they can view all of the envelopes generated from PowerForms. The default value is **false.**',
          })
          .exactOptional(),
        allowPowerFormsAdminToAccessAllPowerFormEnvelopeMetadata:
          SettingsMetadataSchema.exactOptional(),
        allowRecipientLanguageSelection: z
          .string()
          .meta({
            description:
              'When **true,** this user can set the language used in the standard email format for a recipient when creating an envelope.',
          })
          .exactOptional(),
        allowRecipientLanguageSelectionMetadata: SettingsMetadataSchema.exactOptional(),
        allowSendOnBehalfOf: z
          .string()
          .meta({
            description:
              'When **true,** this user can send envelopes "on behalf of" other users through the API.',
          })
          .exactOptional(),
        allowSendOnBehalfOfMetadata: SettingsMetadataSchema.exactOptional(),
        allowSupplementalDocuments: z
          .string()
          .meta({ description: 'When **true,** this user can include supplemental documents.' })
          .exactOptional(),
        allowSupplementalDocumentsMetadata: SettingsMetadataSchema.exactOptional(),
        anchorTagVersionedPlacementEnabled: z
          .string()
          .meta({ description: 'Reserved for DocuSign.\n' })
          .exactOptional(),
        apiAccountWideAccess: z
          .string()
          .meta({
            description:
              'When **true,** indicates that this user can send envelope-specific API requests on the account.',
          })
          .exactOptional(),
        apiAccountWideAccessMetadata: SettingsMetadataSchema.exactOptional(),
        apiCanExportAC: z
          .string()
          .meta({
            description: 'When **true,** this user can export authoritative copy for the account.',
          })
          .exactOptional(),
        apiCanExportACMetadata: SettingsMetadataSchema.exactOptional(),
        bulkSend: z
          .string()
          .meta({
            description: 'When **true,** this user can use the bulk send feature for the account.',
          })
          .exactOptional(),
        bulkSendMetadata: SettingsMetadataSchema.exactOptional(),
        canChargeAccount: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        canChargeAccountMetadata: SettingsMetadataSchema.exactOptional(),
        canEditSharedAddressbook: z
          .string()
          .meta({
            description: 'When true, this user can edit the shared address book for the account.',
          })
          .exactOptional(),
        canEditSharedAddressbookMetadata: SettingsMetadataSchema.exactOptional(),
        canLockEnvelopes: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        canLockEnvelopesMetadata: SettingsMetadataSchema.exactOptional(),
        canManageAccount: z
          .string()
          .meta({ description: 'When **true,** this user is an administrator for the account.' })
          .exactOptional(),
        canManageAccountMetadata: SettingsMetadataSchema.exactOptional(),
        canManageDistributor: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        canManageDistributorMetadata: SettingsMetadataSchema.exactOptional(),
        canManageTemplates: z
          .string()
          .meta({ description: 'When **true,** this user can manage templates for the account.' })
          .exactOptional(),
        canManageTemplatesMetadata: SettingsMetadataSchema.exactOptional(),
        canSendAPIRequests: z
          .string()
          .meta({ description: 'When **true,** this user can send API requests on the account.' })
          .exactOptional(),
        canSendAPIRequestsMetadata: SettingsMetadataSchema.exactOptional(),
        canSendEnvelope: z
          .string()
          .meta({ description: 'When **true,** this user can send envelopes on the account.' })
          .exactOptional(),
        canSendEnvelopeMetadata: SettingsMetadataSchema.exactOptional(),
        canSendEnvelopesViaSMS: z.string().meta({ description: '' }).exactOptional(),
        canSendEnvelopesViaSMSMetadata: SettingsMetadataSchema.exactOptional(),
        canSignEnvelope: z
          .string()
          .meta({ description: 'When **true,** this user can sign envelopes.' })
          .exactOptional(),
        canSignEnvelopeMetadata: SettingsMetadataSchema.exactOptional(),
        canUseScratchpad: z
          .string()
          .meta({
            description: 'When **true,** this user can use a scratchpad to edit information.',
          })
          .exactOptional(),
        canUseScratchpadMetadata: SettingsMetadataSchema.exactOptional(),
        canUseSmartContracts: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        canUseSmartContractsMetadata: SettingsMetadataSchema.exactOptional(),
        disableDocumentUpload: z
          .string()
          .meta({
            description:
              'When **true,** this user is prohibited from uploading documents during sending.',
          })
          .exactOptional(),
        disableDocumentUploadMetadata: SettingsMetadataSchema.exactOptional(),
        disableOtherActions: z
          .string()
          .meta({ description: 'When **true,** this user can access the **Other Actions** menu.' })
          .exactOptional(),
        disableOtherActionsMetadata: SettingsMetadataSchema.exactOptional(),
        enableDSPro: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        enableDSProMetadata: SettingsMetadataSchema.exactOptional(),
        enableKeyTermsSuggestionsByDocumentType: z
          .string()
          .meta({ description: '' })
          .exactOptional(),
        enableKeyTermsSuggestionsByDocumentTypeMetadata: SettingsMetadataSchema.exactOptional(),
        enableSequentialSigningAPI: z
          .string()
          .meta({
            description:
              'When **true,** the account can define the routing\norder of recipients for envelopes sent by using the eSignature API.\n\n**Note:** Only SysAdmin users can change this setting.',
          })
          .exactOptional(),
        enableSequentialSigningAPIMetadata: SettingsMetadataSchema.exactOptional(),
        enableSequentialSigningUI: z
          .string()
          .meta({
            description:
              'When **true,** the account can define the routing order\nof recipients for envelopes sent by using the DocuSign application.\n\n**Note:** Only SysAdmin users can change this setting.\n',
          })
          .exactOptional(),
        enableSequentialSigningUIMetadata: SettingsMetadataSchema.exactOptional(),
        enableSignOnPaperOverride: z
          .string()
          .meta({
            description:
              'When **true,** a user can override the default default account setting for the Sign on Paper option, which specifies whether signers can sign documents on paper as an option to signing electronically.\n\n**Note:** Only Admin users can change this setting.',
          })
          .exactOptional(),
        enableSignOnPaperOverrideMetadata: SettingsMetadataSchema.exactOptional(),
        enableSignerAttachments: z
          .string()
          .meta({
            description: 'When **true,** this user can use the signing attachments feature.',
          })
          .exactOptional(),
        enableSignerAttachmentsMetadata: SettingsMetadataSchema.exactOptional(),
        enableTransactionPoint: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        enableTransactionPointMetadata: SettingsMetadataSchema.exactOptional(),
        enableVaulting: z
          .string()
          .meta({ description: 'When **true,** Vaulting is enabled for the account.' })
          .exactOptional(),
        enableVaultingMetadata: SettingsMetadataSchema.exactOptional(),
        expressSendOnly: z
          .string()
          .meta({
            description:
              'When **false,** this user can apply tabs to documents during the sending experience.',
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            description:
              "The user's locale code. Valid values are:\n- `zh_CN`\n- `zh_TW`\n- `nl`\n- `en`\n- `fr`\n- `de`\n- `it`\n- `ja`\n- `ko`\n- `pt`\n- `pt_BR`\n- `ru`\n- `es`",
          })
          .exactOptional(),
        localeMetadata: SettingsMetadataSchema.exactOptional(),
        localePolicy: LocalePolicySchema.exactOptional(),
        manageClickwrapsMode: z
          .string()
          .meta({
            description:
              'When **true,** this user can create and manage [Clickwraps](/docs/click-api/).',
          })
          .exactOptional(),
        manageClickwrapsModeMetadata: SettingsMetadataSchema.exactOptional(),
        modifiedBy: z
          .string()
          .meta({
            description:
              'The user ID (GUID) of the user who last modified this user record. This property is read-only.',
          })
          .exactOptional(),
        modifiedByMetadata: SettingsMetadataSchema.exactOptional(),
        modifiedDate: z
          .string()
          .meta({ description: 'The date on which this user record was last modified.' })
          .exactOptional(),
        modifiedDateMetadata: SettingsMetadataSchema.exactOptional(),
        modifiedPage: z
          .string()
          .meta({ description: 'Note referencing the page that modified this user record.' })
          .exactOptional(),
        modifiedPageMetadata: SettingsMetadataSchema.exactOptional(),
        newSendUI: z.string().meta({ description: 'Reserved for DocuSign.' }).exactOptional(),
        newSendUIMetadata: SettingsMetadataSchema.exactOptional(),
        powerFormMode: z
          .string()
          .meta({
            description:
              'Indicates the Power Form mode setting for the user:\n- `none`\n- `admin`\n- `user`',
          })
          .exactOptional(),
        powerFormModeMetadata: SettingsMetadataSchema.exactOptional(),
        recipientViewedNotification: z
          .string()
          .meta({
            description:
              'When **true,** this user receives notifications when envelopes are viewed.',
          })
          .exactOptional(),
        recipientViewedNotificationMetadata: SettingsMetadataSchema.exactOptional(),
        sealIdentifiers: z
          .array(SealIdentifierSchema)
          .meta({ description: 'Information about the seals associated with this user.' })
          .exactOptional(),
        selfSignedRecipientEmailDocument: z
          .string()
          .meta({
            description:
              'Sets how self-signed documents are presented to the email recipients.\nValid values are:\n\n- `include_pdf`: A PDF of the completed document is attached to the email.\n- `include_link`: A secure link to the self-signed documents is included\n   in the email.\n\n**Note:** Only Admin users can change this setting.\n',
          })
          .exactOptional(),
        selfSignedRecipientEmailDocumentMetadata: SettingsMetadataSchema.exactOptional(),
        senderEmailNotifications: SenderEmailNotificationsSchema.exactOptional(),
        signerEmailNotifications: SignerEmailNotificationsSchema.exactOptional(),
        supplementalDocumentIncludeInDownload: z
          .string()
          .meta({
            description:
              'When **true,** this user gets supplemental documents when downloading documents.',
          })
          .exactOptional(),
        supplementalDocumentsMustAccept: z
          .string()
          .meta({ description: 'When **true,** this user must accept supplemental documents.' })
          .exactOptional(),
        supplementalDocumentsMustAcceptMetadata: SettingsMetadataSchema.exactOptional(),
        supplementalDocumentsMustRead: z
          .string()
          .meta({
            description:
              'When **true,** this user must both view and accept supplemental documents.',
          })
          .exactOptional(),
        supplementalDocumentsMustReadMetadata: SettingsMetadataSchema.exactOptional(),
        supplementalDocumentsMustView: z
          .string()
          .meta({ description: 'When **true,** this user must view supplemental documents.' })
          .exactOptional(),
        supplementalDocumentsMustViewMetadata: SettingsMetadataSchema.exactOptional(),
        templateActiveCreation: z
          .string()
          .meta({
            description:
              'When **true,** a new template is created each time the user sends an envelope.',
          })
          .exactOptional(),
        templateActiveCreationMetadata: SettingsMetadataSchema.exactOptional(),
        templateApplyNotify: z
          .string()
          .meta({
            description:
              'When **true,** the system notifies this user before applying a matching template.',
          })
          .exactOptional(),
        templateApplyNotifyMetadata: SettingsMetadataSchema.exactOptional(),
        templateAutoMatching: z
          .string()
          .meta({
            description:
              'When **true,** the system automatically applies a matching template to a document if only one template matches. If there are multiple matches, it displays a list of matches to select from.',
          })
          .exactOptional(),
        templateAutoMatchingMetadata: SettingsMetadataSchema.exactOptional(),
        templateMatchingSensitivity: z
          .string()
          .meta({ description: 'Percentage used when matching templates.' })
          .exactOptional(),
        templateMatchingSensitivityMetadata: SettingsMetadataSchema.exactOptional(),
        templatePageLevelMatching: z
          .string()
          .meta({ description: 'When **true,** users see template matching functionality.' })
          .exactOptional(),
        templatePageLevelMatchingMetadata: SettingsMetadataSchema.exactOptional(),
        timezoneDST: z
          .string()
          .meta({
            description: "When true, daylight savings time is in effect for this user's time zone.",
          })
          .exactOptional(),
        timezoneDSTMetadata: SettingsMetadataSchema.exactOptional(),
        timezoneMask: z
          .string()
          .meta({ description: 'The custom DateTime format setting for this user.' })
          .exactOptional(),
        timezoneMaskMetadata: SettingsMetadataSchema.exactOptional(),
        timezoneOffset: z
          .string()
          .meta({
            description:
              'The timezone offset for the user. Valid values:\n- `tz_01_afghanistan`\n- `tz_02_alaskan`\n- `tz_03_arab`\n- `tz_04_arabian`\n- `tz_05_arabic`\n- `tz_06_argentina`\n- `tz_07_atlantic`\n- `tz_08_aus_central`\n- `tz_09_aus_eastern`\n- `tz_10_azerbaijan`\n- `tz_11_azores`\n- `tz_12_bangladesh`\n- `tz_13_canada_central`\n- `tz_14_cape_verde`\n- `tz_15_caucasus`\n- `tz_16_central_australia`\n- `tz_17_central_america`\n- `tz_18_central_asia`\n- `tz_19_central_brazilian`\n- `tz_20_central_europe`\n- `tz_21_central_european`\n- `tz_22_central_pacific`\n- `tz_23_central`\n- `tz_24_central_mexico`\n- `tz_25_china`\n- `tz_26_dateline`\n- `tz_27_east_africa`\n- `tz_28_east_australia`\n- `tz_29_east_europe`\n- `tz_30_east_south_america`\n- `tz_31_eastern`\n- `tz_32_egypt`\n- `tz_33_ekaterinburg`\n- `tz_34_fiji`\n- `tz_35_fli`\n- `tz_36_georgian`\n- `tz_37_gmt`\n- `tz_38_greenland`\n- `tz_39_greenwich`\n- `tz_40_gtb`\n- `tz_41_hawaiian`\n- `tz_42_india`\n- `tz_43_iran`\n- `tz_44_israel`\n- `tz_45_jordan`\n- `tz_46_kaliningrad`\n- `tz_47_kamchatka`\n- `tz_48_korea`\n- `tz_49_magadan`\n- `tz_50_mauritius`\n- `tz_51_mid_atlantic`\n- `tz_52_middle_east`\n- `tz_53_montevideo`\n- `tz_54_morocco`\n- `tz_55_mountain`\n- `tz_56_mountain_mexico`\n- `tz_57_myanmar`\n- `tz_58_north_central_asia`\n- `tz_59_namibia`\n- `tz_60_nepal`\n- `tz_61_new_zealand`\n- `tz_62_new_foundland`\n- `tz_63_north_asia_east`\n- `tz_64_north_asia`\n- `tz_65_pacific_sa`\n- `tz_66_pacific`\n- `tz_67_pacific_mexico`\n- `tz_68_pakistan`\n- `tz_69_paraguay`\n- `tz_70_romance`\n- `tz_71_russian`\n- `tz_72_sa_eastern`\n- `tz_73_sa_pacific`\n- `tz_74_sa_western`\n- `tz_75_samoa`\n- `tz_76_se_asia`\n- `tz_77_singapore`\n- `tz_78_south_africa`\n- `tz_79_sriLanka`\n- `tz_80_syria`\n- `tz_81_taipei`\n- `tz_82_tasmania`\n- `tz_83_tokyo`\n- `tz_84_tonga`\n- `tz_85_turkey`\n- `tz_86_ulaanbaatar`\n- `tz_87_us_eastern`\n- `tz_88_us_mountain`\n- `tz_89_venezuela`\n- `tz_90_vladivostok`\n- `tz_91_west_australia`\n- `tz_92_west_central_africa`\n- `tz_93_west_europe`\n- `tz_94_west_asia`\n- `tz_95_west_pacific`\n- `tz_96_yakutsk`',
          })
          .exactOptional(),
        timezoneOffsetMetadata: SettingsMetadataSchema.exactOptional(),
        timezoneSendingPref: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        timezoneSendingPrefMetadata: SettingsMetadataSchema.exactOptional(),
        timezoneSigningPref: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        timezoneSigningPrefMetadata: SettingsMetadataSchema.exactOptional(),
        transactionPointSiteNameURL: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        transactionPointSiteNameURLMetadata: SettingsMetadataSchema.exactOptional(),
        transactionPointUserName: z
          .string()
          .meta({ description: 'Reserved for DocuSign.' })
          .exactOptional(),
        transactionPointUserNameMetadata: SettingsMetadataSchema.exactOptional(),
        vaultingMode: z
          .string()
          .meta({
            description:
              'Indicates the specified Vaulting mode:\n- `none`\n- `estored`\n- `electronic_original`',
          })
          .exactOptional(),
        vaultingModeMetadata: SettingsMetadataSchema.exactOptional(),
        webForms: z.string().meta({ description: '' }).exactOptional(),
        webFormsMetadata: SettingsMetadataSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsersUserIdSignatures: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        userId: z.string(),
        stamp_type: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdUsersUserIdSignatures: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        userId: z.string(),
        userSignatures: z
          .array(UserSignatureSchema)
          .meta({ description: 'An array of  `userSignature` objects.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdUsersUserIdSignatures: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        userId: z.string(),
        userSignatures: z
          .array(UserSignatureSchema)
          .meta({ description: 'An array of  `userSignature` objects.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsersUserIdSignaturesSignatureId: t.procedure
    .input(z.object({ accountId: z.string(), signatureId: z.string(), userId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdUsersUserIdSignaturesSignatureId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        signatureId: z.string(),
        userId: z.string(),
        close_existing_signature: z.string().exactOptional(),
        dateStampProperties: DateStampPropertiesSchema.exactOptional(),
        disallowUserResizeStamp: z
          .string()
          .meta({ description: 'When **true,** users may not resize the stamp.' })
          .exactOptional(),
        externalID: z
          .string()
          .meta({
            description: "Optionally specify an external identifier for the user's signature.",
          })
          .exactOptional(),
        imageType: z
          .string()
          .meta({
            description:
              'Specificies the type of image. Valid values:\n\n- `stamp_image`\n- `signature_image`\n- `initials_image`',
          })
          .exactOptional(),
        isDefault: z
          .string()
          .meta({
            description:
              'Boolean that specifies whether the signature is the default signature for the user.',
          })
          .exactOptional(),
        nrdsId: z
          .string()
          .meta({
            description:
              'The National Association of Realtors (NAR) membership ID for a user who is a realtor.',
          })
          .exactOptional(),
        nrdsLastName: z.string().meta({ description: "The realtor's last name." }).exactOptional(),
        phoneticName: z
          .string()
          .meta({ description: 'The phonetic spelling of the `signatureName`.' })
          .exactOptional(),
        signatureFont: z
          .string()
          .meta({
            description:
              'The font type to use for the signature if the signature is not drawn. The following font styles  are supported. The quotes are to indicate that these values are strings, not `enums`.\n\n- `"1_DocuSign"`\n- `"2_DocuSign"`\n- `"3_DocuSign"`\n- `"4_DocuSign"`\n- `"5_DocuSign"`\n- `"6_DocuSign"`\n- `"7_DocuSign"`\n- `"8_DocuSign"`\n- `"Mistral"`\n- `"Rage Italic"`\n',
          })
          .exactOptional(),
        signatureInitials: z
          .string()
          .meta({ description: "Specifies the user's signature in initials format." })
          .exactOptional(),
        signatureName: z
          .string()
          .meta({ description: "Specifies the user's signature name." })
          .exactOptional(),
        signatureType: z
          .string()
          .meta({ description: 'Specifies the type of signature.' })
          .exactOptional(),
        stampFormat: z
          .string()
          .meta({
            description:
              "The format of a stamp. Valid values are:\n\n- `NameHanko`: The stamp represents only the signer's name.\n- `NameDateHanko`: The stamp represents the signer's name and the date. ",
          })
          .exactOptional(),
        stampSizeMM: z
          .string()
          .meta({
            description:
              'The physical height of the stamp image (in millimeters) that the stamp vendor recommends for displaying the image in PDF documents.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdUsersUserIdSignaturesSignatureId: t.procedure
    .input(z.object({ accountId: z.string(), signatureId: z.string(), userId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsersUserIdSignaturesSignatureIdImageType: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        imageType: z.string(),
        signatureId: z.string(),
        userId: z.string(),
        include_chrome: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdUsersUserIdSignaturesSignatureIdImageType: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        imageType: z.string(),
        signatureId: z.string(),
        userId: z.string(),
        transparent_png: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdUsersUserIdSignaturesSignatureIdImageType: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        imageType: z.string(),
        signatureId: z.string(),
        userId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdViewsConsole: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        envelopeId: z
          .string()
          .meta({
            description:
              'The ID of an envelope. If the envelope has been sent, the endpoint returns a URL for a view of the documents. If the envelope has not yet been sent, the endpoint returns a URL for the sender view.\n\nThis property is optional. If no value is provided, the endpoint returns a URL for the front page of the demo UI.',
          })
          .exactOptional(),
        returnUrl: z
          .string()
          .meta({
            description:
              'The URL to which the user should be redirected. This is only used when the `envelopeId` is specified as a draft envelope. In this case, the endpoint returns a URL for the sender view. When the user exits the sender view, they will be redirected to the `returnUrl` value. If no value is provided, there is no option to leave the sender view.\n\nIn other cases, the user is not redirected out of the console view.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdWatermark: t.procedure
    .input(z.object({ accountId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdWatermark: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        displayAngle: z
          .string()
          .meta({
            description:
              'The display angle of the watermark. Valid values:\n\n* 0 (horizontal)\n* 45 (diagonal)\n* 90 (vertical)',
          })
          .exactOptional(),
        enabled: z
          .string()
          .meta({
            description:
              'When **true,** the watermark will be applied to documents that are still in progress. When **false,** the watermark will not be applied.',
          })
          .exactOptional(),
        font: z
          .string()
          .meta({
            description:
              "The watermark's font. Valid values:\n\n- `courier`\n- `helvetica`\n- `timesnewroman`\n",
          })
          .exactOptional(),
        fontColor: z
          .string()
          .meta({
            description:
              "The watermark's font color. Valid values:\n\n* `black`\n* `blue`\n* `red`\n* `gray`\n* `yellow`",
          })
          .exactOptional(),
        fontSize: z
          .string()
          .meta({
            description:
              "The watermark's font size. Valid values:\n\n* `30`\n* `40`\n* `50`\n* `60`\n* `70`\n* `80`\n* `90`",
          })
          .exactOptional(),
        id: z.string().meta({ description: 'The ID of the watermark.' }).exactOptional(),
        imageBase64: z
          .string()
          .meta({
            description:
              'The Base64 representation of the watermark image.\n\nThis property is read-only.',
          })
          .exactOptional(),
        transparency: z
          .string()
          .meta({
            description:
              'The transparency percentage of the watermark image. Valid values:\n\n* `5`\n* `10`\n* `15`\n* `20`\n* `25`\n* `30`\n* `35`\n* `40`\n* `45`',
          })
          .exactOptional(),
        watermarkText: z
          .string()
          .meta({ description: 'The text for the watermark.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdWatermarkPreview: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        displayAngle: z
          .string()
          .meta({
            description:
              'The display angle of the watermark. Valid values:\n\n* 0 (horizontal)\n* 45 (diagonal)\n* 90 (vertical)',
          })
          .exactOptional(),
        enabled: z
          .string()
          .meta({
            description:
              'When **true,** the watermark will be applied to documents that are still in progress. When **false,** the watermark will not be applied.',
          })
          .exactOptional(),
        font: z
          .string()
          .meta({
            description:
              "The watermark's font. Valid values:\n\n- `courier`\n- `helvetica`\n- `timesnewroman`\n",
          })
          .exactOptional(),
        fontColor: z
          .string()
          .meta({
            description:
              "The watermark's font color. Valid values:\n\n* `black`\n* `blue`\n* `red`\n* `gray`\n* `yellow`",
          })
          .exactOptional(),
        fontSize: z
          .string()
          .meta({
            description:
              "The watermark's font size. Valid values:\n\n* `30`\n* `40`\n* `50`\n* `60`\n* `70`\n* `80`\n* `90`",
          })
          .exactOptional(),
        id: z.string().meta({ description: 'The ID of the watermark.' }).exactOptional(),
        imageBase64: z
          .string()
          .meta({
            description:
              'The Base64 representation of the watermark image.\n\nThis property is read-only.',
          })
          .exactOptional(),
        transparency: z
          .string()
          .meta({
            description:
              'The transparency percentage of the watermark image. Valid values:\n\n* `5`\n* `10`\n* `15`\n* `20`\n* `25`\n* `30`\n* `35`\n* `40`\n* `45`',
          })
          .exactOptional(),
        watermarkText: z
          .string()
          .meta({ description: 'The text for the watermark.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdWorkspaces: t.procedure
    .input(z.object({ accountId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdWorkspaces: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        billableAccountId: z
          .string()
          .meta({ description: 'The ID of the account to bill.' })
          .exactOptional(),
        callerInformation: WorkspaceUserSchema.exactOptional(),
        created: z
          .string()
          .meta({
            description: 'The UTC DateTime when the workspace user authorization was created.',
          })
          .exactOptional(),
        createdByInformation: WorkspaceUserSchema.exactOptional(),
        lastModified: z
          .string()
          .meta({
            description:
              'Utc date and time the comment was last updated (can only be done by creator.)',
          })
          .exactOptional(),
        lastModifiedByInformation: WorkspaceUserSchema.exactOptional(),
        settings: WorkspaceSettingsSchema.exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Indicates the envelope status. Valid values are:\n\n* sent - The envelope is sent to the recipients. \n* created - The envelope is saved as a draft and can be modified and sent later.',
          })
          .exactOptional(),
        workspaceBaseUrl: z
          .string()
          .meta({ description: 'The relative URL for accessing the workspace.' })
          .exactOptional(),
        workspaceDescription: z
          .string()
          .meta({ description: 'Text describing the purpose of the workspace.' })
          .exactOptional(),
        workspaceId: z
          .string()
          .meta({ description: 'The ID of the workspace, always populated.' })
          .exactOptional(),
        workspaceName: z
          .string()
          .meta({ description: 'The name of the workspace.' })
          .exactOptional(),
        workspaceUri: z
          .string()
          .meta({ description: 'The relative URI for accessing the workspace.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdWorkspacesWorkspaceId: t.procedure
    .input(z.object({ accountId: z.string(), workspaceId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdWorkspacesWorkspaceId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        workspaceId: z.string(),
        billableAccountId: z
          .string()
          .meta({ description: 'The ID of the account to bill.' })
          .exactOptional(),
        callerInformation: WorkspaceUserSchema.exactOptional(),
        created: z
          .string()
          .meta({
            description: 'The UTC DateTime when the workspace user authorization was created.',
          })
          .exactOptional(),
        createdByInformation: WorkspaceUserSchema.exactOptional(),
        lastModified: z
          .string()
          .meta({
            description:
              'Utc date and time the comment was last updated (can only be done by creator.)',
          })
          .exactOptional(),
        lastModifiedByInformation: WorkspaceUserSchema.exactOptional(),
        settings: WorkspaceSettingsSchema.exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Indicates the envelope status. Valid values are:\n\n* sent - The envelope is sent to the recipients. \n* created - The envelope is saved as a draft and can be modified and sent later.',
          })
          .exactOptional(),
        workspaceBaseUrl: z
          .string()
          .meta({ description: 'The relative URL for accessing the workspace.' })
          .exactOptional(),
        workspaceDescription: z
          .string()
          .meta({ description: 'Text describing the purpose of the workspace.' })
          .exactOptional(),
        workspaceName: z
          .string()
          .meta({ description: 'The name of the workspace.' })
          .exactOptional(),
        workspaceUri: z
          .string()
          .meta({ description: 'The relative URI for accessing the workspace.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdWorkspacesWorkspaceId: t.procedure
    .input(z.object({ accountId: z.string(), workspaceId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdWorkspacesWorkspaceIdFoldersFolderId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        folderId: z.string(),
        workspaceId: z.string(),
        count: z.string().exactOptional(),
        include_files: z.string().exactOptional(),
        include_sub_folders: z.string().exactOptional(),
        include_thumbnails: z.string().exactOptional(),
        include_user_detail: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        workspace_user_id: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdWorkspacesWorkspaceIdFoldersFolderId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        folderId: z.string(),
        workspaceId: z.string(),
        items: z
          .array(WorkspaceItemSchema)
          .meta({ description: 'A list of workspace items.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdWorkspacesWorkspaceIdFoldersFolderIdFiles: t.procedure
    .input(z.object({ accountId: z.string(), folderId: z.string(), workspaceId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdWorkspacesWorkspaceIdFoldersFolderIdFilesFileId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        fileId: z.string(),
        folderId: z.string(),
        workspaceId: z.string(),
        is_download: z.string().exactOptional(),
        pdf_version: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdWorkspacesWorkspaceIdFoldersFolderIdFilesFileId: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        fileId: z.string(),
        folderId: z.string(),
        workspaceId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdWorkspacesWorkspaceIdFoldersFolderIdFilesFileIdPages: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        fileId: z.string(),
        folderId: z.string(),
        workspaceId: z.string(),
        count: z.string().exactOptional(),
        dpi: z.string().exactOptional(),
        max_height: z.string().exactOptional(),
        max_width: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21BillingPlans: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV21BillingPlansBillingPlanId: t.procedure
    .input(z.object({ billingPlanId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21CurrentUserNotary: t.procedure
    .input(z.object({ include_jurisdictions: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21CurrentUserNotary: t.procedure.input(NotarySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV21CurrentUserNotary: t.procedure.input(NotarySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV21CurrentUserNotaryJournals: t.procedure
    .input(
      z.object({
        count: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21CurrentUserNotaryJurisdictions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV21CurrentUserNotaryJurisdictions: t.procedure
    .input(NotaryJurisdictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21CurrentUserNotaryJurisdictionsJurisdictionId: t.procedure
    .input(z.object({ jurisdictionId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21CurrentUserNotaryJurisdictionsJurisdictionId: t.procedure
    .input(
      z.object({
        jurisdictionId: z.string(),
        commissionExpiration: z
          .string()
          .meta({
            description: "The expiration date of the notary's commission in format: `MM/DD/YYYY`.",
          })
          .exactOptional(),
        commissionId: z
          .string()
          .meta({
            description:
              "The notary's commission identification. This varies from jurisdiction to jurisdiction.",
          })
          .exactOptional(),
        county: z
          .string()
          .meta({ description: 'The county that the commission is valid in.' })
          .exactOptional(),
        errorDetails: ErrorDetailsSchema.exactOptional(),
        jurisdiction: JurisdictionSchema.exactOptional(),
        registeredName: z
          .string()
          .meta({ description: 'The registered name of the notary.' })
          .exactOptional(),
        sealType: z
          .string()
          .meta({
            description:
              'The seal type used for this juridiction.\n\n- `not_available`\n- `system_created`\n- `user_uploaded`',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21CurrentUserNotaryJurisdictionsJurisdictionId: t.procedure
    .input(z.object({ jurisdictionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21CurrentUserPasswordRules: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV21DiagnosticsRequestLogs: t.procedure
    .input(z.object({ encoding: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21DiagnosticsRequestLogs: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV21DiagnosticsRequestLogsRequestLogId: t.procedure
    .input(z.object({ requestLogId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21DiagnosticsSettings: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV21DiagnosticsSettings: t.procedure
    .input(DiagnosticsSettingsInformationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
