import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ accountId: v.string(), include_account_settings: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountId: t.procedure
    .input(v.object({ accountId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBillingCharges: t.procedure
    .input(v.object({ accountId: v.string(), include_charges: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBillingInvoices: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        from_date: v.optional(v.string()),
        to_date: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBillingInvoicesInvoiceId: t.procedure
    .input(v.object({ accountId: v.string(), invoiceId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBillingInvoicesPastDue: t.procedure
    .input(v.object({ accountId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBillingPayments: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        from_date: v.optional(v.string()),
        to_date: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdBillingPayments: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        paymentAmount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The payment amount for the past due invoices. This value must match the pastDueBalance value retrieved using Get Past Due Invoices.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBillingPaymentsPaymentId: t.procedure
    .input(v.object({ accountId: v.string(), paymentId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBillingPlan: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        include_credit_card_information: v.optional(v.string()),
        include_downgrade_information: v.optional(v.string()),
        include_metadata: v.optional(v.string()),
        include_successor_plans: v.optional(v.string()),
        include_tax_exempt_id: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdBillingPlan: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        preview_billing_plan: v.optional(v.string()),
        appStoreReceipt: v.optional(AppStoreReceiptSchema),
        billingAddress: v.optional(AccountAddressSchema),
        creditCardInformation: v.optional(CreditCardInformationSchema),
        directDebitProcessorInformation: v.optional(DirectDebitProcessorInformationSchema),
        downgradeReason: v.optional(
          v.pipe(
            v.string(),
            v.description("(Optional) The user's reason for downgrading their billing plan."),
          ),
        ),
        enablePreAuth: v.optional(v.pipe(v.string(), v.description(''))),
        enableSupport: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** customer support is provided as part of the account plan.',
            ),
          ),
        ),
        includedSeats: v.optional(
          v.pipe(v.string(), v.description('The number of seats (users) included in the plan.')),
        ),
        incrementalSeats: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        paymentMethod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The payment method used for the billing plan. Valid values are:\n\n- `NotSupported`\n- `CreditCard`\n- `PurchaseOrder`\n- `Premium`\n- `Freemium`\n- `FreeTrial`\n- `AppStore`\n- `DigitalExternal`\n- `DirectDebit`',
            ),
          ),
        ),
        paymentProcessor: v.optional(v.pipe(v.string(), v.description(''))),
        paymentProcessorInformation: v.optional(PaymentProcessorInformationSchema),
        planInformation: v.optional(PlanInformationSchema),
        processPayment: v.optional(v.pipe(v.string(), v.description(''))),
        referralInformation: v.optional(ReferralInformationSchema),
        renewalStatus: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The renewal status of the account. Possible values are:\n\n- `auto`: The account automatically renews. \n- `queued_for_close`: The account will be closed at the billingPeriodEndDate. \n- queued_for_downgrade`: The account will be downgraded at the `billingPeriodEndDate`.',
            ),
          ),
        ),
        saleDiscountAmount: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        saleDiscountFixedAmount: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        saleDiscountPercent: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        saleDiscountPeriods: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        saleDiscountSeatPriceOverride: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        taxExemptId: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBillingPlanCreditCard: t.procedure
    .input(v.object({ accountId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBillingPlanDowngrade: t.procedure
    .input(v.object({ accountId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdBillingPlanDowngrade: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        downgradeEventType: v.optional(v.pipe(v.string(), v.description(''))),
        planInformation: v.optional(PlanInformationSchema),
        promoCode: v.optional(v.pipe(v.string(), v.description(''))),
        saleDiscount: v.optional(v.pipe(v.string(), v.description(''))),
        saleDiscountPeriods: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        saleDiscountType: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdBillingPlanPurchasedEnvelopes: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        amount: v.optional(v.pipe(v.string(), v.description('The total amount of the purchase.'))),
        appName: v.optional(
          v.pipe(v.string(), v.description('The AppName of the client application.')),
        ),
        currencyCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the ISO currency code of the purchase. This is based on the ISO 4217 currency code information.',
            ),
          ),
        ),
        platform: v.optional(
          v.pipe(v.string(), v.description('The Platform of the client application')),
        ),
        productId: v.optional(
          v.pipe(v.string(), v.description('The Product ID from the AppStore.')),
        ),
        quantity: v.optional(
          v.pipe(v.string(), v.description('The quantity of envelopes to add to the account.')),
        ),
        receiptData: v.optional(
          v.pipe(v.string(), v.description('The encrypted Base64 encoded receipt data.')),
        ),
        storeName: v.optional(v.pipe(v.string(), v.description('The name of the AppStore.'))),
        transactionId: v.optional(
          v.pipe(v.string(), v.description('Specifies the Transaction ID from the AppStore.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBrands: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        exclude_distributor_brand: v.optional(v.string()),
        include_logos: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdBrands: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        brandCompany: v.optional(
          v.pipe(v.string(), v.description('The name of the company associated with the brand.')),
        ),
        brandId: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID used to identify a specific brand in API calls.'),
          ),
        ),
        brandLanguages: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of two-letter codes for the languages that you want to use with the brand. The supported languages are:\n\n- Arabic (`ar`)\n- Armenian (`hy`)\n- Bahasa Indonesia (`id`)\n- Bahasa Malay (`ms`)\n- Bulgarian (`bg`)\n- Chinese Simplified (`zh_CN`)\n- Chinese Traditional (`zh_TW`)\n- Croatian (`hr`)\n- Czech (`cs`)\n- Danish (`da`)\n- Dutch (`nl`)\n- English UK (`en_GB`)\n- English US (`en`)\n- Estonian (`et`)\n- Farsi (`fa`)\n- Finnish (`fi`)\n- French (`fr`)\n- French Canada (`fr_CA`)\n- German (`de`)\n- Greek (`el`)\n- Hebrew (`he`)\n- Hindi (`hi`)\n- Hungarian (`hu`)\n- Italian (`it`)\n- Japanese (`ja`)\n- Korean (`ko`)\n- Latvian (`lv`)\n- Lithuanian (`lt`)\n- Norwegian (`no`)\n- Polish (`pl`)\n- Portuguese (`pt`)\n- Portuguese Brasil (`pt_BR`)\n- Romanian (`ro`)\n- Russian (`ru`)\n- Serbian (`sr`)\n- Slovak (`sk`)\n- Slovenian (`sl`)\n- Spanish (`es`)\n- Spanish Latin America (`es_MX`)\n- Swedish (`sv`)\n- Thai (`th`)\n- Turkish (`tr`)\n- Ukranian (`uk`)\n- Vietnamese (`vi`)',
            ),
          ),
        ),
        brandName: v.optional(v.pipe(v.string(), v.description('The name of the brand.'))),
        colors: v.optional(
          v.pipe(
            v.array(NameValueSchema),
            v.description(
              'An array of name-value pairs specifying the colors that the brand uses for the following elements:\n\n- Button background\n- Button text\n- Header background\n- Header text',
            ),
          ),
        ),
        defaultBrandLanguage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The two-letter code for the language that you want to use as the brand default. The supported languages are:\n\n- Arabic (`ar`)\n- Armenian (`hy`)\n- Bahasa Indonesia (`id`)\n- Bahasa Malay (`ms`)\n- Bulgarian (`bg`)\n- Chinese Simplified (`zh_CN`)\n- Chinese Traditional (`zh_TW`)\n- Croatian (`hr`)\n- Czech (`cs`)\n- Danish (`da`)\n- Dutch (`nl`)\n- English UK (`en_GB`)\n- English US (`en`)\n- Estonian (`et`)\n- Farsi (`fa`)\n- Finnish (`fi`)\n- French (`fr`)\n- French Canada (`fr_CA`)\n- German (`de`)\n- Greek (`el`)\n- Hebrew (`he`)\n- Hindi (`hi`)\n- Hungarian (`hu`)\n- Italian (`it`)\n- Japanese (`ja`)\n- Korean (`ko`)\n- Latvian (`lv`)\n- Lithuanian (`lt`)\n- Norwegian (`no`)\n- Polish (`pl`)\n- Portuguese (`pt`)\n- Portuguese Brasil (`pt_BR`)\n- Romanian (`ro`)\n- Russian (`ru`)\n- Serbian (`sr`)\n- Slovak (`sk`)\n- Slovenian (`sl`)\n- Spanish (`es`)\n- Spanish Latin America (`es_MX`)\n- Swedish (`sv`)\n- Thai (`th`)\n- Turkish (`tr`)\n- Ukranian (`uk`)\n- Vietnamese (`vi`)',
            ),
          ),
        ),
        emailContent: v.optional(
          v.pipe(v.array(BrandEmailContentSchema), v.description('Deprecated.')),
        ),
        errorDetails: v.optional(ErrorDetailsSchema),
        isOverridingCompanyName: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When **true,** the `brandCompany` property is overriding the name of the company in the account settings.',
            ),
          ),
        ),
        isSendingDefault: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When **true,** the sending brand is the default brand for sending new envelopes.',
            ),
          ),
        ),
        isSigningDefault: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When **true,** the siging brand is the default brand for the signing experience.',
            ),
          ),
        ),
        landingPages: v.optional(
          v.pipe(
            v.array(NameValueSchema),
            v.description(
              'An array of name/value pairs specifying the pages to which the user is redirected after the following events occur:\n\n- Signing Completed\n- Viewed Exit\n- Finish Later\n- Decline\n- Session Timeout\n- Authentication Failure\n\nIf you do not specify landing pages, the DocuSign default pages are used.',
            ),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(BrandLinkSchema),
            v.description(
              'An array of `brandLink` objects that contain information about the links that the brand uses.',
            ),
          ),
        ),
        logos: v.optional(BrandLogosSchema),
        resources: v.optional(BrandResourceUrlsSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdBrands: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        brands: v.optional(v.pipe(v.array(BrandRequestSchema), v.description('A list of brands.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBrandsBrandId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        brandId: v.string(),
        include_external_references: v.optional(v.string()),
        include_logos: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdBrandsBrandId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        brandId: v.string(),
        replace_brand: v.optional(v.string()),
        brandCompany: v.optional(
          v.pipe(v.string(), v.description('The name of the company associated with the brand.')),
        ),
        brandLanguages: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of two-letter codes for the languages that you want to use with the brand. The supported languages are:\n\n- Arabic (`ar`)\n- Armenian (`hy`)\n- Bahasa Indonesia (`id`)\n- Bahasa Malay (`ms`)\n- Bulgarian (`bg`)\n- Chinese Simplified (`zh_CN`)\n- Chinese Traditional (`zh_TW`)\n- Croatian (`hr`)\n- Czech (`cs`)\n- Danish (`da`)\n- Dutch (`nl`)\n- English UK (`en_GB`)\n- English US (`en`)\n- Estonian (`et`)\n- Farsi (`fa`)\n- Finnish (`fi`)\n- French (`fr`)\n- French Canada (`fr_CA`)\n- German (`de`)\n- Greek (`el`)\n- Hebrew (`he`)\n- Hindi (`hi`)\n- Hungarian (`hu`)\n- Italian (`it`)\n- Japanese (`ja`)\n- Korean (`ko`)\n- Latvian (`lv`)\n- Lithuanian (`lt`)\n- Norwegian (`no`)\n- Polish (`pl`)\n- Portuguese (`pt`)\n- Portuguese Brasil (`pt_BR`)\n- Romanian (`ro`)\n- Russian (`ru`)\n- Serbian (`sr`)\n- Slovak (`sk`)\n- Slovenian (`sl`)\n- Spanish (`es`)\n- Spanish Latin America (`es_MX`)\n- Swedish (`sv`)\n- Thai (`th`)\n- Turkish (`tr`)\n- Ukranian (`uk`)\n- Vietnamese (`vi`)',
            ),
          ),
        ),
        brandName: v.optional(v.pipe(v.string(), v.description('The name of the brand.'))),
        colors: v.optional(
          v.pipe(
            v.array(NameValueSchema),
            v.description(
              'An array of name-value pairs specifying the colors that the brand uses for the following elements:\n\n- Button background\n- Button text\n- Header background\n- Header text',
            ),
          ),
        ),
        defaultBrandLanguage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The two-letter code for the language that you want to use as the brand default. The supported languages are:\n\n- Arabic (`ar`)\n- Armenian (`hy`)\n- Bahasa Indonesia (`id`)\n- Bahasa Malay (`ms`)\n- Bulgarian (`bg`)\n- Chinese Simplified (`zh_CN`)\n- Chinese Traditional (`zh_TW`)\n- Croatian (`hr`)\n- Czech (`cs`)\n- Danish (`da`)\n- Dutch (`nl`)\n- English UK (`en_GB`)\n- English US (`en`)\n- Estonian (`et`)\n- Farsi (`fa`)\n- Finnish (`fi`)\n- French (`fr`)\n- French Canada (`fr_CA`)\n- German (`de`)\n- Greek (`el`)\n- Hebrew (`he`)\n- Hindi (`hi`)\n- Hungarian (`hu`)\n- Italian (`it`)\n- Japanese (`ja`)\n- Korean (`ko`)\n- Latvian (`lv`)\n- Lithuanian (`lt`)\n- Norwegian (`no`)\n- Polish (`pl`)\n- Portuguese (`pt`)\n- Portuguese Brasil (`pt_BR`)\n- Romanian (`ro`)\n- Russian (`ru`)\n- Serbian (`sr`)\n- Slovak (`sk`)\n- Slovenian (`sl`)\n- Spanish (`es`)\n- Spanish Latin America (`es_MX`)\n- Swedish (`sv`)\n- Thai (`th`)\n- Turkish (`tr`)\n- Ukranian (`uk`)\n- Vietnamese (`vi`)',
            ),
          ),
        ),
        emailContent: v.optional(
          v.pipe(v.array(BrandEmailContentSchema), v.description('Deprecated.')),
        ),
        errorDetails: v.optional(ErrorDetailsSchema),
        isOverridingCompanyName: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When **true,** the `brandCompany` property is overriding the name of the company in the account settings.',
            ),
          ),
        ),
        isSendingDefault: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When **true,** the sending brand is the default brand for sending new envelopes.',
            ),
          ),
        ),
        isSigningDefault: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When **true,** the siging brand is the default brand for the signing experience.',
            ),
          ),
        ),
        landingPages: v.optional(
          v.pipe(
            v.array(NameValueSchema),
            v.description(
              'An array of name/value pairs specifying the pages to which the user is redirected after the following events occur:\n\n- Signing Completed\n- Viewed Exit\n- Finish Later\n- Decline\n- Session Timeout\n- Authentication Failure\n\nIf you do not specify landing pages, the DocuSign default pages are used.',
            ),
          ),
        ),
        links: v.optional(
          v.pipe(
            v.array(BrandLinkSchema),
            v.description(
              'An array of `brandLink` objects that contain information about the links that the brand uses.',
            ),
          ),
        ),
        logos: v.optional(BrandLogosSchema),
        resources: v.optional(BrandResourceUrlsSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdBrandsBrandId: t.procedure
    .input(v.object({ accountId: v.string(), brandId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBrandsBrandIdFile: t.procedure
    .input(v.object({ accountId: v.string(), brandId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBrandsBrandIdLogosLogoType: t.procedure
    .input(v.object({ accountId: v.string(), brandId: v.string(), logoType: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdBrandsBrandIdLogosLogoType: t.procedure
    .input(v.object({ accountId: v.string(), brandId: v.string(), logoType: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdBrandsBrandIdLogosLogoType: t.procedure
    .input(v.object({ accountId: v.string(), brandId: v.string(), logoType: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBrandsBrandIdResources: t.procedure
    .input(v.object({ accountId: v.string(), brandId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBrandsBrandIdResourcesResourceContentType: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        brandId: v.string(),
        resourceContentType: v.string(),
        langcode: v.optional(v.string()),
        return_master: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdBrandsBrandIdResourcesResourceContentType: t.procedure
    .input(
      v.object({ accountId: v.string(), brandId: v.string(), resourceContentType: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBulkSendBatch: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        batch_ids: v.optional(v.string()),
        count: v.optional(v.string()),
        from_date: v.optional(v.string()),
        search_text: v.optional(v.string()),
        start_position: v.optional(v.string()),
        status: v.optional(v.string()),
        to_date: v.optional(v.string()),
        user_id: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBulkSendBatchBulkSendBatchId: t.procedure
    .input(v.object({ accountId: v.string(), bulkSendBatchId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdBulkSendBatchBulkSendBatchId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        bulkSendBatchId: v.string(),
        batchName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The new name of the bulk send batch.\n\nThis property is required. The maximum length of the string is 500 characters.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBulkSendBatchBulkSendBatchIdEnvelopes: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        bulkSendBatchId: v.string(),
        count: v.optional(v.string()),
        include: v.optional(v.string()),
        order: v.optional(v.string()),
        order_by: v.optional(v.string()),
        search_text: v.optional(v.string()),
        start_position: v.optional(v.string()),
        status: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdBulkSendBatchBulkSendBatchIdBulkAction: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        bulkAction: v.string(),
        bulkSendBatchId: v.string(),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The action to apply. Valid values:\n\n* `Resend`\n* `Correct`\n* `Void`\n\nThis property is required and case-sensitive. The value must correspond to the `bulkAction` query parameter.\n',
            ),
          ),
        ),
        notification: v.optional(NotificationSchema),
        voidReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string explaining why the envelope is voided. This value is shown in a message to the recipients.\n\nThis property is required if `action` is `Void`.\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBulkSendLists: t.procedure
    .input(v.object({ accountId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdBulkSendLists: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        bulkCopies: v.optional(
          v.pipe(
            v.array(BulkSendingCopySchema),
            v.description(
              'An array of `bulkCopy` objects. Each object represents an instance or copy of an envelope and contains details such as the recipient, custom fields, tabs, and other information.',
            ),
          ),
        ),
        listId: v.optional(v.pipe(v.string(), v.description('The GUID of the bulk send list.'))),
        name: v.optional(v.pipe(v.string(), v.description('The name of the bulk send list.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdBulkSendListsBulkSendListId: t.procedure
    .input(v.object({ accountId: v.string(), bulkSendListId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdBulkSendListsBulkSendListId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        bulkSendListId: v.string(),
        bulkCopies: v.optional(
          v.pipe(
            v.array(BulkSendingCopySchema),
            v.description(
              'An array of `bulkCopy` objects. Each object represents an instance or copy of an envelope and contains details such as the recipient, custom fields, tabs, and other information.',
            ),
          ),
        ),
        listId: v.optional(v.pipe(v.string(), v.description('The GUID of the bulk send list.'))),
        name: v.optional(v.pipe(v.string(), v.description('The name of the bulk send list.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdBulkSendListsBulkSendListId: t.procedure
    .input(v.object({ accountId: v.string(), bulkSendListId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdBulkSendListsBulkSendListIdSend: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        bulkSendListId: v.string(),
        batchName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The human-readable name of the batch. If you do not set this value, it defaults to the `name` property of the `bulkSendingList` object.\n',
            ),
          ),
        ),
        envelopeOrTemplateId: v.optional(
          v.pipe(
            v.string(),
            v.description('The GUID of the envelope or template that you want to send in bulk.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdBulkSendListsBulkSendListIdTest: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        bulkSendListId: v.string(),
        batchName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The human-readable name of the batch. If you do not set this value, it defaults to the `name` property of the `bulkSendingList` object.\n',
            ),
          ),
        ),
        envelopeOrTemplateId: v.optional(
          v.pipe(
            v.string(),
            v.description('The GUID of the envelope or template that you want to send in bulk.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdCaptiveRecipientsRecipientPart: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        recipientPart: v.string(),
        captiveRecipients: v.optional(
          v.pipe(
            v.array(CaptiveRecipientSchema),
            v.description(
              'A complex type containing information about one or more captive recipients.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdChunkedUploads: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        chunkedUploadId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the chunked upload.\n\n**Note:** This property is ignored in requests, and overridden with an auto-generated value in responses.',
            ),
          ),
        ),
        data: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A base64-encoded representation of the content that is used to upload the file. \n\nMaximum size: 50 MB. However, data is also subject to REST API limits regarding request sizes, and Internet Information Systems (IIS) might place further constraints on file size.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdChunkedUploadsChunkedUploadId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        chunkedUploadId: v.string(),
        include: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdChunkedUploadsChunkedUploadId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        chunkedUploadId: v.string(),
        action: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdChunkedUploadsChunkedUploadId: t.procedure
    .input(v.object({ accountId: v.string(), chunkedUploadId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdChunkedUploadsChunkedUploadIdChunkedUploadPartSeq: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        chunkedUploadId: v.string(),
        chunkedUploadPartSeq: v.string(),
        data: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A base64-encoded representation of the content that is used to upload the file. \n\nMaximum size: 50 MB. However, data is also subject to REST API limits regarding request sizes, and Internet Information Systems (IIS) might place further constraints on file size.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdConnect: t.procedure
    .input(v.object({ accountId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdConnect: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        allUsers: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the tracked envelope and recipient events for all users, including users that are added a later time, are sent through Connect. The default value is **false.**\n\n**Note:** If this property is **false,** make sure you set the `userIds` property to a non-empty array of user IDs.',
            ),
          ),
        ),
        allUsersExcept: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This flag allows you to toggle between including and excluding specified users from the configuration. When **false,** the users corresponding to the IDs in `userIds` will be included in the configuration. Conversely, when **true,** the users will be excluded from the configuration. The default value is **false.**',
            ),
          ),
        ),
        allowEnvelopePublish: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Set this value to **true** to enable the webhook. The default property is **false.**',
            ),
          ),
        ),
        allowSalesforcePublish: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** DocuSign sends data to the designated Salesforce account through Connect. The default value is **true.**',
            ),
          ),
        ),
        configurationType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of the configuration. Valid values:\n\n* `custom`: Creates an account-level configuration\n* `customrecipient`: Creates a Recipient Connect configuration\n* `salesforce`\n* `eOriginal`\n\nThis property is required.',
            ),
          ),
        ),
        connectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The DocuSign-generated ID for the Connect configuration.\n\nThis property is read-only.',
            ),
          ),
        ),
        deliveryMode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The delivery mode of the configuration. Valid values:\n\n* `SIM`\n* `Aggregate`',
            ),
          ),
        ),
        disabledBy: v.optional(v.pipe(v.string(), v.description(''))),
        enableLog: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** Connect logging is turned on. DocuSign recommends that you enable this functionality to help troubleshoot any issues. \n\nYou can have a maximum of 100 active logs in your account. You can view the entries in active logs in the **Logs** tab in the Connect console.',
            ),
          ),
        ),
        envelopeEvents: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of envelope-level event statuses that will trigger Connect to send updates to the endpoint specified in the `url` property.\n\nWhen using any of [the legacy event message formats](/platform/webhooks/connect/legacy-message-formats/), you must include either the `envelopeEvents` property or the `recipientEvents` property. If you are instead using the [JSON SIM event model](]/platform/webhooks/connect/improved-json-sim-event-model/), use the `events` property.\n\nThe [possible event statuses](/platform/webhooks/connect/event-triggers/) are:\n\n* `Sent`\n* `Delivered`\n* `Completed`\n* `Declined`\n* `Voided`\n\n**Note:** These values are case-sensitive.',
            ),
          ),
        ),
        eventData: v.optional(ConnectEventDataSchema),
        events: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A comma-separated list of envelope-level event statuses that will trigger Connect to send updates to the endpoint specified in the `urlToPublishTo` property.\n\nSet this property when you are using the [JSON SIM event model](/platform/webhooks/connect/improved-json-sim-event-model/). If you are instead using any of [the legacy event message formats](/platform/webhooks/connect/legacy-message-formats/), set either the `envelopeEvents` property or the `recipientEvents` property.\n\nThe [possible event statuses](/platform/webhooks/connect/improved-json-sim-event-model/#eventreference) are:\n\n* `envelope-created`\n* `envelope-sent`\n* `envelope-resent`\n* `envelope-delivered`\n* `envelope-completed`\n* `envelope-declined`\n* `envelope-voided`\n* `recipient-authenticationfailed`\n* `recipient-autoresponded`\n* `recipient-declined`\n* `recipient-delivered`\n* `recipient-completed`\n* `recipient-sent`\n* `recipient-resent`\n* `template-created`\n* `template-modified`\n* `template-deleted`\n* `envelope-corrected`\n* `envelope-purge`\n* `envelope-deleted`\n* `envelope-discard`\n* `recipient-reassign`\n* `recipient-delegate`\n* `recipient-finish-later`\n* `click-agreed`\n* `click-declined`\n',
            ),
          ),
        ),
        externalFolderId: v.optional(
          v.pipe(v.string(), v.description('The ID of an external folder.')),
        ),
        externalFolderLabel: v.optional(
          v.pipe(v.string(), v.description('The label for an external folder.')),
        ),
        groupIds: v.optional(v.pipe(v.array(v.string()), v.description(''))),
        includeCertSoapHeader: v.optional(v.pipe(v.string(), v.description(''))),
        includeCertificateOfCompletion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the Connect Service includes the Certificate of Completion with completed envelopes. ',
            ),
          ),
        ),
        includeDocumentFields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When **true,** the Document Fields associated with the envelope's documents are included in the notification messages. Document Fields are optional custom name-value pairs added to documents using the API. ",
            ),
          ),
        ),
        includeDocuments: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        includeEnvelopeVoidReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** if the envelope is voided, the Connect Service notification will include the void reason, as entered by the person that voided the envelope. ',
            ),
          ),
        ),
        includeHMAC: v.optional(v.pipe(v.string(), v.description(''))),
        includeOAuth: v.optional(v.pipe(v.string(), v.description(''))),
        includeSenderAccountasCustomField: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** Connect will include the sender account as Custom Field in the data.',
            ),
          ),
        ),
        includeTimeZoneInformation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** Connect will include the envelope time zone information.',
            ),
          ),
        ),
        integratorManaged: v.optional(v.pipe(v.string(), v.description(''))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the Connect configuration.\n\nThis property is required.'),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The password for the Connect configuration.\n\nThis property is not used for the `createHistoricalEnvelopePublishTransaction` endpoint.\n',
            ),
          ),
        ),
        recipientEvents: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of recipient event statuses that will trigger Connect to send notifications to your webhook listener at the URL endpoint specified in the `url` property. \n\nWhen using any of [the legacy event message formats](/platform/webhooks/connect/legacy-message-formats/), you must include either the `envelopeEvents` property or the `recipientEvents` property. If you are instead using the [JSON SIM event model](/platform/webhooks/connect/improved-json-sim-event-model/), use the `events` property.\n\nThe [possible event statuses](/platform/webhooks/connect/event-triggers/) are:\n\n* `Sent`\n* `AutoResponded`\n* `Delivered`\n* `Completed`\n* `Declined`\n* `AuthenticationFailed`\n\n**Note:** These values are case-sensitive.',
            ),
          ),
        ),
        requireMutualTls: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** [Mutual TLS](/platform/webhooks/mutual-tls/) authentication is enabled.',
            ),
          ),
        ),
        requiresAcknowledgement: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** event delivery acknowledgements are enabled for your Connect configuration.\n\nDocuSign Connect awaits a valid 200 response from your application acknowledging that it received a message. If you do not acknowledge receiving an event notification message within 100 seconds, DocuSign treats the message as a failure and places it into a failure queue. It is imperative that you acknowledge successful receipt of Connect events as they occur by sending a 200 event back.\n\n#### When **true** and Send Individual Messages (SIM) mode is activated\n\nIf the HTTP status response to a notification message is not in the range of 200-299,\nthen the message delivery failed, and the configuration is marked as down.\n\nThe message will be queued and retried once per day.\nWhile a Connect configuration is marked down, subsequent notifications will not be tried. Instead they will be immediately queued with the reason `Pending`.\nWhen a message succeeds, all queued messages for the configuration will be tried immediately, in order.\n\nThere is a maximum of ten retries. Alternately, you can use **Republish Connect Information** to manually republish the notification.\n\n#### When **true** and SIM mode is not activated\n\nIf the HTTP Status response to a notification message is not in the range of 200-299,  then the message delivery failed, and the message is queued.\n\nThe message will be retried after at least a day the next time a subsequent message is successfully sent to this configuration (subscription).  Subsequent notifications will be tried when they occur.\nThere is a maximum of ten retries. Alternately, you can use **Republish Connect Information** to manually republish the notification.\n\n#### When **false**\n\nWhen `requiresAcknowledgement` is set to **false** and you do not acknowledge receiving an event notification message within 100 seconds, DocuSign treats the message as a failure and determines that the server is unavailable. It does not retry to send the notification message, and you must handle the failure manually.\n\n',
            ),
          ),
        ),
        salesforceApiVersion: v.optional(
          v.pipe(
            v.string(),
            v.description('The version of the Salesforce API that you are using.'),
          ),
        ),
        salesforceAuthcode: v.optional(v.pipe(v.string(), v.description(''))),
        salesforceCallBackUrl: v.optional(v.pipe(v.string(), v.description(''))),
        salesforceDocumentsAsContentFiles: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** DocuSign can use documents in your Salesforce account for sending and signing.',
            ),
          ),
        ),
        senderOverride: v.optional(v.pipe(v.string(), v.description(''))),
        senderSelectableItems: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'This property sets the items that are available for selection when adding or editing Connect objects. ',
            ),
          ),
        ),
        sfObjects: v.optional(
          v.pipe(
            v.array(ConnectSalesforceObjectSchema),
            v.description('An array of Salesforce objects.'),
          ),
        ),
        signMessageWithX509Certificate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When **true,** Mutual TLS will be enabled for notifications. Mutual TLS must be initiated by the listener (the customer's web server) during the TLS handshake protocol. ",
            ),
          ),
        ),
        soapNamespace: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The namespace of the SOAP interface.\n\n**Note:** If `useSoapInterface` is set to **true,** you must set this value.',
            ),
          ),
        ),
        urlToPublishTo: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The web address of the listener or retrieving service endpoint. It must be an HTTPS URL.',
            ),
          ),
        ),
        useSoapInterface: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the notifications are sent to your endpoint as SOAP requests. ',
            ),
          ),
        ),
        userIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A comma-separated list of user IDs. This sets the users associated with the tracked envelope and recipient events. When a tracked event occurs for a set user, the a notification message is sent to your Connect listener.\n\nBy default, the users will be included in the configuration. If you want to exclude the users, set the `allUsersExcept` property to **true.**\n\n**Note:** If `allUsers` is set to `false`, then you must provide a list of user IDs.',
            ),
          ),
        ),
        userName: v.optional(v.pipe(v.string(), v.description('The name of the user.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdConnect: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        allUsers: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the tracked envelope and recipient events for all users, including users that are added a later time, are sent through Connect. The default value is **false.**\n\n**Note:** If this property is **false,** make sure you set the `userIds` property to a non-empty array of user IDs.',
            ),
          ),
        ),
        allUsersExcept: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This flag allows you to toggle between including and excluding specified users from the configuration. When **false,** the users corresponding to the IDs in `userIds` will be included in the configuration. Conversely, when **true,** the users will be excluded from the configuration. The default value is **false.**',
            ),
          ),
        ),
        allowEnvelopePublish: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Set this value to **true** to enable the webhook. The default property is **false.**',
            ),
          ),
        ),
        allowSalesforcePublish: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** DocuSign sends data to the designated Salesforce account through Connect. The default value is **true.**',
            ),
          ),
        ),
        configurationType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of the configuration. Valid values:\n\n* `custom`: Creates an account-level configuration\n* `customrecipient`: Creates a Recipient Connect configuration\n* `salesforce`\n* `eOriginal`\n\nThis property is required.',
            ),
          ),
        ),
        connectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The DocuSign-generated ID for the Connect configuration.\n\nThis property is read-only.',
            ),
          ),
        ),
        deliveryMode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The delivery mode of the configuration. Valid values:\n\n* `SIM`\n* `Aggregate`',
            ),
          ),
        ),
        disabledBy: v.optional(v.pipe(v.string(), v.description(''))),
        enableLog: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** Connect logging is turned on. DocuSign recommends that you enable this functionality to help troubleshoot any issues. \n\nYou can have a maximum of 100 active logs in your account. You can view the entries in active logs in the **Logs** tab in the Connect console.',
            ),
          ),
        ),
        envelopeEvents: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of envelope-level event statuses that will trigger Connect to send updates to the endpoint specified in the `url` property.\n\nWhen using any of [the legacy event message formats](/platform/webhooks/connect/legacy-message-formats/), you must include either the `envelopeEvents` property or the `recipientEvents` property. If you are instead using the [JSON SIM event model](]/platform/webhooks/connect/improved-json-sim-event-model/), use the `events` property.\n\nThe [possible event statuses](/platform/webhooks/connect/event-triggers/) are:\n\n* `Sent`\n* `Delivered`\n* `Completed`\n* `Declined`\n* `Voided`\n\n**Note:** These values are case-sensitive.',
            ),
          ),
        ),
        eventData: v.optional(ConnectEventDataSchema),
        events: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A comma-separated list of envelope-level event statuses that will trigger Connect to send updates to the endpoint specified in the `urlToPublishTo` property.\n\nSet this property when you are using the [JSON SIM event model](/platform/webhooks/connect/improved-json-sim-event-model/). If you are instead using any of [the legacy event message formats](/platform/webhooks/connect/legacy-message-formats/), set either the `envelopeEvents` property or the `recipientEvents` property.\n\nThe [possible event statuses](/platform/webhooks/connect/improved-json-sim-event-model/#eventreference) are:\n\n* `envelope-created`\n* `envelope-sent`\n* `envelope-resent`\n* `envelope-delivered`\n* `envelope-completed`\n* `envelope-declined`\n* `envelope-voided`\n* `recipient-authenticationfailed`\n* `recipient-autoresponded`\n* `recipient-declined`\n* `recipient-delivered`\n* `recipient-completed`\n* `recipient-sent`\n* `recipient-resent`\n* `template-created`\n* `template-modified`\n* `template-deleted`\n* `envelope-corrected`\n* `envelope-purge`\n* `envelope-deleted`\n* `envelope-discard`\n* `recipient-reassign`\n* `recipient-delegate`\n* `recipient-finish-later`\n* `click-agreed`\n* `click-declined`\n',
            ),
          ),
        ),
        externalFolderId: v.optional(
          v.pipe(v.string(), v.description('The ID of an external folder.')),
        ),
        externalFolderLabel: v.optional(
          v.pipe(v.string(), v.description('The label for an external folder.')),
        ),
        groupIds: v.optional(v.pipe(v.array(v.string()), v.description(''))),
        includeCertSoapHeader: v.optional(v.pipe(v.string(), v.description(''))),
        includeCertificateOfCompletion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the Connect Service includes the Certificate of Completion with completed envelopes. ',
            ),
          ),
        ),
        includeDocumentFields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When **true,** the Document Fields associated with the envelope's documents are included in the notification messages. Document Fields are optional custom name-value pairs added to documents using the API. ",
            ),
          ),
        ),
        includeDocuments: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        includeEnvelopeVoidReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** if the envelope is voided, the Connect Service notification will include the void reason, as entered by the person that voided the envelope. ',
            ),
          ),
        ),
        includeHMAC: v.optional(v.pipe(v.string(), v.description(''))),
        includeOAuth: v.optional(v.pipe(v.string(), v.description(''))),
        includeSenderAccountasCustomField: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** Connect will include the sender account as Custom Field in the data.',
            ),
          ),
        ),
        includeTimeZoneInformation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** Connect will include the envelope time zone information.',
            ),
          ),
        ),
        integratorManaged: v.optional(v.pipe(v.string(), v.description(''))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the Connect configuration.\n\nThis property is required.'),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The password for the Connect configuration.\n\nThis property is not used for the `createHistoricalEnvelopePublishTransaction` endpoint.\n',
            ),
          ),
        ),
        recipientEvents: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of recipient event statuses that will trigger Connect to send notifications to your webhook listener at the URL endpoint specified in the `url` property. \n\nWhen using any of [the legacy event message formats](/platform/webhooks/connect/legacy-message-formats/), you must include either the `envelopeEvents` property or the `recipientEvents` property. If you are instead using the [JSON SIM event model](/platform/webhooks/connect/improved-json-sim-event-model/), use the `events` property.\n\nThe [possible event statuses](/platform/webhooks/connect/event-triggers/) are:\n\n* `Sent`\n* `AutoResponded`\n* `Delivered`\n* `Completed`\n* `Declined`\n* `AuthenticationFailed`\n\n**Note:** These values are case-sensitive.',
            ),
          ),
        ),
        requireMutualTls: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** [Mutual TLS](/platform/webhooks/mutual-tls/) authentication is enabled.',
            ),
          ),
        ),
        requiresAcknowledgement: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** event delivery acknowledgements are enabled for your Connect configuration.\n\nDocuSign Connect awaits a valid 200 response from your application acknowledging that it received a message. If you do not acknowledge receiving an event notification message within 100 seconds, DocuSign treats the message as a failure and places it into a failure queue. It is imperative that you acknowledge successful receipt of Connect events as they occur by sending a 200 event back.\n\n#### When **true** and Send Individual Messages (SIM) mode is activated\n\nIf the HTTP status response to a notification message is not in the range of 200-299,\nthen the message delivery failed, and the configuration is marked as down.\n\nThe message will be queued and retried once per day.\nWhile a Connect configuration is marked down, subsequent notifications will not be tried. Instead they will be immediately queued with the reason `Pending`.\nWhen a message succeeds, all queued messages for the configuration will be tried immediately, in order.\n\nThere is a maximum of ten retries. Alternately, you can use **Republish Connect Information** to manually republish the notification.\n\n#### When **true** and SIM mode is not activated\n\nIf the HTTP Status response to a notification message is not in the range of 200-299,  then the message delivery failed, and the message is queued.\n\nThe message will be retried after at least a day the next time a subsequent message is successfully sent to this configuration (subscription).  Subsequent notifications will be tried when they occur.\nThere is a maximum of ten retries. Alternately, you can use **Republish Connect Information** to manually republish the notification.\n\n#### When **false**\n\nWhen `requiresAcknowledgement` is set to **false** and you do not acknowledge receiving an event notification message within 100 seconds, DocuSign treats the message as a failure and determines that the server is unavailable. It does not retry to send the notification message, and you must handle the failure manually.\n\n',
            ),
          ),
        ),
        salesforceApiVersion: v.optional(
          v.pipe(
            v.string(),
            v.description('The version of the Salesforce API that you are using.'),
          ),
        ),
        salesforceAuthcode: v.optional(v.pipe(v.string(), v.description(''))),
        salesforceCallBackUrl: v.optional(v.pipe(v.string(), v.description(''))),
        salesforceDocumentsAsContentFiles: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** DocuSign can use documents in your Salesforce account for sending and signing.',
            ),
          ),
        ),
        senderOverride: v.optional(v.pipe(v.string(), v.description(''))),
        senderSelectableItems: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'This property sets the items that are available for selection when adding or editing Connect objects. ',
            ),
          ),
        ),
        sfObjects: v.optional(
          v.pipe(
            v.array(ConnectSalesforceObjectSchema),
            v.description('An array of Salesforce objects.'),
          ),
        ),
        signMessageWithX509Certificate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When **true,** Mutual TLS will be enabled for notifications. Mutual TLS must be initiated by the listener (the customer's web server) during the TLS handshake protocol. ",
            ),
          ),
        ),
        soapNamespace: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The namespace of the SOAP interface.\n\n**Note:** If `useSoapInterface` is set to **true,** you must set this value.',
            ),
          ),
        ),
        urlToPublishTo: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The web address of the listener or retrieving service endpoint. It must be an HTTPS URL.',
            ),
          ),
        ),
        useSoapInterface: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the notifications are sent to your endpoint as SOAP requests. ',
            ),
          ),
        ),
        userIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A comma-separated list of user IDs. This sets the users associated with the tracked envelope and recipient events. When a tracked event occurs for a set user, the a notification message is sent to your Connect listener.\n\nBy default, the users will be included in the configuration. If you want to exclude the users, set the `allUsersExcept` property to **true.**\n\n**Note:** If `allUsers` is set to `false`, then you must provide a list of user IDs.',
            ),
          ),
        ),
        userName: v.optional(v.pipe(v.string(), v.description('The name of the user.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdConnectEnvelopesPublishHistorical: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        config: v.optional(ConnectCustomConfigurationSchema),
        envelopes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of envelope IDs as comma-separated strings. This property is required.\n\nFor example: `["4280f274-xxxx-xxxx-xxxx-b218b7eeda08","9586h293-xxxx-xxxx-xxxx-m923b8opre71","2347w948-xxxx-xxxx-xxxx-t096b8krno89"]`',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdConnectEnvelopesRetryQueue: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of envelope GUIDs.\n\nExample: `93be49ab-xxxx-xxxx-xxxx-f752070d71ec`\n',
            ),
          ),
        ),
        synchronous: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Must be **false.** Setting this property to any other value will result in errors.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdConnectEnvelopesEnvelopeIdRetryQueue: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdConnectFailures: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        from_date: v.optional(v.string()),
        to_date: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdConnectFailuresFailureId: t.procedure
    .input(v.object({ accountId: v.string(), failureId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdConnectLogs: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        from_date: v.optional(v.string()),
        to_date: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdConnectLogs: t.procedure
    .input(v.object({ accountId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdConnectLogsLogId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        logId: v.string(),
        additional_info: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdConnectLogsLogId: t.procedure
    .input(v.object({ accountId: v.string(), logId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdConnectOauth: t.procedure
    .input(v.object({ accountId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdConnectOauth: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        authorizationServerUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The token URL for your authorization server or OAuth service.\n\nThis property is required.',
            ),
          ),
        ),
        clientId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The client ID assigned to your app by your authorization server or OAuth service.\n\nThis property is required.',
            ),
          ),
        ),
        clientSecret: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The secret value provided by your authorization server.\n\nThis property is required.',
            ),
          ),
        ),
        customParameters: v.optional(v.pipe(v.string(), v.description(''))),
        scope: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The scopes that your app will request from the authorization server.\n\nThis property is optional.\n\n**Note:** If you are using Azure, this value is the application ID URI of the secified resource affixed with the `.default`. For example: `api://{{clientId}}/.default`',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdConnectOauth: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        authorizationServerUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The token URL for your authorization server or OAuth service.\n\nThis property is required.',
            ),
          ),
        ),
        clientId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The client ID assigned to your app by your authorization server or OAuth service.\n\nThis property is required.',
            ),
          ),
        ),
        clientSecret: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The secret value provided by your authorization server.\n\nThis property is required.',
            ),
          ),
        ),
        customParameters: v.optional(v.pipe(v.string(), v.description(''))),
        scope: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The scopes that your app will request from the authorization server.\n\nThis property is optional.\n\n**Note:** If you are using Azure, this value is the application ID URI of the secified resource affixed with the `.default`. For example: `api://{{clientId}}/.default`',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdConnectOauth: t.procedure
    .input(v.object({ accountId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdConnectConnectId: t.procedure
    .input(v.object({ accountId: v.string(), connectId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdConnectConnectId: t.procedure
    .input(v.object({ accountId: v.string(), connectId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdConnectConnectIdAllUsers: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        connectId: v.string(),
        count: v.optional(v.string()),
        domain_users_only: v.optional(v.string()),
        email_substring: v.optional(v.string()),
        start_position: v.optional(v.string()),
        status: v.optional(v.string()),
        user_name_substring: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdConnectConnectIdUsers: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        connectId: v.string(),
        count: v.optional(v.string()),
        email_substring: v.optional(v.string()),
        list_included_users: v.optional(v.string()),
        start_position: v.optional(v.string()),
        status: v.optional(v.string()),
        user_name_substring: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdConsumerDisclosure: t.procedure
    .input(v.object({ accountId: v.string(), langCode: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdConsumerDisclosureLangCode: t.procedure
    .input(v.object({ accountId: v.string(), langCode: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdConsumerDisclosureLangCode: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        langCode: v.string(),
        include_metadata: v.optional(v.string()),
        accountEsignId: v.optional(
          v.pipe(
            v.string(),
            v.description('The GUID of the account associated with the consumer disclosure.'),
          ),
        ),
        allowCDWithdraw: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the customer can withdraw their consent to the consumer disclosure when they decline to sign documents. If these recipients sign documents sent to them from your account in the future, they will be required to agree to the terms in the disclosure. The default value is **false.**\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        allowCDWithdrawMetadata: v.optional(SettingsMetadataSchema),
        changeEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If the customer needs to change their email address, this is the email address to which they should the change request.\n\nMaximum length: 100 characters.',
            ),
          ),
        ),
        changeEmailOther: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Other information about the requirements for the user to change their email address.\n\nMaximum length: 255 characters.\n\nExample: \n\n`We do not require any other information from you to change your email address.`',
            ),
          ),
        ),
        companyName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Specifies the company name used in the disclosure. The default value is the account name.\n\nHowever, if your account uses signing brands that specify a company name, you can substitute the brand's company name by setting the `useBrand` property to **true.** Whenever an envelope is sent from the account that uses a signing brand with a specified `companyName`, that value is used in email notifications and in the signing experience.\n\n**Note:** This substitution only works if you use the default legal disclosure or if you apply the `companyName` to the merge fields in a custom ERSD. You must also set the value of the `useBrand` property to **true.**",
            ),
          ),
        ),
        companyPhone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The phone number of the company associated with the consumer disclosure, as a free-formatted string.',
            ),
          ),
        ),
        copyCostPerPage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The cost per page if the customer requests paper copies.\n\nExample: \n\n`0.0000`',
            ),
          ),
        ),
        copyFeeCollectionMethod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the fee collection method for cases in which the customer requires paper copies of the document.\n\nMaximum length: 255 characters.\n\nExample: \n\n`We will bill you for any fees at that time, if any.`',
            ),
          ),
        ),
        copyRequestEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address to which the customer should send a request for copies of a document.\n\nMaximum length: 100 characters.',
            ),
          ),
        ),
        custom: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the consumer disclosure is a custom disclosure. The default is **false.**',
            ),
          ),
        ),
        enableEsign: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true** (default), indicates that eSign is enabled.'),
          ),
        ),
        esignAgreement: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The final, assembled text of the Electronic Record and Signature Disclosure that includes the appropriate `companyName` and other specifics. It also includes the HTML tags used for formatting.',
            ),
          ),
        ),
        esignText: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The template for the Electronic Record and Signature Disclosure, which contains placeholders for information such as the `companyName`. It also includes the HTML tags used for formatting.\n\n**Note:** If you are switching to or updating a custom disclosure, you can edit both the text and the HTML formatting.',
            ),
          ),
        ),
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The code for the language version of the disclosure. The following languages are supported:\n\n- Arabic (`ar`)\n- Bulgarian (`bg`)\n- Czech (`cs`)\n- Chinese Simplified (`zh_CN`)\n- Chinese Traditional (`zh_TW`)\n- Croatian (`hr`)\n- Danish (`da`)\n- Dutch (`nl`)\n- English US (`en`)\n- English UK (`en_GB`)\n- Estonian (`et`)\n- Farsi (`fa`)\n- Finnish (`fi`)\n- French (`fr`)\n- French Canadian (`fr_CA`)\n- German (`de`)\n- Greek (`el`)\n- Hebrew (`he`)\n- Hindi (`hi`)\n- Hungarian (`hu`)\n- Bahasa Indonesian (`id`)\n- Italian (`it`)\n- Japanese (`ja`)\n- Korean (`ko`)\n- Latvian (`lv`)\n- Lithuanian (`lt`)\n- Bahasa Melayu (`ms`)\n- Norwegian (`no`)\n- Polish (`pl`)\n- Portuguese (`pt`)\n- Portuguese Brazil (`pt_BR`)\n- Romanian (`ro`)\n- Russian (`ru`)\n- Serbian (`sr`)\n- Slovak (`sk`)\n- Slovenian (`sl`)\n- Spanish (`es`)\n- Spanish Latin America (`es_MX`)\n- Swedish (`sv`)\n- Thai (`th`)\n- Turkish (`tr`)\n- Ukrainian (`uk`) \n- Vietnamese (`vi`)\n\nAdditionally, you can automatically detect the browser language being used by the viewer and display the disclosure in that language by setting the value to `browser`.',
            ),
          ),
        ),
        mustAgreeToEsign: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When **true,** the  recipient must agree to the consumer disclosure. The value of this property is read-only. It is calculated based on the account setting `consumerDisclosureFrequency` and the user's actions.",
            ),
          ),
        ),
        pdfId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '**Deprecated.** \n\nThe `pdfId` property in the consumer_disclosure PUT request is deprecated. For security reasons going forward, any value provided in the request packet must be ignored. ',
            ),
          ),
        ),
        useBrand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** specifies that the company name in the signing brand is used for the disclosure. Whenever an envelope is sent from the account that uses a signing brand with a specified company name, that value is used in email notifications and in the signing experience.  \n\nWhen **false** (default), or if the signing brand does not specify a company name, the account name is used instead.\n\n**Note:** This substitution only works if you use the default legal disclosure or if you apply the `companyName` to the merge fields in a custom ERSD. ',
            ),
          ),
        ),
        useConsumerDisclosureWithinAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** specifies that recipients in the same account as the sender must agree to eSign an Electronic Record and Signature Disclosure Statement.',
            ),
          ),
        ),
        useConsumerDisclosureWithinAccountMetadata: v.optional(SettingsMetadataSchema),
        withdrawAddressLine1: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contains the first address line of the postal address to which a customer can send a consent withdrawal notification.\n\nMaximum length: 100 characters. ',
            ),
          ),
        ),
        withdrawAddressLine2: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contains the second address line of the postal address to which a customer can send a consent withdrawal notification.\n\nMaximum length: 100 characters. ',
            ),
          ),
        ),
        withdrawByEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true** (default), indicates that the customer can withdraw consent by email.',
            ),
          ),
        ),
        withdrawByMail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the customer can withdraw consent by postal mail. The default is **false.**',
            ),
          ),
        ),
        withdrawByPhone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the customer can withdraw consent by phone. The default is **false.**',
            ),
          ),
        ),
        withdrawCity: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contains the city of the postal address to which a customer can send a consent withdrawal notification.\n\nMaximum length: 50 characters. ',
            ),
          ),
        ),
        withdrawConsequences: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Text indicating the consequences of withdrawing consent.\n\nMaximum length: 255 characters.',
            ),
          ),
        ),
        withdrawEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contains the email address to which a customer can send a consent withdrawal notification.\n\nMaximum length: 100 characters. ',
            ),
          ),
        ),
        withdrawOther: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contains any other information needed to withdraw consent.\n\nMaximum length: 255 characters.\n\nExample:\n\n`We do not need any other information from you to withdraw consent.`',
            ),
          ),
        ),
        withdrawPhone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contains the phone number that a customer can call to register consent withdrawal notification as a free-formatted string.\n\nMaximum length: 20 characters. ',
            ),
          ),
        ),
        withdrawPostalCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contains the postal code of the postal address to which a customer can send a consent withdrawal notification.\n\nMaximum length: 20 characters. ',
            ),
          ),
        ),
        withdrawState: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contains the state of the postal address to which a customer can send a consent withdrawal notification.\n\nExample: `PA`',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdContacts: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        contactList: v.optional(
          v.pipe(v.array(ContactSchema), v.description('A list of contacts.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdContacts: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        contactList: v.optional(
          v.pipe(v.array(ContactSchema), v.description('A list of contacts.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdContacts: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        contactList: v.optional(
          v.pipe(v.array(ContactSchema), v.description('A list of contacts.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdContactsContactId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        contactId: v.string(),
        cloud_provider: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdContactsContactId: t.procedure
    .input(v.object({ accountId: v.string(), contactId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdCustomFields: t.procedure
    .input(v.object({ accountId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdCustomFields: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        apply_to_templates: v.optional(v.string()),
        customFieldType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of custom field. Valid values are:\n\n- `text` (default)\n- `list`',
            ),
          ),
        ),
        errorDetails: v.optional(ErrorDetailsSchema),
        fieldId: v.optional(v.pipe(v.string(), v.description('The ID of the custom field.'))),
        listItems: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'For a list custom field, this is an array of strings that represent the items in a list. \n\nMaximum Length: 2,000 characters.',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the custom field.'))),
        required: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** the signer must complete the custom field.'),
          ),
        ),
        show: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the custom field displays at the top of the Certificate of Completion.',
            ),
          ),
        ),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the value of the custom field. \n\nMaximum Length: 2,000 characters.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdCustomFieldsCustomFieldId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        customFieldId: v.string(),
        apply_to_templates: v.optional(v.string()),
        customFieldType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of custom field. Valid values are:\n\n- `text` (default)\n- `list`',
            ),
          ),
        ),
        errorDetails: v.optional(ErrorDetailsSchema),
        fieldId: v.optional(v.pipe(v.string(), v.description('The ID of the custom field.'))),
        listItems: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'For a list custom field, this is an array of strings that represent the items in a list. \n\nMaximum Length: 2,000 characters.',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the custom field.'))),
        required: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** the signer must complete the custom field.'),
          ),
        ),
        show: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the custom field displays at the top of the Certificate of Completion.',
            ),
          ),
        ),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the value of the custom field. \n\nMaximum Length: 2,000 characters.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdCustomFieldsCustomFieldId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        customFieldId: v.string(),
        apply_to_templates: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopes: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        ac_status: v.optional(v.string()),
        block: v.optional(v.string()),
        cdse_mode: v.optional(v.string()),
        continuation_token: v.optional(v.string()),
        count: v.optional(v.string()),
        custom_field: v.optional(v.string()),
        email: v.optional(v.string()),
        envelope_ids: v.optional(v.string()),
        exclude: v.optional(v.string()),
        folder_ids: v.optional(v.string()),
        folder_types: v.optional(v.string()),
        from_date: v.optional(v.string()),
        from_to_status: v.optional(v.string()),
        include: v.optional(v.string()),
        include_purge_information: v.optional(v.string()),
        intersecting_folder_ids: v.optional(v.string()),
        last_queried_date: v.optional(v.string()),
        order: v.optional(v.string()),
        order_by: v.optional(v.string()),
        powerformids: v.optional(v.string()),
        query_budget: v.optional(v.string()),
        requester_date_format: v.optional(v.string()),
        search_text: v.optional(v.string()),
        start_position: v.optional(v.string()),
        status: v.optional(v.string()),
        to_date: v.optional(v.string()),
        transaction_ids: v.optional(v.string()),
        user_filter: v.optional(v.string()),
        user_id: v.optional(v.string()),
        user_name: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopes: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        cdse_mode: v.optional(v.string()),
        change_routing_order: v.optional(v.string()),
        completed_documents_only: v.optional(v.string()),
        merge_roles_on_draft: v.optional(v.string()),
        accessControlListBase64: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        accessibility: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sets the document reading zones for screen reader applications.  This element can only be used if Document Accessibility is enabled for the account.\n\n**Note:** This information is currently generated from the DocuSign web console by setting the reading zones when creating a template, exporting the reading zone string information, and adding it here.',
            ),
          ),
        ),
        allowComments: v.optional(
          v.pipe(v.string(), v.description('When **true,** comments are allowed on the envelope.')),
        ),
        allowMarkup: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the Document Markup feature is enabled.\n\n**Note:**  To use this feature, Document Markup must be enabled at both the account and envelope levels. Only Admin users can change this setting at the account level.\n',
            ),
          ),
        ),
        allowReassign: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the recipient can redirect an envelope to a more appropriate recipient.',
            ),
          ),
        ),
        allowRecipientRecursion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** this enables the Recursive Recipients feature and allows a recipient to appear more than once in the routing order.',
            ),
          ),
        ),
        allowViewHistory: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** users can view the history of the envelope.'),
          ),
        ),
        anySigner: v.optional(
          v.pipe(
            v.string(),
            v.description('Deprecated. This feature has been replaced by signing groups.'),
          ),
        ),
        asynchronous: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the envelope is queued for\nprocessing and the value of the `status` property\nis set to `Processing`. Additionally, GET status\ncalls return `Processing` until completed.\n\n\n**Note:** A `transactionId` is required for this\ncall to work correctly. When the envelope is\ncreated, the status is `Processing` and an\n`envelopeId` is not returned in the response. To\nget the `envelopeId`, use a GET envelope query by\nusing the\n[transactionId](/docs/esign-rest-api/reference/envelopes/envelopes/create/) or by checking the\nConnect notification.',
            ),
          ),
        ),
        attachments: v.optional(
          v.pipe(
            v.array(AttachmentSchema),
            v.description(
              'An array of attachment objects containing details about any envelope attachments.',
            ),
          ),
        ),
        attachmentsUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving the envelope attachments.')),
        ),
        authoritativeCopy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** marks all of the documents in the envelope as authoritative copies.\n\n**Note:** You can override this value for a specific document. For example, you can set the `authoritativeCopy` property to **true** at the envelope level, but turn it off for a single document by setting the `authoritativeCopy` property for the document to **false.**',
            ),
          ),
        ),
        authoritativeCopyDefault: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The default `authoritativeCopy` setting for documents in this envelope that do not have `authoritativeCopy` set.\nIf this property is not set, each document defaults to the envelope's `authoritativeCopy`.",
            ),
          ),
        ),
        autoNavigation: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** autonavigation is set for the recipient.\n'),
          ),
        ),
        brandId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the brand, or text and formatting, to use for the envelope. To use brands, account branding must be enabled for the account.\n\n**Note:** When creating an envelope using a branded template, include this value to ensure that the brand is applied.',
            ),
          ),
        ),
        brandLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the `brandId` for the envelope is locked and senders cannot change the brand used for the envelope.',
            ),
          ),
        ),
        burnDefaultTabData: v.optional(v.pipe(v.string(), v.description(''))),
        certificateUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving certificate information.')),
        ),
        completedDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the envelope was completed.')),
        ),
        compositeTemplates: v.optional(
          v.pipe(
            v.array(CompositeTemplateSchema),
            v.description(
              'A complex type that can be added to create envelopes from a combination of DocuSign templates and PDF forms. The basic envelope remains the same, while the Composite Template adds new document and template overlays into the envelope. There can be any number of Composite Template structures in the envelope.',
            ),
          ),
        ),
        copyRecipientData: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This value is only applicable when copying an existing envelope. Provide the ID of the envelope to clone in `envelopeId`.\n\nWhen **true,** the recipient field values of the existing envelope are included. Only values from data entry fields, like checkboxes and radio buttons, will be copied. Fields that require an action, like signatures and initials, will not be included.',
            ),
          ),
        ),
        createdDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the envelope was created.')),
        ),
        customFields: v.optional(AccountCustomFieldsSchema),
        customFieldsUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving custom fields.')),
        ),
        declinedDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('The date and time that the recipient declined the envelope.'),
          ),
        ),
        deletedDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the envelope was deleted.')),
        ),
        deliveredDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date and time that the envelope was delivered to the recipient. This property is read-only.',
            ),
          ),
        ),
        disableResponsiveDocument: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the responsive document feature is turned off for the envelope.',
            ),
          ),
        ),
        documentBase64: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The document's bytes. This field can be used to include a base64 version of the document bytes within an envelope definition instead of sending the document using a multi-part HTTP request. The maximum document size is smaller if this field is used due to the overhead of the base64 encoding.",
            ),
          ),
        ),
        documents: v.optional(
          v.pipe(
            v.array(DocumentSchema),
            v.description(
              'A complex element that contains details about the documents associated with the envelope.',
            ),
          ),
        ),
        documentsCombinedUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for retrieving all of the documents associated with the envelope as a single PDF file.',
            ),
          ),
        ),
        documentsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for retrieving all of the documents associated with the envelope as separate files.',
            ),
          ),
        ),
        emailBlurb: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This optional element holds the body of the email message that is sent to all envelope recipients. \n\nMaximum Length: 10000 characters.',
            ),
          ),
        ),
        emailSettings: v.optional(EmailSettingsSchema),
        emailSubject: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The subject line of the email message that is sent to all recipients.\n\nFor information about adding merge field information to the email subject, see [Template Email Subject Merge Fields](/docs/esign-rest-api/reference/templates/templates/create/#template-email-subject-merge-fields).\n\n**Note:** The subject line is limited to 100 characters, including any merged fields.It is not truncated. It is an error if the text is longer than 100 characters.\n',
            ),
          ),
        ),
        enableWetSign: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the signer is allowed to print the document and sign it on paper.',
            ),
          ),
        ),
        enforceSignerVisibility: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** signers can only view the documents on which they have tabs. Recipients that have an administrative role (Agent, Editor, or Intermediaries) or informational role (Certified Deliveries or Carbon Copies) can always see all of the documents in an envelope, unless they are specifically excluded by using this setting when an envelope is sent. Documents that do not have tabs are always visible to all recipients, unless they are specifically excluded by using this setting when an envelope is sent.\n\n**Note:** To use this functionality, [Document Visibility][docviz] must be enabled for the account by making the account setting `allowDocumentVisibility` **true.**\n\n[docviz]: /docs/esign-rest-api/reference/envelopes/envelopedocumentvisibility/',
            ),
          ),
        ),
        envelopeAttachments: v.optional(
          v.pipe(
            v.array(AttachmentSchema),
            v.description(
              'An array of attachment objects that provide information about the attachments that are associated with the envelope.',
            ),
          ),
        ),
        envelopeCustomMetadata: v.optional(EnvelopeCustomMetadataSchema),
        envelopeDocuments: v.optional(
          v.pipe(
            v.array(EnvelopeDocumentSchema),
            v.description(
              'An array containing information about the documents that are included in the envelope.',
            ),
          ),
        ),
        envelopeId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The envelope ID.\n\nWhen used as a request body in [Envelopes: create](/docs/esign-rest-api/reference/envelopes/envelopes/create/), this is the ID of the envelope to clone.',
            ),
          ),
        ),
        envelopeIdStamping: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** [Envelope ID Stamping](https://support.docusign.com/en/guides/ndse-user-guide-set-advanced-document-options) is enabled.\nAfter a document or attachment is stamped with an Envelope ID,\nthe ID is seen by all recipients\nand becomes a permanent part of the document\nand cannot be removed.',
            ),
          ),
        ),
        envelopeLocation: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        envelopeMetadata: v.optional(EnvelopeMetadataSchema),
        envelopeUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving the envelope or envelopes.')),
        ),
        eventNotification: v.optional(EventNotificationSchema),
        expireAfter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        expireDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        expireEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        externalEnvelopeId: v.optional(
          v.pipe(v.string(), v.description('May contain an external identifier for the envelope.')),
        ),
        folders: v.optional(
          v.pipe(
            v.array(FolderSchema),
            v.description('An array of folders that the envelope belongs to.'),
          ),
        ),
        hasComments: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that users have added comments to the envelope.',
            ),
          ),
        ),
        hasFormDataChanged: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the form data associated with the envelope has changed since it was sent. When **false,** this property does not appear in the response.',
            ),
          ),
        ),
        hasWavFile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that a wave file (voice recording) is part of the envelope.',
            ),
          ),
        ),
        holder: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        initialSentDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the envelope was first sent.')),
        ),
        is21CFRPart11: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates compliance with United States Food and Drug Administration (FDA) regulations on electronic records and electronic signatures (ERES).',
            ),
          ),
        ),
        isDynamicEnvelope: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** indicates that the envelope is a dynamic envelope.'),
          ),
        ),
        isSignatureProviderEnvelope: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the envelope is a signature-provided envelope.',
            ),
          ),
        ),
        lastModifiedDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the item was last modified.')),
        ),
        location: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        lockInformation: v.optional(EnvelopeLocksSchema),
        messageLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** prevents senders from changing the contents of `emailBlurb` and `emailSubject` properties for the envelope. \n\nAdditionally, this prevents users from making changes to the contents of `emailBlurb` and `emailSubject` properties when correcting envelopes. \n\nHowever, if the `messageLock` node is set to **true** and the `emailSubject` property is empty, senders and correctors are able to add a subject to the envelope.',
            ),
          ),
        ),
        notification: v.optional(NotificationSchema),
        notificationUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving notifications.')),
        ),
        password: v.optional(
          v.pipe(v.string(), v.description("The user's encrypted password hash.")),
        ),
        powerForm: v.optional(PowerFormSchema),
        purgeCompletedDate: v.optional(
          v.pipe(v.string(), v.description('The date that a purge was completed.')),
        ),
        purgeRequestDate: v.optional(
          v.pipe(v.string(), v.description('The date that a purge was requested.')),
        ),
        purgeState: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Initiates a purge request. Valid values are:\n\n- `documents_queued`: Places envelope documents in the purge queue.\n- `documents_and_metadata_queued`: Places envelope documents\n   and metadata in the purge queue.\n- `documents_and_metadata_and_redact_queued`: Places envelope documents\n   and metadata in the purge queue and redacts personal information.\n\n**Related topics**\n\n- [Purging documents (eSingature Concepts)](/docs/esign-rest-api/esign101/concepts/documents/purging/)\n- [Purging documents in an envelope (blog post)](https://www.docusign.com/blog/developers/purging-documents-envelope)\n',
            ),
          ),
        ),
        recipientViewRequest: v.optional(RecipientViewRequestSchema),
        recipients: v.optional(EnvelopeRecipientsSchema),
        recipientsLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** prevents senders from changing, correcting, or deleting the recipient information for the envelope.',
            ),
          ),
        ),
        recipientsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contains a URI for an endpoint that you can use to retrieve the recipients.',
            ),
          ),
        ),
        sender: v.optional(UserInfoSchema),
        sentDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The UTC DateTime when the envelope was sent. This property is read-only.',
            ),
          ),
        ),
        signerCanSignOnMobile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** recipients can sign on a mobile device.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        signingLocation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the physical location where the signing takes place. It can have two enumeration values; `inPerson` and `online`. The default value is `online`.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates the envelope status. Valid values when creating an envelope are: \n\n* `created`: The envelope is created as a draft. It can be modified and sent later.\n* `sent`: The envelope will be sent to the recipients after the envelope is created.\n\nYou can query these additional statuses once the recipients have interacted with the envelope.\n\n* `completed`: The recipients have finished working with the envelope: the documents are signed and all required tabs are filled in.\n* `declined`: The envelope has been declined by the recipients.\n* `delivered`: The envelope has been delivered to the recipients.\n* `signed`: The envelope has been signed by the recipients.\n* `voided`: The envelope is no longer valid and recipients cannot access or sign the envelope.\n',
            ),
          ),
        ),
        statusChangedDateTime: v.optional(
          v.pipe(v.string(), v.description('The data and time that the status changed.')),
        ),
        statusDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The DateTime that the envelope changed status (i.e. was created or sent.)',
            ),
          ),
        ),
        templateId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the template. If a value is not provided, DocuSign generates a value. ',
            ),
          ),
        ),
        templateRoles: v.optional(
          v.pipe(
            v.array(TemplateRoleSchema),
            v.description(
              "This object specifies the template recipients. Each `roleName` in the template must have a recipient assigned to it. This object is comprised of the following elements:\n\n* `email`: The recipient's email address.\n* `name`: The recipient's name.\n* `roleName`: The template roleName associated with the recipient.\n* `clientUserId`: An optional property that specifies whether the recipient is embedded or remote. If the `clientUserId` is not null, then the recipient is embedded. Note that if a `clientUserId` is used and the account settings `signerMustHaveAccount` or `signerMustLoginToSign` are **true,** an error is generated on sending.\n* `defaultRecipient`: Optional, When **true,** this recipient is the default recipient and any tabs generated by the `transformPdfFields` option are mapped to this recipient.\n* `routingOrder`: This specifies the routing order of the recipient in the envelope.\n* `accessCode`: This optional element specifies the access code a recipient has to enter to validate the identity. Maximum Length: 50 characters.\n* `inPersonSignerName`: Optional. If the template role is an in-person signer, this is the full legal name of the signer. Maximum Length: 100 characters.\n* `emailNotification`: This is an optional complex element that has a role-specific `emailSubject`, `emailBody`, and `language`. It follows the same format as the `emailNotification` property for recipients.\n* `tabs`: This property enables the tab values to be specified for matching to tabs in the template.\n",
            ),
          ),
        ),
        templatesUri: v.optional(
          v.pipe(
            v.string(),
            v.description('The URI for retrieving any templates associated with the envelope.'),
          ),
        ),
        transactionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              " Used to identify an envelope. The ID is a sender-generated value and is valid in the DocuSign system for 7 days. DocuSign recommends that you use a transaction ID for offline signing to ensure that an envelope is not sent multiple times. You can use the `transactionId` property to determine an envelope's status (i.e. was it created or not) in cases where the Internet connection was lost before the envelope status was returned.",
            ),
          ),
        ),
        useDisclosure: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When **true,** the disclosure is shown to recipients in accordance with the account's Electronic Record and Signature Disclosure frequency setting. When **false,** the Electronic Record and Signature Disclosure is not shown to any envelope recipients. \n\nIf the `useDisclosure` property is not set, then the account's normal disclosure setting is used and the value of the `useDisclosure` property is not returned in responses when getting envelope information.",
            ),
          ),
        ),
        voidedDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('The date and time the envelope or template was voided.'),
          ),
        ),
        voidedReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason the envelope or template was voided.\n\n**Note:** The string is truncated to the first 200 characters.\n',
            ),
          ),
        ),
        workflow: v.optional(WorkflowSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesStatus: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        ac_status: v.optional(v.string()),
        block: v.optional(v.string()),
        count: v.optional(v.string()),
        email: v.optional(v.string()),
        envelope_ids: v.optional(v.string()),
        from_date: v.optional(v.string()),
        from_to_status: v.optional(v.string()),
        start_position: v.optional(v.string()),
        status: v.optional(v.string()),
        to_date: v.optional(v.string()),
        transaction_ids: v.optional(v.string()),
        user_name: v.optional(v.string()),
        envelopeIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of envelope IDs to include in the results.'),
          ),
        ),
        transactionIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A comma-separated list of transaction IDs to include in the results. Note that transaction IDs are valid for seven days.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesTransferRules: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        count: v.optional(v.string()),
        start_position: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesTransferRules: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        endPosition: v.optional(
          v.pipe(v.string(), v.description('The last index position in the result set. ')),
        ),
        envelopeTransferRules: v.optional(
          v.pipe(
            v.array(EnvelopeTransferRuleSchema),
            v.description('Contains information about a specific envelope transfer rule.'),
          ),
        ),
        nextUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for the next chunk of records based on the search request. It is `null` if this is the last set of results for the search. ',
            ),
          ),
        ),
        previousUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for the prior chunk of records based on the search request. It is `null` if this is the first set of results for the search. ',
            ),
          ),
        ),
        resultSetSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of results in this response. Because you can filter which entries are included in the response, this value is always less than or equal to the `totalSetSize`.',
            ),
          ),
        ),
        startPosition: v.optional(
          v.pipe(
            v.string(),
            v.description('The starting index position of the current result set.'),
          ),
        ),
        totalSetSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The total number of items in the result set. This value is always greater than or equal to the value of `resultSetSize`.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesTransferRules: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        carbonCopyOriginalOwner: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the original owner is added as a carbon copy recipient after envelope transfer. The default value is **false.**',
            ),
          ),
        ),
        enabled: v.optional(
          v.pipe(v.string(), v.description('When **true,** the envelope transfer rule is active.')),
        ),
        envelopeTransferRuleId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the envelope transfer rule. The system generates this ID when the rule is first created.',
            ),
          ),
        ),
        eventType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of envelope event that triggers the transfer. Valid values are:\n\n- `sent`\n- `before sent` \n- `completed`',
            ),
          ),
        ),
        fromGroups: v.optional(
          v.pipe(
            v.array(GroupSchema),
            v.description('Information about the group that triggers the transfer.'),
          ),
        ),
        fromUsers: v.optional(
          v.pipe(
            v.array(UserInformationSchema),
            v.description('Information about the user who triggers the transfer.'),
          ),
        ),
        modifiedDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The UTC DateTime when the envelope transfer rule was last modified. This property is read-only.',
            ),
          ),
        ),
        modifiedUser: v.optional(UserInformationSchema),
        toFolder: v.optional(FolderSchema),
        toUser: v.optional(UserInformationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesTransferRulesEnvelopeTransferRuleId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeTransferRuleId: v.string(),
        carbonCopyOriginalOwner: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the original owner is added as a carbon copy recipient after envelope transfer. The default value is **false.**',
            ),
          ),
        ),
        enabled: v.optional(
          v.pipe(v.string(), v.description('When **true,** the envelope transfer rule is active.')),
        ),
        eventType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of envelope event that triggers the transfer. Valid values are:\n\n- `sent`\n- `before sent` \n- `completed`',
            ),
          ),
        ),
        fromGroup: v.optional(GroupSchema),
        fromUser: v.optional(UserInformationSchema),
        modifiedDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The UTC DateTime when the envelope transfer rule was last modified. This property is read-only.',
            ),
          ),
        ),
        modifiedUser: v.optional(UserInformationSchema),
        toFolder: v.optional(FolderSchema),
        toUser: v.optional(UserInformationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesTransferRulesEnvelopeTransferRuleId: t.procedure
    .input(v.object({ accountId: v.string(), envelopeTransferRuleId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        advanced_update: v.optional(v.string()),
        include: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        advanced_update: v.optional(v.string()),
        resend_envelope: v.optional(v.string()),
        accessControlListBase64: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        allowComments: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** users can add comments to the documents in the envelope. For example, if a signer has a question about the text in the document, they can add a comment to the document.',
            ),
          ),
        ),
        allowMarkup: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the Document Markup feature is enabled.\n\n**Note:**  To use this feature, Document Markup must be enabled at both the account and envelope levels. Only Admin users can change this setting at the account level.\n',
            ),
          ),
        ),
        allowReassign: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the recipient can redirect an envelope to a more appropriate recipient.',
            ),
          ),
        ),
        allowViewHistory: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** recipients can view the history of the envelope.'),
          ),
        ),
        anySigner: v.optional(
          v.pipe(
            v.string(),
            v.description('Deprecated. This feature has been replaced by signing groups.'),
          ),
        ),
        asynchronous: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the envelope is queued for\nprocessing and the value of the `status` property\nis set to `Processing`. Additionally, GET status\ncalls return `Processing` until completed.\n\n\n**Note:** A `transactionId` is required for this\ncall to work correctly. When the envelope is\ncreated, the status is `Processing` and an\n`envelopeId` is not returned in the response. To\nget the `envelopeId`, use a GET envelope query by\nusing the\n[transactionId](/docs/esign-rest-api/reference/envelopes/envelopes/create/) or by checking the\nConnect notification.',
            ),
          ),
        ),
        attachmentsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contains a URL for retrieving the attachments that are associated with the envelope.',
            ),
          ),
        ),
        authoritativeCopy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** marks all of the documents in the envelope as authoritative copies.\n\n**Note:** You can override this value for a specific document. For example, you can set the `authoritativeCopy` property to **true** at the envelope level, but turn it off for a single document by setting the `authoritativeCopy` property for the document to **false.**',
            ),
          ),
        ),
        authoritativeCopyDefault: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The default `authoritativeCopy` setting for documents in this envelope that do not have `authoritativeCopy` set.\nIf this property is not set, each document defaults to the envelope's `authoritativeCopy`.",
            ),
          ),
        ),
        autoNavigation: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** autonavigation is set for the recipient.\n'),
          ),
        ),
        brandId: v.optional(v.pipe(v.string(), v.description('The ID of the brand.'))),
        brandLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the `brandId` for the envelope is locked and senders cannot change the brand used for the envelope.',
            ),
          ),
        ),
        burnDefaultTabData: v.optional(v.pipe(v.string(), v.description(''))),
        certificateUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving certificate information.')),
        ),
        completedDateTime: v.optional(
          v.pipe(v.string(), v.description('Specifies the date and time this item was completed.')),
        ),
        copyRecipientData: v.optional(v.pipe(v.string(), v.description(''))),
        createdDateTime: v.optional(
          v.pipe(v.string(), v.description('The UTC DateTime when the item was created.')),
        ),
        customFields: v.optional(AccountCustomFieldsSchema),
        customFieldsUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving custom fields.')),
        ),
        declinedDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date and time the recipient declined the document. This property is read-only.',
            ),
          ),
        ),
        deletedDateTime: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        deliveredDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date and time that the envelope was delivered to the recipient. This property is read-only.',
            ),
          ),
        ),
        disableResponsiveDocument: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** responsive documents are disabled for the envelope.'),
          ),
        ),
        documentBase64: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The document's bytes. This field can be used to include a base64 version of the document bytes within an envelope definition instead of sending the document using a multi-part HTTP request. The maximum document size is smaller if this field is used due to the overhead of the base64 encoding.",
            ),
          ),
        ),
        documentsCombinedUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for retrieving all of the documents associated with the envelope as a single PDF file.',
            ),
          ),
        ),
        documentsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for retrieving all of the documents associated with the envelope as separate files.',
            ),
          ),
        ),
        emailBlurb: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is the same as the email body. If specified it is included in email body for all envelope recipients.',
            ),
          ),
        ),
        emailSettings: v.optional(EmailSettingsSchema),
        emailSubject: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The subject line of the email message that is sent to all recipients.\n\nFor information about adding merge field information to the email subject, see [Template Email Subject Merge Fields](/docs/esign-rest-api/reference/templates/templates/create/#template-email-subject-merge-fields).\n\n**Note:** The subject line is limited to 100 characters, including any merged fields.It is not truncated. It is an error if the text is longer than 100 characters.\n',
            ),
          ),
        ),
        enableWetSign: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the signer is allowed to print the document and sign it on paper.',
            ),
          ),
        ),
        enforceSignerVisibility: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** signers can only view the documents on which they have tabs. Recipients that have an administrative role (Agent, Editor, or Intermediaries) or informational role (Certified Deliveries or Carbon Copies) can always see all of the documents in an envelope, unless they are specifically excluded by using this setting when an envelope is sent. Documents that do not have tabs are always visible to all recipients, unless they are specifically excluded by using this setting when an envelope is sent.\n\n**Note:** To use this functionality, [Document Visibility][docviz] must be enabled for the account by making the account setting `allowDocumentVisibility` **true.**\n\n[docviz]: /docs/esign-rest-api/reference/envelopes/envelopedocumentvisibility/',
            ),
          ),
        ),
        envelopeAttachments: v.optional(
          v.pipe(
            v.array(AttachmentSchema),
            v.description(
              'An array of attachment objects that provide information about the attachments that are associated with the envelope.',
            ),
          ),
        ),
        envelopeCustomMetadata: v.optional(EnvelopeCustomMetadataSchema),
        envelopeDocuments: v.optional(
          v.pipe(
            v.array(EnvelopeDocumentSchema),
            v.description(
              'An array containing information about the documents that are included in the envelope.',
            ),
          ),
        ),
        envelopeIdStamping: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** [Envelope ID Stamping](https://support.docusign.com/en/guides/ndse-user-guide-set-advanced-document-options) is enabled.\nAfter a document or attachment is stamped with an Envelope ID,\nthe ID is seen by all recipients\nand becomes a permanent part of the document\nand cannot be removed.',
            ),
          ),
        ),
        envelopeLocation: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        envelopeMetadata: v.optional(EnvelopeMetadataSchema),
        envelopeUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving the envelope or envelopes.')),
        ),
        expireAfter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        expireDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date and time that the envelope is set to expire. This value is determined by the `InitialSentDateTime` of the envelope and the `expireAfter` property of the `notification` object. (Note that the `expireAfter` property of the envelope itself is not used.)\n',
            ),
          ),
        ),
        expireEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        externalEnvelopeId: v.optional(
          v.pipe(v.string(), v.description('May contain an external identifier for the envelope.')),
        ),
        folders: v.optional(
          v.pipe(v.array(FolderSchema), v.description('A list of folder objects.')),
        ),
        hasComments: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that users have added comments to the envelope.',
            ),
          ),
        ),
        hasFormDataChanged: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the data collected through form fields on a document has changed.',
            ),
          ),
        ),
        hasWavFile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that a .wav file used for voice authentication is included in the envelope. ',
            ),
          ),
        ),
        holder: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        initialSentDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time the envelope was initially sent.')),
        ),
        is21CFRPart11: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates compliance with United States Food and Drug Administration (FDA) regulations on electronic records and electronic signatures (ERES).',
            ),
          ),
        ),
        isDynamicEnvelope: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** indicates that the envelope is a dynamic envelope.'),
          ),
        ),
        isSignatureProviderEnvelope: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the envelope is a signature-provided envelope.',
            ),
          ),
        ),
        lastModifiedDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the item was last modified.')),
        ),
        location: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        lockInformation: v.optional(EnvelopeLocksSchema),
        messageLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** prevents senders from changing the contents of `emailBlurb` and `emailSubject` properties for the envelope. \n\nAdditionally, this prevents users from making changes to the contents of `emailBlurb` and `emailSubject` properties when correcting envelopes. \n\nHowever, if the `messageLock` node is set to **true** and the `emailSubject` property is empty, senders and correctors are able to add a subject to the envelope.',
            ),
          ),
        ),
        notification: v.optional(NotificationSchema),
        notificationUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving notifications.')),
        ),
        powerForm: v.optional(PowerFormSchema),
        purgeCompletedDate: v.optional(
          v.pipe(v.string(), v.description('The date that a purge was completed.')),
        ),
        purgeRequestDate: v.optional(
          v.pipe(v.string(), v.description('The date that a purge was requested.')),
        ),
        purgeState: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Shows the current purge state for the envelope. Valid values:\n\n- `unpurged`: There has been no successful request to purge documents.\n- `documents_queued`: The envelope documents have been added to the purge queue, but have not been purged.\n- `documents_dequeued`: The envelope documents have been taken out of the purge queue.\n- `documents_purged`: The envelope documents have been successfully purged.\n- `documents_and_metadata_queued`: The envelope documents and metadata have been added to the purge queue, but have not yet been purged.\n- `documents_and_metadata_purged`: The envelope documents and metadata have been successfully purged.\n- `documents_and_metadata_and_redact_queued`: The envelope documents and metadata have been added to the purge queue, but have not yet been purged, nor has personal information been redacted.\n- `documents_and_metadata_and_redact_purged`: The envelope documents and metadata have been successfully purged, and personal information has been redacted.\n\n**Related topics**\n\n- [Purging documents (eSingature Concepts)](/docs/esign-rest-api/esign101/concepts/documents/purging/)\n- [Purging documents in an envelope (blog post)](https://www.docusign.com/blog/developers/purging-documents-envelope)\n\n',
            ),
          ),
        ),
        recipients: v.optional(EnvelopeRecipientsSchema),
        recipientsLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** prevents senders from changing, correcting, or deleting the recipient information for the envelope.',
            ),
          ),
        ),
        recipientsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contains a URI for an endpoint that you can use to retrieve the recipients.',
            ),
          ),
        ),
        sender: v.optional(UserInfoSchema),
        sentDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The UTC DateTime when the envelope was sent. This property is read-only.',
            ),
          ),
        ),
        signerCanSignOnMobile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** recipients can sign on a mobile device.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        signingLocation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the physical location where the signing takes place. It can have two enumeration values; `inPerson` and `online`. The default value is `online`.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates the envelope status. Valid values are:\n\n* `completed`: The recipients have finished working with the envelope: the documents are signed and all required tabs are filled in.\n* `created`: The envelope is created as a draft. It can be modified and sent later.\n* `declined`: The envelope has been declined by the recipients.\n* `delivered`: The envelope has been delivered to the recipients.\n* `sent`: The envelope will be sent to the recipients after the envelope is created.\n* `signed`: The envelope has been signed by the recipients.\n* `voided`: The envelope is no longer valid and recipients cannot access or sign the envelope.\n',
            ),
          ),
        ),
        statusChangedDateTime: v.optional(
          v.pipe(v.string(), v.description('The data and time that the status changed.')),
        ),
        statusDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The DateTime that the envelope changed status (i.e. was created or sent.)',
            ),
          ),
        ),
        templatesUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving the templates.')),
        ),
        transactionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              " Used to identify an envelope.\n\n The ID is a sender-generated value and is valid in the DocuSign system for 7 days.\n It is recommended that a transaction ID is used for offline\n signing to ensure that an envelope is not sent multiple times.\n The `transactionId` property can be used determine an envelope's\n status (i.e. was it created or not) in cases where the internet c\n onnection was lost before the envelope status was returned.",
            ),
          ),
        ),
        useDisclosure: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When **true,** the disclosure is shown to recipients in accordance with the account's Electronic Record and Signature Disclosure frequency setting. When **false,** the Electronic Record and Signature Disclosure is not shown to any envelope recipients. \n\nIf the `useDisclosure` property is not set, then the account's normal disclosure setting is used and the value of the `useDisclosure` property is not returned in responses when getting envelope information.",
            ),
          ),
        ),
        voidedDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('The date and time the envelope or template was voided.'),
          ),
        ),
        voidedReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason the envelope or template was voided.\n\n**Note:** The string is truncated to the first 200 characters.\n',
            ),
          ),
        ),
        workflow: v.optional(WorkflowSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdAttachments: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdAttachments: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        attachments: v.optional(
          v.pipe(
            v.array(AttachmentSchema),
            v.description('An object that contains information about the attachment.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdAttachments: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        attachments: v.optional(
          v.pipe(
            v.array(AttachmentSchema),
            v.description('An object that contains information about the attachment.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdAttachmentsAttachmentId: t.procedure
    .input(v.object({ accountId: v.string(), attachmentId: v.string(), envelopeId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdAttachmentsAttachmentId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        attachmentId: v.string(),
        envelopeId: v.string(),
        accessControl: v.optional(
          v.pipe(
            v.string(),
            v.description('Valid values are `sender` and `senderAndAllRecipients`.'),
          ),
        ),
        attachmentType: v.optional(
          v.pipe(
            v.string(),
            v.description('Specifies the type of the attachment for the recipient.'),
          ),
        ),
        data: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A Base64-encoded representation of the attachment that is used to upload and download the file. File attachments may be up to 50 MB in size.',
            ),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A label for the attachment. Potential values include: \n\n- `guidedForm`: [Guided forms](https://www.docusign.com/products/guided-forms) provide a step-by-step, mobile-ready experience to help signers easily complete long or complex forms.\n- `eventNotifications`: A list of envelope-level event statuses that trigger Connect to send updates to the endpoint specified in the `url` property. \n',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the attachment.'))),
        remoteUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of a previously staged chunked upload. Using a chunked upload enables you to stage a large, chunkable temp file. You then use the `remoteUrl` property to reference the chunked upload as the content in attachment and document-related requests. The `remoteUrl` property cannot be used for downloads.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdAuditEvents: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdCommentsTranscript: t.procedure
    .input(
      v.object({ accountId: v.string(), envelopeId: v.string(), encoding: v.optional(v.string()) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdCustomFields: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdCustomFields: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        listCustomFields: v.optional(
          v.pipe(v.array(ListCustomFieldSchema), v.description('An array of list custom fields.')),
        ),
        textCustomFields: v.optional(
          v.pipe(v.array(TextCustomFieldSchema), v.description('An array of text custom fields.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdCustomFields: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        listCustomFields: v.optional(
          v.pipe(v.array(ListCustomFieldSchema), v.description('An array of list custom fields.')),
        ),
        textCustomFields: v.optional(
          v.pipe(v.array(TextCustomFieldSchema), v.description('An array of text custom fields.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdCustomFields: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        listCustomFields: v.optional(
          v.pipe(v.array(ListCustomFieldSchema), v.description('An array of list custom fields.')),
        ),
        textCustomFields: v.optional(
          v.pipe(v.array(TextCustomFieldSchema), v.description('An array of text custom fields.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocuments: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        documents_by_userid: v.optional(v.string()),
        include_docgen_formfields: v.optional(v.string()),
        include_metadata: v.optional(v.string()),
        include_tabs: v.optional(v.string()),
        recipient_id: v.optional(v.string()),
        shared_user_id: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdDocuments: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        accessControlListBase64: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        accessibility: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sets the document reading zones for screen reader applications.  This element can only be used if Document Accessibility is enabled for the account.\n\n**Note:** This information is currently generated from the DocuSign web console by setting the reading zones when creating a template, exporting the reading zone string information, and adding it here.',
            ),
          ),
        ),
        allowComments: v.optional(
          v.pipe(v.string(), v.description('When **true,** comments are allowed on the envelope.')),
        ),
        allowMarkup: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the Document Markup feature is enabled.\n\n**Note:**  To use this feature, Document Markup must be enabled at both the account and envelope levels. Only Admin users can change this setting at the account level.\n',
            ),
          ),
        ),
        allowReassign: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the recipient can redirect an envelope to a more appropriate recipient.',
            ),
          ),
        ),
        allowRecipientRecursion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** this enables the Recursive Recipients feature and allows a recipient to appear more than once in the routing order.',
            ),
          ),
        ),
        allowViewHistory: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** users can view the history of the envelope.'),
          ),
        ),
        anySigner: v.optional(
          v.pipe(
            v.string(),
            v.description('Deprecated. This feature has been replaced by signing groups.'),
          ),
        ),
        asynchronous: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the envelope is queued for\nprocessing and the value of the `status` property\nis set to `Processing`. Additionally, GET status\ncalls return `Processing` until completed.\n\n\n**Note:** A `transactionId` is required for this\ncall to work correctly. When the envelope is\ncreated, the status is `Processing` and an\n`envelopeId` is not returned in the response. To\nget the `envelopeId`, use a GET envelope query by\nusing the\n[transactionId](/docs/esign-rest-api/reference/envelopes/envelopes/create/) or by checking the\nConnect notification.',
            ),
          ),
        ),
        attachments: v.optional(
          v.pipe(
            v.array(AttachmentSchema),
            v.description(
              'An array of attachment objects containing details about any envelope attachments.',
            ),
          ),
        ),
        attachmentsUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving the envelope attachments.')),
        ),
        authoritativeCopy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** marks all of the documents in the envelope as authoritative copies.\n\n**Note:** You can override this value for a specific document. For example, you can set the `authoritativeCopy` property to **true** at the envelope level, but turn it off for a single document by setting the `authoritativeCopy` property for the document to **false.**',
            ),
          ),
        ),
        authoritativeCopyDefault: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The default `authoritativeCopy` setting for documents in this envelope that do not have `authoritativeCopy` set.\nIf this property is not set, each document defaults to the envelope's `authoritativeCopy`.",
            ),
          ),
        ),
        autoNavigation: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** autonavigation is set for the recipient.\n'),
          ),
        ),
        brandId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the brand, or text and formatting, to use for the envelope. To use brands, account branding must be enabled for the account.\n\n**Note:** When creating an envelope using a branded template, include this value to ensure that the brand is applied.',
            ),
          ),
        ),
        brandLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the `brandId` for the envelope is locked and senders cannot change the brand used for the envelope.',
            ),
          ),
        ),
        burnDefaultTabData: v.optional(v.pipe(v.string(), v.description(''))),
        certificateUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving certificate information.')),
        ),
        completedDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the envelope was completed.')),
        ),
        compositeTemplates: v.optional(
          v.pipe(
            v.array(CompositeTemplateSchema),
            v.description(
              'A complex type that can be added to create envelopes from a combination of DocuSign templates and PDF forms. The basic envelope remains the same, while the Composite Template adds new document and template overlays into the envelope. There can be any number of Composite Template structures in the envelope.',
            ),
          ),
        ),
        copyRecipientData: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This value is only applicable when copying an existing envelope. Provide the ID of the envelope to clone in `envelopeId`.\n\nWhen **true,** the recipient field values of the existing envelope are included. Only values from data entry fields, like checkboxes and radio buttons, will be copied. Fields that require an action, like signatures and initials, will not be included.',
            ),
          ),
        ),
        createdDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the envelope was created.')),
        ),
        customFields: v.optional(AccountCustomFieldsSchema),
        customFieldsUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving custom fields.')),
        ),
        declinedDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('The date and time that the recipient declined the envelope.'),
          ),
        ),
        deletedDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the envelope was deleted.')),
        ),
        deliveredDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date and time that the envelope was delivered to the recipient. This property is read-only.',
            ),
          ),
        ),
        disableResponsiveDocument: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the responsive document feature is turned off for the envelope.',
            ),
          ),
        ),
        documentBase64: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The document's bytes. This field can be used to include a base64 version of the document bytes within an envelope definition instead of sending the document using a multi-part HTTP request. The maximum document size is smaller if this field is used due to the overhead of the base64 encoding.",
            ),
          ),
        ),
        documents: v.optional(
          v.pipe(
            v.array(DocumentSchema),
            v.description(
              'A complex element that contains details about the documents associated with the envelope.',
            ),
          ),
        ),
        documentsCombinedUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for retrieving all of the documents associated with the envelope as a single PDF file.',
            ),
          ),
        ),
        documentsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for retrieving all of the documents associated with the envelope as separate files.',
            ),
          ),
        ),
        emailBlurb: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This optional element holds the body of the email message that is sent to all envelope recipients. \n\nMaximum Length: 10000 characters.',
            ),
          ),
        ),
        emailSettings: v.optional(EmailSettingsSchema),
        emailSubject: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The subject line of the email message that is sent to all recipients.\n\nFor information about adding merge field information to the email subject, see [Template Email Subject Merge Fields](/docs/esign-rest-api/reference/templates/templates/create/#template-email-subject-merge-fields).\n\n**Note:** The subject line is limited to 100 characters, including any merged fields.It is not truncated. It is an error if the text is longer than 100 characters.\n',
            ),
          ),
        ),
        enableWetSign: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the signer is allowed to print the document and sign it on paper.',
            ),
          ),
        ),
        enforceSignerVisibility: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** signers can only view the documents on which they have tabs. Recipients that have an administrative role (Agent, Editor, or Intermediaries) or informational role (Certified Deliveries or Carbon Copies) can always see all of the documents in an envelope, unless they are specifically excluded by using this setting when an envelope is sent. Documents that do not have tabs are always visible to all recipients, unless they are specifically excluded by using this setting when an envelope is sent.\n\n**Note:** To use this functionality, [Document Visibility][docviz] must be enabled for the account by making the account setting `allowDocumentVisibility` **true.**\n\n[docviz]: /docs/esign-rest-api/reference/envelopes/envelopedocumentvisibility/',
            ),
          ),
        ),
        envelopeAttachments: v.optional(
          v.pipe(
            v.array(AttachmentSchema),
            v.description(
              'An array of attachment objects that provide information about the attachments that are associated with the envelope.',
            ),
          ),
        ),
        envelopeCustomMetadata: v.optional(EnvelopeCustomMetadataSchema),
        envelopeDocuments: v.optional(
          v.pipe(
            v.array(EnvelopeDocumentSchema),
            v.description(
              'An array containing information about the documents that are included in the envelope.',
            ),
          ),
        ),
        envelopeIdStamping: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** [Envelope ID Stamping](https://support.docusign.com/en/guides/ndse-user-guide-set-advanced-document-options) is enabled.\nAfter a document or attachment is stamped with an Envelope ID,\nthe ID is seen by all recipients\nand becomes a permanent part of the document\nand cannot be removed.',
            ),
          ),
        ),
        envelopeLocation: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        envelopeMetadata: v.optional(EnvelopeMetadataSchema),
        envelopeUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving the envelope or envelopes.')),
        ),
        eventNotification: v.optional(EventNotificationSchema),
        expireAfter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        expireDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        expireEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        externalEnvelopeId: v.optional(
          v.pipe(v.string(), v.description('May contain an external identifier for the envelope.')),
        ),
        folders: v.optional(
          v.pipe(
            v.array(FolderSchema),
            v.description('An array of folders that the envelope belongs to.'),
          ),
        ),
        hasComments: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that users have added comments to the envelope.',
            ),
          ),
        ),
        hasFormDataChanged: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the form data associated with the envelope has changed since it was sent. When **false,** this property does not appear in the response.',
            ),
          ),
        ),
        hasWavFile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that a wave file (voice recording) is part of the envelope.',
            ),
          ),
        ),
        holder: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        initialSentDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the envelope was first sent.')),
        ),
        is21CFRPart11: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates compliance with United States Food and Drug Administration (FDA) regulations on electronic records and electronic signatures (ERES).',
            ),
          ),
        ),
        isDynamicEnvelope: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** indicates that the envelope is a dynamic envelope.'),
          ),
        ),
        isSignatureProviderEnvelope: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the envelope is a signature-provided envelope.',
            ),
          ),
        ),
        lastModifiedDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the item was last modified.')),
        ),
        location: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        lockInformation: v.optional(EnvelopeLocksSchema),
        messageLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** prevents senders from changing the contents of `emailBlurb` and `emailSubject` properties for the envelope. \n\nAdditionally, this prevents users from making changes to the contents of `emailBlurb` and `emailSubject` properties when correcting envelopes. \n\nHowever, if the `messageLock` node is set to **true** and the `emailSubject` property is empty, senders and correctors are able to add a subject to the envelope.',
            ),
          ),
        ),
        notification: v.optional(NotificationSchema),
        notificationUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving notifications.')),
        ),
        password: v.optional(
          v.pipe(v.string(), v.description("The user's encrypted password hash.")),
        ),
        powerForm: v.optional(PowerFormSchema),
        purgeCompletedDate: v.optional(
          v.pipe(v.string(), v.description('The date that a purge was completed.')),
        ),
        purgeRequestDate: v.optional(
          v.pipe(v.string(), v.description('The date that a purge was requested.')),
        ),
        purgeState: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Initiates a purge request. Valid values are:\n\n- `documents_queued`: Places envelope documents in the purge queue.\n- `documents_and_metadata_queued`: Places envelope documents\n   and metadata in the purge queue.\n- `documents_and_metadata_and_redact_queued`: Places envelope documents\n   and metadata in the purge queue and redacts personal information.\n\n**Related topics**\n\n- [Purging documents (eSingature Concepts)](/docs/esign-rest-api/esign101/concepts/documents/purging/)\n- [Purging documents in an envelope (blog post)](https://www.docusign.com/blog/developers/purging-documents-envelope)\n',
            ),
          ),
        ),
        recipientViewRequest: v.optional(RecipientViewRequestSchema),
        recipients: v.optional(EnvelopeRecipientsSchema),
        recipientsLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** prevents senders from changing, correcting, or deleting the recipient information for the envelope.',
            ),
          ),
        ),
        recipientsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contains a URI for an endpoint that you can use to retrieve the recipients.',
            ),
          ),
        ),
        sender: v.optional(UserInfoSchema),
        sentDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The UTC DateTime when the envelope was sent. This property is read-only.',
            ),
          ),
        ),
        signerCanSignOnMobile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** recipients can sign on a mobile device.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        signingLocation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the physical location where the signing takes place. It can have two enumeration values; `inPerson` and `online`. The default value is `online`.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates the envelope status. Valid values when creating an envelope are: \n\n* `created`: The envelope is created as a draft. It can be modified and sent later.\n* `sent`: The envelope will be sent to the recipients after the envelope is created.\n\nYou can query these additional statuses once the recipients have interacted with the envelope.\n\n* `completed`: The recipients have finished working with the envelope: the documents are signed and all required tabs are filled in.\n* `declined`: The envelope has been declined by the recipients.\n* `delivered`: The envelope has been delivered to the recipients.\n* `signed`: The envelope has been signed by the recipients.\n* `voided`: The envelope is no longer valid and recipients cannot access or sign the envelope.\n',
            ),
          ),
        ),
        statusChangedDateTime: v.optional(
          v.pipe(v.string(), v.description('The data and time that the status changed.')),
        ),
        statusDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The DateTime that the envelope changed status (i.e. was created or sent.)',
            ),
          ),
        ),
        templateId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the template. If a value is not provided, DocuSign generates a value. ',
            ),
          ),
        ),
        templateRoles: v.optional(
          v.pipe(
            v.array(TemplateRoleSchema),
            v.description(
              "This object specifies the template recipients. Each `roleName` in the template must have a recipient assigned to it. This object is comprised of the following elements:\n\n* `email`: The recipient's email address.\n* `name`: The recipient's name.\n* `roleName`: The template roleName associated with the recipient.\n* `clientUserId`: An optional property that specifies whether the recipient is embedded or remote. If the `clientUserId` is not null, then the recipient is embedded. Note that if a `clientUserId` is used and the account settings `signerMustHaveAccount` or `signerMustLoginToSign` are **true,** an error is generated on sending.\n* `defaultRecipient`: Optional, When **true,** this recipient is the default recipient and any tabs generated by the `transformPdfFields` option are mapped to this recipient.\n* `routingOrder`: This specifies the routing order of the recipient in the envelope.\n* `accessCode`: This optional element specifies the access code a recipient has to enter to validate the identity. Maximum Length: 50 characters.\n* `inPersonSignerName`: Optional. If the template role is an in-person signer, this is the full legal name of the signer. Maximum Length: 100 characters.\n* `emailNotification`: This is an optional complex element that has a role-specific `emailSubject`, `emailBody`, and `language`. It follows the same format as the `emailNotification` property for recipients.\n* `tabs`: This property enables the tab values to be specified for matching to tabs in the template.\n",
            ),
          ),
        ),
        templatesUri: v.optional(
          v.pipe(
            v.string(),
            v.description('The URI for retrieving any templates associated with the envelope.'),
          ),
        ),
        transactionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              " Used to identify an envelope. The ID is a sender-generated value and is valid in the DocuSign system for 7 days. DocuSign recommends that you use a transaction ID for offline signing to ensure that an envelope is not sent multiple times. You can use the `transactionId` property to determine an envelope's status (i.e. was it created or not) in cases where the Internet connection was lost before the envelope status was returned.",
            ),
          ),
        ),
        useDisclosure: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When **true,** the disclosure is shown to recipients in accordance with the account's Electronic Record and Signature Disclosure frequency setting. When **false,** the Electronic Record and Signature Disclosure is not shown to any envelope recipients. \n\nIf the `useDisclosure` property is not set, then the account's normal disclosure setting is used and the value of the `useDisclosure` property is not returned in responses when getting envelope information.",
            ),
          ),
        ),
        voidedDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('The date and time the envelope or template was voided.'),
          ),
        ),
        voidedReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason the envelope or template was voided.\n\n**Note:** The string is truncated to the first 200 characters.\n',
            ),
          ),
        ),
        workflow: v.optional(WorkflowSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdDocuments: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        accessControlListBase64: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        accessibility: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sets the document reading zones for screen reader applications.  This element can only be used if Document Accessibility is enabled for the account.\n\n**Note:** This information is currently generated from the DocuSign web console by setting the reading zones when creating a template, exporting the reading zone string information, and adding it here.',
            ),
          ),
        ),
        allowComments: v.optional(
          v.pipe(v.string(), v.description('When **true,** comments are allowed on the envelope.')),
        ),
        allowMarkup: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the Document Markup feature is enabled.\n\n**Note:**  To use this feature, Document Markup must be enabled at both the account and envelope levels. Only Admin users can change this setting at the account level.\n',
            ),
          ),
        ),
        allowReassign: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the recipient can redirect an envelope to a more appropriate recipient.',
            ),
          ),
        ),
        allowRecipientRecursion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** this enables the Recursive Recipients feature and allows a recipient to appear more than once in the routing order.',
            ),
          ),
        ),
        allowViewHistory: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** users can view the history of the envelope.'),
          ),
        ),
        anySigner: v.optional(
          v.pipe(
            v.string(),
            v.description('Deprecated. This feature has been replaced by signing groups.'),
          ),
        ),
        asynchronous: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the envelope is queued for\nprocessing and the value of the `status` property\nis set to `Processing`. Additionally, GET status\ncalls return `Processing` until completed.\n\n\n**Note:** A `transactionId` is required for this\ncall to work correctly. When the envelope is\ncreated, the status is `Processing` and an\n`envelopeId` is not returned in the response. To\nget the `envelopeId`, use a GET envelope query by\nusing the\n[transactionId](/docs/esign-rest-api/reference/envelopes/envelopes/create/) or by checking the\nConnect notification.',
            ),
          ),
        ),
        attachments: v.optional(
          v.pipe(
            v.array(AttachmentSchema),
            v.description(
              'An array of attachment objects containing details about any envelope attachments.',
            ),
          ),
        ),
        attachmentsUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving the envelope attachments.')),
        ),
        authoritativeCopy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** marks all of the documents in the envelope as authoritative copies.\n\n**Note:** You can override this value for a specific document. For example, you can set the `authoritativeCopy` property to **true** at the envelope level, but turn it off for a single document by setting the `authoritativeCopy` property for the document to **false.**',
            ),
          ),
        ),
        authoritativeCopyDefault: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The default `authoritativeCopy` setting for documents in this envelope that do not have `authoritativeCopy` set.\nIf this property is not set, each document defaults to the envelope's `authoritativeCopy`.",
            ),
          ),
        ),
        autoNavigation: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** autonavigation is set for the recipient.\n'),
          ),
        ),
        brandId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the brand, or text and formatting, to use for the envelope. To use brands, account branding must be enabled for the account.\n\n**Note:** When creating an envelope using a branded template, include this value to ensure that the brand is applied.',
            ),
          ),
        ),
        brandLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the `brandId` for the envelope is locked and senders cannot change the brand used for the envelope.',
            ),
          ),
        ),
        burnDefaultTabData: v.optional(v.pipe(v.string(), v.description(''))),
        certificateUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving certificate information.')),
        ),
        completedDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the envelope was completed.')),
        ),
        compositeTemplates: v.optional(
          v.pipe(
            v.array(CompositeTemplateSchema),
            v.description(
              'A complex type that can be added to create envelopes from a combination of DocuSign templates and PDF forms. The basic envelope remains the same, while the Composite Template adds new document and template overlays into the envelope. There can be any number of Composite Template structures in the envelope.',
            ),
          ),
        ),
        copyRecipientData: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This value is only applicable when copying an existing envelope. Provide the ID of the envelope to clone in `envelopeId`.\n\nWhen **true,** the recipient field values of the existing envelope are included. Only values from data entry fields, like checkboxes and radio buttons, will be copied. Fields that require an action, like signatures and initials, will not be included.',
            ),
          ),
        ),
        createdDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the envelope was created.')),
        ),
        customFields: v.optional(AccountCustomFieldsSchema),
        customFieldsUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving custom fields.')),
        ),
        declinedDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('The date and time that the recipient declined the envelope.'),
          ),
        ),
        deletedDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the envelope was deleted.')),
        ),
        deliveredDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date and time that the envelope was delivered to the recipient. This property is read-only.',
            ),
          ),
        ),
        disableResponsiveDocument: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the responsive document feature is turned off for the envelope.',
            ),
          ),
        ),
        documentBase64: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The document's bytes. This field can be used to include a base64 version of the document bytes within an envelope definition instead of sending the document using a multi-part HTTP request. The maximum document size is smaller if this field is used due to the overhead of the base64 encoding.",
            ),
          ),
        ),
        documents: v.optional(
          v.pipe(
            v.array(DocumentSchema),
            v.description(
              'A complex element that contains details about the documents associated with the envelope.',
            ),
          ),
        ),
        documentsCombinedUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for retrieving all of the documents associated with the envelope as a single PDF file.',
            ),
          ),
        ),
        documentsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for retrieving all of the documents associated with the envelope as separate files.',
            ),
          ),
        ),
        emailBlurb: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This optional element holds the body of the email message that is sent to all envelope recipients. \n\nMaximum Length: 10000 characters.',
            ),
          ),
        ),
        emailSettings: v.optional(EmailSettingsSchema),
        emailSubject: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The subject line of the email message that is sent to all recipients.\n\nFor information about adding merge field information to the email subject, see [Template Email Subject Merge Fields](/docs/esign-rest-api/reference/templates/templates/create/#template-email-subject-merge-fields).\n\n**Note:** The subject line is limited to 100 characters, including any merged fields.It is not truncated. It is an error if the text is longer than 100 characters.\n',
            ),
          ),
        ),
        enableWetSign: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the signer is allowed to print the document and sign it on paper.',
            ),
          ),
        ),
        enforceSignerVisibility: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** signers can only view the documents on which they have tabs. Recipients that have an administrative role (Agent, Editor, or Intermediaries) or informational role (Certified Deliveries or Carbon Copies) can always see all of the documents in an envelope, unless they are specifically excluded by using this setting when an envelope is sent. Documents that do not have tabs are always visible to all recipients, unless they are specifically excluded by using this setting when an envelope is sent.\n\n**Note:** To use this functionality, [Document Visibility][docviz] must be enabled for the account by making the account setting `allowDocumentVisibility` **true.**\n\n[docviz]: /docs/esign-rest-api/reference/envelopes/envelopedocumentvisibility/',
            ),
          ),
        ),
        envelopeAttachments: v.optional(
          v.pipe(
            v.array(AttachmentSchema),
            v.description(
              'An array of attachment objects that provide information about the attachments that are associated with the envelope.',
            ),
          ),
        ),
        envelopeCustomMetadata: v.optional(EnvelopeCustomMetadataSchema),
        envelopeDocuments: v.optional(
          v.pipe(
            v.array(EnvelopeDocumentSchema),
            v.description(
              'An array containing information about the documents that are included in the envelope.',
            ),
          ),
        ),
        envelopeIdStamping: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** [Envelope ID Stamping](https://support.docusign.com/en/guides/ndse-user-guide-set-advanced-document-options) is enabled.\nAfter a document or attachment is stamped with an Envelope ID,\nthe ID is seen by all recipients\nand becomes a permanent part of the document\nand cannot be removed.',
            ),
          ),
        ),
        envelopeLocation: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        envelopeMetadata: v.optional(EnvelopeMetadataSchema),
        envelopeUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving the envelope or envelopes.')),
        ),
        eventNotification: v.optional(EventNotificationSchema),
        expireAfter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        expireDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        expireEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        externalEnvelopeId: v.optional(
          v.pipe(v.string(), v.description('May contain an external identifier for the envelope.')),
        ),
        folders: v.optional(
          v.pipe(
            v.array(FolderSchema),
            v.description('An array of folders that the envelope belongs to.'),
          ),
        ),
        hasComments: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that users have added comments to the envelope.',
            ),
          ),
        ),
        hasFormDataChanged: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the form data associated with the envelope has changed since it was sent. When **false,** this property does not appear in the response.',
            ),
          ),
        ),
        hasWavFile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that a wave file (voice recording) is part of the envelope.',
            ),
          ),
        ),
        holder: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        initialSentDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the envelope was first sent.')),
        ),
        is21CFRPart11: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates compliance with United States Food and Drug Administration (FDA) regulations on electronic records and electronic signatures (ERES).',
            ),
          ),
        ),
        isDynamicEnvelope: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** indicates that the envelope is a dynamic envelope.'),
          ),
        ),
        isSignatureProviderEnvelope: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the envelope is a signature-provided envelope.',
            ),
          ),
        ),
        lastModifiedDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the item was last modified.')),
        ),
        location: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        lockInformation: v.optional(EnvelopeLocksSchema),
        messageLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** prevents senders from changing the contents of `emailBlurb` and `emailSubject` properties for the envelope. \n\nAdditionally, this prevents users from making changes to the contents of `emailBlurb` and `emailSubject` properties when correcting envelopes. \n\nHowever, if the `messageLock` node is set to **true** and the `emailSubject` property is empty, senders and correctors are able to add a subject to the envelope.',
            ),
          ),
        ),
        notification: v.optional(NotificationSchema),
        notificationUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving notifications.')),
        ),
        password: v.optional(
          v.pipe(v.string(), v.description("The user's encrypted password hash.")),
        ),
        powerForm: v.optional(PowerFormSchema),
        purgeCompletedDate: v.optional(
          v.pipe(v.string(), v.description('The date that a purge was completed.')),
        ),
        purgeRequestDate: v.optional(
          v.pipe(v.string(), v.description('The date that a purge was requested.')),
        ),
        purgeState: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Initiates a purge request. Valid values are:\n\n- `documents_queued`: Places envelope documents in the purge queue.\n- `documents_and_metadata_queued`: Places envelope documents\n   and metadata in the purge queue.\n- `documents_and_metadata_and_redact_queued`: Places envelope documents\n   and metadata in the purge queue and redacts personal information.\n\n**Related topics**\n\n- [Purging documents (eSingature Concepts)](/docs/esign-rest-api/esign101/concepts/documents/purging/)\n- [Purging documents in an envelope (blog post)](https://www.docusign.com/blog/developers/purging-documents-envelope)\n',
            ),
          ),
        ),
        recipientViewRequest: v.optional(RecipientViewRequestSchema),
        recipients: v.optional(EnvelopeRecipientsSchema),
        recipientsLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** prevents senders from changing, correcting, or deleting the recipient information for the envelope.',
            ),
          ),
        ),
        recipientsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contains a URI for an endpoint that you can use to retrieve the recipients.',
            ),
          ),
        ),
        sender: v.optional(UserInfoSchema),
        sentDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The UTC DateTime when the envelope was sent. This property is read-only.',
            ),
          ),
        ),
        signerCanSignOnMobile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** recipients can sign on a mobile device.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        signingLocation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the physical location where the signing takes place. It can have two enumeration values; `inPerson` and `online`. The default value is `online`.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates the envelope status. Valid values when creating an envelope are: \n\n* `created`: The envelope is created as a draft. It can be modified and sent later.\n* `sent`: The envelope will be sent to the recipients after the envelope is created.\n\nYou can query these additional statuses once the recipients have interacted with the envelope.\n\n* `completed`: The recipients have finished working with the envelope: the documents are signed and all required tabs are filled in.\n* `declined`: The envelope has been declined by the recipients.\n* `delivered`: The envelope has been delivered to the recipients.\n* `signed`: The envelope has been signed by the recipients.\n* `voided`: The envelope is no longer valid and recipients cannot access or sign the envelope.\n',
            ),
          ),
        ),
        statusChangedDateTime: v.optional(
          v.pipe(v.string(), v.description('The data and time that the status changed.')),
        ),
        statusDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The DateTime that the envelope changed status (i.e. was created or sent.)',
            ),
          ),
        ),
        templateId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the template. If a value is not provided, DocuSign generates a value. ',
            ),
          ),
        ),
        templateRoles: v.optional(
          v.pipe(
            v.array(TemplateRoleSchema),
            v.description(
              "This object specifies the template recipients. Each `roleName` in the template must have a recipient assigned to it. This object is comprised of the following elements:\n\n* `email`: The recipient's email address.\n* `name`: The recipient's name.\n* `roleName`: The template roleName associated with the recipient.\n* `clientUserId`: An optional property that specifies whether the recipient is embedded or remote. If the `clientUserId` is not null, then the recipient is embedded. Note that if a `clientUserId` is used and the account settings `signerMustHaveAccount` or `signerMustLoginToSign` are **true,** an error is generated on sending.\n* `defaultRecipient`: Optional, When **true,** this recipient is the default recipient and any tabs generated by the `transformPdfFields` option are mapped to this recipient.\n* `routingOrder`: This specifies the routing order of the recipient in the envelope.\n* `accessCode`: This optional element specifies the access code a recipient has to enter to validate the identity. Maximum Length: 50 characters.\n* `inPersonSignerName`: Optional. If the template role is an in-person signer, this is the full legal name of the signer. Maximum Length: 100 characters.\n* `emailNotification`: This is an optional complex element that has a role-specific `emailSubject`, `emailBody`, and `language`. It follows the same format as the `emailNotification` property for recipients.\n* `tabs`: This property enables the tab values to be specified for matching to tabs in the template.\n",
            ),
          ),
        ),
        templatesUri: v.optional(
          v.pipe(
            v.string(),
            v.description('The URI for retrieving any templates associated with the envelope.'),
          ),
        ),
        transactionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              " Used to identify an envelope. The ID is a sender-generated value and is valid in the DocuSign system for 7 days. DocuSign recommends that you use a transaction ID for offline signing to ensure that an envelope is not sent multiple times. You can use the `transactionId` property to determine an envelope's status (i.e. was it created or not) in cases where the Internet connection was lost before the envelope status was returned.",
            ),
          ),
        ),
        useDisclosure: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When **true,** the disclosure is shown to recipients in accordance with the account's Electronic Record and Signature Disclosure frequency setting. When **false,** the Electronic Record and Signature Disclosure is not shown to any envelope recipients. \n\nIf the `useDisclosure` property is not set, then the account's normal disclosure setting is used and the value of the `useDisclosure` property is not returned in responses when getting envelope information.",
            ),
          ),
        ),
        voidedDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('The date and time the envelope or template was voided.'),
          ),
        ),
        voidedReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason the envelope or template was voided.\n\n**Note:** The string is truncated to the first 200 characters.\n',
            ),
          ),
        ),
        workflow: v.optional(WorkflowSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        envelopeId: v.string(),
        certificate: v.optional(v.string()),
        documents_by_userid: v.optional(v.string()),
        encoding: v.optional(v.string()),
        encrypt: v.optional(v.string()),
        language: v.optional(v.string()),
        recipient_id: v.optional(v.string()),
        shared_user_id: v.optional(v.string()),
        show_changes: v.optional(v.string()),
        watermark: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentId: t.procedure
    .input(v.object({ accountId: v.string(), documentId: v.string(), envelopeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdFields: t.procedure
    .input(v.object({ accountId: v.string(), documentId: v.string(), envelopeId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdFields: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        envelopeId: v.string(),
        documentFields: v.optional(
          v.pipe(
            v.array(NameValueSchema),
            v.description(
              'The array of name/value custom data strings to be added to a document. Custom document field information is returned in the status, but otherwise is not used by DocuSign. The array contains the elements: \n\n* name - A string that can be a maximum of 50 characters. \n* value - A string that can be a maximum of 200 characters.\n\n*IMPORTANT*: If you are using xml, the name/value pair is contained in a nameValue element. \n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdFields: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        envelopeId: v.string(),
        documentFields: v.optional(
          v.pipe(
            v.array(NameValueSchema),
            v.description(
              'The array of name/value custom data strings to be added to a document. Custom document field information is returned in the status, but otherwise is not used by DocuSign. The array contains the elements: \n\n* name - A string that can be a maximum of 50 characters. \n* value - A string that can be a maximum of 200 characters.\n\n*IMPORTANT*: If you are using xml, the name/value pair is contained in a nameValue element. \n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdFields: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        envelopeId: v.string(),
        documentFields: v.optional(
          v.pipe(
            v.array(NameValueSchema),
            v.description(
              'The array of name/value custom data strings to be added to a document. Custom document field information is returned in the status, but otherwise is not used by DocuSign. The array contains the elements: \n\n* name - A string that can be a maximum of 50 characters. \n* value - A string that can be a maximum of 200 characters.\n\n*IMPORTANT*: If you are using xml, the name/value pair is contained in a nameValue element. \n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdHtmlDefinitions: t.procedure
    .input(v.object({ accountId: v.string(), documentId: v.string(), envelopeId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdPages: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        envelopeId: v.string(),
        count: v.optional(v.string()),
        dpi: v.optional(v.string()),
        max_height: v.optional(v.string()),
        max_width: v.optional(v.string()),
        nocache: v.optional(v.string()),
        show_changes: v.optional(v.string()),
        start_position: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdPagesPageNumber: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        envelopeId: v.string(),
        pageNumber: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdPagesPageNumberPageImage: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        envelopeId: v.string(),
        pageNumber: v.string(),
        dpi: v.optional(v.string()),
        max_height: v.optional(v.string()),
        max_width: v.optional(v.string()),
        show_changes: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdPagesPageNumberPageImage: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        envelopeId: v.string(),
        pageNumber: v.string(),
        password: v.optional(
          v.pipe(v.string(), v.description("The user's encrypted password hash.")),
        ),
        rotate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sets the direction the page image is rotated. The possible settings are: left or right',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdPagesPageNumberTabs: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        envelopeId: v.string(),
        pageNumber: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdResponsiveHtmlPreview: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        envelopeId: v.string(),
        displayAnchorPrefix: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contains text that all display anchors must start with. Using at least four characters will improve anchor processing performance.',
            ),
          ),
        ),
        displayAnchors: v.optional(
          v.pipe(
            v.array(DocumentHtmlDisplayAnchorSchema),
            v.description(
              'An object that defines how to handle a section of the HTML in signing. This property enables an incoming request to make a section of the HTML collapsible and expandable or hidden from view.\n\nA start anchor, end anchor, or both are required.\nIf the anchors are not found, the display anchor will be ignored.\n\nFor a list of the available types, see the\n[`display` property](/docs/esign-rest-api/reference/envelopes/envelopes/create/#schema__envelopedefinition_documents_htmldefinition_displayanchors_displaysettings_display)\nof the\n[`displaySettings` object.](/docs/esign-rest-api/reference/envelopes/envelopes/create/#schema__envelopedefinition_documents_htmldefinition_displayanchors_displaysettings)',
            ),
          ),
        ),
        displayOrder: v.optional(
          v.pipe(
            v.string(),
            v.description('The position on the page where the display section appears.'),
          ),
        ),
        displayPageNumber: v.optional(
          v.pipe(
            v.string(),
            v.description('The number of the page on which the display section appears.'),
          ),
        ),
        documentGuid: v.optional(v.pipe(v.string(), v.description('The GUID of the document.'))),
        headerLabel: v.optional(
          v.pipe(
            v.string(),
            v.description('Header text or an HTML tag to place above the responsive HTML block.'),
          ),
        ),
        maxScreenWidth: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If set, the responsive HTML version of the signing document will only display on screens with the specified pixel width or less. If the screen is larger than the value that you specify, the default PDF version of the content displays instead.\n\nThis setting can also be configured at the account level.\n',
            ),
          ),
        ),
        removeEmptyTags: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Holds a comma-separated list of HTML tags to remove if they have no text within their node (including child nodes).',
            ),
          ),
        ),
        showMobileOptimizedToggle: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When **true** (the default), the **Mobile-Friendly** toggle displays at the top of the screen on the user's mobile device. When **false,** the toggle will not be displayed.\n\nthe **Mobile-Friendly** toggle lets the user switch between the mobile-friendly and the PDF versions of a document. For example, the recipient can use this toggle to review the document using the PDF view before they finish signing.\n",
            ),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the type of responsive signing that will be used with the document.\n\nIf the value of this property is valid HTML,\nand the [smart sections feature][] is enabled,\nthe HTML code is used to display the signing page:\n\n```\nsource: "<html> ... <body><p>hello world</p></body></html>"\n```\n\nIf the value of this property is the string `document`,\nthe HTML signing page is generated from the provided document.\n\n```\nsource: "document"\n```\n\n**Related topics**\n\n- [How to create a signable HTML document](/docs/esign-rest-api/how-to/creating-signable-html/)\n- [How to convert a PDF file into a signable HTML document](/docs/esign-rest-api/how-to/converting-pdf/)\n- [Responsive signing](/docs/esign-rest-api/esign101/concepts/responsive/)\n\n\n[smart sections feature]: https://support.docusign.com/s/document-item?language=en_US&bundleId=gbo1643332197980&topicId=qlx1578456478178.html&_LANG=enus',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTabs: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        envelopeId: v.string(),
        include_metadata: v.optional(v.string()),
        page_numbers: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTabs: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        envelopeId: v.string(),
        approveTabs: v.optional(
          v.pipe(
            v.array(ApproveSchema),
            v.description(
              "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        checkboxTabs: v.optional(
          v.pipe(
            v.array(CheckboxSchema),
            v.description(
              'A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        commentThreadTabs: v.optional(
          v.pipe(
            v.array(CommentThreadSchema),
            v.description(
              "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
            ),
          ),
        ),
        commissionCountyTabs: v.optional(
          v.pipe(
            v.array(CommissionCountySchema),
            v.description(
              "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionExpirationTabs: v.optional(
          v.pipe(
            v.array(CommissionExpirationSchema),
            v.description(
              "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionNumberTabs: v.optional(
          v.pipe(
            v.array(CommissionNumberSchema),
            v.description(
              "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionStateTabs: v.optional(
          v.pipe(
            v.array(CommissionStateSchema),
            v.description(
              "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        companyTabs: v.optional(
          v.pipe(
            v.array(CompanySchema),
            v.description(
              "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
            ),
          ),
        ),
        currencyTabs: v.optional(v.pipe(v.array(CurrencySchema), v.description(''))),
        dateSignedTabs: v.optional(
          v.pipe(
            v.array(DateSignedSchema),
            v.description(
              "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        dateTabs: v.optional(
          v.pipe(
            v.array(DateSchema),
            v.description(
              "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        declineTabs: v.optional(
          v.pipe(
            v.array(DeclineSchema),
            v.description(
              "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        drawTabs: v.optional(
          v.pipe(
            v.array(DrawSchema),
            v.description(
              'A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.',
            ),
          ),
        ),
        emailAddressTabs: v.optional(
          v.pipe(
            v.array(EmailAddressSchema),
            v.description(
              "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        emailTabs: v.optional(
          v.pipe(
            v.array(EmailSchema),
            v.description(
              'A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        envelopeIdTabs: v.optional(
          v.pipe(
            v.array(EnvelopeIdSchema),
            v.description(
              "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
            ),
          ),
        ),
        firstNameTabs: v.optional(
          v.pipe(
            v.array(FirstNameSchema),
            v.description(
              "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
            ),
          ),
        ),
        formulaTabs: v.optional(
          v.pipe(
            v.array(FormulaTabSchema),
            v.description(
              'A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        fullNameTabs: v.optional(
          v.pipe(
            v.array(FullNameSchema),
            v.description(
              "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        initialHereTabs: v.optional(
          v.pipe(
            v.array(InitialHereSchema),
            v.description(
              "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        lastNameTabs: v.optional(
          v.pipe(
            v.array(LastNameSchema),
            v.description(
              "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        listTabs: v.optional(
          v.pipe(
            v.array(ListSchema),
            v.description(
              "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        notarizeTabs: v.optional(
          v.pipe(
            v.array(NotarizeSchema),
            v.description(
              'A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        notarySealTabs: v.optional(
          v.pipe(
            v.array(NotarySealSchema),
            v.description(
              'A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/',
            ),
          ),
        ),
        noteTabs: v.optional(
          v.pipe(
            v.array(NoteSchema),
            v.description(
              'A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        numberTabs: v.optional(
          v.pipe(
            v.array(NumberSchema),
            v.description(
              'A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        numericalTabs: v.optional(v.pipe(v.array(NumericalSchema), v.description(''))),
        phoneNumberTabs: v.optional(
          v.pipe(
            v.array(PhoneNumberSchema),
            v.description(
              'A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/',
            ),
          ),
        ),
        polyLineOverlayTabs: v.optional(
          v.pipe(
            v.array(PolyLineOverlaySchema),
            v.description(
              "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
            ),
          ),
        ),
        prefillTabs: v.optional(PrefillTabsSchema),
        radioGroupTabs: v.optional(
          v.pipe(
            v.array(RadioGroupSchema),
            v.description(
              'A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        signHereTabs: v.optional(
          v.pipe(
            v.array(SignHereSchema),
            v.description(
              "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        signerAttachmentTabs: v.optional(
          v.pipe(
            v.array(SignerAttachmentSchema),
            v.description(
              "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        smartSectionTabs: v.optional(
          v.pipe(
            v.array(SmartSectionSchema),
            v.description(
              'A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.',
            ),
          ),
        ),
        ssnTabs: v.optional(
          v.pipe(
            v.array(SsnSchema),
            v.description(
              'A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        tabGroups: v.optional(
          v.pipe(
            v.array(TabGroupSchema),
            v.description(
              "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
            ),
          ),
        ),
        textTabs: v.optional(
          v.pipe(
            v.array(TextSchema),
            v.description(
              'A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        titleTabs: v.optional(
          v.pipe(
            v.array(TitleSchema),
            v.description(
              "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        viewTabs: v.optional(
          v.pipe(
            v.array(ViewSchema),
            v.description(
              'A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        zipTabs: v.optional(
          v.pipe(
            v.array(ZipSchema),
            v.description(
              'A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTabs: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        envelopeId: v.string(),
        approveTabs: v.optional(
          v.pipe(
            v.array(ApproveSchema),
            v.description(
              "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        checkboxTabs: v.optional(
          v.pipe(
            v.array(CheckboxSchema),
            v.description(
              'A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        commentThreadTabs: v.optional(
          v.pipe(
            v.array(CommentThreadSchema),
            v.description(
              "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
            ),
          ),
        ),
        commissionCountyTabs: v.optional(
          v.pipe(
            v.array(CommissionCountySchema),
            v.description(
              "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionExpirationTabs: v.optional(
          v.pipe(
            v.array(CommissionExpirationSchema),
            v.description(
              "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionNumberTabs: v.optional(
          v.pipe(
            v.array(CommissionNumberSchema),
            v.description(
              "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionStateTabs: v.optional(
          v.pipe(
            v.array(CommissionStateSchema),
            v.description(
              "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        companyTabs: v.optional(
          v.pipe(
            v.array(CompanySchema),
            v.description(
              "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
            ),
          ),
        ),
        currencyTabs: v.optional(v.pipe(v.array(CurrencySchema), v.description(''))),
        dateSignedTabs: v.optional(
          v.pipe(
            v.array(DateSignedSchema),
            v.description(
              "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        dateTabs: v.optional(
          v.pipe(
            v.array(DateSchema),
            v.description(
              "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        declineTabs: v.optional(
          v.pipe(
            v.array(DeclineSchema),
            v.description(
              "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        drawTabs: v.optional(
          v.pipe(
            v.array(DrawSchema),
            v.description(
              'A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.',
            ),
          ),
        ),
        emailAddressTabs: v.optional(
          v.pipe(
            v.array(EmailAddressSchema),
            v.description(
              "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        emailTabs: v.optional(
          v.pipe(
            v.array(EmailSchema),
            v.description(
              'A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        envelopeIdTabs: v.optional(
          v.pipe(
            v.array(EnvelopeIdSchema),
            v.description(
              "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
            ),
          ),
        ),
        firstNameTabs: v.optional(
          v.pipe(
            v.array(FirstNameSchema),
            v.description(
              "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
            ),
          ),
        ),
        formulaTabs: v.optional(
          v.pipe(
            v.array(FormulaTabSchema),
            v.description(
              'A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        fullNameTabs: v.optional(
          v.pipe(
            v.array(FullNameSchema),
            v.description(
              "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        initialHereTabs: v.optional(
          v.pipe(
            v.array(InitialHereSchema),
            v.description(
              "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        lastNameTabs: v.optional(
          v.pipe(
            v.array(LastNameSchema),
            v.description(
              "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        listTabs: v.optional(
          v.pipe(
            v.array(ListSchema),
            v.description(
              "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        notarizeTabs: v.optional(
          v.pipe(
            v.array(NotarizeSchema),
            v.description(
              'A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        notarySealTabs: v.optional(
          v.pipe(
            v.array(NotarySealSchema),
            v.description(
              'A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/',
            ),
          ),
        ),
        noteTabs: v.optional(
          v.pipe(
            v.array(NoteSchema),
            v.description(
              'A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        numberTabs: v.optional(
          v.pipe(
            v.array(NumberSchema),
            v.description(
              'A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        numericalTabs: v.optional(v.pipe(v.array(NumericalSchema), v.description(''))),
        phoneNumberTabs: v.optional(
          v.pipe(
            v.array(PhoneNumberSchema),
            v.description(
              'A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/',
            ),
          ),
        ),
        polyLineOverlayTabs: v.optional(
          v.pipe(
            v.array(PolyLineOverlaySchema),
            v.description(
              "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
            ),
          ),
        ),
        prefillTabs: v.optional(PrefillTabsSchema),
        radioGroupTabs: v.optional(
          v.pipe(
            v.array(RadioGroupSchema),
            v.description(
              'A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        signHereTabs: v.optional(
          v.pipe(
            v.array(SignHereSchema),
            v.description(
              "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        signerAttachmentTabs: v.optional(
          v.pipe(
            v.array(SignerAttachmentSchema),
            v.description(
              "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        smartSectionTabs: v.optional(
          v.pipe(
            v.array(SmartSectionSchema),
            v.description(
              'A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.',
            ),
          ),
        ),
        ssnTabs: v.optional(
          v.pipe(
            v.array(SsnSchema),
            v.description(
              'A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        tabGroups: v.optional(
          v.pipe(
            v.array(TabGroupSchema),
            v.description(
              "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
            ),
          ),
        ),
        textTabs: v.optional(
          v.pipe(
            v.array(TextSchema),
            v.description(
              'A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        titleTabs: v.optional(
          v.pipe(
            v.array(TitleSchema),
            v.description(
              "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        viewTabs: v.optional(
          v.pipe(
            v.array(ViewSchema),
            v.description(
              'A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        zipTabs: v.optional(
          v.pipe(
            v.array(ZipSchema),
            v.description(
              'A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTabs: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        envelopeId: v.string(),
        approveTabs: v.optional(
          v.pipe(
            v.array(ApproveSchema),
            v.description(
              "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        checkboxTabs: v.optional(
          v.pipe(
            v.array(CheckboxSchema),
            v.description(
              'A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        commentThreadTabs: v.optional(
          v.pipe(
            v.array(CommentThreadSchema),
            v.description(
              "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
            ),
          ),
        ),
        commissionCountyTabs: v.optional(
          v.pipe(
            v.array(CommissionCountySchema),
            v.description(
              "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionExpirationTabs: v.optional(
          v.pipe(
            v.array(CommissionExpirationSchema),
            v.description(
              "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionNumberTabs: v.optional(
          v.pipe(
            v.array(CommissionNumberSchema),
            v.description(
              "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionStateTabs: v.optional(
          v.pipe(
            v.array(CommissionStateSchema),
            v.description(
              "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        companyTabs: v.optional(
          v.pipe(
            v.array(CompanySchema),
            v.description(
              "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
            ),
          ),
        ),
        currencyTabs: v.optional(v.pipe(v.array(CurrencySchema), v.description(''))),
        dateSignedTabs: v.optional(
          v.pipe(
            v.array(DateSignedSchema),
            v.description(
              "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        dateTabs: v.optional(
          v.pipe(
            v.array(DateSchema),
            v.description(
              "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        declineTabs: v.optional(
          v.pipe(
            v.array(DeclineSchema),
            v.description(
              "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        drawTabs: v.optional(
          v.pipe(
            v.array(DrawSchema),
            v.description(
              'A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.',
            ),
          ),
        ),
        emailAddressTabs: v.optional(
          v.pipe(
            v.array(EmailAddressSchema),
            v.description(
              "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        emailTabs: v.optional(
          v.pipe(
            v.array(EmailSchema),
            v.description(
              'A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        envelopeIdTabs: v.optional(
          v.pipe(
            v.array(EnvelopeIdSchema),
            v.description(
              "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
            ),
          ),
        ),
        firstNameTabs: v.optional(
          v.pipe(
            v.array(FirstNameSchema),
            v.description(
              "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
            ),
          ),
        ),
        formulaTabs: v.optional(
          v.pipe(
            v.array(FormulaTabSchema),
            v.description(
              'A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        fullNameTabs: v.optional(
          v.pipe(
            v.array(FullNameSchema),
            v.description(
              "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        initialHereTabs: v.optional(
          v.pipe(
            v.array(InitialHereSchema),
            v.description(
              "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        lastNameTabs: v.optional(
          v.pipe(
            v.array(LastNameSchema),
            v.description(
              "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        listTabs: v.optional(
          v.pipe(
            v.array(ListSchema),
            v.description(
              "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        notarizeTabs: v.optional(
          v.pipe(
            v.array(NotarizeSchema),
            v.description(
              'A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        notarySealTabs: v.optional(
          v.pipe(
            v.array(NotarySealSchema),
            v.description(
              'A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/',
            ),
          ),
        ),
        noteTabs: v.optional(
          v.pipe(
            v.array(NoteSchema),
            v.description(
              'A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        numberTabs: v.optional(
          v.pipe(
            v.array(NumberSchema),
            v.description(
              'A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        numericalTabs: v.optional(v.pipe(v.array(NumericalSchema), v.description(''))),
        phoneNumberTabs: v.optional(
          v.pipe(
            v.array(PhoneNumberSchema),
            v.description(
              'A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/',
            ),
          ),
        ),
        polyLineOverlayTabs: v.optional(
          v.pipe(
            v.array(PolyLineOverlaySchema),
            v.description(
              "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
            ),
          ),
        ),
        prefillTabs: v.optional(PrefillTabsSchema),
        radioGroupTabs: v.optional(
          v.pipe(
            v.array(RadioGroupSchema),
            v.description(
              'A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        signHereTabs: v.optional(
          v.pipe(
            v.array(SignHereSchema),
            v.description(
              "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        signerAttachmentTabs: v.optional(
          v.pipe(
            v.array(SignerAttachmentSchema),
            v.description(
              "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        smartSectionTabs: v.optional(
          v.pipe(
            v.array(SmartSectionSchema),
            v.description(
              'A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.',
            ),
          ),
        ),
        ssnTabs: v.optional(
          v.pipe(
            v.array(SsnSchema),
            v.description(
              'A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        tabGroups: v.optional(
          v.pipe(
            v.array(TabGroupSchema),
            v.description(
              "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
            ),
          ),
        ),
        textTabs: v.optional(
          v.pipe(
            v.array(TextSchema),
            v.description(
              'A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        titleTabs: v.optional(
          v.pipe(
            v.array(TitleSchema),
            v.description(
              "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        viewTabs: v.optional(
          v.pipe(
            v.array(ViewSchema),
            v.description(
              'A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        zipTabs: v.optional(
          v.pipe(
            v.array(ZipSchema),
            v.description(
              'A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTemplates: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        envelopeId: v.string(),
        include: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTemplates: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        envelopeId: v.string(),
        preserve_template_recipient: v.optional(v.string()),
        documentTemplates: v.optional(v.pipe(v.array(DocumentTemplateSchema), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTemplatesTemplateId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        envelopeId: v.string(),
        templateId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdEmailSettings: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdEmailSettings: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        bccEmailAddresses: v.optional(
          v.pipe(
            v.array(BccEmailAddressSchema),
            v.description(
              'An array containing the email address that should receive a copy of all email communications related to an envelope for archiving purposes. Maximum Length: 100 characters.\n\nWhile this property is an array, note that it takes only a single email address.\n\n**Note:** Only users with the `canManageAccount` setting set to **true** can use this option. \n\nDocuSign verifies that the email format is correct, but does not verify that the email address is active. You can use this for archiving purposes. However, using this property overrides the BCC for Email Archive information setting for this envelope. \n\n**Example:** if your account has BCC for Email Archive set up for the email address archive@mycompany.com and you send an envelope using the BCC Email Override to send a BCC email to salesarchive@mycompany.com, then a copy of the envelope is only sent to the salesarchive@mycompany.com email address.',
            ),
          ),
        ),
        replyEmailAddressOverride: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Reply To email address to use for email replies, instead of the one that is configured at the account level. DocuSign verifies that the email address is in a correct format, but does not verify that it is active. Maximum Length: 100 characters.',
            ),
          ),
        ),
        replyEmailNameOverride: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name to associate with the Reply To email address, instead of the name that is configured at the account level. Maximum Length: 100 characters.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdEmailSettings: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        bccEmailAddresses: v.optional(
          v.pipe(
            v.array(BccEmailAddressSchema),
            v.description(
              'An array containing the email address that should receive a copy of all email communications related to an envelope for archiving purposes. Maximum Length: 100 characters.\n\nWhile this property is an array, note that it takes only a single email address.\n\n**Note:** Only users with the `canManageAccount` setting set to **true** can use this option. \n\nDocuSign verifies that the email format is correct, but does not verify that the email address is active. You can use this for archiving purposes. However, using this property overrides the BCC for Email Archive information setting for this envelope. \n\n**Example:** if your account has BCC for Email Archive set up for the email address archive@mycompany.com and you send an envelope using the BCC Email Override to send a BCC email to salesarchive@mycompany.com, then a copy of the envelope is only sent to the salesarchive@mycompany.com email address.',
            ),
          ),
        ),
        replyEmailAddressOverride: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Reply To email address to use for email replies, instead of the one that is configured at the account level. DocuSign verifies that the email address is in a correct format, but does not verify that it is active. Maximum Length: 100 characters.',
            ),
          ),
        ),
        replyEmailNameOverride: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name to associate with the Reply To email address, instead of the name that is configured at the account level. Maximum Length: 100 characters.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdEmailSettings: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdFormData: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdHtmlDefinitions: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdLock: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdLock: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        lockDurationInSeconds: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of seconds to lock the envelope for editing.  Must be greater than 0 seconds.',
            ),
          ),
        ),
        lockType: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of lock.  Currently `edit` is the only supported type.'),
          ),
        ),
        lockedByApp: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A friendly name of the application used to lock the envelope.  Will be used in error messages to the user when lock conflicts occur.',
            ),
          ),
        ),
        templatePassword: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The [password for the template](https://support.docusign.com/en/guides/ndse-user-guide-template-passwords). If you are using a lock for a template that has a password or an envelope that is based on a template that has a password, you must enter the `templatePassword` to save the changes.',
            ),
          ),
        ),
        useScratchPad: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** a scratchpad is used to edit information.\n '),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdLock: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        lockDurationInSeconds: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of seconds to lock the envelope for editing.  Must be greater than 0 seconds.',
            ),
          ),
        ),
        lockType: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of lock.  Currently `edit` is the only supported type.'),
          ),
        ),
        lockedByApp: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A friendly name of the application used to lock the envelope.  Will be used in error messages to the user when lock conflicts occur.',
            ),
          ),
        ),
        templatePassword: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The [password for the template](https://support.docusign.com/en/guides/ndse-user-guide-template-passwords). If you are using a lock for a template that has a password or an envelope that is based on a template that has a password, you must enter the `templatePassword` to save the changes.',
            ),
          ),
        ),
        useScratchPad: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** a scratchpad is used to edit information.\n '),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdLock: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdNotification: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdNotification: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        expirations: v.optional(ExpirationsSchema),
        reminders: v.optional(RemindersSchema),
        useAccountDefaults: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the account default notification settings are used for the envelope, overriding the reminders and expirations settings. When **false,** the reminders and expirations settings specified in this request are used. The default value is **false.**',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdRecipients: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        include_anchor_tab_locations: v.optional(v.string()),
        include_extended: v.optional(v.string()),
        include_metadata: v.optional(v.string()),
        include_tabs: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdRecipients: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        combine_same_order_recipients: v.optional(v.string()),
        offline_signing: v.optional(v.string()),
        resend_envelope: v.optional(v.string()),
        agents: v.optional(
          v.pipe(
            v.array(AgentSchema),
            v.description('A list of agent recipients assigned to the documents.'),
          ),
        ),
        carbonCopies: v.optional(
          v.pipe(
            v.array(CarbonCopySchema),
            v.description('A list of carbon copy recipients assigned to the documents.'),
          ),
        ),
        certifiedDeliveries: v.optional(
          v.pipe(
            v.array(CertifiedDeliverySchema),
            v.description(
              'A complex type containing information on a recipient the must receive the completed documents for the envelope to be completed, but the recipient does not need to sign, initial, date, or add information to any of the documents.',
            ),
          ),
        ),
        currentRoutingOrder: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The routing order of the current recipient. If this value equals a particular signer's routing order, it indicates that the envelope has been sent to that recipient, but he or she has not completed the required actions.",
            ),
          ),
        ),
        editors: v.optional(
          v.pipe(
            v.array(EditorSchema),
            v.description('A list of users who can edit the envelope.'),
          ),
        ),
        errorDetails: v.optional(ErrorDetailsSchema),
        inPersonSigners: v.optional(
          v.pipe(
            v.array(InPersonSignerSchema),
            v.description(
              'Specifies a signer that is in the same physical location as a DocuSign user who will act as a Signing Host for the transaction. The recipient added is the Signing Host and new separate Signer Name field appears after Sign in person is selected.',
            ),
          ),
        ),
        intermediaries: v.optional(
          v.pipe(
            v.array(IntermediarySchema),
            v.description(
              'Identifies a recipient that can, but is not required to, add name and email information for recipients at the same or subsequent level in the routing order (until subsequent Agents, Editors or Intermediaries recipient types are added).',
            ),
          ),
        ),
        notaries: v.optional(
          v.pipe(
            v.array(NotaryRecipientSchema),
            v.description('A list of notary recipients on the envelope.'),
          ),
        ),
        participants: v.optional(v.pipe(v.array(ParticipantSchema), v.description(''))),
        recipientCount: v.optional(
          v.pipe(v.string(), v.description('The number of recipients in the envelope.')),
        ),
        seals: v.optional(
          v.pipe(
            v.array(SealSignSchema),
            v.description('A list of electronic seals to apply to documents.'),
          ),
        ),
        signers: v.optional(
          v.pipe(v.array(SignerSchema), v.description('A list of signers on the envelope.')),
        ),
        witnesses: v.optional(
          v.pipe(
            v.array(WitnessSchema),
            v.description('A list of signers who act as witnesses on the envelope.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdRecipients: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        resend_envelope: v.optional(v.string()),
        agents: v.optional(
          v.pipe(
            v.array(AgentSchema),
            v.description('A list of agent recipients assigned to the documents.'),
          ),
        ),
        carbonCopies: v.optional(
          v.pipe(
            v.array(CarbonCopySchema),
            v.description('A list of carbon copy recipients assigned to the documents.'),
          ),
        ),
        certifiedDeliveries: v.optional(
          v.pipe(
            v.array(CertifiedDeliverySchema),
            v.description(
              'A complex type containing information on a recipient the must receive the completed documents for the envelope to be completed, but the recipient does not need to sign, initial, date, or add information to any of the documents.',
            ),
          ),
        ),
        currentRoutingOrder: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The routing order of the current recipient. If this value equals a particular signer's routing order, it indicates that the envelope has been sent to that recipient, but he or she has not completed the required actions.",
            ),
          ),
        ),
        editors: v.optional(
          v.pipe(
            v.array(EditorSchema),
            v.description('A list of users who can edit the envelope.'),
          ),
        ),
        errorDetails: v.optional(ErrorDetailsSchema),
        inPersonSigners: v.optional(
          v.pipe(
            v.array(InPersonSignerSchema),
            v.description(
              'Specifies a signer that is in the same physical location as a DocuSign user who will act as a Signing Host for the transaction. The recipient added is the Signing Host and new separate Signer Name field appears after Sign in person is selected.',
            ),
          ),
        ),
        intermediaries: v.optional(
          v.pipe(
            v.array(IntermediarySchema),
            v.description(
              'Identifies a recipient that can, but is not required to, add name and email information for recipients at the same or subsequent level in the routing order (until subsequent Agents, Editors or Intermediaries recipient types are added).',
            ),
          ),
        ),
        notaries: v.optional(
          v.pipe(
            v.array(NotaryRecipientSchema),
            v.description('A list of notary recipients on the envelope.'),
          ),
        ),
        participants: v.optional(v.pipe(v.array(ParticipantSchema), v.description(''))),
        recipientCount: v.optional(
          v.pipe(v.string(), v.description('The number of recipients in the envelope.')),
        ),
        seals: v.optional(
          v.pipe(
            v.array(SealSignSchema),
            v.description('A list of electronic seals to apply to documents.'),
          ),
        ),
        signers: v.optional(
          v.pipe(v.array(SignerSchema), v.description('A list of signers on the envelope.')),
        ),
        witnesses: v.optional(
          v.pipe(
            v.array(WitnessSchema),
            v.description('A list of signers who act as witnesses on the envelope.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdRecipients: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        agents: v.optional(
          v.pipe(
            v.array(AgentSchema),
            v.description('A list of agent recipients assigned to the documents.'),
          ),
        ),
        carbonCopies: v.optional(
          v.pipe(
            v.array(CarbonCopySchema),
            v.description('A list of carbon copy recipients assigned to the documents.'),
          ),
        ),
        certifiedDeliveries: v.optional(
          v.pipe(
            v.array(CertifiedDeliverySchema),
            v.description(
              'A complex type containing information on a recipient the must receive the completed documents for the envelope to be completed, but the recipient does not need to sign, initial, date, or add information to any of the documents.',
            ),
          ),
        ),
        currentRoutingOrder: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The routing order of the current recipient. If this value equals a particular signer's routing order, it indicates that the envelope has been sent to that recipient, but he or she has not completed the required actions.",
            ),
          ),
        ),
        editors: v.optional(
          v.pipe(
            v.array(EditorSchema),
            v.description('A list of users who can edit the envelope.'),
          ),
        ),
        errorDetails: v.optional(ErrorDetailsSchema),
        inPersonSigners: v.optional(
          v.pipe(
            v.array(InPersonSignerSchema),
            v.description(
              'Specifies a signer that is in the same physical location as a DocuSign user who will act as a Signing Host for the transaction. The recipient added is the Signing Host and new separate Signer Name field appears after Sign in person is selected.',
            ),
          ),
        ),
        intermediaries: v.optional(
          v.pipe(
            v.array(IntermediarySchema),
            v.description(
              'Identifies a recipient that can, but is not required to, add name and email information for recipients at the same or subsequent level in the routing order (until subsequent Agents, Editors or Intermediaries recipient types are added).',
            ),
          ),
        ),
        notaries: v.optional(
          v.pipe(
            v.array(NotaryRecipientSchema),
            v.description('A list of notary recipients on the envelope.'),
          ),
        ),
        participants: v.optional(v.pipe(v.array(ParticipantSchema), v.description(''))),
        recipientCount: v.optional(
          v.pipe(v.string(), v.description('The number of recipients in the envelope.')),
        ),
        seals: v.optional(
          v.pipe(
            v.array(SealSignSchema),
            v.description('A list of electronic seals to apply to documents.'),
          ),
        ),
        signers: v.optional(
          v.pipe(v.array(SignerSchema), v.description('A list of signers on the envelope.')),
        ),
        witnesses: v.optional(
          v.pipe(
            v.array(WitnessSchema),
            v.description('A list of signers who act as witnesses on the envelope.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsDocumentVisibility: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        documentVisibility: v.optional(
          v.pipe(
            v.array(DocumentVisibilitySchema),
            v.description(
              'An array of `documentVisibility` objects that specifies which documents are visible to which recipients.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientId: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string(), recipientId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdConsumerDisclosure: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        recipientId: v.string(),
        langCode: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdConsumerDisclosureLangCode:
    t.procedure
      .input(
        v.object({
          accountId: v.string(),
          envelopeId: v.string(),
          langCode: v.string(),
          recipientId: v.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdDocumentVisibility: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string(), recipientId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdDocumentVisibility: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        recipientId: v.string(),
        documentVisibility: v.optional(
          v.pipe(
            v.array(DocumentVisibilitySchema),
            v.description(
              'An array of `documentVisibility` objects that specifies which documents are visible to which recipients.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdIdentityProofToken: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string(), recipientId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdInitialsImage: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        recipientId: v.string(),
        include_chrome: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdInitialsImage: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string(), recipientId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdSignature: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string(), recipientId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdSignatureImage: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        recipientId: v.string(),
        include_chrome: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdSignatureImage: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string(), recipientId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdTabs: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        recipientId: v.string(),
        include_anchor_tab_locations: v.optional(v.string()),
        include_metadata: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdTabs: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        recipientId: v.string(),
        approveTabs: v.optional(
          v.pipe(
            v.array(ApproveSchema),
            v.description(
              "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        checkboxTabs: v.optional(
          v.pipe(
            v.array(CheckboxSchema),
            v.description(
              'A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        commentThreadTabs: v.optional(
          v.pipe(
            v.array(CommentThreadSchema),
            v.description(
              "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
            ),
          ),
        ),
        commissionCountyTabs: v.optional(
          v.pipe(
            v.array(CommissionCountySchema),
            v.description(
              "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionExpirationTabs: v.optional(
          v.pipe(
            v.array(CommissionExpirationSchema),
            v.description(
              "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionNumberTabs: v.optional(
          v.pipe(
            v.array(CommissionNumberSchema),
            v.description(
              "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionStateTabs: v.optional(
          v.pipe(
            v.array(CommissionStateSchema),
            v.description(
              "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        companyTabs: v.optional(
          v.pipe(
            v.array(CompanySchema),
            v.description(
              "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
            ),
          ),
        ),
        currencyTabs: v.optional(v.pipe(v.array(CurrencySchema), v.description(''))),
        dateSignedTabs: v.optional(
          v.pipe(
            v.array(DateSignedSchema),
            v.description(
              "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        dateTabs: v.optional(
          v.pipe(
            v.array(DateSchema),
            v.description(
              "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        declineTabs: v.optional(
          v.pipe(
            v.array(DeclineSchema),
            v.description(
              "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        drawTabs: v.optional(
          v.pipe(
            v.array(DrawSchema),
            v.description(
              'A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.',
            ),
          ),
        ),
        emailAddressTabs: v.optional(
          v.pipe(
            v.array(EmailAddressSchema),
            v.description(
              "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        emailTabs: v.optional(
          v.pipe(
            v.array(EmailSchema),
            v.description(
              'A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        envelopeIdTabs: v.optional(
          v.pipe(
            v.array(EnvelopeIdSchema),
            v.description(
              "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
            ),
          ),
        ),
        firstNameTabs: v.optional(
          v.pipe(
            v.array(FirstNameSchema),
            v.description(
              "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
            ),
          ),
        ),
        formulaTabs: v.optional(
          v.pipe(
            v.array(FormulaTabSchema),
            v.description(
              'A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        fullNameTabs: v.optional(
          v.pipe(
            v.array(FullNameSchema),
            v.description(
              "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        initialHereTabs: v.optional(
          v.pipe(
            v.array(InitialHereSchema),
            v.description(
              "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        lastNameTabs: v.optional(
          v.pipe(
            v.array(LastNameSchema),
            v.description(
              "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        listTabs: v.optional(
          v.pipe(
            v.array(ListSchema),
            v.description(
              "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        notarizeTabs: v.optional(
          v.pipe(
            v.array(NotarizeSchema),
            v.description(
              'A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        notarySealTabs: v.optional(
          v.pipe(
            v.array(NotarySealSchema),
            v.description(
              'A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/',
            ),
          ),
        ),
        noteTabs: v.optional(
          v.pipe(
            v.array(NoteSchema),
            v.description(
              'A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        numberTabs: v.optional(
          v.pipe(
            v.array(NumberSchema),
            v.description(
              'A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        numericalTabs: v.optional(v.pipe(v.array(NumericalSchema), v.description(''))),
        phoneNumberTabs: v.optional(
          v.pipe(
            v.array(PhoneNumberSchema),
            v.description(
              'A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/',
            ),
          ),
        ),
        polyLineOverlayTabs: v.optional(
          v.pipe(
            v.array(PolyLineOverlaySchema),
            v.description(
              "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
            ),
          ),
        ),
        prefillTabs: v.optional(PrefillTabsSchema),
        radioGroupTabs: v.optional(
          v.pipe(
            v.array(RadioGroupSchema),
            v.description(
              'A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        signHereTabs: v.optional(
          v.pipe(
            v.array(SignHereSchema),
            v.description(
              "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        signerAttachmentTabs: v.optional(
          v.pipe(
            v.array(SignerAttachmentSchema),
            v.description(
              "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        smartSectionTabs: v.optional(
          v.pipe(
            v.array(SmartSectionSchema),
            v.description(
              'A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.',
            ),
          ),
        ),
        ssnTabs: v.optional(
          v.pipe(
            v.array(SsnSchema),
            v.description(
              'A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        tabGroups: v.optional(
          v.pipe(
            v.array(TabGroupSchema),
            v.description(
              "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
            ),
          ),
        ),
        textTabs: v.optional(
          v.pipe(
            v.array(TextSchema),
            v.description(
              'A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        titleTabs: v.optional(
          v.pipe(
            v.array(TitleSchema),
            v.description(
              "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        viewTabs: v.optional(
          v.pipe(
            v.array(ViewSchema),
            v.description(
              'A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        zipTabs: v.optional(
          v.pipe(
            v.array(ZipSchema),
            v.description(
              'A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdTabs: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        recipientId: v.string(),
        approveTabs: v.optional(
          v.pipe(
            v.array(ApproveSchema),
            v.description(
              "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        checkboxTabs: v.optional(
          v.pipe(
            v.array(CheckboxSchema),
            v.description(
              'A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        commentThreadTabs: v.optional(
          v.pipe(
            v.array(CommentThreadSchema),
            v.description(
              "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
            ),
          ),
        ),
        commissionCountyTabs: v.optional(
          v.pipe(
            v.array(CommissionCountySchema),
            v.description(
              "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionExpirationTabs: v.optional(
          v.pipe(
            v.array(CommissionExpirationSchema),
            v.description(
              "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionNumberTabs: v.optional(
          v.pipe(
            v.array(CommissionNumberSchema),
            v.description(
              "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionStateTabs: v.optional(
          v.pipe(
            v.array(CommissionStateSchema),
            v.description(
              "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        companyTabs: v.optional(
          v.pipe(
            v.array(CompanySchema),
            v.description(
              "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
            ),
          ),
        ),
        currencyTabs: v.optional(v.pipe(v.array(CurrencySchema), v.description(''))),
        dateSignedTabs: v.optional(
          v.pipe(
            v.array(DateSignedSchema),
            v.description(
              "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        dateTabs: v.optional(
          v.pipe(
            v.array(DateSchema),
            v.description(
              "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        declineTabs: v.optional(
          v.pipe(
            v.array(DeclineSchema),
            v.description(
              "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        drawTabs: v.optional(
          v.pipe(
            v.array(DrawSchema),
            v.description(
              'A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.',
            ),
          ),
        ),
        emailAddressTabs: v.optional(
          v.pipe(
            v.array(EmailAddressSchema),
            v.description(
              "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        emailTabs: v.optional(
          v.pipe(
            v.array(EmailSchema),
            v.description(
              'A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        envelopeIdTabs: v.optional(
          v.pipe(
            v.array(EnvelopeIdSchema),
            v.description(
              "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
            ),
          ),
        ),
        firstNameTabs: v.optional(
          v.pipe(
            v.array(FirstNameSchema),
            v.description(
              "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
            ),
          ),
        ),
        formulaTabs: v.optional(
          v.pipe(
            v.array(FormulaTabSchema),
            v.description(
              'A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        fullNameTabs: v.optional(
          v.pipe(
            v.array(FullNameSchema),
            v.description(
              "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        initialHereTabs: v.optional(
          v.pipe(
            v.array(InitialHereSchema),
            v.description(
              "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        lastNameTabs: v.optional(
          v.pipe(
            v.array(LastNameSchema),
            v.description(
              "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        listTabs: v.optional(
          v.pipe(
            v.array(ListSchema),
            v.description(
              "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        notarizeTabs: v.optional(
          v.pipe(
            v.array(NotarizeSchema),
            v.description(
              'A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        notarySealTabs: v.optional(
          v.pipe(
            v.array(NotarySealSchema),
            v.description(
              'A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/',
            ),
          ),
        ),
        noteTabs: v.optional(
          v.pipe(
            v.array(NoteSchema),
            v.description(
              'A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        numberTabs: v.optional(
          v.pipe(
            v.array(NumberSchema),
            v.description(
              'A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        numericalTabs: v.optional(v.pipe(v.array(NumericalSchema), v.description(''))),
        phoneNumberTabs: v.optional(
          v.pipe(
            v.array(PhoneNumberSchema),
            v.description(
              'A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/',
            ),
          ),
        ),
        polyLineOverlayTabs: v.optional(
          v.pipe(
            v.array(PolyLineOverlaySchema),
            v.description(
              "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
            ),
          ),
        ),
        prefillTabs: v.optional(PrefillTabsSchema),
        radioGroupTabs: v.optional(
          v.pipe(
            v.array(RadioGroupSchema),
            v.description(
              'A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        signHereTabs: v.optional(
          v.pipe(
            v.array(SignHereSchema),
            v.description(
              "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        signerAttachmentTabs: v.optional(
          v.pipe(
            v.array(SignerAttachmentSchema),
            v.description(
              "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        smartSectionTabs: v.optional(
          v.pipe(
            v.array(SmartSectionSchema),
            v.description(
              'A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.',
            ),
          ),
        ),
        ssnTabs: v.optional(
          v.pipe(
            v.array(SsnSchema),
            v.description(
              'A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        tabGroups: v.optional(
          v.pipe(
            v.array(TabGroupSchema),
            v.description(
              "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
            ),
          ),
        ),
        textTabs: v.optional(
          v.pipe(
            v.array(TextSchema),
            v.description(
              'A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        titleTabs: v.optional(
          v.pipe(
            v.array(TitleSchema),
            v.description(
              "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        viewTabs: v.optional(
          v.pipe(
            v.array(ViewSchema),
            v.description(
              'A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        zipTabs: v.optional(
          v.pipe(
            v.array(ZipSchema),
            v.description(
              'A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdTabs: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        recipientId: v.string(),
        approveTabs: v.optional(
          v.pipe(
            v.array(ApproveSchema),
            v.description(
              "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        checkboxTabs: v.optional(
          v.pipe(
            v.array(CheckboxSchema),
            v.description(
              'A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        commentThreadTabs: v.optional(
          v.pipe(
            v.array(CommentThreadSchema),
            v.description(
              "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
            ),
          ),
        ),
        commissionCountyTabs: v.optional(
          v.pipe(
            v.array(CommissionCountySchema),
            v.description(
              "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionExpirationTabs: v.optional(
          v.pipe(
            v.array(CommissionExpirationSchema),
            v.description(
              "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionNumberTabs: v.optional(
          v.pipe(
            v.array(CommissionNumberSchema),
            v.description(
              "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionStateTabs: v.optional(
          v.pipe(
            v.array(CommissionStateSchema),
            v.description(
              "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        companyTabs: v.optional(
          v.pipe(
            v.array(CompanySchema),
            v.description(
              "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
            ),
          ),
        ),
        currencyTabs: v.optional(v.pipe(v.array(CurrencySchema), v.description(''))),
        dateSignedTabs: v.optional(
          v.pipe(
            v.array(DateSignedSchema),
            v.description(
              "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        dateTabs: v.optional(
          v.pipe(
            v.array(DateSchema),
            v.description(
              "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        declineTabs: v.optional(
          v.pipe(
            v.array(DeclineSchema),
            v.description(
              "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        drawTabs: v.optional(
          v.pipe(
            v.array(DrawSchema),
            v.description(
              'A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.',
            ),
          ),
        ),
        emailAddressTabs: v.optional(
          v.pipe(
            v.array(EmailAddressSchema),
            v.description(
              "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        emailTabs: v.optional(
          v.pipe(
            v.array(EmailSchema),
            v.description(
              'A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        envelopeIdTabs: v.optional(
          v.pipe(
            v.array(EnvelopeIdSchema),
            v.description(
              "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
            ),
          ),
        ),
        firstNameTabs: v.optional(
          v.pipe(
            v.array(FirstNameSchema),
            v.description(
              "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
            ),
          ),
        ),
        formulaTabs: v.optional(
          v.pipe(
            v.array(FormulaTabSchema),
            v.description(
              'A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        fullNameTabs: v.optional(
          v.pipe(
            v.array(FullNameSchema),
            v.description(
              "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        initialHereTabs: v.optional(
          v.pipe(
            v.array(InitialHereSchema),
            v.description(
              "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        lastNameTabs: v.optional(
          v.pipe(
            v.array(LastNameSchema),
            v.description(
              "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        listTabs: v.optional(
          v.pipe(
            v.array(ListSchema),
            v.description(
              "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        notarizeTabs: v.optional(
          v.pipe(
            v.array(NotarizeSchema),
            v.description(
              'A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        notarySealTabs: v.optional(
          v.pipe(
            v.array(NotarySealSchema),
            v.description(
              'A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/',
            ),
          ),
        ),
        noteTabs: v.optional(
          v.pipe(
            v.array(NoteSchema),
            v.description(
              'A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        numberTabs: v.optional(
          v.pipe(
            v.array(NumberSchema),
            v.description(
              'A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        numericalTabs: v.optional(v.pipe(v.array(NumericalSchema), v.description(''))),
        phoneNumberTabs: v.optional(
          v.pipe(
            v.array(PhoneNumberSchema),
            v.description(
              'A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/',
            ),
          ),
        ),
        polyLineOverlayTabs: v.optional(
          v.pipe(
            v.array(PolyLineOverlaySchema),
            v.description(
              "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
            ),
          ),
        ),
        prefillTabs: v.optional(PrefillTabsSchema),
        radioGroupTabs: v.optional(
          v.pipe(
            v.array(RadioGroupSchema),
            v.description(
              'A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        signHereTabs: v.optional(
          v.pipe(
            v.array(SignHereSchema),
            v.description(
              "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        signerAttachmentTabs: v.optional(
          v.pipe(
            v.array(SignerAttachmentSchema),
            v.description(
              "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        smartSectionTabs: v.optional(
          v.pipe(
            v.array(SmartSectionSchema),
            v.description(
              'A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.',
            ),
          ),
        ),
        ssnTabs: v.optional(
          v.pipe(
            v.array(SsnSchema),
            v.description(
              'A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        tabGroups: v.optional(
          v.pipe(
            v.array(TabGroupSchema),
            v.description(
              "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
            ),
          ),
        ),
        textTabs: v.optional(
          v.pipe(
            v.array(TextSchema),
            v.description(
              'A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        titleTabs: v.optional(
          v.pipe(
            v.array(TitleSchema),
            v.description(
              "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        viewTabs: v.optional(
          v.pipe(
            v.array(ViewSchema),
            v.description(
              'A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        zipTabs: v.optional(
          v.pipe(
            v.array(ZipSchema),
            v.description(
              'A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdViewsIdentityManualReview:
    t.procedure
      .input(v.object({ accountId: v.string(), envelopeId: v.string(), recipientId: v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdResponsiveHtmlPreview: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        displayAnchorPrefix: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contains text that all display anchors must start with. Using at least four characters will improve anchor processing performance.',
            ),
          ),
        ),
        displayAnchors: v.optional(
          v.pipe(
            v.array(DocumentHtmlDisplayAnchorSchema),
            v.description(
              'An object that defines how to handle a section of the HTML in signing. This property enables an incoming request to make a section of the HTML collapsible and expandable or hidden from view.\n\nA start anchor, end anchor, or both are required.\nIf the anchors are not found, the display anchor will be ignored.\n\nFor a list of the available types, see the\n[`display` property](/docs/esign-rest-api/reference/envelopes/envelopes/create/#schema__envelopedefinition_documents_htmldefinition_displayanchors_displaysettings_display)\nof the\n[`displaySettings` object.](/docs/esign-rest-api/reference/envelopes/envelopes/create/#schema__envelopedefinition_documents_htmldefinition_displayanchors_displaysettings)',
            ),
          ),
        ),
        displayOrder: v.optional(
          v.pipe(
            v.string(),
            v.description('The position on the page where the display section appears.'),
          ),
        ),
        displayPageNumber: v.optional(
          v.pipe(
            v.string(),
            v.description('The number of the page on which the display section appears.'),
          ),
        ),
        documentGuid: v.optional(v.pipe(v.string(), v.description('The GUID of the document.'))),
        documentId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Specifies the document ID number that the tab is placed on. This must refer to an existing Document's ID attribute.",
            ),
          ),
        ),
        headerLabel: v.optional(
          v.pipe(
            v.string(),
            v.description('Header text or an HTML tag to place above the responsive HTML block.'),
          ),
        ),
        maxScreenWidth: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If set, the responsive HTML version of the signing document will only display on screens with the specified pixel width or less. If the screen is larger than the value that you specify, the default PDF version of the content displays instead.\n\nThis setting can also be configured at the account level.\n',
            ),
          ),
        ),
        removeEmptyTags: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Holds a comma-separated list of HTML tags to remove if they have no text within their node (including child nodes).',
            ),
          ),
        ),
        showMobileOptimizedToggle: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When **true** (the default), the **Mobile-Friendly** toggle displays at the top of the screen on the user's mobile device. When **false,** the toggle will not be displayed.\n\nthe **Mobile-Friendly** toggle lets the user switch between the mobile-friendly and the PDF versions of a document. For example, the recipient can use this toggle to review the document using the PDF view before they finish signing.\n",
            ),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the type of responsive signing that will be used with the document.\n\nIf the value of this property is valid HTML,\nand the [smart sections feature][] is enabled,\nthe HTML code is used to display the signing page:\n\n```\nsource: "<html> ... <body><p>hello world</p></body></html>"\n```\n\nIf the value of this property is the string `document`,\nthe HTML signing page is generated from the provided document.\n\n```\nsource: "document"\n```\n\n**Related topics**\n\n- [How to create a signable HTML document](/docs/esign-rest-api/how-to/creating-signable-html/)\n- [How to convert a PDF file into a signable HTML document](/docs/esign-rest-api/how-to/converting-pdf/)\n- [Responsive signing](/docs/esign-rest-api/esign101/concepts/responsive/)\n\n\n[smart sections feature]: https://support.docusign.com/s/document-item?language=en_US&bundleId=gbo1643332197980&topicId=qlx1578456478178.html&_LANG=enus',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdTabsBlob: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdTabsBlob: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdTemplates: t.procedure
    .input(
      v.object({ accountId: v.string(), envelopeId: v.string(), include: v.optional(v.string()) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdTemplates: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        preserve_template_recipient: v.optional(v.string()),
        documentTemplates: v.optional(v.pipe(v.array(DocumentTemplateSchema), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdViewsCorrect: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        beginOnTagger: v.optional(v.pipe(v.string(), v.description(''))),
        returnUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '(Required) The URL to which the user should be redirected after\nthe view session has ended.\n\nMaximum Length: 470 characters. If the `returnUrl` exceeds this\nlimit, the user is redirected to a truncated URL\nBe sure to include `https://` in the URL\nor redirecting might fail on some browsers.\n\nWhen DocuSign redirects to\nthis URL, it will include an `event` query parameter that your app can use:\n\n* `send`: User corrected and sent the envelope.\n* `save`: User saved the envelope.\n* `cancel`: User canceled the transaction.\n* `error`: There was an error when performing the correct or send.\n* `sessionEnd`: The session ended before the user completed a different action.\n',
            ),
          ),
        ),
        suppressNavigation: v.optional(
          v.pipe(
            v.string(),
            v.description('Specifies whether the window is displayed with or without dressing.'),
          ),
        ),
        viewUrl: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdViewsCorrect: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        beginOnTagger: v.optional(v.pipe(v.string(), v.description(''))),
        returnUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '(Required) The URL to which the user should be redirected after\nthe view session has ended.\n\nMaximum Length: 470 characters. If the `returnUrl` exceeds this\nlimit, the user is redirected to a truncated URL\nBe sure to include `https://` in the URL\nor redirecting might fail on some browsers.\n\nWhen DocuSign redirects to\nthis URL, it will include an `event` query parameter that your app can use:\n\n* `send`: User corrected and sent the envelope.\n* `save`: User saved the envelope.\n* `cancel`: User canceled the transaction.\n* `error`: There was an error when performing the correct or send.\n* `sessionEnd`: The session ended before the user completed a different action.\n',
            ),
          ),
        ),
        suppressNavigation: v.optional(
          v.pipe(
            v.string(),
            v.description('Specifies whether the window is displayed with or without dressing.'),
          ),
        ),
        viewUrl: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdViewsEdit: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        returnUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL to which the user should be redirected after the editing session is complete. It must be an absolute URL (e.g. `https://www.example.com` not `www.example.com`).\n\nThe maximum length is 470 characters. If the value exceeds this limit, the user is redirected to a truncated URL.\n\n**Note:** If this property is not provided, the user will have full access to the sending account.\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdViewsRecipient: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        assertionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identifier of the authentication event executed by the client application.',
            ),
          ),
        ),
        authenticationInstant: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A sender-generated value that indicates the date and time that the signer was authenticated.',
            ),
          ),
        ),
        authenticationMethod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Choose a value that most closely matches the technique your application used to authenticate the recipient / signer. \n\nChoose a value from this list: \n* Biometric \n* Email\n* HTTPBasicAuth\n* Kerberos\n* KnowledgeBasedAuth\n* None\n* PaperDocuments\n* Password\n* RSASecureID\n* SingleSignOn_CASiteminder\n* SingleSignOn_InfoCard\n* SingleSignOn_MicrosoftActiveDirectory\n* SingleSignOn_Other\n* SingleSignOn_Passport\n* SingleSignOn_SAML\n* Smartcard\n* SSLMutualAuth\n* X509Certificate\n\nThis information is included in the Certificate of Completion.',
            ),
          ),
        ),
        clientURLs: v.optional(RecipientTokenClientURLsSchema),
        clientUserId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A sender-created value. If provided, the recipient is treated as an embedded (captive) recipient or signer.\n\nUse your application's client ID (user ID) for the recipient. Doing so enables the details of your application's authentication of the recipient to be connected to the recipient's signature if the signature is disputed or repudiated.\n\nMaximum length: 100 characters.",
            ),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '(Required) Specifies the email of the recipient. You can use either `email` and `userName` or `userId` to identify the recipient.',
            ),
          ),
        ),
        frameAncestors: v.optional(v.pipe(v.array(v.string()), v.description(''))),
        messageOrigins: v.optional(v.pipe(v.array(v.string()), v.description(''))),
        pingFrequency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Only used if `pingUrl` is specified. This is the interval, in seconds, between pings on the `pingUrl`.  The default is `300` seconds. Valid values are 60-1200 seconds.',
            ),
          ),
        ),
        pingUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The client URL that the DocuSign Signing experience should ping to indicate to the client that Signing is active. An HTTP GET call is executed against the client. The response from the client is ignored. The intent is for the client to reset its session timer when the request is received.',
            ),
          ),
        ),
        recipientId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique for the recipient. It is used by the tab element to indicate which recipient is to sign the Document.',
            ),
          ),
        ),
        returnUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '(Required) The URL to which the user should be redirected\nafter the signing session has ended.\n\nMaximum Length: 470 characters. If the `returnUrl` exceeds this\nlimit, the user is redirected to a truncated URL\nBe sure to include `https://` in the URL\nor redirecting might fail on some browsers.\n\n\nWhen DocuSign redirects to\nthis URL, it will include an `event` query parameter that your app can use:\n\n* `access_code_failed`: Recipient used incorrect access code.\n* `cancel`: Recipient canceled the signing operation,\n  possibly by using the **Finish Later** option.\n* `decline`: Recipient declined to sign.\n* `exception`: A system error occurred during the signing process.\n* `fax_pending`: Recipient has a fax pending.\n* `id_check_failed`: Recipient failed an ID check.\n* `session_timeout`: The session timed out. An account can control this timeout by using the **Signer Session Timeout** option.\n* `signing_complete`: The recipient completed the signing ceremony.\n* `ttl_expired`: The Time To Live token for the envelope has expired.\n  After being successfully invoked, these tokens expire\n  after 5 minutes or if the envelope is voided.\n* `viewing_complete`: The recipient completed viewing an envelope\n  that is in a read-only/terminal state,\n  such as completed, declined, or voided.\n\n',
            ),
          ),
        ),
        securityDomain: v.optional(
          v.pipe(v.string(), v.description('The domain in which the user authenticated.')),
        ),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user ID of the recipient. You can use either the user ID or email and user name to identify the recipient. \n\nIf `userId` is used and a `clientUserId` is provided, the value in the `userId` property must match a `recipientId` (which you can retrieve with a GET recipients call) for the envelope. \n\nIf a `userId` is used and a `clientUserId` is not provided, the `userId` must match the user ID of the authenticating user.',
            ),
          ),
        ),
        userName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The username of the recipient. You can use either `email` and `userName` or `userId` to identify the recipient.',
            ),
          ),
        ),
        xFrameOptions: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies whether a browser should be allowed to render a page in a frame or IFrame. Setting this property ensures that your content is not embedded into unauthorized pages or frames.\n\nValid values are:\n\n- `deny`: The page cannot be displayed in a frame.\n- `same_origin`: The page can only be displayed in a frame on the same origin as the page itself.\n- `allow_from`: The page can only be displayed in a frame on the origin specified by the `xFrameOptionsAllowFromUrl` property.',
            ),
          ),
        ),
        xFrameOptionsAllowFromUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When the value of `xFrameOptions` is `allow_from`, this property specifies the origin on which the page is allowed to display in a frame. If the value of `xFrameOptions` is `allow_from`, you must include a value for this property.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdViewsRecipientPreview: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        assertionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identifier of the authentication event executed by the client application.',
            ),
          ),
        ),
        authenticationInstant: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A sender-generated value that indicates the date and time that the signer was authenticated.',
            ),
          ),
        ),
        authenticationMethod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Choose a value that most closely matches the technique your application used to authenticate the recipient / signer. \n\nChoose a value from this list: \n* Biometric \n* Email\n* HTTPBasicAuth\n* Kerberos\n* KnowledgeBasedAuth\n* None\n* PaperDocuments\n* Password\n* RSASecureID\n* SingleSignOn_CASiteminder\n* SingleSignOn_InfoCard\n* SingleSignOn_MicrosoftActiveDirectory\n* SingleSignOn_Other\n* SingleSignOn_Passport\n* SingleSignOn_SAML\n* Smartcard\n* SSLMutualAuth\n* X509Certificate\n\nThis information is included in the Certificate of Completion.',
            ),
          ),
        ),
        clientURLs: v.optional(RecipientTokenClientURLsSchema),
        pingFrequency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Only used if `pingUrl` is specified. This is the interval, in seconds, between pings on the `pingUrl`.  The default is `300` seconds. Valid values are 60-1200 seconds.',
            ),
          ),
        ),
        pingUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The client URL that the DocuSign Signing experience should ping to indicate to the client that Signing is active. An HTTP GET call is executed against the client. The response from the client is ignored. The intent is for the client to reset its session timer when the request is received.',
            ),
          ),
        ),
        recipientId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique for the recipient. It is used by the tab element to indicate which recipient is to sign the Document.',
            ),
          ),
        ),
        returnUrl: v.optional(v.pipe(v.string(), v.description('This property is not supported.'))),
        securityDomain: v.optional(
          v.pipe(v.string(), v.description('The domain in which the user authenticated.')),
        ),
        xFrameOptions: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies whether a browser should be allowed to render a page in a frame or IFrame. Setting this property ensures that your content is not embedded into unauthorized pages or frames.\n\nValid values are:\n\n- `deny`: The page cannot be displayed in a frame.\n- `same_origin`: The page can only be displayed in a frame on the same origin as the page itself.\n- `allow_from`: The page can only be displayed in a frame on the origin specified by the `xFrameOptionsAllowFromUrl` property.',
            ),
          ),
        ),
        xFrameOptionsAllowFromUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When the value of `xFrameOptions` is `allow_from`, this property specifies the origin on which the page is allowed to display in a frame. If the value of `xFrameOptions` is `allow_from`, you must include a value for this property.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdViewsSender: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        returnUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL to which the user should be redirected after the editing session is complete. It must be an absolute URL (e.g. `https://www.example.com` not `www.example.com`).\n\nThe maximum length is 470 characters. If the value exceeds this limit, the user is redirected to a truncated URL.\n\n**Note:** If this property is not provided, the user will have full access to the sending account.\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdViewsShared: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        assertionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identifier of the authentication event executed by the client application.',
            ),
          ),
        ),
        authenticationInstant: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A sender-generated value that indicates the date and time that the signer was authenticated.',
            ),
          ),
        ),
        authenticationMethod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Choose a value that most closely matches the technique your application used to authenticate the recipient / signer. \n\nChoose a value from this list: \n* Biometric \n* Email\n* HTTPBasicAuth\n* Kerberos\n* KnowledgeBasedAuth\n* None\n* PaperDocuments\n* Password\n* RSASecureID\n* SingleSignOn_CASiteminder\n* SingleSignOn_InfoCard\n* SingleSignOn_MicrosoftActiveDirectory\n* SingleSignOn_Other\n* SingleSignOn_Passport\n* SingleSignOn_SAML\n* Smartcard\n* SSLMutualAuth\n* X509Certificate\n\nThis information is included in the Certificate of Completion.',
            ),
          ),
        ),
        clientURLs: v.optional(RecipientTokenClientURLsSchema),
        clientUserId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A sender-created value. If provided, the recipient is treated as an embedded (captive) recipient or signer.\n\nUse your application's client ID (user ID) for the recipient. Doing so enables the details of your application's authentication of the recipient to be connected to the recipient's signature if the signature is disputed or repudiated.\n\nMaximum length: 100 characters.",
            ),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '(Required) Specifies the email of the recipient. You can use either `email` and `userName` or `userId` to identify the recipient.',
            ),
          ),
        ),
        frameAncestors: v.optional(v.pipe(v.array(v.string()), v.description(''))),
        messageOrigins: v.optional(v.pipe(v.array(v.string()), v.description(''))),
        pingFrequency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Only used if `pingUrl` is specified. This is the interval, in seconds, between pings on the `pingUrl`.  The default is `300` seconds. Valid values are 60-1200 seconds.',
            ),
          ),
        ),
        pingUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The client URL that the DocuSign Signing experience should ping to indicate to the client that Signing is active. An HTTP GET call is executed against the client. The response from the client is ignored. The intent is for the client to reset its session timer when the request is received.',
            ),
          ),
        ),
        recipientId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique for the recipient. It is used by the tab element to indicate which recipient is to sign the Document.',
            ),
          ),
        ),
        returnUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '(Required) The URL to which the user should be redirected\nafter the signing session has ended.\n\nMaximum Length: 470 characters. If the `returnUrl` exceeds this\nlimit, the user is redirected to a truncated URL\nBe sure to include `https://` in the URL\nor redirecting might fail on some browsers.\n\n\nWhen DocuSign redirects to\nthis URL, it will include an `event` query parameter that your app can use:\n\n* `access_code_failed`: Recipient used incorrect access code.\n* `cancel`: Recipient canceled the signing operation,\n  possibly by using the **Finish Later** option.\n* `decline`: Recipient declined to sign.\n* `exception`: A system error occurred during the signing process.\n* `fax_pending`: Recipient has a fax pending.\n* `id_check_failed`: Recipient failed an ID check.\n* `session_timeout`: The session timed out. An account can control this timeout by using the **Signer Session Timeout** option.\n* `signing_complete`: The recipient completed the signing ceremony.\n* `ttl_expired`: The Time To Live token for the envelope has expired.\n  After being successfully invoked, these tokens expire\n  after 5 minutes or if the envelope is voided.\n* `viewing_complete`: The recipient completed viewing an envelope\n  that is in a read-only/terminal state,\n  such as completed, declined, or voided.\n\n',
            ),
          ),
        ),
        securityDomain: v.optional(
          v.pipe(v.string(), v.description('The domain in which the user authenticated.')),
        ),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user ID of the recipient. You can use either the user ID or email and user name to identify the recipient. \n\nIf `userId` is used and a `clientUserId` is provided, the value in the `userId` property must match a `recipientId` (which you can retrieve with a GET recipients call) for the envelope. \n\nIf a `userId` is used and a `clientUserId` is not provided, the `userId` must match the user ID of the authenticating user.',
            ),
          ),
        ),
        userName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The username of the recipient. You can use either `email` and `userName` or `userId` to identify the recipient.',
            ),
          ),
        ),
        xFrameOptions: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies whether a browser should be allowed to render a page in a frame or IFrame. Setting this property ensures that your content is not embedded into unauthorized pages or frames.\n\nValid values are:\n\n- `deny`: The page cannot be displayed in a frame.\n- `same_origin`: The page can only be displayed in a frame on the same origin as the page itself.\n- `allow_from`: The page can only be displayed in a frame on the origin specified by the `xFrameOptionsAllowFromUrl` property.',
            ),
          ),
        ),
        xFrameOptionsAllowFromUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When the value of `xFrameOptions` is `allow_from`, this property specifies the origin on which the page is allowed to display in a frame. If the value of `xFrameOptions` is `allow_from`, you must include a value for this property.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdWorkflow: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdWorkflow: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        currentWorkflowStepId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The `workflowStepId` of the current step.\nThis is not an index into the `workflowSteps` array in this object.\nSee the `workflowStep` object.',
            ),
          ),
        ),
        resumeDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ISO 8601 timestamp of when the envelope is scheduled to be sent, if applicable. Its value is the maximum of the `resumeDate` property on `scheduledSending` and the `resumeDate` property on the current `workflowStep`.\n\nThis property is read-only.',
            ),
          ),
        ),
        scheduledSending: v.optional(ScheduledSendingSchema),
        workflowStatus: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the workflow:\n\n- `paused` if the workflow is paused\n- `in_progress` if the workflow is in progress',
            ),
          ),
        ),
        workflowSteps: v.optional(
          v.pipe(v.array(WorkflowStepSchema), v.description('An array of workflow steps.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdWorkflow: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowScheduledSending: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowScheduledSending: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        bulkListId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the bulk list. Set this optional value to use scheduled sending with a bulk send operation.',
            ),
          ),
        ),
        resumeDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp of when the envelope is scheduled to be sent in ISO 8601 format.\n\nThis property is read-only.\n',
            ),
          ),
        ),
        rules: v.optional(
          v.pipe(
            v.array(EnvelopeDelayRuleSchema),
            v.description(
              'User-specified rules indicating how and when the envelope should be scheduled for sending. Only one rule may be specified.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Status of the scheduled sending job. Valid values:\n\n* `pending`: The envelope has not yet been sent and the scheduled sending delay has not been initiated.\n* `started`: The sender has initiated the sending process. The delay has not elapsed, so the envelope has not yet been sent to the first recipient.\n* `completed`: The delay has elapsed and the envelope has been sent to the first recipient.\n\nThis property is read-only.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowScheduledSending: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowSteps: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates the action to perform. Valid values:\n\n- `pause_before`: The workflow should pause before the trigger described by `triggerOnItem` is reached.\n',
            ),
          ),
        ),
        completedDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp of when the workflow step transitioned to `completed` status.\n\nThis property is read-only.',
            ),
          ),
        ),
        delayedRouting: v.optional(DelayedRoutingSchema),
        itemId: v.optional(
          v.pipe(v.string(), v.description('The unique ID of the item being triggered.')),
        ),
        recipientRouting: v.optional(RecipientRoutingSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the step. Valid values:\n\n- `inactive`\n- `in_progress`\n- `paused`\n- `pending`\n- `completed`\n\nThis property is read-only.',
            ),
          ),
        ),
        triggerOnItem: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of item that triggers this workflow step. Valid values:\n\n* `routing_order`',
            ),
          ),
        ),
        triggeredDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp of when the workflow step transitioned to `in_progress` status.\n\nThis property is read-only.',
            ),
          ),
        ),
        workflowStepId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identifier for this workflow step.\n\nThis property is read-only.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsWorkflowStepId: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string(), workflowStepId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsWorkflowStepId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        workflowStepId: v.string(),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates the action to perform. Valid values:\n\n- `pause_before`: The workflow should pause before the trigger described by `triggerOnItem` is reached.\n',
            ),
          ),
        ),
        completedDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp of when the workflow step transitioned to `completed` status.\n\nThis property is read-only.',
            ),
          ),
        ),
        delayedRouting: v.optional(DelayedRoutingSchema),
        itemId: v.optional(
          v.pipe(v.string(), v.description('The unique ID of the item being triggered.')),
        ),
        recipientRouting: v.optional(RecipientRoutingSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the step. Valid values:\n\n- `inactive`\n- `in_progress`\n- `paused`\n- `pending`\n- `completed`\n\nThis property is read-only.',
            ),
          ),
        ),
        triggerOnItem: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of item that triggers this workflow step. Valid values:\n\n* `routing_order`',
            ),
          ),
        ),
        triggeredDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp of when the workflow step transitioned to `in_progress` status.\n\nThis property is read-only.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsWorkflowStepId: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string(), workflowStepId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsWorkflowStepIdDelayedRouting: t.procedure
    .input(v.object({ accountId: v.string(), envelopeId: v.string(), workflowStepId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsWorkflowStepIdDelayedRouting: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        workflowStepId: v.string(),
        resumeDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ISO 8601 timestamp of when the envelope is scheduled to be sent to the recipients associated with the workflow step. This property is `null` if the workflow step has not been initiated.\n\nThis property is read-only.\n',
            ),
          ),
        ),
        rules: v.optional(
          v.pipe(
            v.array(EnvelopeDelayRuleSchema),
            v.description(
              'User-specified rules indicating how and when the envelope should sent for the workflow step and its associated recipients. Only one rule may be specified.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Status of the delayed routing step. Valid values:\n\n* `pending`: The workflow step has not been reached and the delay has not been initiated.\n* `started`: The workflow step has begun and the delay is in progress. The envelope has not yet been sent to the workflow step's recipients.\n* `completed`: The delay has elapsed and the envelope has been sent to the workflow step's recipients.\n\nThis property is read-only.",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsWorkflowStepIdDelayedRouting:
    t.procedure
      .input(
        v.object({ accountId: v.string(), envelopeId: v.string(), workflowStepId: v.string() }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV21AccountsAccountIdFavoriteTemplates: t.procedure
    .input(v.object({ accountId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdFavoriteTemplates: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        errorDetails: v.optional(ErrorDetailsSchema),
        favoriteTemplates: v.optional(
          v.pipe(
            v.array(FavoriteTemplatesContentItemSchema),
            v.description('The favorite templates acted upon by the call.'),
          ),
        ),
        templatesUpdatedCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The number of templates successfully updated by the call. This property is read-only.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdFavoriteTemplates: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        errorDetails: v.optional(ErrorDetailsSchema),
        favoriteTemplates: v.optional(
          v.pipe(
            v.array(FavoriteTemplatesContentItemSchema),
            v.description('The favorite templates acted upon by the call.'),
          ),
        ),
        templatesUpdatedCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The number of templates successfully updated by the call. This property is read-only.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdFolders: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        count: v.optional(v.string()),
        include: v.optional(v.string()),
        include_items: v.optional(v.string()),
        start_position: v.optional(v.string()),
        sub_folder_depth: v.optional(v.string()),
        template: v.optional(v.string()),
        user_filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdFoldersFolderId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        folderId: v.string(),
        from_date: v.optional(v.string()),
        include_items: v.optional(v.string()),
        owner_email: v.optional(v.string()),
        owner_name: v.optional(v.string()),
        search_text: v.optional(v.string()),
        start_position: v.optional(v.string()),
        status: v.optional(v.string()),
        to_date: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdFoldersFolderId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        folderId: v.string(),
        envelopeIds: v.optional(
          v.pipe(v.array(v.string()), v.description('A comma-separated list of envelope IDs.')),
        ),
        folders: v.optional(
          v.pipe(v.array(FolderSchema), v.description('A list of folder objects.')),
        ),
        fromFolderId: v.optional(
          v.pipe(
            v.string(),
            v.description(' The ID of the folder that the envelope is being moved from.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdGroups: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        count: v.optional(v.string()),
        group_type: v.optional(v.string()),
        include_usercount: v.optional(v.string()),
        search_text: v.optional(v.string()),
        start_position: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdGroups: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        endPosition: v.optional(
          v.pipe(v.string(), v.description('The last index position in the result set. ')),
        ),
        groups: v.optional(
          v.pipe(
            v.array(GroupSchema),
            v.description('A collection group objects containing information about the groups.'),
          ),
        ),
        nextUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for the next chunk of records based on the search request. It is `null` if this is the last set of results for the search. ',
            ),
          ),
        ),
        previousUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for the prior chunk of records based on the search request. It is `null` if this is the first set of results for the search. ',
            ),
          ),
        ),
        resultSetSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of results in this response. Because you can filter which entries are included in the response, this value is always less than or equal to the `totalSetSize`.',
            ),
          ),
        ),
        startPosition: v.optional(
          v.pipe(
            v.string(),
            v.description('The starting index position of the current result set.'),
          ),
        ),
        totalSetSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The total number of items in the result set. This value is always greater than or equal to the value of `resultSetSize`.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdGroups: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        endPosition: v.optional(
          v.pipe(v.string(), v.description('The last index position in the result set. ')),
        ),
        groups: v.optional(
          v.pipe(
            v.array(GroupSchema),
            v.description('A collection group objects containing information about the groups.'),
          ),
        ),
        nextUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for the next chunk of records based on the search request. It is `null` if this is the last set of results for the search. ',
            ),
          ),
        ),
        previousUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for the prior chunk of records based on the search request. It is `null` if this is the first set of results for the search. ',
            ),
          ),
        ),
        resultSetSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of results in this response. Because you can filter which entries are included in the response, this value is always less than or equal to the `totalSetSize`.',
            ),
          ),
        ),
        startPosition: v.optional(
          v.pipe(
            v.string(),
            v.description('The starting index position of the current result set.'),
          ),
        ),
        totalSetSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The total number of items in the result set. This value is always greater than or equal to the value of `resultSetSize`.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdGroups: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        endPosition: v.optional(
          v.pipe(v.string(), v.description('The last index position in the result set. ')),
        ),
        groups: v.optional(
          v.pipe(
            v.array(GroupSchema),
            v.description('A collection group objects containing information about the groups.'),
          ),
        ),
        nextUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for the next chunk of records based on the search request. It is `null` if this is the last set of results for the search. ',
            ),
          ),
        ),
        previousUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for the prior chunk of records based on the search request. It is `null` if this is the first set of results for the search. ',
            ),
          ),
        ),
        resultSetSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of results in this response. Because you can filter which entries are included in the response, this value is always less than or equal to the `totalSetSize`.',
            ),
          ),
        ),
        startPosition: v.optional(
          v.pipe(
            v.string(),
            v.description('The starting index position of the current result set.'),
          ),
        ),
        totalSetSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The total number of items in the result set. This value is always greater than or equal to the value of `resultSetSize`.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdGroupsGroupIdBrands: t.procedure
    .input(v.object({ accountId: v.string(), groupId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdGroupsGroupIdBrands: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        groupId: v.string(),
        brands: v.optional(v.pipe(v.array(BrandRequestSchema), v.description('A list of brands.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdGroupsGroupIdBrands: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        groupId: v.string(),
        brands: v.optional(v.pipe(v.array(BrandRequestSchema), v.description('A list of brands.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdGroupsGroupIdUsers: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        groupId: v.string(),
        count: v.optional(v.string()),
        start_position: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdGroupsGroupIdUsers: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        groupId: v.string(),
        users: v.optional(
          v.pipe(
            v.array(UserInfoSchema),
            v.description(
              'An array of `userInfo` objects containing information about the users in the group.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdGroupsGroupIdUsers: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        groupId: v.string(),
        users: v.optional(
          v.pipe(
            v.array(UserInfoSchema),
            v.description(
              'An array of `userInfo` objects containing information about the users in the group.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdIdentityVerification: t.procedure
    .input(v.object({ accountId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdPaymentGatewayAccounts: t.procedure
    .input(v.object({ accountId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdPermissionProfiles: t.procedure
    .input(v.object({ accountId: v.string(), include: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdPermissionProfiles: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        include: v.optional(v.string()),
        modifiedByUsername: v.optional(
          v.pipe(
            v.string(),
            v.description('The username of the user who last modified the permission profile.'),
          ),
        ),
        modifiedDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('The date and time when the permission profile was last modified.'),
          ),
        ),
        permissionProfileId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the permission profile.\n\nUse [AccountPermissionProfiles: list](/docs/esign-rest-api/reference/accounts/accountpermissionprofiles/list/)\nto get a list of permission profiles and their IDs.\n\nYou can also download a CSV file of all permission profiles\nand their IDs from the **Settings > Permission Profiles** page\nof your eSignature account page.\n',
            ),
          ),
        ),
        permissionProfileName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the account permission profile. \n\nExample: `Account Administrator`',
            ),
          ),
        ),
        settings: v.optional(AccountRoleSettingsSchema),
        userCount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The total number of users in the group associated with the account permission profile.',
            ),
          ),
        ),
        users: v.optional(
          v.pipe(
            v.array(UserInformationSchema),
            v.description(
              'A list of user objects containing information about the users who are associated with the account permission profile.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdPermissionProfilesPermissionProfileId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        permissionProfileId: v.string(),
        include: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdPermissionProfilesPermissionProfileId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        permissionProfileId: v.string(),
        include: v.optional(v.string()),
        modifiedByUsername: v.optional(
          v.pipe(
            v.string(),
            v.description('The username of the user who last modified the permission profile.'),
          ),
        ),
        modifiedDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('The date and time when the permission profile was last modified.'),
          ),
        ),
        permissionProfileName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the account permission profile. \n\nExample: `Account Administrator`',
            ),
          ),
        ),
        settings: v.optional(AccountRoleSettingsSchema),
        userCount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The total number of users in the group associated with the account permission profile.',
            ),
          ),
        ),
        users: v.optional(
          v.pipe(
            v.array(UserInformationSchema),
            v.description(
              'A list of user objects containing information about the users who are associated with the account permission profile.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdPermissionProfilesPermissionProfileId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        permissionProfileId: v.string(),
        move_users_to: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdPowerforms: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        from_date: v.optional(v.string()),
        order: v.optional(v.string()),
        order_by: v.optional(v.string()),
        search_fields: v.optional(v.string()),
        search_text: v.optional(v.string()),
        to_date: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdPowerforms: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        createdBy: v.optional(
          v.pipe(v.string(), v.description('The ID of the user who created the PowerForm.')),
        ),
        createdDateTime: v.optional(
          v.pipe(v.string(), v.description('The UTC DateTime when the item was created.')),
        ),
        emailBody: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The body of the email message sent to the recipients. \n\nMaximum length: 10000 characters.',
            ),
          ),
        ),
        emailSubject: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The subject line of the email message that is sent to all recipients.\n\nFor information about adding merge field information to the email subject, see [Template Email Subject Merge Fields](/docs/esign-rest-api/reference/templates/templates/create/#template-email-subject-merge-fields).\n\n**Note:** The subject line is limited to 100 characters, including any merged fields.It is not truncated. It is an error if the text is longer than 100 characters.\n',
            ),
          ),
        ),
        envelopes: v.optional(v.pipe(v.array(EnvelopeSchema), v.description(''))),
        errorDetails: v.optional(ErrorDetailsSchema),
        instructions: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The instructions that display on the landing page for the first recipient. These instructions are important if the recipient accesses the PowerForm by a method other than email. If instructions are entered, they display as an introduction after the recipient accesses the PowerForm.  Limit: 2000 characters.',
            ),
          ),
        ),
        isActive: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the PowerForm is active and can be sent to recipients. This is the default value.\n\nWhen **false,** the PowerForm cannot be emailed or accessed by a recipient, even if they arrive at the PowerForm URL. \n\nIf a recipient attempts to sign an inactive PowerForm, an error message informs the recipient that the document is not active and suggests that they contact the sender.\n',
            ),
          ),
        ),
        lastUsed: v.optional(
          v.pipe(v.string(), v.description('The UTC DateTime when the PowerForm was last used.')),
        ),
        limitUseInterval: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The length of time before the same recipient can sign the same PowerForm. This property is used in combination with the `limitUseIntervalUnits` property.',
            ),
          ),
        ),
        limitUseIntervalEnabled: v.optional(
          v.pipe(v.string(), v.description('When **true,** the `limitUseInterval` is enabled.')),
        ),
        limitUseIntervalUnits: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The units associated with the `limitUseInterval`. Valid values are:\n\n- `minutes`\n- `hours\n- `days`\n- `weeks`\n- `months`\n\nFor example, to limit a recipient to signing once per year, set the `limitUseInterval` to 365 and the `limitUseIntervalUnits` to `days`.\n',
            ),
          ),
        ),
        maxUseEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** you can set a maximum number of uses for the PowerForm.'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the PowerForm.'))),
        powerFormId: v.optional(v.pipe(v.string(), v.description('The ID of the PowerForm.'))),
        powerFormUrl: v.optional(v.pipe(v.string(), v.description('The URL for the PowerForm.'))),
        recipients: v.optional(
          v.pipe(
            v.array(PowerFormRecipientSchema),
            v.description(
              'An array of recipient objects that provides details about the recipients of the envelope.',
            ),
          ),
        ),
        senderName: v.optional(v.pipe(v.string(), v.description("The sender's name."))),
        senderUserId: v.optional(v.pipe(v.string(), v.description('The ID of the sender.'))),
        signingMode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The signing mode to use. Valid values are:\n \n- `email`: Verifies the recipient's identity using email authentication before the recipient can sign a document. The recipient enters their email address and then clicks **Begin Signing** to begin the signing process. The system then sends an email message with a validation code for the PowerForm to the recipient. If the recipient does not provide a valid email address, they cannot open and sign the document.  \n- `direct`: Does not require any verification. After a recipient enters their email address and clicks **Begin Signing,** a new browser tab opens and the recipient can immediately begin the signing process. Because the recipient's identity is not verified by using email authentication, we strongly recommend that you only use the `direct` signing mode when the PowerForm is accessible behind a secure portal where the recipient's identity is already authenticated, or where another form of authentication is specified for the recipient in the DocuSign template (for example, an access code, phone authentication, or ID check).  \n\n**Note:** In the account settings, `enablePowerFormDirect` must be **true** to use `direct` as the `signingMode`.",
            ),
          ),
        ),
        templateId: v.optional(
          v.pipe(v.string(), v.description('The ID of the template used to create the PowerForm.')),
        ),
        templateName: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the template used to create the PowerForm.'),
          ),
        ),
        timesUsed: v.optional(
          v.pipe(v.string(), v.description('The number of times the PowerForm has been used. ')),
        ),
        uri: v.optional(v.pipe(v.string(), v.description('The URI for the PowerForm.'))),
        usesRemaining: v.optional(
          v.pipe(v.string(), v.description('The number of times the PowerForm can still be used.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdPowerforms: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        powerForms: v.optional(
          v.pipe(v.array(PowerFormSchema), v.description('An array of PowerForm objects.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdPowerformsSenders: t.procedure
    .input(v.object({ accountId: v.string(), start_position: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdPowerformsPowerFormId: t.procedure
    .input(v.object({ accountId: v.string(), powerFormId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdPowerformsPowerFormId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        powerFormId: v.string(),
        createdBy: v.optional(
          v.pipe(v.string(), v.description('The ID of the user who created the PowerForm.')),
        ),
        createdDateTime: v.optional(
          v.pipe(v.string(), v.description('The UTC DateTime when the item was created.')),
        ),
        emailBody: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The body of the email message sent to the recipients. \n\nMaximum length: 10000 characters.',
            ),
          ),
        ),
        emailSubject: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The subject line of the email message that is sent to all recipients.\n\nFor information about adding merge field information to the email subject, see [Template Email Subject Merge Fields](/docs/esign-rest-api/reference/templates/templates/create/#template-email-subject-merge-fields).\n\n**Note:** The subject line is limited to 100 characters, including any merged fields.It is not truncated. It is an error if the text is longer than 100 characters.\n',
            ),
          ),
        ),
        envelopes: v.optional(v.pipe(v.array(EnvelopeSchema), v.description(''))),
        errorDetails: v.optional(ErrorDetailsSchema),
        instructions: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The instructions that display on the landing page for the first recipient. These instructions are important if the recipient accesses the PowerForm by a method other than email. If instructions are entered, they display as an introduction after the recipient accesses the PowerForm.  Limit: 2000 characters.',
            ),
          ),
        ),
        isActive: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the PowerForm is active and can be sent to recipients. This is the default value.\n\nWhen **false,** the PowerForm cannot be emailed or accessed by a recipient, even if they arrive at the PowerForm URL. \n\nIf a recipient attempts to sign an inactive PowerForm, an error message informs the recipient that the document is not active and suggests that they contact the sender.\n',
            ),
          ),
        ),
        lastUsed: v.optional(
          v.pipe(v.string(), v.description('The UTC DateTime when the PowerForm was last used.')),
        ),
        limitUseInterval: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The length of time before the same recipient can sign the same PowerForm. This property is used in combination with the `limitUseIntervalUnits` property.',
            ),
          ),
        ),
        limitUseIntervalEnabled: v.optional(
          v.pipe(v.string(), v.description('When **true,** the `limitUseInterval` is enabled.')),
        ),
        limitUseIntervalUnits: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The units associated with the `limitUseInterval`. Valid values are:\n\n- `minutes`\n- `hours\n- `days`\n- `weeks`\n- `months`\n\nFor example, to limit a recipient to signing once per year, set the `limitUseInterval` to 365 and the `limitUseIntervalUnits` to `days`.\n',
            ),
          ),
        ),
        maxUseEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** you can set a maximum number of uses for the PowerForm.'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the PowerForm.'))),
        powerFormUrl: v.optional(v.pipe(v.string(), v.description('The URL for the PowerForm.'))),
        recipients: v.optional(
          v.pipe(
            v.array(PowerFormRecipientSchema),
            v.description(
              'An array of recipient objects that provides details about the recipients of the envelope.',
            ),
          ),
        ),
        senderName: v.optional(v.pipe(v.string(), v.description("The sender's name."))),
        senderUserId: v.optional(v.pipe(v.string(), v.description('The ID of the sender.'))),
        signingMode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The signing mode to use. Valid values are:\n \n- `email`: Verifies the recipient's identity using email authentication before the recipient can sign a document. The recipient enters their email address and then clicks **Begin Signing** to begin the signing process. The system then sends an email message with a validation code for the PowerForm to the recipient. If the recipient does not provide a valid email address, they cannot open and sign the document.  \n- `direct`: Does not require any verification. After a recipient enters their email address and clicks **Begin Signing,** a new browser tab opens and the recipient can immediately begin the signing process. Because the recipient's identity is not verified by using email authentication, we strongly recommend that you only use the `direct` signing mode when the PowerForm is accessible behind a secure portal where the recipient's identity is already authenticated, or where another form of authentication is specified for the recipient in the DocuSign template (for example, an access code, phone authentication, or ID check).  \n\n**Note:** In the account settings, `enablePowerFormDirect` must be **true** to use `direct` as the `signingMode`.",
            ),
          ),
        ),
        templateId: v.optional(
          v.pipe(v.string(), v.description('The ID of the template used to create the PowerForm.')),
        ),
        templateName: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the template used to create the PowerForm.'),
          ),
        ),
        timesUsed: v.optional(
          v.pipe(v.string(), v.description('The number of times the PowerForm has been used. ')),
        ),
        uri: v.optional(v.pipe(v.string(), v.description('The URI for the PowerForm.'))),
        usesRemaining: v.optional(
          v.pipe(v.string(), v.description('The number of times the PowerForm can still be used.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdPowerformsPowerFormId: t.procedure
    .input(v.object({ accountId: v.string(), powerFormId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdPowerformsPowerFormIdFormData: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        powerFormId: v.string(),
        data_layout: v.optional(v.string()),
        from_date: v.optional(v.string()),
        to_date: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdRecipientNames: t.procedure
    .input(v.object({ accountId: v.string(), email: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSeals: t.procedure.input(v.object({ accountId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV21AccountsAccountIdSearchFoldersSearchFolderId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        searchFolderId: v.string(),
        all: v.optional(v.string()),
        count: v.optional(v.string()),
        from_date: v.optional(v.string()),
        include_recipients: v.optional(v.string()),
        order: v.optional(v.string()),
        order_by: v.optional(v.string()),
        start_position: v.optional(v.string()),
        to_date: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSettings: t.procedure
    .input(v.object({ accountId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSettings: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        accessCodeFormat: v.optional(AccessCodeFormatSchema),
        accountDateTimeFormat: v.optional(
          v.pipe(v.string(), v.description('UTC date/time format for the account.')),
        ),
        accountDateTimeFormatMetadata: v.optional(SettingsMetadataSchema),
        accountDefaultLanguage: v.optional(v.pipe(v.string(), v.description(''))),
        accountDefaultLanguageMetadata: v.optional(SettingsMetadataSchema),
        accountName: v.optional(v.pipe(v.string(), v.description('The name on the account.'))),
        accountNameMetadata: v.optional(SettingsMetadataSchema),
        accountNotification: v.optional(AccountNotificationSchema),
        accountUISettings: v.optional(AccountUISettingsSchema),
        adoptSigConfig: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** [Signature Adoption Configuration](https://support.docusign.com/en/guides/ndse-admin-guide-signature-adopt-config) is enabled. \n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        adoptSigConfigMetadata: v.optional(SettingsMetadataSchema),
        advancedCorrect: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the Advanced Correction feature is enabled for this account.',
            ),
          ),
        ),
        advancedCorrectMetadata: v.optional(SettingsMetadataSchema),
        allowAccessCodeFormat: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the configured [Access Code Format](/docs/esign-rest-api/reference/accounts/accounts/get/#accessCodeFormat) page is enabled for account administrators.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        allowAccessCodeFormatMetadata: v.optional(SettingsMetadataSchema),
        allowAccountManagementGranular: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the account can be managed on a per-user basis.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        allowAccountManagementGranularMetadata: v.optional(SettingsMetadataSchema),
        allowAccountMemberNameChange: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether member names can be changed in the account.',
            ),
          ),
        ),
        allowAccountMemberNameChangeMetadata: v.optional(SettingsMetadataSchema),
        allowAdvancedRecipientRoutingConditional: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When **true,** [Conditional Routing](https://support.docusign.com/en/guides/ndse-user-guide-conditional-recipients) is enabled for the account as part of DocuSign's Advanced Recipient Routing feature.",
            ),
          ),
        ),
        allowAdvancedRecipientRoutingConditionalMetadata: v.optional(SettingsMetadataSchema),
        allowAgentNameEmailEdit: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '  When **true,** an agent recipient can change the email addresses of recipients later in the signing order.\n',
            ),
          ),
        ),
        allowAgentNameEmailEditMetadata: v.optional(SettingsMetadataSchema),
        allowAgreementActions: v.optional(v.pipe(v.string(), v.description(''))),
        allowAgreementActionsMetadata: v.optional(SettingsMetadataSchema),
        allowAgreementOrchestrationWorkflows: v.optional(v.pipe(v.string(), v.description(''))),
        allowAgreementOrchestrationWorkflowsMetadata: v.optional(SettingsMetadataSchema),
        allowAutoNavSettings: v.optional(
          v.pipe(
            v.string(),
            v.description('  When **true,** auto-navigation can be enabled for this account.\n'),
          ),
        ),
        allowAutoNavSettingsMetadata: v.optional(SettingsMetadataSchema),
        allowAutoTagging: v.optional(
          v.pipe(
            v.string(),
            v.description(' When **true,** auto-tagging is enabled for the account.'),
          ),
        ),
        allowAutoTaggingMetadata: v.optional(SettingsMetadataSchema),
        allowBulkSend: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** bulk send functionality is enabled for the account.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        allowBulkSendMetadata: v.optional(SettingsMetadataSchema),
        allowCDWithdraw: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the customer can withdraw their consent to the consumer disclosure when they decline to sign documents. If these recipients sign documents sent to them from your account in the future, they will be required to agree to the terms in the disclosure. The default value is **false.**\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        allowCDWithdrawMetadata: v.optional(SettingsMetadataSchema),
        allowConnectHttpListenerConfigs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether a Connect configuration can use HTTP listeners.',
            ),
          ),
        ),
        allowConnectOAuthUI: v.optional(v.pipe(v.string(), v.description(''))),
        allowConnectSendFinishLater: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        allowConnectSendFinishLaterMetadata: v.optional(SettingsMetadataSchema),
        allowConnectUnifiedPayloadUI: v.optional(v.pipe(v.string(), v.description(''))),
        allowConsumerDisclosureOverride: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,**\nthe account has the ability to change the\n[Consumer Disclosure](https://support.docusign.com/en/guides/ndse-admin-guide-legal-disclosure)\nsetting.\n',
            ),
          ),
        ),
        allowConsumerDisclosureOverrideMetadata: v.optional(SettingsMetadataSchema),
        allowDataDownload: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** senders can download form data from the envelopes that they send.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        allowDataDownloadMetadata: v.optional(SettingsMetadataSchema),
        allowDelayedRouting: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '"true" if the account has permission to use the scheduled sending feature to send envelopes at a specified datetime in the future, "false" otherwise.',
            ),
          ),
        ),
        allowDelayedRoutingMetadata: v.optional(SettingsMetadataSchema),
        allowDelegatedSigning: v.optional(v.pipe(v.string(), v.description(''))),
        allowDelegatedSigningMetadata: v.optional(SettingsMetadataSchema),
        allowDocGenDocuments: v.optional(v.pipe(v.string(), v.description(''))),
        allowDocGenDocumentsMetadata: v.optional(SettingsMetadataSchema),
        allowDocumentDisclosures: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether disclosure documents can be included in envelopes.',
            ),
          ),
        ),
        allowDocumentDisclosuresMetadata: v.optional(SettingsMetadataSchema),
        allowDocumentVisibility: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the [Document Visibility](https://support.docusign.com/guides/ndse-user-guide-document-visibility) feature is enabled for the account.\n',
            ),
          ),
        ),
        allowDocumentVisibilityMetadata: v.optional(SettingsMetadataSchema),
        allowDocumentsOnSignedEnvelopes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Boolean that specifies whether notifications can include the envelope's signed document.",
            ),
          ),
        ),
        allowDocumentsOnSignedEnvelopesMetadata: v.optional(SettingsMetadataSchema),
        allowEHankoStamps: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,**\n[eHanko stamps](https://support.docusign.com/en/guides/ndse-user-guide-manage-your-stamps)\nare enabled.\n',
            ),
          ),
        ),
        allowEHankoStampsMetadata: v.optional(SettingsMetadataSchema),
        allowENoteEOriginal: v.optional(
          v.pipe(
            v.string(),
            v.description('Specifies whether eNote eOriginal integration is enabled.\n'),
          ),
        ),
        allowENoteEOriginalMetadata: v.optional(SettingsMetadataSchema),
        allowEnvelopeCorrect: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the envelope correction feature is enabled.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        allowEnvelopeCorrectMetadata: v.optional(SettingsMetadataSchema),
        allowEnvelopeCustodyTransfer: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies whether the account is able to\nmanage rules that [transfer ownership](https://support.docusign.com/en/guides/ndse-admin-guide-custody-transfer)\nof envelopes within the same account.\n\n\n\n',
            ),
          ),
        ),
        allowEnvelopeCustodyTransferMetadata: v.optional(SettingsMetadataSchema),
        allowEnvelopeCustomFields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies whether\n[envelope custom fields](https://support.docusign.com/en/guides/ndse-user-guide-manage-custom-fields)\nare enabled.\n',
            ),
          ),
        ),
        allowEnvelopeCustomFieldsMetadata: v.optional(SettingsMetadataSchema),
        allowEnvelopePublishReporting: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** envelope publishing reporting is enabled.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        allowEnvelopePublishReportingMetadata: v.optional(SettingsMetadataSchema),
        allowEnvelopeReporting: v.optional(
          v.pipe(
            v.string(),
            v.description('Specifies whether the account has access to reports.\n'),
          ),
        ),
        allowEnvelopeReportingMetadata: v.optional(SettingsMetadataSchema),
        allowExpressSignerCertificate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** signers are required to use Express Digital Signatures.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        allowExpressSignerCertificateMetadata: v.optional(SettingsMetadataSchema),
        allowExpression: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If the account plan does not include calculated fields, this setting allows an account to use them.\n\n',
            ),
          ),
        ),
        allowExpressionMetadata: v.optional(SettingsMetadataSchema),
        allowExtendedSendingResourceFile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether resource files can be used for extended sending.',
            ),
          ),
        ),
        allowExtendedSendingResourceFileMetadata: v.optional(SettingsMetadataSchema),
        allowExternalLinkedAccounts: v.optional(v.pipe(v.string(), v.description(''))),
        allowExternalLinkedAccountsMetadata: v.optional(SettingsMetadataSchema),
        allowExternalSignaturePad: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the account can\nconfigure and use signature pads for their recipients.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        allowExternalSignaturePadMetadata: v.optional(SettingsMetadataSchema),
        allowIDVForEUQualifiedSignatures: v.optional(v.pipe(v.string(), v.description(''))),
        allowIDVForEUQualifiedSignaturesMetadata: v.optional(SettingsMetadataSchema),
        allowIDVLevel1: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** IDV Level 1 is allowed. The default value is **false.**'),
          ),
        ),
        allowIDVLevel1Metadata: v.optional(SettingsMetadataSchema),
        allowIDVLevel2: v.optional(v.pipe(v.string(), v.description(''))),
        allowIDVLevel2Metadata: v.optional(SettingsMetadataSchema),
        allowIDVLevel3: v.optional(v.pipe(v.string(), v.description(''))),
        allowIDVLevel3Metadata: v.optional(SettingsMetadataSchema),
        allowIDVPlatform: v.optional(v.pipe(v.string(), v.description(''))),
        allowIDVPlatformMetadata: v.optional(SettingsMetadataSchema),
        allowInPerson: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the account administrator can enable in-person signing.\n\n**Note:** Only SysAdmin users can change this setting.\n\n',
            ),
          ),
        ),
        allowInPersonElectronicNotary: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Account-level flag that determines the ability to perform In-Person Electronic Notary (IPEN) actions.\n',
            ),
          ),
        ),
        allowInPersonElectronicNotaryMetadata: v.optional(SettingsMetadataSchema),
        allowInPersonMetadata: v.optional(SettingsMetadataSchema),
        allowManagedStamps: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** [Managed Stamps](https://support.docusign.com/en/guides/ndse-admin-guide-managed-stamps) are enabled.',
            ),
          ),
        ),
        allowManagedStampsMetadata: v.optional(SettingsMetadataSchema),
        allowManagingEnvelopesOnBehalfOfOthers: v.optional(v.pipe(v.string(), v.description(''))),
        allowManagingEnvelopesOnBehalfOfOthersMetadata: v.optional(SettingsMetadataSchema),
        allowMarkup: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the Document Markup feature is enabled.\n\n**Note:**  To use this feature, Document Markup must be enabled at both the account and envelope levels. Only Admin users can change this setting at the account level.\n',
            ),
          ),
        ),
        allowMarkupMetadata: v.optional(SettingsMetadataSchema),
        allowMemberTimeZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** account users can set their own\n[time zone settings](https://support.docusign.com/en/articles/How-do-I-modify-time-zone-settings-for-my-account).\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        allowMemberTimeZoneMetadata: v.optional(SettingsMetadataSchema),
        allowMergeFields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the account can use\n[merge fields](https://support.docusign.com/en/guides/dfs-user-guide-merge-fields-user)\nwith DocuSign for Salesforce.\n',
            ),
          ),
        ),
        allowMergeFieldsMetadata: v.optional(SettingsMetadataSchema),
        allowMultipleBrandProfiles: v.optional(
          v.pipe(
            v.string(),
            v.description('Specifies whether the account supports multiple brands.\n'),
          ),
        ),
        allowMultipleBrandProfilesMetadata: v.optional(SettingsMetadataSchema),
        allowMultipleSignerAttachments: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** recipients can\nupload multiple signer attachments with a single attachment.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        allowMultipleSignerAttachmentsMetadata: v.optional(SettingsMetadataSchema),
        allowNonUSPhoneAuth: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies whether users can use\ninternational numbers\nfor phone authentication.\n',
            ),
          ),
        ),
        allowNonUSPhoneAuthMetadata: v.optional(SettingsMetadataSchema),
        allowOcrOfEnvelopeDocuments: v.optional(v.pipe(v.string(), v.description(''))),
        allowOcrOfEnvelopeDocumentsMetadata: v.optional(SettingsMetadataSchema),
        allowOfflineSigning: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,**\n[offline signing](https://support.docusign.com/articles/Offline-access-with-the-DocuSign-Mobile-App-for-iOS-iPad-iPhone-iPod-Touch)\nis enabled for the account.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        allowOfflineSigningMetadata: v.optional(SettingsMetadataSchema),
        allowOpenTrustSignerCertificate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** senders can use OpenTrust signer certificates.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        allowOpenTrustSignerCertificateMetadata: v.optional(SettingsMetadataSchema),
        allowOrganizationDocusignMonitor: v.optional(v.pipe(v.string(), v.description(''))),
        allowOrganizationDocusignMonitorMetadata: v.optional(SettingsMetadataSchema),
        allowOrganizationDomainUserManagement: v.optional(v.pipe(v.string(), v.description(''))),
        allowOrganizationDomainUserManagementMetadata: v.optional(SettingsMetadataSchema),
        allowOrganizationSsoManagement: v.optional(v.pipe(v.string(), v.description(''))),
        allowOrganizationSsoManagementMetadata: v.optional(SettingsMetadataSchema),
        allowOrganizationToUseInPersonElectronicNotary: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Organization-level flag that determines the ability to perform In-Person Electronic Notary (IPEN) actions.\n',
            ),
          ),
        ),
        allowOrganizationToUseInPersonElectronicNotaryMetadata: v.optional(SettingsMetadataSchema),
        allowOrganizationToUseRemoteNotary: v.optional(v.pipe(v.string(), v.description(''))),
        allowOrganizationToUseRemoteNotaryMetadata: v.optional(SettingsMetadataSchema),
        allowOrganizationToUseThirdPartyElectronicNotary: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Org level flag that determines the availability to perform Third Party Notary (3PN) actions.',
            ),
          ),
        ),
        allowOrganizationToUseThirdPartyElectronicNotaryMetadata:
          v.optional(SettingsMetadataSchema),
        allowOrganizations: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether [DocuSign Admin](/docs/admin-api/) is enabled for the account.',
            ),
          ),
        ),
        allowOrganizationsMetadata: v.optional(SettingsMetadataSchema),
        allowParticipantRecipientType: v.optional(v.pipe(v.string(), v.description(''))),
        allowParticipantRecipientTypeMetadata: v.optional(SettingsMetadataSchema),
        allowPaymentProcessing: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** payment processing is enabled for the account.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        allowPaymentProcessingMetadata: v.optional(SettingsMetadataSchema),
        allowPerformanceAnalytics: v.optional(v.pipe(v.string(), v.description(''))),
        allowPerformanceAnalyticsMetadata: v.optional(SettingsMetadataSchema),
        allowPhoneAuthOverride: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether users can override phone authentication.',
            ),
          ),
        ),
        allowPhoneAuthOverrideMetadata: v.optional(SettingsMetadataSchema),
        allowPhoneAuthentication: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether phone authentication is enabled for the account.',
            ),
          ),
        ),
        allowPhoneAuthenticationMetadata: v.optional(SettingsMetadataSchema),
        allowPrivateSigningGroups: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Reserved for DocuSign. This property returns the value **false** when listing account settings. This property is read-only.',
            ),
          ),
        ),
        allowPrivateSigningGroupsMetadata: v.optional(SettingsMetadataSchema),
        allowRecipientConnect: v.optional(v.pipe(v.string(), v.description(''))),
        allowRecipientConnectMetadata: v.optional(SettingsMetadataSchema),
        allowReminders: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,**\nan account administrator can to turn on reminders\nand expiration defaults for the account.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        allowRemindersMetadata: v.optional(SettingsMetadataSchema),
        allowRemoteNotary: v.optional(v.pipe(v.string(), v.description(''))),
        allowRemoteNotaryMetadata: v.optional(SettingsMetadataSchema),
        allowResourceFileBranding: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,**\nresource files can be uploaded in branding.\n'),
          ),
        ),
        allowResourceFileBrandingMetadata: v.optional(SettingsMetadataSchema),
        allowSMSDelivery: v.optional(v.pipe(v.string(), v.description(''))),
        allowSMSDeliveryMetadata: v.optional(SettingsMetadataSchema),
        allowSafeBioPharmaSignerCertificate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,**\naccount administrators can\nspecify that signers are\nrequired to use SAFE-BioPharma digital signatures.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        allowSafeBioPharmaSignerCertificateMetadata: v.optional(SettingsMetadataSchema),
        allowScheduledSending: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '"true" if the account has permission to use the scheduled sending feature to send envelopes at a specified datetime in the future, "false" otherwise.',
            ),
          ),
        ),
        allowScheduledSendingMetadata: v.optional(SettingsMetadataSchema),
        allowSecurityAppliance: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether a DocuSign Signature Appliance can be used with the account.',
            ),
          ),
        ),
        allowSecurityApplianceMetadata: v.optional(SettingsMetadataSchema),
        allowSendToCertifiedDelivery: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,**\nthe account admin can enable the\nSend to Certified Delivery\nfeature on the account.\n',
            ),
          ),
        ),
        allowSendToCertifiedDeliveryMetadata: v.optional(SettingsMetadataSchema),
        allowSendToIntermediary: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,**\nthe account admin can enable the Send to Intermediary\nfeature on the account.\n',
            ),
          ),
        ),
        allowSendToIntermediaryMetadata: v.optional(SettingsMetadataSchema),
        allowSendingEnvelopesOnBehalfOfOthers: v.optional(v.pipe(v.string(), v.description(''))),
        allowSendingEnvelopesOnBehalfOfOthersMetadata: v.optional(SettingsMetadataSchema),
        allowServerTemplates: v.optional(
          v.pipe(v.string(), v.description('When **true,**\nthe account can use templates.\n')),
        ),
        allowServerTemplatesMetadata: v.optional(SettingsMetadataSchema),
        allowSetEmbeddedRecipientStartURL: v.optional(v.pipe(v.string(), v.description(''))),
        allowSetEmbeddedRecipientStartURLMetadata: v.optional(SettingsMetadataSchema),
        allowSharedTabs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,**\nshared tabs are enabled for the account.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        allowSharedTabsMetadata: v.optional(SettingsMetadataSchema),
        allowSignDocumentFromHomePage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** recipients can sign documents from the home page.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        allowSignDocumentFromHomePageMetadata: v.optional(SettingsMetadataSchema),
        allowSignNow: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,**\nthe account administrator can enable\nthe Sign Now feature.\n',
            ),
          ),
        ),
        allowSignNowMetadata: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Metadata that indicates whether the `allowSignNow` property is editable.\n',
            ),
          ),
        ),
        allowSignatureStamps: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** Signature Stamps are enabled.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        allowSignatureStampsMetadata: v.optional(SettingsMetadataSchema),
        allowSignerReassign: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the recipient of an envelope sent from this account can reassign it to another person.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        allowSignerReassignMetadata: v.optional(SettingsMetadataSchema),
        allowSignerReassignOverride: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** an account administrator can override the ability of an envelope recipient to reassign it to another person.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        allowSignerReassignOverrideMetadata: v.optional(SettingsMetadataSchema),
        allowSigningExtensions: v.optional(
          v.pipe(
            v.string(),
            v.description('Boolean that specifies whether Signing and App Extensions are allowed.'),
          ),
        ),
        allowSigningExtensionsMetadata: v.optional(SettingsMetadataSchema),
        allowSigningGroups: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the account allows signing groups. This setting is only shown in responses that list account settings. This property is read-only.',
            ),
          ),
        ),
        allowSigningGroupsMetadata: v.optional(SettingsMetadataSchema),
        allowSigningInsights: v.optional(v.pipe(v.string(), v.description(''))),
        allowSigningInsightsMetadata: v.optional(SettingsMetadataSchema),
        allowSigningRadioDeselect: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether the account supports radio buttons on tabs [Radio CustomTabType](/docs/esign-soap-api/reference/sending-group/tab/).',
            ),
          ),
        ),
        allowSigningRadioDeselectMetadata: v.optional(SettingsMetadataSchema),
        allowSocialIdLogin: v.optional(v.pipe(v.string(), v.description('Deprecated.'))),
        allowSocialIdLoginMetadata: v.optional(SettingsMetadataSchema),
        allowSupplementalDocuments: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** this user can include supplemental documents.'),
          ),
        ),
        allowSupplementalDocumentsMetadata: v.optional(SettingsMetadataSchema),
        allowThirdPartyElectronicNotary: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Account level flag that determines the availability to perform Third Party Notary (3PN) actions.',
            ),
          ),
        ),
        allowThirdPartyElectronicNotaryMetadata: v.optional(SettingsMetadataSchema),
        allowTransactionsWorkspace: v.optional(v.pipe(v.string(), v.description(''))),
        allowTransactionsWorkspaceMetadata: v.optional(SettingsMetadataSchema),
        allowUsersToAccessDirectory: v.optional(v.pipe(v.string(), v.description(''))),
        allowUsersToAccessDirectoryMetadata: v.optional(SettingsMetadataSchema),
        allowValueInsights: v.optional(v.pipe(v.string(), v.description(''))),
        allowValueInsightsMetadata: v.optional(SettingsMetadataSchema),
        allowWebForms: v.optional(v.pipe(v.string(), v.description(''))),
        allowWebFormsMetadata: v.optional(SettingsMetadataSchema),
        allowWhatsAppDelivery: v.optional(v.pipe(v.string(), v.description(''))),
        allowWhatsAppDeliveryMetadata: v.optional(SettingsMetadataSchema),
        anchorPopulationScope: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This property determines how template anchor tabs are applied.\n\nValid values are:\n\n- `document`: Anchor tabs are applied only to the document that you specify. \n- `envelope`: Anchor tabs are applied to all of the documents in the envelope associated with the template.\n\n**Note:** When you are using the `anchorPopulationScope` property with a Composite Template, the value `document` is supported only with a single server template and a single inline template.\n\n',
            ),
          ),
        ),
        anchorPopulationScopeMetadata: v.optional(SettingsMetadataSchema),
        anchorTagVersionedPlacementEnabled: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.\n')),
        ),
        anchorTagVersionedPlacementMetadataEnabled: v.optional(SettingsMetadataSchema),
        attachCompletedEnvelope: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** envelope documents are included as a PDF file attachment to "signing completed" emails.\n\n**Note:** Only SysAdmin users can change this setting.',
            ),
          ),
        ),
        attachCompletedEnvelopeMetadata: v.optional(SettingsMetadataSchema),
        authenticationCheck: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sets when authentication checks are applied for recipient envelope access. This setting only applies to the following ID checks: \n\n- Phone Authentication\n- SMS Authentication\n- Knowledge-Based ID\n\nThis setting takes one of the following options: \n\n- `initial_access`: The authentication check always applies the first time a recipient accesses the documents. Recipients are not asked to authenticate again when they access the documents from the same browser on the same device. If the recipient attempts to access the documents from a different browser or a different device, the recipient must pass authentication again. Once authenticated, that recipient is not challenged again on the new device or browser. The ability for a recipient to skip authentication for documents is limited to documents sent from the same sending account.\n- `each_access`: Authentication checks apply every time a recipient attempts to access the envelope. However, you can configure the Authentication Expiration setting to allow recipients to skip authentication when they have recently passed authentication by setting a variable time frame.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        authenticationCheckMetadata: v.optional(SettingsMetadataSchema),
        autoNavRule: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies how auto-navigation works.\nValid values are:\n\n- `off`\n- `required_fields`\n- `required_and_blank_fields`\n- `all_fields`\n- `page_then_required_fields`\n- `page_then_required_and_blank_fields`\n- `page_then_all_fields`\n',
            ),
          ),
        ),
        autoNavRuleMetadata: v.optional(SettingsMetadataSchema),
        autoProvisionSignerAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether to automatically provision a user membership in the account for accountless recipients. (Also known as Just-in-Time provisioning.)',
            ),
          ),
        ),
        autoProvisionSignerAccountMetadata: v.optional(SettingsMetadataSchema),
        bccEmailArchive: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether BCC for Email Archive is enabled for the account. BCC for Email Archive allows you to set up an archive email address so that a BCC copy of an envelope is sent only to that address.',
            ),
          ),
        ),
        bccEmailArchiveMetadata: v.optional(SettingsMetadataSchema),
        betaSwitchConfiguration: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.\n')),
        ),
        betaSwitchConfigurationMetadata: v.optional(SettingsMetadataSchema),
        billingAddress: v.optional(AddressInformationSchema),
        billingAddressMetadata: v.optional(SettingsMetadataSchema),
        bulkSend: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** this user can use the bulk send feature for the account.',
            ),
          ),
        ),
        bulkSendActionResendLimit: v.optional(v.pipe(v.string(), v.description(''))),
        bulkSendMaxCopiesInBatch: v.optional(v.pipe(v.string(), v.description(''))),
        bulkSendMaxUnprocessedEnvelopesCount: v.optional(v.pipe(v.string(), v.description(''))),
        bulkSendMetadata: v.optional(SettingsMetadataSchema),
        canSelfBrandSend: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** account administrators can self-brand their sending console through the DocuSign console.',
            ),
          ),
        ),
        canSelfBrandSendMetadata: v.optional(SettingsMetadataSchema),
        canSelfBrandSign: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** account administrators can self-brand their signing console through the DocuSign console.',
            ),
          ),
        ),
        canSelfBrandSignMetadata: v.optional(SettingsMetadataSchema),
        canUseSalesforceOAuth: v.optional(v.pipe(v.string(), v.description(''))),
        canUseSalesforceOAuthMetadata: v.optional(SettingsMetadataSchema),
        captureVoiceRecording: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        captureVoiceRecordingMetadata: v.optional(SettingsMetadataSchema),
        cfr21SimplifiedSigningEnabled: v.optional(v.pipe(v.string(), v.description(''))),
        cfr21SimplifiedSigningEnabledMetadata: v.optional(SettingsMetadataSchema),
        cfrUseWideImage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether to use a shorter/wider format when generating the CFR Part 11 signature image.',
            ),
          ),
        ),
        cfrUseWideImageMetadata: v.optional(SettingsMetadataSchema),
        checkForMultipleAdminsOnAccount: v.optional(v.pipe(v.string(), v.description(''))),
        checkForMultipleAdminsOnAccountMetadata: v.optional(SettingsMetadataSchema),
        chromeSignatureEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether the signers of the envelopes from this account use a signature with a DocuSign chrome around it or not.',
            ),
          ),
        ),
        chromeSignatureEnabledMetadata: v.optional(SettingsMetadataSchema),
        commentEmailShowMessageText: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the text of comments is included in email notifications when a comment is posted.\n\n**Note:**  If the envelope requires additional recipient authentication, comment text is not included.',
            ),
          ),
        ),
        commentEmailShowMessageTextMetadata: v.optional(SettingsMetadataSchema),
        commentsAllowEnvelopeOverride: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true** and comments are enabled for the account, senders can disable comments for an envelope through the **Advanced Options** menu that appears during the sending process.',
            ),
          ),
        ),
        commentsAllowEnvelopeOverrideMetadata: v.optional(SettingsMetadataSchema),
        conditionalFieldsEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** conditional fields can be used in documents.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        conditionalFieldsEnabledMetadata: v.optional(SettingsMetadataSchema),
        consumerDisclosureFrequency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Speficies how often to display the consumer disclosure.\n\nValid values are:\n\n- `once`: Per account, the supplemental document is displayed once only per `userId`. \n- `always`: Per envelope, the supplemental document is displayed once only per `userId`. \n- `each_access`: Per envelope, the supplemental document is displayed once only per `recipientId`.\n',
            ),
          ),
        ),
        consumerDisclosureFrequencyMetadata: v.optional(SettingsMetadataSchema),
        convertPdfFields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether to enable PDF form fields to get converted to DocuSign secure fields when the document is added or uploaded to an envelope.',
            ),
          ),
        ),
        convertPdfFieldsMetadata: v.optional(SettingsMetadataSchema),
        dataPopulationScope: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies how data is shared for tabs with the same tabLabel. Valid values are:\n\n- `document`: Tabs in a document with the same label populate with the same data.\n- `envelope`: Tabs in all documents in the envelope with the same label populate with the same data.\n\nThis setting applies to the following tab types: \n\n- Check box \n- Company\n- Data field\n- Drop-down list\n- Full name \n- Formula\n- Note\n- Title\n\n**Note:** Only Admin users can change this setting. Changing this setting affects envelopes that have been sent but not completed.                                                                                                                                                                                                                 ',
            ),
          ),
        ),
        dataPopulationScopeMetadata: v.optional(SettingsMetadataSchema),
        disableAutoTemplateMatching: v.optional(v.pipe(v.string(), v.description(''))),
        disableAutoTemplateMatchingMetadata: v.optional(SettingsMetadataSchema),
        disableMobileApp: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the mobile app distributor key is prevented from connecting for account users.',
            ),
          ),
        ),
        disableMobileAppMetadata: v.optional(SettingsMetadataSchema),
        disableMobilePushNotifications: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** push notifications are disabled for the account.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        disableMobilePushNotificationsMetadata: v.optional(SettingsMetadataSchema),
        disableMobileSending: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** sending from a mobile application is disabled.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        disableMobileSendingMetadata: v.optional(SettingsMetadataSchema),
        disableMultipleSessions: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** account users cannot be logged into multiple sessions at the same time.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        disableMultipleSessionsMetadata: v.optional(SettingsMetadataSchema),
        disablePurgeNotificationsForSenderMetadata: v.optional(SettingsMetadataSchema),
        disableSignerCertView: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** signers cannot view certificates of completion.'),
          ),
        ),
        disableSignerCertViewMetadata: v.optional(SettingsMetadataSchema),
        disableSignerHistoryView: v.optional(
          v.pipe(v.string(), v.description('When **true,** signers cannot view envelope history.')),
        ),
        disableSignerHistoryViewMetadata: v.optional(SettingsMetadataSchema),
        disableStyleSignature: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the **Select Style** option is hidden from signers and they must draw their signature instead. ',
            ),
          ),
        ),
        disableStyleSignatureMetadata: v.optional(SettingsMetadataSchema),
        disableUploadSignature: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** signers cannot upload custom image files of their signature and initials.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        disableUploadSignatureMetadata: v.optional(SettingsMetadataSchema),
        disableUserSharing: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** the User Sharing feature is disabled for the account.'),
          ),
        ),
        disableUserSharingMetadata: v.optional(SettingsMetadataSchema),
        displayBetaSwitch: v.optional(
          v.pipe(
            v.string(),
            v.description('Boolean that specifies whether to display a Beta switch for your app.'),
          ),
        ),
        displayBetaSwitchMetadata: v.optional(SettingsMetadataSchema),
        documentConversionRestrictions: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sets the account document upload restriction for non-account administrators. Valid values are:\n\n- `no_restrictions`: There are no restrictions on the type of documents that can be uploaded.\n- `allow_pdf_only`: Non-administrators can only upload PDF files.\n- `no_upload`: Non-administrators cannot upload files.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        documentConversionRestrictionsMetadata: v.optional(SettingsMetadataSchema),
        documentRetention: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sets a document retention period, which controls the number of days that DocuSign retains documents after they have reached a completed,declined, or voided state. When document retention is enabled for the account, the default value is `356` days.',
            ),
          ),
        ),
        documentRetentionMetadata: v.optional(SettingsMetadataSchema),
        documentRetentionPurgeTabs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true** and `documentRetention` is set, document fields and metadata are also purged after the document retention period ends. The default value is **false.**\n\n**Note:** Only Admins can change this setting.',
            ),
          ),
        ),
        documentVisibility: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Configures the Document Visibility feature for the account. Valid values are:\n\n- `Off`: Document Visibility is not active for the account.\n- `MustSignToViewUnlessSenderAccount`: Document Visibility is enabled for all envelopes sent from the account. Any member of the sending account can view all of the documents in an envelope.\n- `MustSignToViewUnlessSender`: Document Visibility is enabled for all envelopes sent from the account. Only the sender can view all of the documents in an envelope.\n- `SenderCanSetMustSignToViewUnlessSenderAccount`: The sender has the option to enable Document Visibility for an envelope. When enabled for an envelope, all of the documents within it are still visible to any member of the sending account.\nVd- `SenderCanSetMustSignToViewUnlessSender`: The sender has the option to enable Document Visibility for an envelope. When enabled for an envelope, all of the documents in the envelope are visible only to the sender.\n\n**Note:** For this configuration to take effect, `allowDocumentVisibility` must be set to **true.**',
            ),
          ),
        ),
        documentVisibilityMetadata: v.optional(SettingsMetadataSchema),
        dss_SIGN_28411_EnableLeavePagePrompt_RadminOption: v.optional(
          v.pipe(v.string(), v.description('')),
        ),
        dss_SIGN_29182_SlideUpBar_RadminOption: v.optional(v.pipe(v.string(), v.description(''))),
        emailTemplateVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Specifies the version of the email templates used in an account. If new signing is selected in a member's Admin page, the user is updated to the newest version (1.1), the minimum version of email supported for the account.",
            ),
          ),
        ),
        emailTemplateVersionMetadata: v.optional(SettingsMetadataSchema),
        enableAccessCodeGenerator: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** enables Access Code Generator on the account.'),
          ),
        ),
        enableAccessCodeGeneratorMetadata: v.optional(SettingsMetadataSchema),
        enableAdmHealthcare: v.optional(v.pipe(v.string(), v.description(''))),
        enableAdmHealthcareMetadata: v.optional(SettingsMetadataSchema),
        enableAdvancedPayments: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** enables Advanced Payments for the account.'),
          ),
        ),
        enableAdvancedPaymentsMetadata: v.optional(SettingsMetadataSchema),
        enableAdvancedPowerForms: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** enables advanced PowerForms for the account.'),
          ),
        ),
        enableAdvancedPowerFormsMetadata: v.optional(SettingsMetadataSchema),
        enableAgreementActionsForCLM: v.optional(v.pipe(v.string(), v.description(''))),
        enableAgreementActionsForCLMMetadata: v.optional(SettingsMetadataSchema),
        enableAgreementActionsForESign: v.optional(v.pipe(v.string(), v.description(''))),
        enableAgreementActionsForESignMetadata: v.optional(SettingsMetadataSchema),
        enableAutoNav: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** enables the account to set the AutoNav rule setting, which enables a sender to override the auto-navigation setting per envelope.\n\n**Note:** To change this setting, you must be a SysAdmin user or `EnableAutoNavByDSAdmin must be set.',
            ),
          ),
        ),
        enableAutoNavMetadata: v.optional(SettingsMetadataSchema),
        enableBccDummyLink: v.optional(v.pipe(v.string(), v.description(''))),
        enableBccDummyLinkMetadata: v.optional(SettingsMetadataSchema),
        enableCalculatedFields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** calculated fields are enabled for the account. \n\n**Note:** This setting can be changed only by Admin users, and only if the account-level setting `allowExpression` is set to **true.**',
            ),
          ),
        ),
        enableCalculatedFieldsMetadata: v.optional(SettingsMetadataSchema),
        enableClickPlus: v.optional(v.pipe(v.string(), v.description(''))),
        enableClickPlusConditionalContent: v.optional(v.pipe(v.string(), v.description(''))),
        enableClickPlusConditionalContentMetaData: v.optional(SettingsMetadataSchema),
        enableClickPlusCustomFields: v.optional(v.pipe(v.string(), v.description(''))),
        enableClickPlusCustomFieldsMetaData: v.optional(SettingsMetadataSchema),
        enableClickPlusCustomStyle: v.optional(v.pipe(v.string(), v.description(''))),
        enableClickPlusCustomStyleMetaData: v.optional(SettingsMetadataSchema),
        enableClickPlusDynamicContent: v.optional(v.pipe(v.string(), v.description(''))),
        enableClickPlusDynamicContentMetaData: v.optional(SettingsMetadataSchema),
        enableClickPlusMetaData: v.optional(SettingsMetadataSchema),
        enableClickwraps: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether clickwraps are enabled in your app. A [clickwrap](/docs/click-api/click101/) is an iframe that you embed in your own website or app.',
            ),
          ),
        ),
        enableClickwrapsMetadata: v.optional(SettingsMetadataSchema),
        enableCombinedPDFDownloadForSBS: v.optional(v.pipe(v.string(), v.description(''))),
        enableCommentsHistoryDownloadInSigning: v.optional(v.pipe(v.string(), v.description(''))),
        enableCommentsHistoryDownloadInSigningMetadata: v.optional(SettingsMetadataSchema),
        enableContactSuggestions: v.optional(v.pipe(v.string(), v.description(''))),
        enableContactSuggestionsMetadata: v.optional(SettingsMetadataSchema),
        enableCustomerSatisfactionMetricTracking: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** enables customer satisfaction metric tracking for the account.',
            ),
          ),
        ),
        enableCustomerSatisfactionMetricTrackingMetadata: v.optional(SettingsMetadataSchema),
        enableDSPro: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        enableDSProMetadata: v.optional(SettingsMetadataSchema),
        enableESignAPIHourlyLimitManagement: v.optional(v.pipe(v.string(), v.description(''))),
        enableESignAPIHourlyLimitManagementMetadata: v.optional(SettingsMetadataSchema),
        enableEnforceTlsEmailsSettingMetadata: v.optional(SettingsMetadataSchema),
        enableEnvelopeStampingByAccountAdmin: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** enables the account administrator\nto control envelope stamping for an account\n(stamping the `envelopeId` in the document margins).\n\n**Note:** This setting can be changed only\nby Admin users, and only if the account-level\nsetting `enableEnvelopeStampingByDSAdmin` is set to **true.**',
            ),
          ),
        ),
        enableEnvelopeStampingByAccountAdminMetadata: v.optional(SettingsMetadataSchema),
        enableEnvelopeStampingByDSAdmin: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** enables the DocuSign administrator to control envelope stamping for an account (placement of the `envelopeId`).',
            ),
          ),
        ),
        enableEnvelopeStampingByDSAdminMetadata: v.optional(SettingsMetadataSchema),
        enableEsignCommunities: v.optional(v.pipe(v.string(), v.description(''))),
        enableEsignCommunitiesMetadata: v.optional(SettingsMetadataSchema),
        enableIDFxAccountlessSMSAuthForPart11: v.optional(v.pipe(v.string(), v.description(''))),
        enableIDFxAccountlessSMSAuthForPart11Metadata: v.optional(SettingsMetadataSchema),
        enableIDFxIntuitKBA: v.optional(v.pipe(v.string(), v.description(''))),
        enableIDFxIntuitKBAMetadata: v.optional(SettingsMetadataSchema),
        enableIDFxPhoneAuthentication: v.optional(v.pipe(v.string(), v.description(''))),
        enableIDFxPhoneAuthenticationMetadata: v.optional(SettingsMetadataSchema),
        enableIdfxPhoneAuthSignatureAuthStatus: v.optional(v.pipe(v.string(), v.description(''))),
        enableIdfxPhoneAuthSignatureAuthStatusMetadata: v.optional(SettingsMetadataSchema),
        enableInBrowserEditor: v.optional(v.pipe(v.string(), v.description(''))),
        enableInBrowserEditorMetadata: v.optional(SettingsMetadataSchema),
        enableKeyTermsSuggestionsByDocumentType: v.optional(v.pipe(v.string(), v.description(''))),
        enableKeyTermsSuggestionsByDocumentTypeMetadata: v.optional(SettingsMetadataSchema),
        enablePDFAConversion: v.optional(v.pipe(v.string(), v.description(''))),
        enablePDFAConversionMetadata: v.optional(SettingsMetadataSchema),
        enableParticipantRecipientSettingMetadata: v.optional(SettingsMetadataSchema),
        enablePaymentProcessing: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** payment processing is enabled for this account.\n\n**Note:** This setting can be changed only by Admin users, and only if the account-level setting `allowPaymentProcessing` is set.',
            ),
          ),
        ),
        enablePaymentProcessingMetadata: v.optional(SettingsMetadataSchema),
        enablePowerForm: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** enables PowerForms for the account.\n\n**Note:** Only SysAdmin users can change this setting.',
            ),
          ),
        ),
        enablePowerFormDirect: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** enables direct PowerForms for an account. Direct PowerForms are in-session PowerForms.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        enablePowerFormDirectMetadata: v.optional(SettingsMetadataSchema),
        enablePowerFormMetadata: v.optional(SettingsMetadataSchema),
        enableRecipientDomainValidation: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        enableRecipientDomainValidationMetadata: v.optional(SettingsMetadataSchema),
        enableRecipientMayProvidePhoneNumber: v.optional(v.pipe(v.string(), v.description(''))),
        enableRecipientMayProvidePhoneNumberMetadata: v.optional(SettingsMetadataSchema),
        enableReportLinks: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Enables direct links to envelopes in reports for administrators in the following scopes:\n- `NoEnvelopes`\n- `AllEnvelopes`\n- `OnlyOwnEnvelopes`',
            ),
          ),
        ),
        enableReportLinksMetadata: v.optional(SettingsMetadataSchema),
        enableRequireSignOnPaper: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the account can use the `requireSignOnPaper` option.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        enableRequireSignOnPaperMetadata: v.optional(SettingsMetadataSchema),
        enableReservedDomain: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** account administrators can reserve a web domain and users. Domains are organization-specific reserved internet domains, such as `@exampledomain.com`. You can define policy settings for users of each reserved domain within your organization, export lists of domain users for audit purposes, and manage domain users.\n\n- Domains may be claimed by an organization.\n- When a domain is claimed by an organization, all users within that domain are added to the organization, even if they have trial or free accounts.\n- You can set domain controls for all users of the domain.\n- You can export information about your organization’s users that are associated with your reserved domains.\n\n**Note:** Only SysAdmin users can change this setting.',
            ),
          ),
        ),
        enableReservedDomainMetadata: v.optional(SettingsMetadataSchema),
        enableResponsiveSigning: v.optional(
          v.pipe(v.string(), v.description('When **true,** enables responsive signing.')),
        ),
        enableResponsiveSigningMetadata: v.optional(SettingsMetadataSchema),
        enableSMSAuthentication: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the account can use SMS authentication.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        enableSMSAuthenticationMetadata: v.optional(SettingsMetadataSchema),
        enableSMSDeliveryAdditionalNotification: v.optional(v.pipe(v.string(), v.description(''))),
        enableSMSDeliveryAdditionalNotificationMetadata: v.optional(SettingsMetadataSchema),
        enableSMSDeliveryPrimary: v.optional(v.pipe(v.string(), v.description(''))),
        enableScheduledRelease: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** scheduled releases are enabled. The default value is **false.**',
            ),
          ),
        ),
        enableScheduledReleaseMetadata: v.optional(SettingsMetadataSchema),
        enableSearch: v.optional(v.pipe(v.string(), v.description(''))),
        enableSearchMetadata: v.optional(SettingsMetadataSchema),
        enableSearchSiteSpecificApi: v.optional(v.pipe(v.string(), v.description(''))),
        enableSearchSiteSpecificApiMetadata: v.optional(SettingsMetadataSchema),
        enableSearchUI: v.optional(v.pipe(v.string(), v.description(''))),
        enableSearchUIMetadata: v.optional(SettingsMetadataSchema),
        enableSendToAgent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** this account can use the Agent recipient type.\n\n**Note:** Only SysAdmin users can change this setting.\n',
            ),
          ),
        ),
        enableSendToAgentMetadata: v.optional(SettingsMetadataSchema),
        enableSendToIntermediary: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** this account can use the Intermediary recipient type.\n\n**Note:** Only Admin users can change this setting, and only if `allowSendToIntermediary` is set.\n',
            ),
          ),
        ),
        enableSendToIntermediaryMetadata: v.optional(SettingsMetadataSchema),
        enableSendToManage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** this account can use the Editor recipient type.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        enableSendToManageMetadata: v.optional(SettingsMetadataSchema),
        enableSendingTagsFontSettings: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** enables fonts to be set on tags for the account.'),
          ),
        ),
        enableSendingTagsFontSettingsMetadata: v.optional(SettingsMetadataSchema),
        enableSequentialSigningAPI: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the account can define the routing\norder of recipients for envelopes sent by using the eSignature API.\n\n**Note:** Only SysAdmin users can change this setting.',
            ),
          ),
        ),
        enableSequentialSigningAPIMetadata: v.optional(SettingsMetadataSchema),
        enableSequentialSigningUI: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the account can define the routing order\nof recipients for envelopes sent by using the DocuSign application.\n\n**Note:** Only SysAdmin users can change this setting.\n',
            ),
          ),
        ),
        enableSequentialSigningUIMetadata: v.optional(SettingsMetadataSchema),
        enableSignOnPaper: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** a sender can allow signers to use the sign on paper option.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        enableSignOnPaperMetadata: v.optional(SettingsMetadataSchema),
        enableSignOnPaperOverride: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** a user can override the default default account setting for the Sign on Paper option, which specifies whether signers can sign documents on paper as an option to signing electronically.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        enableSignOnPaperOverrideMetadata: v.optional(SettingsMetadataSchema),
        enableSignWithNotary: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** Sign with Notary functionality is enabled for the account.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        enableSignWithNotaryMetadata: v.optional(SettingsMetadataSchema),
        enableSignerAttachments: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** users can use the signing attachments feature to request attachments from signers.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        enableSignerAttachmentsMetadata: v.optional(SettingsMetadataSchema),
        enableSigningExtensionComments: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** enables comments for the account so that signers and recipients can make and respond to comments in documents belonging to the envelopes that they are sent.',
            ),
          ),
        ),
        enableSigningExtensionCommentsMetadata: v.optional(SettingsMetadataSchema),
        enableSigningExtensionConversations: v.optional(
          v.pipe(v.string(), v.description('When **true,** enables conversation functionality.')),
        ),
        enableSigningExtensionConversationsMetadata: v.optional(SettingsMetadataSchema),
        enableSigningOrderSettingsForAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** switches Signing Order to On by default for new envelopes.',
            ),
          ),
        ),
        enableSigningOrderSettingsForAccountMetadata: v.optional(SettingsMetadataSchema),
        enableSmartContracts: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** blockchain-based [Smart Contracts](https://www.docusign.com/products/blockchain) are enabled. The default value is **false.**',
            ),
          ),
        ),
        enableSmartContractsMetadata: v.optional(SettingsMetadataSchema),
        enableSocialIdLogin: v.optional(v.pipe(v.string(), v.description('Deprecated.'))),
        enableSocialIdLoginMetadata: v.optional(SettingsMetadataSchema),
        enableStrikeThrough: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** enables strikethrough formatting in documents.'),
          ),
        ),
        enableStrikeThroughMetadata: v.optional(SettingsMetadataSchema),
        enableTransactionPoint: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        enableTransactionPointMetadata: v.optional(SettingsMetadataSchema),
        enableVaulting: v.optional(
          v.pipe(v.string(), v.description('When **true,** Vaulting is enabled for the account.')),
        ),
        enableVaultingMetadata: v.optional(SettingsMetadataSchema),
        enableWitnessing: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        enableWitnessingMetadata: v.optional(SettingsMetadataSchema),
        enforceTemplateNameUniqueness: v.optional(
          v.pipe(v.string(), v.description('When **true,** the template name must be unique.')),
        ),
        enforceTemplateNameUniquenessMetadata: v.optional(SettingsMetadataSchema),
        enforceTlsEmails: v.optional(v.pipe(v.string(), v.description(''))),
        enforceTlsEmailsMetadata: v.optional(SettingsMetadataSchema),
        envelopeIntegrationAllowed: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Shows the envelope integration rule for the account, which indicates whether custom admins can enable Connect for their accounts. Enumeration values are: \n\n- `not_allowed`\n- `full` \n\n**Note:** Only SysAdmin users can change this setting.                                                                                 ',
            ),
          ),
        ),
        envelopeIntegrationAllowedMetadata: v.optional(SettingsMetadataSchema),
        envelopeIntegrationEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** enables Connect for an account. Note that Connect integration requires additional configuration that must be set up for it to take effect; this switch is only the on/off control for the account.\n\n**Note:** Only Admin users can change this setting, and only when `envelopeIntegrationAllowed` is set.',
            ),
          ),
        ),
        envelopeIntegrationEnabledMetadata: v.optional(SettingsMetadataSchema),
        envelopeLimitsTotalDocumentSizeAllowedInMB: v.optional(
          v.pipe(v.string(), v.description('')),
        ),
        envelopeLimitsTotalDocumentSizeAllowedInMBEnabled: v.optional(
          v.pipe(v.string(), v.description('')),
        ),
        envelopeLimitsTotalDocumentSizeAllowedInMBEnabledMetadata:
          v.optional(SettingsMetadataSchema),
        envelopeLimitsTotalDocumentSizeAllowedInMBMetadata: v.optional(SettingsMetadataSchema),
        envelopeSearchMode: v.optional(v.pipe(v.string(), v.description(''))),
        envelopeSearchModeMetadata: v.optional(SettingsMetadataSchema),
        envelopeStampingDefaultValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** envelopes sent by this account automatically have the envelope ID stamped in the document margins, unless the sender selects not to have the documents stamped.',
            ),
          ),
        ),
        envelopeStampingDefaultValueMetadata: v.optional(SettingsMetadataSchema),
        exitPrompt: v.optional(v.pipe(v.string(), v.description(''))),
        exitPromptMetadata: v.optional(SettingsMetadataSchema),
        expressSend: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether a member of an account can express send (without tags) or must send with tags on documents.',
            ),
          ),
        ),
        expressSendAllowTabs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether a member of an account can send templates without the tags being stripped out, even when the account is configured to let its users express send only (they cannot use the tagger).',
            ),
          ),
        ),
        expressSendAllowTabsMetadata: v.optional(SettingsMetadataSchema),
        expressSendMetadata: v.optional(SettingsMetadataSchema),
        externalDocumentSources: v.optional(ExternalDocumentSourcesSchema),
        externalSignaturePadType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the signature pad type.\nValid values are:\n\n- `none`\n- `topaz`\n- `e_padv9`\n- `e_pad_integrisign`\n- `topaz_sigplusextlite`\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        externalSignaturePadTypeMetadata: v.optional(SettingsMetadataSchema),
        faxOutEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** fax delivery to recipients is allowed for the account.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        faxOutEnabledMetadata: v.optional(SettingsMetadataSchema),
        finishReminder: v.optional(v.pipe(v.string(), v.description(''))),
        finishReminderMetadata: v.optional(SettingsMetadataSchema),
        guidedFormsHtmlAllowed: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** HTML used to implement [Guided Forms](https://www.docusign.com/products/guided-forms) is enabled for the account.',
            ),
          ),
        ),
        guidedFormsHtmlAllowedMetadata: v.optional(SettingsMetadataSchema),
        guidedFormsHtmlConversionPolicy: v.optional(v.pipe(v.string(), v.description(''))),
        guidedFormsHtmlConversionPolicyMetadata: v.optional(SettingsMetadataSchema),
        hasRecipientConnectClaimedDomain: v.optional(v.pipe(v.string(), v.description(''))),
        hideAccountAddressInCoC: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether to hide the account address in the Certificate of Completion.',
            ),
          ),
        ),
        hideAccountAddressInCoCMetadata: v.optional(SettingsMetadataSchema),
        hidePricing: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether to hide the pricing functionality for an account.',
            ),
          ),
        ),
        hidePricingMetadata: v.optional(SettingsMetadataSchema),
        idCheckConfigurations: v.optional(
          v.pipe(
            v.array(IdCheckConfigurationSchema),
            v.description('A list of ID check configuration objects.'),
          ),
        ),
        idCheckExpire: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Determines when a user's authentication with the account expires. Valid values are:\n\n- `always`: Users are required to authenticate each time.\n- `variable`: If the authentication for a user is valid and falls within the value for the `idCheckExpireDays` property, the user is not required to authenticate again.\n\n**Note:** Only Admin users can change this setting.",
            ),
          ),
        ),
        idCheckExpireDays: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of days before user authentication credentials expire. A value of `0` specifies that users must re-authenticate for each new session.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        idCheckExpireDaysMetadata: v.optional(SettingsMetadataSchema),
        idCheckExpireMetadata: v.optional(SettingsMetadataSchema),
        idCheckExpireMinutes: v.optional(
          v.pipe(
            v.string(),
            v.description('The number of minutes before user authentication credentials expire.'),
          ),
        ),
        idCheckExpireMinutesMetadata: v.optional(SettingsMetadataSchema),
        idCheckRequired: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates if authentication is configured for the account. Valid values are:\n\n- `always`: Authentication checks are performed on every envelope.\n- `never`: Authentication checks are not performed on any envelopes.\n- `optional`: Authentication is configurable per envelope.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        idCheckRequiredMetadata: v.optional(SettingsMetadataSchema),
        identityVerification: v.optional(
          v.pipe(
            v.array(AccountIdentityVerificationWorkflowSchema),
            v.description(
              "Specifies the ID Verification workflow applied on an envelope by workflow ID. <br/>See the [list](/docs/esign-rest-api/reference/accounts/identityverifications/list/) method in the [IdentityVerifications](/docs/esign-rest-api/reference/accounts/identityverifications/) resource for more information on how to retrieve workflow IDs available for an account. <br/>This can be used in addition to other [recipient authentication](https://support.docusign.com/en/guides/ndse-user-guide-recipient-authentication) methods. <br/>Note that ID Verification and ID Check are two distinct methods. ID Verification checks recipients' identity by verifying their ID while ID Check relies on data available on public records (such as current and former address).",
            ),
          ),
        ),
        identityVerificationMetadata: v.optional(SettingsMetadataSchema),
        idfxKBAAuthenticationOverride: v.optional(v.pipe(v.string(), v.description(''))),
        idfxKBAAuthenticationOverrideMetadata: v.optional(SettingsMetadataSchema),
        idfxPhoneAuthenticationOverride: v.optional(v.pipe(v.string(), v.description(''))),
        idfxPhoneAuthenticationOverrideMetadata: v.optional(SettingsMetadataSchema),
        ignoreErrorIfAnchorTabNotFound: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        ignoreErrorIfAnchorTabNotFoundMetadataEnabled: v.optional(SettingsMetadataSchema),
        inPersonIDCheckQuestion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A text field containing the question that an in-person signing host uses to collect personal information from the recipient. The recipient's response to this question is saved and can be viewed in the certificate associated with the envelope.\n\n**Note:** Only Admin users can change this setting.",
            ),
          ),
        ),
        inPersonIDCheckQuestionMetadata: v.optional(SettingsMetadataSchema),
        inPersonSigningEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** in-person signing is enabled for the account.'),
          ),
        ),
        inPersonSigningEnabledMetadata: v.optional(SettingsMetadataSchema),
        inSessionEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the account can send in-session (embedded) envelopes.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        inSessionEnabledMetadata: v.optional(SettingsMetadataSchema),
        inSessionSuppressEmails: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** emails are not sent to the in-session (embedded) recipients on an envelope.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        inSessionSuppressEmailsMetadata: v.optional(SettingsMetadataSchema),
        linkedExternalPrimaryAccounts: v.optional(
          v.pipe(v.array(LinkedExternalPrimaryAccountSchema), v.description('')),
        ),
        maxNumberOfCustomStamps: v.optional(
          v.pipe(v.string(), v.description('The maximum number of custom stamps.')),
        ),
        maximumSigningGroups: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The maximum number of signing groups allowed on the account. The default value is `50`. This setting is only shown in responses that list account settings.\n\n**Note:** Only SysAdmin users can change this setting.',
            ),
          ),
        ),
        maximumSigningGroupsMetadata: v.optional(SettingsMetadataSchema),
        maximumUsersPerSigningGroup: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The maximum number of users per signing group. The default value is `50`. This setting is only shown in responses that list account settings.\n\n**Note:** Only SysAdmin users can change this setting.',
            ),
          ),
        ),
        maximumUsersPerSigningGroupMetadata: v.optional(SettingsMetadataSchema),
        mergeMixedModeResults: v.optional(v.pipe(v.string(), v.description(''))),
        mergeMixedModeResultsMetadata: v.optional(SettingsMetadataSchema),
        mobileSessionTimeout: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of minutes of inactivity before a mobile user is automatically logged out of the system. Valid values are `1` to `120` minutes. The default value is `20` minutes.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        mobileSessionTimeoutMetadata: v.optional(SettingsMetadataSchema),
        numberOfActiveCustomStamps: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of active custom stamps associated with the account. DocuSign calculates this number automatically. This property is only visible to the DocuSign account manager.',
            ),
          ),
        ),
        optInMobileSigningV02: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether to opt in for Signing v02 on Mobile Devices functionality.',
            ),
          ),
        ),
        optInMobileSigningV02Metadata: v.optional(SettingsMetadataSchema),
        optOutAutoNavTextAndTabColorUpdates: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that allows envelope senders to opt out of the recipient signing auto-navigation feature and opt out of updating tab font color.',
            ),
          ),
        ),
        optOutAutoNavTextAndTabColorUpdatesMetadata: v.optional(SettingsMetadataSchema),
        optOutNewPlatformSeal: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether to allow envelope senders to opt out of using the new platform seal.',
            ),
          ),
        ),
        optOutNewPlatformSealPlatformMetadata: v.optional(SettingsMetadataSchema),
        pdfMaxChunkedUploadPartSize: v.optional(v.pipe(v.string(), v.description(''))),
        pdfMaxChunkedUploadPartSizeMetadata: v.optional(SettingsMetadataSchema),
        pdfMaxChunkedUploadTotalSize: v.optional(v.pipe(v.string(), v.description(''))),
        pdfMaxChunkedUploadTotalSizeMetadata: v.optional(SettingsMetadataSchema),
        pdfMaxIndividualUploadSize: v.optional(v.pipe(v.string(), v.description(''))),
        pdfMaxIndividualUploadSizeMetadata: v.optional(SettingsMetadataSchema),
        phoneAuthRecipientMayProvidePhoneNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** senders can allow recipients to provide a phone number for the Phone Authentication process.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        phoneAuthRecipientMayProvidePhoneNumberMetadata: v.optional(SettingsMetadataSchema),
        pkiSignDownloadedPDFDocs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The policy for adding a digital certificate to downloaded, printed, and emailed documents. \n\nPossible values are: \n\n- `no_sign`\n- `no_sign_allow_user_override`\n- `yes_sign` (Specifies that PDF files downloaded from the platform are signed.)\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        pkiSignDownloadedPDFDocsMetadata: v.optional(SettingsMetadataSchema),
        readOnlyMode: v.optional(v.pipe(v.string(), v.description(''))),
        readOnlyModeMetadata: v.optional(SettingsMetadataSchema),
        recipientSigningAutoNavigationControl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** recipients receiving envelopes from this account can override auto-navigation functionality.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        recipientSigningAutoNavigationControlMetadata: v.optional(SettingsMetadataSchema),
        recipientsCanSignOffline: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,**\nrecipients receiving envelopes from this account\ncan sign offline.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        recipientsCanSignOfflineMetadata: v.optional(SettingsMetadataSchema),
        require21CFRpt11Compliance: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,**\nrecipients are required\nto use a 21 CFR part 11-compliant signing experience.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        require21CFRpt11ComplianceMetadata: v.optional(SettingsMetadataSchema),
        requireDeclineReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** signers who decline to sign an envelope sent from this account\nare required to provide a reason for declining.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        requireDeclineReasonMetadata: v.optional(SettingsMetadataSchema),
        requireExternalUserManagement: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the account requires external management of users.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        requireExternalUserManagementMetadata: v.optional(SettingsMetadataSchema),
        requireSignerCertificateType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sets the Digital Signature certificate requirements for sending envelopes.\nValid values are:\n\n- `none`: A Digital Signature certificate is not required.\n- `docusign_express`: Signers must use a DocuSign Express certificate.\n- `docusign_personal`: Signers must use a DocuSign personal certificate.\n- `safe`\n- `open_trust`: Signers must use an OpenTrust certificate.\n',
            ),
          ),
        ),
        requireSignerCertificateTypeMetadata: v.optional(SettingsMetadataSchema),
        rsaVeridAccountName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The RSA account name.\n\n**Note:**\nOnly Admin users can change this setting. Modifying this value may disrupt\nyour ID Check capability.\nEnsure you have the correct value before changing it.\n',
            ),
          ),
        ),
        rsaVeridPassword: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The password for the RSA account.\n\n\n**Note:**\nOnly Admin users can change this setting. Modifying this value may disrupt\nyour ID Check capability.\nEnsure you have the correct value before changing it.\n',
            ),
          ),
        ),
        rsaVeridRuleset: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The RSA rule set used with the account.\n\n**Note:**\nOnly Admin users can change this setting. Modifying this value may disrupt\nyour ID Check capability.\nEnsure you have the correct value before changing it.\n',
            ),
          ),
        ),
        rsaVeridUserId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user ID for the RSA account.\n\n**Note:**\nOnly Admin users can change this setting. Modifying this value may disrupt\nyour ID Check capability.\nEnsure you have the correct value before changing it.\n',
            ),
          ),
        ),
        sbsTransactionLevel: v.optional(v.pipe(v.string(), v.description(''))),
        selfSignedRecipientEmailDocument: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sets how self-signed documents are presented to the email recipients.\nValid values are:\n\n- `include_pdf`: A PDF of the completed document is attached to the email.\n- `include_link`: A secure link to the self-signed documents is included\n   in the email.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        selfSignedRecipientEmailDocumentMetadata: v.optional(SettingsMetadataSchema),
        selfSignedRecipientEmailDocumentUserOverride: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the `selfSignedRecipientEmailDocument` user setting\ncan be set for an individual user.\nThe user setting overrides the account setting.\n\n**Note:** Only Admin users can change this account setting.\n',
            ),
          ),
        ),
        selfSignedRecipientEmailDocumentUserOverrideMetadata: v.optional(SettingsMetadataSchema),
        sendLockoutRecipientNotification: v.optional(v.pipe(v.string(), v.description(''))),
        sendLockoutRecipientNotificationMetadata: v.optional(SettingsMetadataSchema),
        sendToCertifiedDeliveryEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When true,\nthe account can use the\ncertified deliveries recipient type.\n',
            ),
          ),
        ),
        sendToCertifiedDeliveryEnabledMetadata: v.optional(SettingsMetadataSchema),
        senderCanSignInEachLocation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** a signer can draw their signature in each\nlocation where a sign or initial tab exists. This functionality\nis typically used for mobile signing.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        senderCanSignInEachLocationMetadata: v.optional(SettingsMetadataSchema),
        senderMustAuthenticateSigning: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** a sender who is also a recipient of an envelope\nmust follow the authentication requirements for the envelope.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        senderMustAuthenticateSigningMetadata: v.optional(SettingsMetadataSchema),
        sendingTagsFontColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The account-wide default font color to use for the content of the tab.\n\nValid values are:\n\n- `Black`\n- `BrightBlue`\n- `BrightRed`\n- `DarkGreen`\n- `DarkRed`\n- `Gold`\n- `Green`\n- `NavyBlue`\n- `Purple`\n- `White`\n',
            ),
          ),
        ),
        sendingTagsFontColorMetadata: v.optional(SettingsMetadataSchema),
        sendingTagsFontName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The account-wide default font to be used for the tab value. Supported fonts include:\n\n- `Default`\n- `Arial`\n- `ArialNarrow`\n- `Calibri`\n- `CourierNew`\n- `Garamond`\n- `Georgia`\n- `Helvetica`\n- `LucidaConsole`\n- `MSGothic`\n- `MSMincho`\n- `OCR-A`\n- `Tahoma`\n- `TimesNewRoman`\n- `Trebuchet`\n- `Verdana`',
            ),
          ),
        ),
        sendingTagsFontNameMetadata: v.optional(SettingsMetadataSchema),
        sendingTagsFontSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The account-wide default font size used for the information in the tab:\n\n- `Size7`\n- `Size8`\n- `Size9`\n- `Size10`\n- `Size11`\n- `Size12`\n- `Size14`\n- `Size16`\n- `Size18`\n- `Size20`\n- `Size22`\n- `Size24`\n- `Size26`\n- `Size28`\n- `Size36`\n- `Size48`\n- `Size72`',
            ),
          ),
        ),
        sendingTagsFontSizeMetadata: v.optional(SettingsMetadataSchema),
        sessionTimeout: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The amount of idle activity time, in minutes, before a user is automatically logged out of the system. The minimum setting is 20 minutes and the maximum setting is 120 minutes.\n',
            ),
          ),
        ),
        sessionTimeoutMetadata: v.optional(SettingsMetadataSchema),
        setRecipEmailLang: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** senders can set the email language to use for\neach recipient.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        setRecipEmailLangMetadata: v.optional(SettingsMetadataSchema),
        setRecipSignLang: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,**\nsetting a unique language for a recipient\nnot only affects the email language, but also the signing\nlanguage they are presented with. When **false,** only the email will\nbe affected when the sender specifies a unique language for a\nrecipient.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        setRecipSignLangMetadata: v.optional(SettingsMetadataSchema),
        sharedTemplateFolders: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether an account can use Shared Template Folders.',
            ),
          ),
        ),
        sharedTemplateFoldersMetadata: v.optional(SettingsMetadataSchema),
        showCompleteDialogInEmbeddedSession: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether complete dialogs are displayed directly within an application in embedded signing sessions.',
            ),
          ),
        ),
        showCompleteDialogInEmbeddedSessionMetadata: v.optional(SettingsMetadataSchema),
        showConditionalRoutingOnSend: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** Conditional Routing options display to senders during the sending experience.',
            ),
          ),
        ),
        showConditionalRoutingOnSendMetadata: v.optional(SettingsMetadataSchema),
        showInitialConditionalFields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether conditional field options are initially displayed (before a user makes entries).',
            ),
          ),
        ),
        showInitialConditionalFieldsMetadata: v.optional(SettingsMetadataSchema),
        showLocalizedWatermarks: v.optional(
          v.pipe(
            v.string(),
            v.description('Boolean that specifies whether localized watermarks are displayed.'),
          ),
        ),
        showLocalizedWatermarksMetadata: v.optional(SettingsMetadataSchema),
        showMaskedFieldsWhenDownloadingDocumentAsSender: v.optional(
          v.pipe(v.string(), v.description('')),
        ),
        showMaskedFieldsWhenDownloadingDocumentAsSenderMetadata: v.optional(SettingsMetadataSchema),
        showTutorials: v.optional(
          v.pipe(v.string(), v.description('When **true,**\nshow tutorials.\n')),
        ),
        showTutorialsMetadata: v.optional(SettingsMetadataSchema),
        signDateFormat: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The format for the signature date. Valid values are:\n\n- `d/M/yyyy`\n- `dd-MM-yy`\n- `dd-MMM-yy`\n- `dd-MM-yyyy`\n- `dd.MM.yyyy`\n- `dd-MMM-yyyy`\n- `dd MMMM yyyy`\n- `M/d/yyyy`\n- `MM-dd-yyyy`\n- `MM/dd/yyyy`\n- `MM/dd/yy`\n- `MMM-dd-yyyy`\n- `MMM d, yyyy`\n- `MMMM d, yyyy`\n- `yyyy-MM-dd`\n- `yyyy-MMM-dd`\n- `yyyy/MM/dd`\n- `yyyy MMMM d`\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        signDateFormatMetadata: v.optional(SettingsMetadataSchema),
        signDateTimeAccountLanguageOverride: v.optional(v.pipe(v.string(), v.description(''))),
        signDateTimeAccountLanguageOverrideMetadata: v.optional(SettingsMetadataSchema),
        signDateTimeAccountTimezoneOverride: v.optional(v.pipe(v.string(), v.description(''))),
        signDateTimeAccountTimezoneOverrideMetadata: v.optional(SettingsMetadataSchema),
        signTimeFormat: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The format for the signature time. Valid values are:\n\n- `none`\n- `HH:mm`\n- `h:mm`\n- `HH:mm:ss`\n- `h:mm:ss`\n',
            ),
          ),
        ),
        signTimeFormatMetadata: v.optional(SettingsMetadataSchema),
        signTimeShowAmPm: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,**\nthe time shows the AM or PM indicator.\n'),
          ),
        ),
        signTimeShowAmPmMetadata: v.optional(SettingsMetadataSchema),
        signatureProviders: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Names of electronic or digital signature providers that can be used.'),
          ),
        ),
        signatureProvidersMetadata: v.optional(SettingsMetadataSchema),
        signerAttachCertificateToEnvelopePDF: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,**\nthe Certificate of Completion is included in the PDF of the envelope documents\nwhen it is downloaded.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        signerAttachCertificateToEnvelopePDFMetadata: v.optional(SettingsMetadataSchema),
        signerAttachConcat: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** signer attachments are added to the parent document\nthat contains the attachment.\nThe default behavior creates\na new document in the envelope for every signer attachment.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        signerAttachConcatMetadata: v.optional(SettingsMetadataSchema),
        signerCanCreateAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,**\na signer can create a DocuSign account\nafter signing.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        signerCanCreateAccountMetadata: v.optional(SettingsMetadataSchema),
        signerCanSignOnMobile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** recipients can sign on a mobile device.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        signerCanSignOnMobileMetadata: v.optional(SettingsMetadataSchema),
        signerInSessionUseEnvelopeCompleteEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** an "envelope complete" email is sent to an in-session\n(embedded) or offline signer after DocuSign processes the envelope\nif in-session emails are not suppressed.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        signerInSessionUseEnvelopeCompleteEmailMetadata: v.optional(SettingsMetadataSchema),
        signerLoginRequirements: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sets the login requirements for signers. Valid values are:\n\n- `login_not_required`: Signers are not required to log in.\n- `login_required_if_account_holder`: If the signer has a DocuSign account,\n  they must log in to sign the document.\n- `login_required_per_session`: The sender cannot send an envelope to anyone\n  who does not have a DocuSign account.\n- `login_required_per_envelope`: The sender cannot send an envelope to anyone\n  who does not have a DocuSign account, and the signer must also log in for\n  each envelope they will sign.\n\n\n**Note:** Only Admin users can change this setting. If you use Direct PowerForms\nor captive (embedded signers), the "Account required" settings are bypassed for\nthose signers. If your workflow requires that the signer have an account,\nyou should not use those methods.\n',
            ),
          ),
        ),
        signerLoginRequirementsMetadata: v.optional(SettingsMetadataSchema),
        signerMustHaveAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** senders can only send an envelope to a recipient\nthat has a DocuSign account.\n\n**Note:** Only Account Administrators can change this setting.\n',
            ),
          ),
        ),
        signerMustHaveAccountMetadata: v.optional(SettingsMetadataSchema),
        signerMustLoginToSign: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,**\nsigners must log in to the DocuSign platform to sign an envelope.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        signerMustLoginToSignMetadata: v.optional(SettingsMetadataSchema),
        signerShowSecureFieldInitialValues: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the initial values of all SecureFields are written\nto the document when it is sent.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        signerShowSecureFieldInitialValuesMetadata: v.optional(SettingsMetadataSchema),
        signingSessionTimeout: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of minutes\nthat a signing session stays\nalive without any activity.\n',
            ),
          ),
        ),
        signingSessionTimeoutMetadata: v.optional(SettingsMetadataSchema),
        signingUiVersion: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.\n'))),
        signingUiVersionMetadata: v.optional(SettingsMetadataSchema),
        simplifiedSendingEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** simplified sending is enabled for the account. The default value is **false.**',
            ),
          ),
        ),
        simplifiedSendingEnabledMetadata: v.optional(SettingsMetadataSchema),
        singleSignOnEnabled: v.optional(
          v.pipe(v.string(), v.description('When **true,**\nsingle sign-on (SSO) is enabled.\n')),
        ),
        singleSignOnEnabledMetadata: v.optional(SettingsMetadataSchema),
        skipAuthCompletedEnvelopes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,**\ndo not require authentication prompt for viewing completed envelopes\n',
            ),
          ),
        ),
        skipAuthCompletedEnvelopesMetadata: v.optional(SettingsMetadataSchema),
        socialIdRecipAuth: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,**\nrecipients can use\n[social ids](https://support.docusign.com/guides/signer-authentication)\nwhen signing\n',
            ),
          ),
        ),
        socialIdRecipAuthMetadata: v.optional(SettingsMetadataSchema),
        specifyDocumentVisibility: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** senders can specify the visibility of the documents in an envelope at the recipient level.\n',
            ),
          ),
        ),
        specifyDocumentVisibilityMetadata: v.optional(SettingsMetadataSchema),
        startInAdvancedCorrect: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,**\nwhen initiating correction of an in-flight envelope\nthe sender starts in advanced correct mode.\n',
            ),
          ),
        ),
        startInAdvancedCorrectMetadata: v.optional(SettingsMetadataSchema),
        supplementalDocumentsMustAccept: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** account users must accept supplemental documents when signing.',
            ),
          ),
        ),
        supplementalDocumentsMustAcceptMetadata: v.optional(SettingsMetadataSchema),
        supplementalDocumentsMustRead: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** account users must both view and accept supplemental documents when signing.',
            ),
          ),
        ),
        supplementalDocumentsMustReadMetadata: v.optional(SettingsMetadataSchema),
        supplementalDocumentsMustView: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** account users must view supplemental documents when signing.',
            ),
          ),
        ),
        supplementalDocumentsMustViewMetadata: v.optional(SettingsMetadataSchema),
        suppressCertificateEnforcement: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether or not API calls require a x509 cert in the header of the call.',
            ),
          ),
        ),
        suppressCertificateEnforcementMetadata: v.optional(SettingsMetadataSchema),
        tabAccountSettings: v.optional(TabAccountSettingsSchema),
        timezoneOffsetAPI: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the time zone\nto use with the API.\n\nValid values are:\n\n- `TZ_01_AfghanistanStandardTime`\n- `TZ_02_AlaskanStandardTime`\n- `TZ_03_ArabStandardTime`\n- `TZ_04_ArabianStandardTime`\n- `TZ_05_ArabicStandardTime`\n- `TZ_06_ArgentinaStandardTime`\n- `TZ_07_AtlanticStandardTime`\n- `TZ_08_AUS_CentralStandardTime`\n- `TZ_09_AUS_EasternStandardTime`\n- `TZ_10_AzerbaijanStandardTime`\n- `TZ_11_AzoresStandardTime`\n- `TZ_12_BangladeshStandardTime`\n- `TZ_13_CanadaCentralStandardTime`\n- `TZ_14_CapeVerdeStandardTime`\n- `TZ_15_CaucasusStandardTime`\n- `TZ_16_CentralAustraliaStandardTime`\n- `TZ_17_CentralAmericaStandardTime`\n- `TZ_18_CentralAsiaStandardTime`\n- `TZ_19_CentralBrazilianStandardTime`\n- `TZ_20_CentralEuropeStandardTime`\n- `TZ_21_CentralEuropeanStandardTime`\n- `TZ_22_CentralPacificStandardTime`\n- `TZ_23_CentralStandardTime`\n- `TZ_24_CentralStandardTimeMexico`\n- `TZ_25_ChinaStandardTime`\n- `TZ_26_DatelineStandardTime`\n- `TZ_27_E_AfricaStandardTime`\n- `TZ_28_E_AustraliaStandardTime`\n- `TZ_29_E_EuropeStandardTime`\n- `TZ_30_E_SouthAmericaStandardTime`\n- `TZ_31_EasternStandardTime`\n- `TZ_32_EgyptStandardTime`\n- `TZ_33_EkaterinburgStandardTime`\n- `TZ_34_FijiStandardTime`\n- `TZ_35_FLE_StandardTime`\n- `TZ_36_GeorgianStandardTime`\n- `TZ_37_GMT_StandardTime`\n- `TZ_38_GreenlandStandardTime`\n- `TZ_39_GreenwichStandardTime`\n- `TZ_40_GTB_StandardTime`\n- `TZ_41_HawaiianStandardTime`\n- `TZ_42_IndiaStandardTime`\n- `TZ_43_IranStandardTime`\n- `TZ_44_IsraelStandardTime`\n- `TZ_45_JordanStandardTime`\n- `TZ_46_KaliningradStandardTime`\n- `TZ_47_KamchatkaStandardTime`\n- `TZ_48_KoreaStandardTime`\n- `TZ_49_MagadanStandardTime`\n- `TZ_50_MauritiusStandardTime`\n- `TZ_51_MidAtlanticStandardTime`\n- `TZ_52_MiddleEastStandardTime`\n- `TZ_53_MontevideoStandardTime`\n- `TZ_54_MoroccoStandardTime`\n- `TZ_55_MountainStandardTime`\n- `TZ_56_MountainStandardTimeMMexico`\n- `TZ_57_MyanmarStandardTime`\n- `TZ_58_N_CentralAsiaStandardTime`\n- `TZ_59_NamibiaStandardTime`\n- `TZ_60_NepalStandardTime`\n- `TZ_61_NewZealandStandardTime`\n- `TZ_62_NewfoundlandStandardTime`\n- `TZ_63_NorthAsiaEastStandardTime`\n- `TZ_64_NorthAsiaStandardTime`\n- `TZ_65_PacificSAStandardTime`\n- `TZ_66_PacificStandardTime`\n- `TZ_67_PacificStandardTimeMexico`\n- `TZ_68_PakistanStandardTime`\n- `TZ_69_ParaguayStandardTime`\n- `TZ_70_RomanceStandardTime`\n- `TZ_71_RussianStandardTime`\n- `TZ_72_SAEasternStandardTime`\n- `TZ_73_SAPacificStandardTime`\n- `TZ_74_SAWesternStandardTime`\n- `TZ_75_SamoaStandardTime`\n- `TZ_76_SE_AsiaStandardTime`\n- `TZ_77_SingaporeStandardTime`\n- `TZ_78_SouthAfricaStandardTime`\n- `TZ_79_SriLankaStandardTime`\n- `TZ_80_SyriaStandardTime`\n- `TZ_81_TaipeiStandardTime`\n- `TZ_82_TasmaniaStandardTime`\n- `TZ_83_TokyoStandardTime`\n- `TZ_84_TongaStandardTime`\n- `TZ_85_TurkeyStandardTime`\n- `TZ_86_UlaanbaatarStandardTime`\n- `TZ_87_US_EasternStandardTime`\n- `TZ_88_USMountainStandardTime`\n- `TZ_89_VenezuelaStandardTime`\n- `TZ_90_VladivostokStandardTime`\n- `TZ_91_W_AustraliaStandardTime`\n- `TZ_92_W_CentralAfricaStandardTime`\n- `TZ_93_W_EuropeStandardTime`\n- `TZ_94_WestAsiaStandardTime`\n- `TZ_95_WestPacificStandardTime`\n- `TZ_96_YakutskStandardTime`\n',
            ),
          ),
        ),
        timezoneOffsetAPIMetadata: v.optional(SettingsMetadataSchema),
        timezoneOffsetUI: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the time zone\nto use in the UI.\n\nValid values are:\n\n- `TZ_01_AfghanistanStandardTime`\n- `TZ_02_AlaskanStandardTime`\n- `TZ_03_ArabStandardTime`\n- `TZ_04_ArabianStandardTime`\n- `TZ_05_ArabicStandardTime`\n- `TZ_06_ArgentinaStandardTime`\n- `TZ_07_AtlanticStandardTime`\n- `TZ_08_AUS_CentralStandardTime`\n- `TZ_09_AUS_EasternStandardTime`\n- `TZ_10_AzerbaijanStandardTime`\n- `TZ_11_AzoresStandardTime`\n- `TZ_12_BangladeshStandardTime`\n- `TZ_13_CanadaCentralStandardTime`\n- `TZ_14_CapeVerdeStandardTime`\n- `TZ_15_CaucasusStandardTime`\n- `TZ_16_CentralAustraliaStandardTime`\n- `TZ_17_CentralAmericaStandardTime`\n- `TZ_18_CentralAsiaStandardTime`\n- `TZ_19_CentralBrazilianStandardTime`\n- `TZ_20_CentralEuropeStandardTime`\n- `TZ_21_CentralEuropeanStandardTime`\n- `TZ_22_CentralPacificStandardTime`\n- `TZ_23_CentralStandardTime`\n- `TZ_24_CentralStandardTimeMexico`\n- `TZ_25_ChinaStandardTime`\n- `TZ_26_DatelineStandardTime`\n- `TZ_27_E_AfricaStandardTime`\n- `TZ_28_E_AustraliaStandardTime`\n- `TZ_29_E_EuropeStandardTime`\n- `TZ_30_E_SouthAmericaStandardTime`\n- `TZ_31_EasternStandardTime`\n- `TZ_32_EgyptStandardTime`\n- `TZ_33_EkaterinburgStandardTime`\n- `TZ_34_FijiStandardTime`\n- `TZ_35_FLE_StandardTime`\n- `TZ_36_GeorgianStandardTime`\n- `TZ_37_GMT_StandardTime`\n- `TZ_38_GreenlandStandardTime`\n- `TZ_39_GreenwichStandardTime`\n- `TZ_40_GTB_StandardTime`\n- `TZ_41_HawaiianStandardTime`\n- `TZ_42_IndiaStandardTime`\n- `TZ_43_IranStandardTime`\n- `TZ_44_IsraelStandardTime`\n- `TZ_45_JordanStandardTime`\n- `TZ_46_KaliningradStandardTime`\n- `TZ_47_KamchatkaStandardTime`\n- `TZ_48_KoreaStandardTime`\n- `TZ_49_MagadanStandardTime`\n- `TZ_50_MauritiusStandardTime`\n- `TZ_51_MidAtlanticStandardTime`\n- `TZ_52_MiddleEastStandardTime`\n- `TZ_53_MontevideoStandardTime`\n- `TZ_54_MoroccoStandardTime`\n- `TZ_55_MountainStandardTime`\n- `TZ_56_MountainStandardTimeMMexico`\n- `TZ_57_MyanmarStandardTime`\n- `TZ_58_N_CentralAsiaStandardTime`\n- `TZ_59_NamibiaStandardTime`\n- `TZ_60_NepalStandardTime`\n- `TZ_61_NewZealandStandardTime`\n- `TZ_62_NewfoundlandStandardTime`\n- `TZ_63_NorthAsiaEastStandardTime`\n- `TZ_64_NorthAsiaStandardTime`\n- `TZ_65_PacificSAStandardTime`\n- `TZ_66_PacificStandardTime`\n- `TZ_67_PacificStandardTimeMexico`\n- `TZ_68_PakistanStandardTime`\n- `TZ_69_ParaguayStandardTime`\n- `TZ_70_RomanceStandardTime`\n- `TZ_71_RussianStandardTime`\n- `TZ_72_SAEasternStandardTime`\n- `TZ_73_SAPacificStandardTime`\n- `TZ_74_SAWesternStandardTime`\n- `TZ_75_SamoaStandardTime`\n- `TZ_76_SE_AsiaStandardTime`\n- `TZ_77_SingaporeStandardTime`\n- `TZ_78_SouthAfricaStandardTime`\n- `TZ_79_SriLankaStandardTime`\n- `TZ_80_SyriaStandardTime`\n- `TZ_81_TaipeiStandardTime`\n- `TZ_82_TasmaniaStandardTime`\n- `TZ_83_TokyoStandardTime`\n- `TZ_84_TongaStandardTime`\n- `TZ_85_TurkeyStandardTime`\n- `TZ_86_UlaanbaatarStandardTime`\n- `TZ_87_US_EasternStandardTime`\n- `TZ_88_USMountainStandardTime`\n- `TZ_89_VenezuelaStandardTime`\n- `TZ_90_VladivostokStandardTime`\n- `TZ_91_W_AustraliaStandardTime`\n- `TZ_92_W_CentralAfricaStandardTime`\n- `TZ_93_W_EuropeStandardTime`\n- `TZ_94_WestAsiaStandardTime`\n- `TZ_95_WestPacificStandardTime`\n- `TZ_96_YakutskStandardTime`\n',
            ),
          ),
        ),
        timezoneOffsetUIMetadata: v.optional(SettingsMetadataSchema),
        universalSignatureOptIn: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.\n')),
        ),
        useAccountLevelEmail: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.\n')),
        ),
        useAccountLevelEmailMetadata: v.optional(SettingsMetadataSchema),
        useConsumerDisclosure: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the account uses an Electronic Record and\nSignature Disclosure Statement.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        useConsumerDisclosureMetadata: v.optional(SettingsMetadataSchema),
        useConsumerDisclosureWithinAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** specifies that recipients in the same account as the sender must agree to eSign an Electronic Record and Signature Disclosure Statement.',
            ),
          ),
        ),
        useConsumerDisclosureWithinAccountMetadata: v.optional(SettingsMetadataSchema),
        useDerivedKeys: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.\n'))),
        useDerivedKeysMetadata: v.optional(SettingsMetadataSchema),
        useDocuSignExpressSignerCertificate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,**\nsigners\nare required to use Express Digital Signatures.\n',
            ),
          ),
        ),
        useDocuSignExpressSignerCertificateMetadata: v.optional(SettingsMetadataSchema),
        useEnvelopeSearchMixedMode: v.optional(v.pipe(v.string(), v.description(''))),
        useEnvelopeSearchMixedModeMetadata: v.optional(SettingsMetadataSchema),
        useMultiAppGroupsData: v.optional(v.pipe(v.string(), v.description(''))),
        useMultiAppGroupsDataMetadata: v.optional(SettingsMetadataSchema),
        useNewBlobForPdf: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.\n'))),
        useNewBlobForPdfMetadata: v.optional(SettingsMetadataSchema),
        useNewEnvelopeSearch: v.optional(v.pipe(v.string(), v.description(''))),
        useNewEnvelopeSearchMetadata: v.optional(SettingsMetadataSchema),
        useSAFESignerCertificates: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,**\nsigners are\nrequired to use SAFE digital signatures.\n',
            ),
          ),
        ),
        useSAFESignerCertificatesMetadata: v.optional(SettingsMetadataSchema),
        useSignatureProviderPlatform: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether the account uses the digital signature provider platform to eSign.',
            ),
          ),
        ),
        useSignatureProviderPlatformMetadata: v.optional(SettingsMetadataSchema),
        useSmartContractsV1: v.optional(v.pipe(v.string(), v.description(''))),
        usesAPI: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,**\nthe account can use the API.\n\n**Note:** Only SysAdmin users can change this setting.\n',
            ),
          ),
        ),
        usesAPIMetadata: v.optional(SettingsMetadataSchema),
        validationsAllowed: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether validations on recipient email domains are allowed.',
            ),
          ),
        ),
        validationsAllowedMetadata: v.optional(SettingsMetadataSchema),
        validationsBrand: v.optional(
          v.pipe(v.string(), v.description('Valid values are:\n\n- `docusign`\n- `account`\n')),
        ),
        validationsBrandMetadata: v.optional(SettingsMetadataSchema),
        validationsCadence: v.optional(
          v.pipe(v.string(), v.description('Valid values are:\n\n- `none`\n- `monthly`\n')),
        ),
        validationsCadenceMetadata: v.optional(SettingsMetadataSchema),
        validationsEnabled: v.optional(
          v.pipe(v.string(), v.description('When **true,**\nenables validations.\n')),
        ),
        validationsEnabledMetadata: v.optional(SettingsMetadataSchema),
        validationsReport: v.optional(
          v.pipe(
            v.string(),
            v.description('Valid values are:\n\n- `none`\n- `life_sciences_part11`\n'),
          ),
        ),
        validationsReportMetadata: v.optional(SettingsMetadataSchema),
        waterMarkEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,**\nthe\n[watermark feature](https://support.docusign.com/en/articles/How-do-I-manage-the-watermark-for-In-Process-envelopes-sent-from-my-account)\nis enabled for the account.\n',
            ),
          ),
        ),
        waterMarkEnabledMetadata: v.optional(SettingsMetadataSchema),
        writeReminderToEnvelopeHistory: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,**\nsent reminders are included in the envelope history.'),
          ),
        ),
        writeReminderToEnvelopeHistoryMetadata: v.optional(SettingsMetadataSchema),
        wurflMinAllowableScreenSize: v.optional(
          v.pipe(v.string(), v.description('The smallest screen allowed.')),
        ),
        wurflMinAllowableScreenSizeMetadata: v.optional(SettingsMetadataSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSettingsBccEmailArchives: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        count: v.optional(v.string()),
        start_position: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdSettingsBccEmailArchives: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        bccEmailArchiveId: v.optional(
          v.pipe(v.string(), v.description('The ID of the BCC email archive configuration.')),
        ),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description('The UTC DateTime when the BCC email archive configuration was created.'),
          ),
        ),
        createdBy: v.optional(UserInfoSchema),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The BCC email address to use for archiving DocuSign messages.\n\nExample: customer_bcc@example.com',
            ),
          ),
        ),
        emailNotificationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The GUID of the activation email message sent to the BCC email address.',
            ),
          ),
        ),
        modified: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The UTC DateTime when the BCC email archive configuration was last modified.',
            ),
          ),
        ),
        modifiedBy: v.optional(UserInfoSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the BCC email address. Possible values are:\n\n- `activation_sent`: An activation link has been sent to the BCC email address.\n- `active`: The BCC email address is actively used for archiving.\n- `closed`: The BCC email address is no longer used for archiving.',
            ),
          ),
        ),
        uri: v.optional(
          v.pipe(v.string(), v.description('The helper URI for retrieving the BCC email archive.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSettingsBccEmailArchivesBccEmailArchiveId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        bccEmailArchiveId: v.string(),
        count: v.optional(v.string()),
        start_position: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdSettingsBccEmailArchivesBccEmailArchiveId: t.procedure
    .input(v.object({ accountId: v.string(), bccEmailArchiveId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSettingsEnoteConfiguration: t.procedure
    .input(v.object({ accountId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSettingsEnoteConfiguration: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        apiKey: v.optional(v.pipe(v.string(), v.description(''))),
        connectConfigured: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **false,** the user must configure Connect and eOriginal for the integration to work.',
            ),
          ),
        ),
        eNoteConfigured: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **false,** the user must configure eNote for the feature to work.\n\n**Note:** In the account settings, `allowENoteEOriginal` must be set to **true** to make changes to the configuration.',
            ),
          ),
        ),
        organization: v.optional(
          v.pipe(v.string(), v.description('The name of the organization.')),
        ),
        password: v.optional(
          v.pipe(v.string(), v.description("The user's encrypted password hash.")),
        ),
        userName: v.optional(v.pipe(v.string(), v.description("The user's username."))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdSettingsEnoteConfiguration: t.procedure
    .input(v.object({ accountId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSettingsEnvelopePurgeConfiguration: t.procedure
    .input(v.object({ accountId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSettingsEnvelopePurgeConfiguration: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        purgeEnvelopes: v.optional(
          v.pipe(v.string(), v.description('When **true,** purging is enabled.')),
        ),
        redactPII: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the system also redacts personally identifiable information (PII).\n\n**Note:** To redact PII, you must also set the property `removeTabsAndEnvelopeAttachments` to **true.**',
            ),
          ),
        ),
        removeTabsAndEnvelopeAttachments: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the system also purges the tabs and attachments associated with the envelopes. ',
            ),
          ),
        ),
        retentionDays: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of days to retain envelope documents before purging them. This value must be a number between `0` and `999`.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSettingsNotificationDefaults: t.procedure
    .input(v.object({ accountId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSettingsNotificationDefaults: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        apiEmailNotifications: v.optional(NotificationDefaultSettingsSchema),
        emailNotifications: v.optional(NotificationDefaultSettingsSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSettingsPasswordRules: t.procedure
    .input(v.object({ accountId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSettingsPasswordRules: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        expirePassword: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** passwords expire. The default value is `false`.'),
          ),
        ),
        expirePasswordDays: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of days before passwords expire. To use this property, the `expirePassword` property must be set to **true.**',
            ),
          ),
        ),
        expirePasswordDaysMetadata: v.optional(AccountPasswordExpirePasswordDaysSchema),
        lockoutDurationMinutes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of minutes a user is locked out of the system after three failed login attempts. The default value is `2`.',
            ),
          ),
        ),
        lockoutDurationMinutesMetadata: v.optional(AccountPasswordLockoutDurationMinutesSchema),
        lockoutDurationType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The interval associated with the user lockout after a failed login attempt.\n\nPossible values are:\n\n- `minutes` (default)\n- `hours`\n- `days`',
            ),
          ),
        ),
        lockoutDurationTypeMetadata: v.optional(AccountPasswordLockoutDurationTypeSchema),
        minimumPasswordAgeDays: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The minimum number of days after a password is set before it can be changed. This value can be `0` or more days. The default value is `0`.',
            ),
          ),
        ),
        minimumPasswordAgeDaysMetadata: v.optional(AccountPasswordMinimumPasswordAgeDaysSchema),
        minimumPasswordLength: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The minimum number of characters in the password. This value must be a number between `6` and `15`. The default value is `6`.',
            ),
          ),
        ),
        minimumPasswordLengthMetadata: v.optional(AccountMinimumPasswordLengthSchema),
        passwordIncludeDigit: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** passwords must include a digit. The default value is `false`.',
            ),
          ),
        ),
        passwordIncludeDigitOrSpecialCharacter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** passwords must include either a digit or a special character. The default value is `false`.\n\n**Note:** Passwords cannot include angle brackets (`<` `>`) or spaces.',
            ),
          ),
        ),
        passwordIncludeLowerCase: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** passwords must include a lowercase letter. The default value is `false`.',
            ),
          ),
        ),
        passwordIncludeSpecialCharacter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** passwords must include a special character. The default value is `false`.\n\n**Note:** Passwords cannot include angle brackets (`<` `>`) or spaces.',
            ),
          ),
        ),
        passwordIncludeUpperCase: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** passwords must include an uppercase letter. The default value is `false`.',
            ),
          ),
        ),
        passwordStrengthType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of password strength. Possible values are:\n\n- `basic`: The minimum password length is 6 characters with no other password requirements.\n- `medium`: The minimum password length is 7 characters. Passwords must also have one uppercase letter, one lowercase letter, and one number or special character.\n- `strong`: The minimum password length is 9 characters. Passwords must also have one uppercase letter, one lowercase letter, one number, and one special character.\n- `custom`: This option enables you to customize password requirements, including the following properties:\n\n   - `minimumPasswordLength`\n   - `minimumPasswordAgeDays`\n   - `passwordIncludeDigit`\n   - `passwordIncludeDigitOrSpecialCharacter`\n   - `passwordIncludeLowerCase`\n   - `passwordIncludeSpecialCharacter`\n   - `passwordIncludeUpperCase`\n   - `questionsRequired`',
            ),
          ),
        ),
        passwordStrengthTypeMetadata: v.optional(AccountPasswordStrengthTypeSchema),
        questionsRequired: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of security questions required to confirm the user’s identity before the user can reset their password. The default value is `0`.',
            ),
          ),
        ),
        questionsRequiredMetadata: v.optional(AccountPasswordQuestionsRequiredSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSettingsTabs: t.procedure
    .input(v.object({ accountId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSettingsTabs: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        allowTabOrder: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** account users can set a tab order for the signing process.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        allowTabOrderMetadata: v.optional(SettingsMetadataSchema),
        approveDeclineTabsEnabled: v.optional(
          v.pipe(v.string(), v.description('When **true,** approve and decline tabs are enabled.')),
        ),
        approveDeclineTabsMetadata: v.optional(SettingsMetadataSchema),
        calculatedFieldsEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** [calculated fields](https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields) are enabled for tabs.',
            ),
          ),
        ),
        calculatedFieldsMetadata: v.optional(SettingsMetadataSchema),
        checkBoxTabsMetadata: v.optional(SettingsMetadataSchema),
        checkboxTabsEnabled: v.optional(
          v.pipe(v.string(), v.description('When **true,** checkbox tabs are enabled.')),
        ),
        currencyTabsEnabled: v.optional(v.pipe(v.string(), v.description(''))),
        currencyTabsMetadata: v.optional(SettingsMetadataSchema),
        dataFieldRegexEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** regular expressions are enabled for tabs that contain data fields.',
            ),
          ),
        ),
        dataFieldRegexMetadata: v.optional(SettingsMetadataSchema),
        dataFieldSizeEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** setting character limits for input fields is enabled.'),
          ),
        ),
        dataFieldSizeMetadata: v.optional(SettingsMetadataSchema),
        drawTabsEnabled: v.optional(v.pipe(v.string(), v.description(''))),
        drawTabsMetadata: v.optional(SettingsMetadataSchema),
        firstLastEmailTabsEnabled: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        firstLastEmailTabsMetadata: v.optional(SettingsMetadataSchema),
        listTabsEnabled: v.optional(
          v.pipe(v.string(), v.description('When **true,** list tabs are enabled.')),
        ),
        listTabsMetadata: v.optional(SettingsMetadataSchema),
        noteTabsEnabled: v.optional(
          v.pipe(v.string(), v.description('When **true,** note tabs are enabled.')),
        ),
        noteTabsMetadata: v.optional(SettingsMetadataSchema),
        prefillTabsEnabled: v.optional(v.pipe(v.string(), v.description(''))),
        prefillTabsMetadata: v.optional(SettingsMetadataSchema),
        radioTabsEnabled: v.optional(
          v.pipe(v.string(), v.description('When **true,** radio button tabs are enabled.')),
        ),
        radioTabsMetadata: v.optional(SettingsMetadataSchema),
        savingCustomTabsEnabled: v.optional(
          v.pipe(v.string(), v.description('When **true,** saving custom tabs is enabled.')),
        ),
        savingCustomTabsMetadata: v.optional(SettingsMetadataSchema),
        senderToChangeTabAssignmentsEnabled: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        senderToChangeTabAssignmentsMetadata: v.optional(SettingsMetadataSchema),
        sharedCustomTabsEnabled: v.optional(
          v.pipe(v.string(), v.description('When **true,** shared custom tabs are enabled.')),
        ),
        sharedCustomTabsMetadata: v.optional(SettingsMetadataSchema),
        tabDataLabelEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** [data\nlabels](https://support.docusign.com/en/videos/Data-Labels) are enabled.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        tabDataLabelMetadata: v.optional(SettingsMetadataSchema),
        tabLocationEnabled: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        tabLocationMetadata: v.optional(SettingsMetadataSchema),
        tabLockingEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** tab locking is enabled.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        tabLockingMetadata: v.optional(SettingsMetadataSchema),
        tabScaleEnabled: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        tabScaleMetadata: v.optional(SettingsMetadataSchema),
        tabTextFormattingEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** text formatting (such as font type, font size,\nfont color, bold, italic, and underline) is enabled for tabs that\nsupport formatting.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        tabTextFormattingMetadata: v.optional(SettingsMetadataSchema),
        textTabsEnabled: v.optional(
          v.pipe(v.string(), v.description('When **true,** text tabs are enabled.')),
        ),
        textTabsMetadata: v.optional(SettingsMetadataSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSharedAccess: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        count: v.optional(v.string()),
        envelopes_not_shared_user_status: v.optional(v.string()),
        folder_ids: v.optional(v.string()),
        item_type: v.optional(v.string()),
        search_text: v.optional(v.string()),
        shared: v.optional(v.string()),
        start_position: v.optional(v.string()),
        user_ids: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSharedAccess: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        item_type: v.optional(v.string()),
        preserve_existing_shared_access: v.optional(v.string()),
        user_ids: v.optional(v.string()),
        endPosition: v.optional(
          v.pipe(v.string(), v.description('The last index position in the result set. ')),
        ),
        errorDetails: v.optional(ErrorDetailsSchema),
        nextUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for the next chunk of records based on the search request. It is `null` if this is the last set of results for the search. ',
            ),
          ),
        ),
        previousUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for the prior chunk of records based on the search request. It is `null` if this is the first set of results for the search. ',
            ),
          ),
        ),
        resultSetSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of results in this response. Because you can filter which entries are included in the response, this value is always less than or equal to the `totalSetSize`.',
            ),
          ),
        ),
        sharedAccess: v.optional(
          v.pipe(
            v.array(MemberSharedItemsSchema),
            v.description(
              'A list of shared access information of envelope and templates for the users specified in the request.',
            ),
          ),
        ),
        startPosition: v.optional(
          v.pipe(
            v.string(),
            v.description('The starting index position of the current result set.'),
          ),
        ),
        totalSetSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The total number of items in the result set. This value is always greater than or equal to the value of `resultSetSize`.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSignatureProviders: t.procedure
    .input(v.object({ accountId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSignatures: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        stamp_format: v.optional(v.string()),
        stamp_name: v.optional(v.string()),
        stamp_type: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSignatures: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        accountSignatures: v.optional(v.pipe(v.array(AccountSignatureSchema), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdSignatures: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        decode_only: v.optional(v.string()),
        accountSignatures: v.optional(v.pipe(v.array(AccountSignatureSchema), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSignaturesSignatureId: t.procedure
    .input(v.object({ accountId: v.string(), signatureId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSignaturesSignatureId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        signatureId: v.string(),
        close_existing_signature: v.optional(v.string()),
        dateStampProperties: v.optional(DateStampPropertiesSchema),
        disallowUserResizeStamp: v.optional(
          v.pipe(v.string(), v.description('When **true,** users may not resize the stamp.')),
        ),
        externalID: v.optional(
          v.pipe(
            v.string(),
            v.description("Optionally specify an external identifier for the user's signature."),
          ),
        ),
        imageType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specificies the type of image. Valid values:\n\n- `stamp_image`\n- `signature_image`\n- `initials_image`',
            ),
          ),
        ),
        isDefault: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether the signature is the default signature for the user.',
            ),
          ),
        ),
        nrdsId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The National Association of Realtors (NAR) membership ID for a user who is a realtor.',
            ),
          ),
        ),
        nrdsLastName: v.optional(v.pipe(v.string(), v.description("The realtor's last name."))),
        phoneticName: v.optional(
          v.pipe(v.string(), v.description('The phonetic spelling of the `signatureName`.')),
        ),
        signatureFont: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The font type to use for the signature if the signature is not drawn. The following font styles  are supported. The quotes are to indicate that these values are strings, not `enums`.\n\n- `"1_DocuSign"`\n- `"2_DocuSign"`\n- `"3_DocuSign"`\n- `"4_DocuSign"`\n- `"5_DocuSign"`\n- `"6_DocuSign"`\n- `"7_DocuSign"`\n- `"8_DocuSign"`\n- `"Mistral"`\n- `"Rage Italic"`\n',
            ),
          ),
        ),
        signatureGroups: v.optional(v.pipe(v.array(SignatureGroupDefSchema), v.description(''))),
        signatureInitials: v.optional(
          v.pipe(v.string(), v.description("Specifies the user's signature in initials format.")),
        ),
        signatureName: v.optional(
          v.pipe(v.string(), v.description("Specifies the user's signature name.")),
        ),
        signatureType: v.optional(
          v.pipe(v.string(), v.description('Specifies the type of signature.')),
        ),
        signatureUsers: v.optional(v.pipe(v.array(SignatureUserDefSchema), v.description(''))),
        stampFormat: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The format of a stamp. Valid values are:\n\n- `NameHanko`: The stamp represents only the signer's name.\n- `NameDateHanko`: The stamp represents the signer's name and the date. ",
            ),
          ),
        ),
        stampSizeMM: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The physical height of the stamp image (in millimeters) that the stamp vendor recommends for displaying the image in PDF documents.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdSignaturesSignatureId: t.procedure
    .input(v.object({ accountId: v.string(), signatureId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSignaturesSignatureIdImageType: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        imageType: v.string(),
        signatureId: v.string(),
        include_chrome: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSignaturesSignatureIdImageType: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        imageType: v.string(),
        signatureId: v.string(),
        transparent_png: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdSignaturesSignatureIdImageType: t.procedure
    .input(v.object({ accountId: v.string(), imageType: v.string(), signatureId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSigningGroups: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        group_type: v.optional(v.string()),
        include_users: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSigningGroups: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        groups: v.optional(
          v.pipe(
            v.array(SigningGroupSchema),
            v.description('A collection group objects containing information about the groups.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdSigningGroups: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        groups: v.optional(
          v.pipe(
            v.array(SigningGroupSchema),
            v.description('A collection group objects containing information about the groups.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdSigningGroups: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        groups: v.optional(
          v.pipe(
            v.array(SigningGroupSchema),
            v.description('A collection group objects containing information about the groups.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSigningGroupsSigningGroupId: t.procedure
    .input(v.object({ accountId: v.string(), signingGroupId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSigningGroupsSigningGroupId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        signingGroupId: v.string(),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The UTC DateTime when the signing group was created. This property is read-only.',
            ),
          ),
        ),
        createdBy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the user who created the signing group. This property is read-only.',
            ),
          ),
        ),
        errorDetails: v.optional(ErrorDetailsSchema),
        groupEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address for the signing group. You can use a group email address to email all of the group members at the same time.',
            ),
          ),
        ),
        groupName: v.optional(v.pipe(v.string(), v.description('The name of the group.'))),
        groupType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of the group. The only valid value for this request is `sharedSigningGroup`.',
            ),
          ),
        ),
        modified: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The UTC DateTime when the signing group was last modified. This property is read-only.',
            ),
          ),
        ),
        modifiedBy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user ID (GUID) of the user who last modified this user record. This property is read-only.',
            ),
          ),
        ),
        users: v.optional(
          v.pipe(v.array(SigningGroupUserSchema), v.description('User management information.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSigningGroupsSigningGroupIdUsers: t.procedure
    .input(v.object({ accountId: v.string(), signingGroupId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdSigningGroupsSigningGroupIdUsers: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        signingGroupId: v.string(),
        users: v.optional(
          v.pipe(v.array(SigningGroupUserSchema), v.description('User management information.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdSigningGroupsSigningGroupIdUsers: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        signingGroupId: v.string(),
        users: v.optional(
          v.pipe(v.array(SigningGroupUserSchema), v.description('User management information.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdSupportedLanguages: t.procedure
    .input(v.object({ accountId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTabDefinitions: t.procedure
    .input(v.object({ accountId: v.string(), custom_tab_only: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTabDefinitions: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        anchor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional string that is used to auto-match tabs to strings located in the documents of an envelope.',
            ),
          ),
        ),
        anchorCaseSensitive: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This property controls how [anchor tabs][AnchorTabs] are placed. When **true,** the text string in a document must match the case of the `anchorString` property for an anchor tab to be created. The default value is **false.**\n\nFor example, when set to **true,** if the anchor string is `DocuSign`, then `DocuSign` will match but `Docusign`, `docusign`, `DoCuSiGn`, etc. will not match. When **false,** `DocuSign`, `Docusign`, `docusign`, `DoCuSiGn`, etc. will all match.\n\nThis functionality uses the following rules:\n\n- Unless punctuation is specified in the `anchorString`, this functionality ignores punctuation and the following characters:\n\n  $~><|^+=\n\n  For example, the `anchorString` `water` will match on the string `Fetch a pail of water.`\n\n- Strings embedded in other strings are ignored during the matching process.\n\n- In words that have dashes, the parts separated by dashes are treated as distinct words.\n\n  Example: If the anchor string is `forget`, then an anchor tab is placed on the `forget` in `forget-me-not`, even when `anchorMatchWholeWord` is set to **true.**\n\n- Letters with accent marks are treated as distinct characters from their unaccented counterparts.\n\n- For single-character anchor strings, if the two characters appear right next to each other in the document, a single anchor tab is placed for both of them.\n\n  Example: If the anchor string is `i`, then only one anchor tab is placed in `skiing`.\n\n- Unlike punctuation, numbers are not ignored when finding anchor words.\n\n  Example: If the anchor string is `cat`, then `-cat-` is matched but `1cat2` is not when `anchorMatchWholeWord` is set to **true** (its default value).\n\n**Note:** You can only specify the value of this property in POST requests.\n\n[AnchorTabs]: /docs/esign-rest-api/esign101/concepts/tabs/auto-place/',
            ),
          ),
        ),
        anchorHorizontalAlignment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This property controls how [anchor tabs][AnchorTabs] are aligned in relation to the anchor text. Possible values are :\n\n- `left`: Aligns the left side of the tab with the beginning of the first character of the matching anchor word. This is the default value.\n- `right`: Aligns the tab’s left side with the last character of the matching anchor word.\n\n**Note:** You can only specify the value of this property in POST requests.\n\n[AnchorTabs]: /docs/esign-rest-api/esign101/concepts/tabs/auto-place/\n',
            ),
          ),
        ),
        anchorIgnoreIfNotPresent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** this tab is ignored if the `anchorString` is not found in the document.',
            ),
          ),
        ),
        anchorMatchWholeWord: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the text string in a document must match the value of the `anchorString` property in its entirety for an [anchor tab][AnchorTab] to be created. The default value is **false.**\n\nFor example, when set to **true,** if the input is `man` then `man` will match but `manpower`, `fireman`, and `penmanship` will not. When **false,** if the input is `man` then `man`, `manpower`, `fireman`, and `penmanship` will all match.\n\nThis functionality uses the following rules:\n\n- Unless punctuation is specified in the `anchorString`, this functionality ignores punctuation and the following characters:\n\n  $~><|^+=\n\n  For example, the `anchorString` `water` will match on the string `Fetch a pail of water.`\n\n- Strings embedded in other strings are ignored during the matching process.\n\n- In words that have dashes, the parts separated by dashes are treated as distinct words.\n\n  Example: If the anchor string is `forget`, then an anchor tab is placed on the `forget` in `forget-me-not`, even when `anchorMatchWholeWord` is set to **true.**\n\n- Letters with accent marks are treated as distinct characters from their unaccented counterparts.\n\n- For single-character anchor strings, if the two characters appear right next to each other in the document, a single anchor tab is placed for both of them.\n\n  Example: If the anchor string is `i`, then only one anchor tab is placed in `skiing`.\n\n- Unlike punctuation, numbers are not ignored when finding anchor words.\n\n  Example: If the anchor string is `cat`, then `-cat-` is matched but `1cat2` is not when `anchorMatchWholeWord` is set to **true** (its default value).\n\n\n**Note:** You can only specify the value of this property in POST requests.\n\n[AnchorTab]: /docs/esign-rest-api/esign101/concepts/tabs/auto-place/\n',
            ),
          ),
        ),
        anchorUnits: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies units of the `anchorXOffset` and `anchorYOffset`. Valid units are:\n\n- `pixels` (default)\n- `inches`\n- `mms`\n- `cms`\n',
            ),
          ),
        ),
        anchorXOffset: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the X axis location of the tab in `anchorUnits` relative to the `anchorString`.\n',
            ),
          ),
        ),
        anchorYOffset: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the Y axis location of the tab in `anchorUnits` relative to the `anchorString`.\n',
            ),
          ),
        ),
        bold: v.optional(
          v.pipe(v.string(), v.description('When **true,** the information in the tab is bold.')),
        ),
        collaborative: v.optional(v.pipe(v.string(), v.description(''))),
        concealValueOnDocument: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the field appears normally while the recipient is adding or modifying the information in the field, but the data is not visible (the characters are hidden by asterisks) to any other signer or the sender.\n\nWhen an envelope is completed the information is only available to the sender through the Form Data link in the DocuSign Console. The information on the downloaded document remains masked by asterisks.\n\nThis setting applies only to text boxes and does not affect list boxes, radio buttons, or check boxes.',
            ),
          ),
        ),
        createdByDisplayName: v.optional(
          v.pipe(
            v.string(),
            v.description('The user name of the DocuSign user who created this object.'),
          ),
        ),
        createdByUserId: v.optional(
          v.pipe(
            v.string(),
            v.description('The userId of the DocuSign user who created this object.'),
          ),
        ),
        customTabId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The DocuSign generated custom tab ID for the custom tab to be applied. This can only be used when adding new tabs for a recipient. When used, the new tab inherits all the custom tab properties.',
            ),
          ),
        ),
        disableAutoSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** disables the auto sizing of single line text boxes in the signing screen when the signer enters data. If disabled users will only be able enter as much data as the text box can hold. By default this is false. This property only affects single line text boxes.',
            ),
          ),
        ),
        editable: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the custom tab is editable. Otherwise the custom tab cannot be modified.',
            ),
          ),
        ),
        font: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The font to be used for the tab value. Supported fonts include:\n\n- Default\n- Arial\n- ArialNarrow\n- Calibri\n- CourierNew\n- Garamond\n- Georgia\n- Helvetica\n- LucidaConsole\n- MSGothic\n- MSMincho\n- OCR-A\n- Tahoma\n- TimesNewRoman\n- Trebuchet\n- Verdana\n',
            ),
          ),
        ),
        fontColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The font color to use for the information in the tab. Possible values are: \n\n- Black\n- BrightBlue\n- BrightRed\n- DarkGreen\n- DarkRed\n- Gold\n- Green\n- NavyBlue\n- Purple\n- White\n',
            ),
          ),
        ),
        fontSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The font size used for the information in the tab. Possible values are:\n\n- Size7\n- Size8\n- Size9\n- Size10\n- Size11\n- Size12\n- Size14\n- Size16\n- Size18\n- Size20\n- Size22\n- Size24\n- Size26\n- Size28\n- Size36\n- Size48\n- Size72',
            ),
          ),
        ),
        height: v.optional(v.pipe(v.string(), v.description('The height of the tab in pixels.'))),
        includedInEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the tab is included in e-mails related to the envelope on which it exists. This applies to only specific tabs.',
            ),
          ),
        ),
        initialValue: v.optional(
          v.pipe(v.string(), v.description('The original value of the tab.')),
        ),
        italic: v.optional(
          v.pipe(v.string(), v.description('When **true,** the information in the tab is italic.')),
        ),
        items: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'If the tab is a list, this represents the values that are possible for the tab.',
            ),
          ),
        ),
        lastModified: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The UTC DateTime this object was last modified. This is in ISO 8601 format.',
            ),
          ),
        ),
        lastModifiedByDisplayName: v.optional(
          v.pipe(
            v.string(),
            v.description('The User Name of the DocuSign user who last modified this object.'),
          ),
        ),
        lastModifiedByUserId: v.optional(
          v.pipe(
            v.string(),
            v.description('The userId of the DocuSign user who last modified this object.'),
          ),
        ),
        localePolicy: v.optional(LocalePolicyTabSchema),
        locked: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** the signer cannot change the data of the custom tab.'),
          ),
        ),
        maxNumericalValue: v.optional(v.pipe(v.string(), v.description(''))),
        maximumLength: v.optional(
          v.pipe(
            v.string(),
            v.description('The maximum number of entry characters supported by the custom tab.'),
          ),
        ),
        mergeField: v.optional(MergeFieldSchema),
        minNumericalValue: v.optional(v.pipe(v.string(), v.description(''))),
        name: v.optional(v.pipe(v.string(), v.description(''))),
        numericalValue: v.optional(v.pipe(v.string(), v.description(''))),
        paymentItemCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If the custom tab is for a payment request, this is the external code for the item associated with the charge. For example, this might be your product id.\n\nExample: `SHAK1`\n\nMaximum Length: 100 characters.',
            ),
          ),
        ),
        paymentItemDescription: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If the custom tab is for a payment request, this is the description of the item associated with the charge.\n\nExample: `The Danish play by Shakespeare`\n\nMaximum Length: 100 characters.',
            ),
          ),
        ),
        paymentItemName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If the custom tab is for a payment request, this is the name of the item associated with the charge.\n\nMaximum Length: 100 characters.\n\nExample: `Hamlet`',
            ),
          ),
        ),
        requireAll: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true** and shared is true, information must be entered in this field to complete the envelope. ',
            ),
          ),
        ),
        requireInitialOnSharedChange: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional element for field markup. When **true,** the signer is required to initial when they modify a shared field.',
            ),
          ),
        ),
        required: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** the signer is required to fill out this tab.'),
          ),
        ),
        scaleValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sets the size of the tab. This field accepts values from `0.5` to `1.0`, where `1.0` represents full size and `0.5` is 50% of full size.',
            ),
          ),
        ),
        selected: v.optional(
          v.pipe(v.string(), v.description('When **true,** the radio button is selected.')),
        ),
        shared: v.optional(
          v.pipe(v.string(), v.description('When **true,** this custom tab is shared.')),
        ),
        signatureProviderId: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        stampType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of stamp. Valid values are:\n\n- `signature`: A signature image. This is the default value.\n- `stamp`: A stamp image.\n- null',
            ),
          ),
        ),
        stampTypeMetadata: v.optional(PropertyMetadataSchema),
        tabLabel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The label associated with the tab. This value may be an empty string.\nIf no value is provided, the tab type is used as the value.\n\nMaximum Length: 500 characters.\n',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of this tab. Values are: Approve, CheckBox, Company, Date, DateSigned,\tDecline, Email,\tEmailAddress, EnvelopeId, FirstName, Formula, FullName,\tInitialHere, InitialHereOptional, LastName, List, Note, Number,\tRadio, SignerAttachment, SignHere, SignHereOptional, Ssn, Text, Title, Zip5, or Zip5Dash4.',
            ),
          ),
        ),
        underline: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** the information in the tab is underlined.'),
          ),
        ),
        validationMessage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The message displayed if the custom tab fails input validation (either custom of embedded).',
            ),
          ),
        ),
        validationPattern: v.optional(
          v.pipe(
            v.string(),
            v.description('A regular expression used to validate input for the tab.'),
          ),
        ),
        validationType: v.optional(v.pipe(v.string(), v.description(''))),
        width: v.optional(v.pipe(v.string(), v.description('The width of the tab in pixels.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTabDefinitionsCustomTabId: t.procedure
    .input(v.object({ accountId: v.string(), customTabId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTabDefinitionsCustomTabId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        customTabId: v.string(),
        anchor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional string that is used to auto-match tabs to strings located in the documents of an envelope.',
            ),
          ),
        ),
        anchorCaseSensitive: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This property controls how [anchor tabs][AnchorTabs] are placed. When **true,** the text string in a document must match the case of the `anchorString` property for an anchor tab to be created. The default value is **false.**\n\nFor example, when set to **true,** if the anchor string is `DocuSign`, then `DocuSign` will match but `Docusign`, `docusign`, `DoCuSiGn`, etc. will not match. When **false,** `DocuSign`, `Docusign`, `docusign`, `DoCuSiGn`, etc. will all match.\n\nThis functionality uses the following rules:\n\n- Unless punctuation is specified in the `anchorString`, this functionality ignores punctuation and the following characters:\n\n  $~><|^+=\n\n  For example, the `anchorString` `water` will match on the string `Fetch a pail of water.`\n\n- Strings embedded in other strings are ignored during the matching process.\n\n- In words that have dashes, the parts separated by dashes are treated as distinct words.\n\n  Example: If the anchor string is `forget`, then an anchor tab is placed on the `forget` in `forget-me-not`, even when `anchorMatchWholeWord` is set to **true.**\n\n- Letters with accent marks are treated as distinct characters from their unaccented counterparts.\n\n- For single-character anchor strings, if the two characters appear right next to each other in the document, a single anchor tab is placed for both of them.\n\n  Example: If the anchor string is `i`, then only one anchor tab is placed in `skiing`.\n\n- Unlike punctuation, numbers are not ignored when finding anchor words.\n\n  Example: If the anchor string is `cat`, then `-cat-` is matched but `1cat2` is not when `anchorMatchWholeWord` is set to **true** (its default value).\n\n**Note:** You can only specify the value of this property in POST requests.\n\n[AnchorTabs]: /docs/esign-rest-api/esign101/concepts/tabs/auto-place/',
            ),
          ),
        ),
        anchorHorizontalAlignment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This property controls how [anchor tabs][AnchorTabs] are aligned in relation to the anchor text. Possible values are :\n\n- `left`: Aligns the left side of the tab with the beginning of the first character of the matching anchor word. This is the default value.\n- `right`: Aligns the tab’s left side with the last character of the matching anchor word.\n\n**Note:** You can only specify the value of this property in POST requests.\n\n[AnchorTabs]: /docs/esign-rest-api/esign101/concepts/tabs/auto-place/\n',
            ),
          ),
        ),
        anchorIgnoreIfNotPresent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** this tab is ignored if the `anchorString` is not found in the document.',
            ),
          ),
        ),
        anchorMatchWholeWord: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the text string in a document must match the value of the `anchorString` property in its entirety for an [anchor tab][AnchorTab] to be created. The default value is **false.**\n\nFor example, when set to **true,** if the input is `man` then `man` will match but `manpower`, `fireman`, and `penmanship` will not. When **false,** if the input is `man` then `man`, `manpower`, `fireman`, and `penmanship` will all match.\n\nThis functionality uses the following rules:\n\n- Unless punctuation is specified in the `anchorString`, this functionality ignores punctuation and the following characters:\n\n  $~><|^+=\n\n  For example, the `anchorString` `water` will match on the string `Fetch a pail of water.`\n\n- Strings embedded in other strings are ignored during the matching process.\n\n- In words that have dashes, the parts separated by dashes are treated as distinct words.\n\n  Example: If the anchor string is `forget`, then an anchor tab is placed on the `forget` in `forget-me-not`, even when `anchorMatchWholeWord` is set to **true.**\n\n- Letters with accent marks are treated as distinct characters from their unaccented counterparts.\n\n- For single-character anchor strings, if the two characters appear right next to each other in the document, a single anchor tab is placed for both of them.\n\n  Example: If the anchor string is `i`, then only one anchor tab is placed in `skiing`.\n\n- Unlike punctuation, numbers are not ignored when finding anchor words.\n\n  Example: If the anchor string is `cat`, then `-cat-` is matched but `1cat2` is not when `anchorMatchWholeWord` is set to **true** (its default value).\n\n\n**Note:** You can only specify the value of this property in POST requests.\n\n[AnchorTab]: /docs/esign-rest-api/esign101/concepts/tabs/auto-place/\n',
            ),
          ),
        ),
        anchorUnits: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies units of the `anchorXOffset` and `anchorYOffset`. Valid units are:\n\n- `pixels` (default)\n- `inches`\n- `mms`\n- `cms`\n',
            ),
          ),
        ),
        anchorXOffset: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the X axis location of the tab in `anchorUnits` relative to the `anchorString`.\n',
            ),
          ),
        ),
        anchorYOffset: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the Y axis location of the tab in `anchorUnits` relative to the `anchorString`.\n',
            ),
          ),
        ),
        bold: v.optional(
          v.pipe(v.string(), v.description('When **true,** the information in the tab is bold.')),
        ),
        collaborative: v.optional(v.pipe(v.string(), v.description(''))),
        concealValueOnDocument: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the field appears normally while the recipient is adding or modifying the information in the field, but the data is not visible (the characters are hidden by asterisks) to any other signer or the sender.\n\nWhen an envelope is completed the information is only available to the sender through the Form Data link in the DocuSign Console. The information on the downloaded document remains masked by asterisks.\n\nThis setting applies only to text boxes and does not affect list boxes, radio buttons, or check boxes.',
            ),
          ),
        ),
        createdByDisplayName: v.optional(
          v.pipe(
            v.string(),
            v.description('The user name of the DocuSign user who created this object.'),
          ),
        ),
        createdByUserId: v.optional(
          v.pipe(
            v.string(),
            v.description('The userId of the DocuSign user who created this object.'),
          ),
        ),
        disableAutoSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** disables the auto sizing of single line text boxes in the signing screen when the signer enters data. If disabled users will only be able enter as much data as the text box can hold. By default this is false. This property only affects single line text boxes.',
            ),
          ),
        ),
        editable: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the custom tab is editable. Otherwise the custom tab cannot be modified.',
            ),
          ),
        ),
        font: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The font to be used for the tab value. Supported fonts include:\n\n- Default\n- Arial\n- ArialNarrow\n- Calibri\n- CourierNew\n- Garamond\n- Georgia\n- Helvetica\n- LucidaConsole\n- MSGothic\n- MSMincho\n- OCR-A\n- Tahoma\n- TimesNewRoman\n- Trebuchet\n- Verdana\n',
            ),
          ),
        ),
        fontColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The font color to use for the information in the tab. Possible values are: \n\n- Black\n- BrightBlue\n- BrightRed\n- DarkGreen\n- DarkRed\n- Gold\n- Green\n- NavyBlue\n- Purple\n- White\n',
            ),
          ),
        ),
        fontSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The font size used for the information in the tab. Possible values are:\n\n- Size7\n- Size8\n- Size9\n- Size10\n- Size11\n- Size12\n- Size14\n- Size16\n- Size18\n- Size20\n- Size22\n- Size24\n- Size26\n- Size28\n- Size36\n- Size48\n- Size72',
            ),
          ),
        ),
        height: v.optional(v.pipe(v.string(), v.description('The height of the tab in pixels.'))),
        includedInEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the tab is included in e-mails related to the envelope on which it exists. This applies to only specific tabs.',
            ),
          ),
        ),
        initialValue: v.optional(
          v.pipe(v.string(), v.description('The original value of the tab.')),
        ),
        italic: v.optional(
          v.pipe(v.string(), v.description('When **true,** the information in the tab is italic.')),
        ),
        items: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'If the tab is a list, this represents the values that are possible for the tab.',
            ),
          ),
        ),
        lastModified: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The UTC DateTime this object was last modified. This is in ISO 8601 format.',
            ),
          ),
        ),
        lastModifiedByDisplayName: v.optional(
          v.pipe(
            v.string(),
            v.description('The User Name of the DocuSign user who last modified this object.'),
          ),
        ),
        lastModifiedByUserId: v.optional(
          v.pipe(
            v.string(),
            v.description('The userId of the DocuSign user who last modified this object.'),
          ),
        ),
        localePolicy: v.optional(LocalePolicyTabSchema),
        locked: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** the signer cannot change the data of the custom tab.'),
          ),
        ),
        maxNumericalValue: v.optional(v.pipe(v.string(), v.description(''))),
        maximumLength: v.optional(
          v.pipe(
            v.string(),
            v.description('The maximum number of entry characters supported by the custom tab.'),
          ),
        ),
        mergeField: v.optional(MergeFieldSchema),
        minNumericalValue: v.optional(v.pipe(v.string(), v.description(''))),
        name: v.optional(v.pipe(v.string(), v.description(''))),
        numericalValue: v.optional(v.pipe(v.string(), v.description(''))),
        paymentItemCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If the custom tab is for a payment request, this is the external code for the item associated with the charge. For example, this might be your product id.\n\nExample: `SHAK1`\n\nMaximum Length: 100 characters.',
            ),
          ),
        ),
        paymentItemDescription: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If the custom tab is for a payment request, this is the description of the item associated with the charge.\n\nExample: `The Danish play by Shakespeare`\n\nMaximum Length: 100 characters.',
            ),
          ),
        ),
        paymentItemName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If the custom tab is for a payment request, this is the name of the item associated with the charge.\n\nMaximum Length: 100 characters.\n\nExample: `Hamlet`',
            ),
          ),
        ),
        requireAll: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true** and shared is true, information must be entered in this field to complete the envelope. ',
            ),
          ),
        ),
        requireInitialOnSharedChange: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional element for field markup. When **true,** the signer is required to initial when they modify a shared field.',
            ),
          ),
        ),
        required: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** the signer is required to fill out this tab.'),
          ),
        ),
        scaleValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sets the size of the tab. This field accepts values from `0.5` to `1.0`, where `1.0` represents full size and `0.5` is 50% of full size.',
            ),
          ),
        ),
        selected: v.optional(
          v.pipe(v.string(), v.description('When **true,** the radio button is selected.')),
        ),
        shared: v.optional(
          v.pipe(v.string(), v.description('When **true,** this custom tab is shared.')),
        ),
        signatureProviderId: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        stampType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of stamp. Valid values are:\n\n- `signature`: A signature image. This is the default value.\n- `stamp`: A stamp image.\n- null',
            ),
          ),
        ),
        stampTypeMetadata: v.optional(PropertyMetadataSchema),
        tabLabel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The label associated with the tab. This value may be an empty string.\nIf no value is provided, the tab type is used as the value.\n\nMaximum Length: 500 characters.\n',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of this tab. Values are: Approve, CheckBox, Company, Date, DateSigned,\tDecline, Email,\tEmailAddress, EnvelopeId, FirstName, Formula, FullName,\tInitialHere, InitialHereOptional, LastName, List, Note, Number,\tRadio, SignerAttachment, SignHere, SignHereOptional, Ssn, Text, Title, Zip5, or Zip5Dash4.',
            ),
          ),
        ),
        underline: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** the information in the tab is underlined.'),
          ),
        ),
        validationMessage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The message displayed if the custom tab fails input validation (either custom of embedded).',
            ),
          ),
        ),
        validationPattern: v.optional(
          v.pipe(
            v.string(),
            v.description('A regular expression used to validate input for the tab.'),
          ),
        ),
        validationType: v.optional(v.pipe(v.string(), v.description(''))),
        width: v.optional(v.pipe(v.string(), v.description('The width of the tab in pixels.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTabDefinitionsCustomTabId: t.procedure
    .input(v.object({ accountId: v.string(), customTabId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplates: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        count: v.optional(v.string()),
        created_from_date: v.optional(v.string()),
        created_to_date: v.optional(v.string()),
        folder_ids: v.optional(v.string()),
        folder_types: v.optional(v.string()),
        from_date: v.optional(v.string()),
        include: v.optional(v.string()),
        is_deleted_template_only: v.optional(v.string()),
        is_download: v.optional(v.string()),
        modified_from_date: v.optional(v.string()),
        modified_to_date: v.optional(v.string()),
        order: v.optional(v.string()),
        order_by: v.optional(v.string()),
        search_fields: v.optional(v.string()),
        search_text: v.optional(v.string()),
        shared_by_me: v.optional(v.string()),
        start_position: v.optional(v.string()),
        template_ids: v.optional(v.string()),
        to_date: v.optional(v.string()),
        used_from_date: v.optional(v.string()),
        used_to_date: v.optional(v.string()),
        user_filter: v.optional(v.string()),
        user_id: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTemplates: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        accessControlListBase64: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        allowComments: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** users can add comments to the documents in the envelope. For example, if a signer has a question about the text in the document, they can add a comment to the document.',
            ),
          ),
        ),
        allowMarkup: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the Document Markup feature is enabled.\n\n**Note:**  To use this feature, Document Markup must be enabled at both the account and envelope levels. Only Admin users can change this setting at the account level.\n',
            ),
          ),
        ),
        allowReassign: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the recipient can redirect an envelope to a more appropriate recipient.',
            ),
          ),
        ),
        allowViewHistory: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** recipients can view the history of the envelope.'),
          ),
        ),
        anySigner: v.optional(
          v.pipe(
            v.string(),
            v.description('Deprecated. This feature has been replaced by signing groups.'),
          ),
        ),
        asynchronous: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the envelope is queued for\nprocessing and the value of the `status` property\nis set to `Processing`. Additionally, GET status\ncalls return `Processing` until completed.\n\n\n**Note:** A `transactionId` is required for this\ncall to work correctly. When the envelope is\ncreated, the status is `Processing` and an\n`envelopeId` is not returned in the response. To\nget the `envelopeId`, use a GET envelope query by\nusing the\n[transactionId](/docs/esign-rest-api/reference/envelopes/envelopes/create/) or by checking the\nConnect notification.',
            ),
          ),
        ),
        attachmentsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contains a URL for retrieving the attachments that are associated with the envelope.',
            ),
          ),
        ),
        authoritativeCopy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** marks all of the documents in the envelope as authoritative copies.\n\n**Note:** You can override this value for a specific document. For example, you can set the `authoritativeCopy` property to **true** at the envelope level, but turn it off for a single document by setting the `authoritativeCopy` property for the document to **false.**',
            ),
          ),
        ),
        authoritativeCopyDefault: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The default `authoritativeCopy` setting for documents in this envelope that do not have `authoritativeCopy` set.\nIf this property is not set, each document defaults to the envelope's `authoritativeCopy`.",
            ),
          ),
        ),
        autoMatch: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'By default, templates that have been used within\nthe last 60 days are included in auto-matching.\n\nBy explicitly setting `autoMatch`,\nyou can permanently include or exclude the template\nin auto matching.\n\nWhen **true** the template is included in auto-matching\nregardless of when it was last used.\n\nWhen **false** the template is never included in auto-matching.',
            ),
          ),
        ),
        autoMatchSpecifiedByUser: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the template has been explicitly included in or excluded from auto-matching. The default is false.\nThis is a read-only property.',
            ),
          ),
        ),
        autoNavigation: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** autonavigation is set for the recipient.\n'),
          ),
        ),
        brandId: v.optional(v.pipe(v.string(), v.description('The ID of the brand.'))),
        brandLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the `brandId` for the envelope is locked and senders cannot change the brand used for the envelope.',
            ),
          ),
        ),
        burnDefaultTabData: v.optional(v.pipe(v.string(), v.description(''))),
        certificateUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving certificate information.')),
        ),
        completedDateTime: v.optional(
          v.pipe(v.string(), v.description('Specifies the date and time this item was completed.')),
        ),
        copyRecipientData: v.optional(v.pipe(v.string(), v.description(''))),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description('The UTC DateTime when the workspace user authorization was created.'),
          ),
        ),
        createdDateTime: v.optional(
          v.pipe(v.string(), v.description('The UTC DateTime when the item was created.')),
        ),
        customFields: v.optional(AccountCustomFieldsSchema),
        customFieldsUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving custom fields.')),
        ),
        declinedDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date and time the recipient declined the document. This property is read-only.',
            ),
          ),
        ),
        deletedDateTime: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        deliveredDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date and time that the envelope was delivered to the recipient. This property is read-only.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A sender-defined description of the line item.\n')),
        ),
        disableResponsiveDocument: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** responsive documents are disabled for the envelope.'),
          ),
        ),
        documentBase64: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The document's bytes. This field can be used to include a base64 version of the document bytes within an envelope definition instead of sending the document using a multi-part HTTP request. The maximum document size is smaller if this field is used due to the overhead of the base64 encoding.",
            ),
          ),
        ),
        documents: v.optional(
          v.pipe(
            v.array(DocumentSchema),
            v.description(
              'A complex element that contains details about the documents associated with the envelope.',
            ),
          ),
        ),
        documentsCombinedUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for retrieving all of the documents associated with the envelope as a single PDF file.',
            ),
          ),
        ),
        documentsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for retrieving all of the documents associated with the envelope as separate files.',
            ),
          ),
        ),
        emailBlurb: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is the same as the email body. If the sender enters an email blurb, it is included in the email body for all envelope recipients.',
            ),
          ),
        ),
        emailSettings: v.optional(EmailSettingsSchema),
        emailSubject: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The subject line of the email message that is sent to all recipients.\n\nFor information about adding merge field information to the email subject, see [Template Email Subject Merge Fields](/docs/esign-rest-api/reference/templates/templates/create/#template-email-subject-merge-fields).\n\n**Note:** The subject line is limited to 100 characters, including any merged fields.It is not truncated. It is an error if the text is longer than 100 characters.\n',
            ),
          ),
        ),
        enableWetSign: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the signer is allowed to print the document and sign it on paper.',
            ),
          ),
        ),
        enforceSignerVisibility: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** signers can only view the documents on which they have tabs. Recipients that have an administrative role (Agent, Editor, or Intermediaries) or informational role (Certified Deliveries or Carbon Copies) can always see all of the documents in an envelope, unless they are specifically excluded by using this setting when an envelope is sent. Documents that do not have tabs are always visible to all recipients, unless they are specifically excluded by using this setting when an envelope is sent.\n\n**Note:** To use this functionality, [Document Visibility][docviz] must be enabled for the account by making the account setting `allowDocumentVisibility` **true.**\n\n[docviz]: /docs/esign-rest-api/reference/envelopes/envelopedocumentvisibility/',
            ),
          ),
        ),
        envelopeAttachments: v.optional(
          v.pipe(
            v.array(AttachmentSchema),
            v.description(
              'An array of attachment objects that provide information about the attachments that are associated with the envelope.',
            ),
          ),
        ),
        envelopeCustomMetadata: v.optional(EnvelopeCustomMetadataSchema),
        envelopeDocuments: v.optional(
          v.pipe(
            v.array(EnvelopeDocumentSchema),
            v.description(
              'An array containing information about the documents that are included in the envelope.',
            ),
          ),
        ),
        envelopeId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The envelope ID of an envelope that you want to use as\nthe basis for the template. The state of the envelope\ncan be `draft`, `sent`, or `completed`.\n\n',
            ),
          ),
        ),
        envelopeIdStamping: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** [Envelope ID Stamping](https://support.docusign.com/en/guides/ndse-user-guide-set-advanced-document-options) is enabled.\nAfter a document or attachment is stamped with an Envelope ID,\nthe ID is seen by all recipients\nand becomes a permanent part of the document\nand cannot be removed.',
            ),
          ),
        ),
        envelopeLocation: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        envelopeMetadata: v.optional(EnvelopeMetadataSchema),
        envelopeUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving the envelope or envelopes.')),
        ),
        expireAfter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        expireDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        expireEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        externalEnvelopeId: v.optional(
          v.pipe(v.string(), v.description('May contain an external identifier for the envelope.')),
        ),
        favoritedByMe: v.optional(v.pipe(v.string(), v.description(''))),
        folderId: v.optional(v.pipe(v.string(), v.description('The ID of the folder.'))),
        folderIds: v.optional(v.pipe(v.array(v.string()), v.description(''))),
        folderName: v.optional(v.pipe(v.string(), v.description(''))),
        folders: v.optional(
          v.pipe(v.array(FolderSchema), v.description('A list of folder objects.')),
        ),
        hasComments: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that users have added comments to the envelope.',
            ),
          ),
        ),
        hasFormDataChanged: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the data collected through form fields on a document has changed.',
            ),
          ),
        ),
        hasWavFile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that a .wav file used for voice authentication is included in the envelope. ',
            ),
          ),
        ),
        holder: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        initialSentDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time the envelope was initially sent.')),
        ),
        is21CFRPart11: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates compliance with United States Food and Drug Administration (FDA) regulations on electronic records and electronic signatures (ERES).',
            ),
          ),
        ),
        isDocGenTemplate: v.optional(v.pipe(v.string(), v.description(''))),
        isDynamicEnvelope: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** indicates that the envelope is a dynamic envelope.'),
          ),
        ),
        isSignatureProviderEnvelope: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the envelope is a signature-provided envelope.',
            ),
          ),
        ),
        lastModified: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The UTC date and time that the comment was last updated.\n\n**Note:** This can only be done by the creator.',
            ),
          ),
        ),
        lastModifiedBy: v.optional(UserInfoSchema),
        lastModifiedDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the item was last modified.')),
        ),
        lastUsed: v.optional(v.pipe(v.string(), v.description(''))),
        location: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        lockInformation: v.optional(EnvelopeLocksSchema),
        messageLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** prevents senders from changing the contents of `emailBlurb` and `emailSubject` properties for the envelope. \n\nAdditionally, this prevents users from making changes to the contents of `emailBlurb` and `emailSubject` properties when correcting envelopes. \n\nHowever, if the `messageLock` node is set to **true** and the `emailSubject` property is empty, senders and correctors are able to add a subject to the envelope.',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description(''))),
        newPassword: v.optional(v.pipe(v.string(), v.description("The user's new password."))),
        notification: v.optional(NotificationSchema),
        notificationUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving notifications.')),
        ),
        owner: v.optional(UserInfoSchema),
        pageCount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An integer value specifying the number of document pages in the template. ',
            ),
          ),
        ),
        password: v.optional(
          v.pipe(v.string(), v.description("The user's encrypted password hash.")),
        ),
        passwordProtected: v.optional(v.pipe(v.string(), v.description(''))),
        powerForm: v.optional(PowerFormSchema),
        powerForms: v.optional(
          v.pipe(v.array(PowerFormSchema), v.description('An array of PowerForm objects.')),
        ),
        purgeCompletedDate: v.optional(
          v.pipe(v.string(), v.description('The date that a purge was completed.')),
        ),
        purgeRequestDate: v.optional(
          v.pipe(v.string(), v.description('The date that a purge was requested.')),
        ),
        purgeState: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Shows the current purge state for the envelope. Valid values:\n\n- `unpurged`: There has been no successful request to purge documents.\n- `documents_queued`: The envelope documents have been added to the purge queue, but have not been purged.\n- `documents_dequeued`: The envelope documents have been taken out of the purge queue.\n- `documents_purged`: The envelope documents have been successfully purged.\n- `documents_and_metadata_queued`: The envelope documents and metadata have been added to the purge queue, but have not yet been purged.\n- `documents_and_metadata_purged`: The envelope documents and metadata have been successfully purged.\n- `documents_and_metadata_and_redact_queued`: The envelope documents and metadata have been added to the purge queue, but have not yet been purged, nor has personal information been redacted.\n- `documents_and_metadata_and_redact_purged`: The envelope documents and metadata have been successfully purged, and personal information has been redacted.\n\n**Related topics**\n\n- [Purging documents (eSingature Concepts)](/docs/esign-rest-api/esign101/concepts/documents/purging/)\n- [Purging documents in an envelope (blog post)](https://www.docusign.com/blog/developers/purging-documents-envelope)\n\n',
            ),
          ),
        ),
        recipients: v.optional(EnvelopeRecipientsSchema),
        recipientsLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** prevents senders from changing, correcting, or deleting the recipient information for the envelope.',
            ),
          ),
        ),
        recipientsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contains a URI for an endpoint that you can use to retrieve the recipients.',
            ),
          ),
        ),
        sender: v.optional(UserInfoSchema),
        sentDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The UTC DateTime when the envelope was sent. This property is read-only.',
            ),
          ),
        ),
        shared: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates the template is shared with the **Everyone** group,\nwhich includes all users on the account.\n\nWhen **false,** the template is shared only with the groups you specify.\n',
            ),
          ),
        ),
        signerCanSignOnMobile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** recipients can sign on a mobile device.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        signingLocation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the physical location where the signing takes place. It can have two enumeration values; `inPerson` and `online`. The default value is `online`.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates the envelope status. Valid values are:\n\n* `completed`: The recipients have finished working with the envelope: the documents are signed and all required tabs are filled in.\n* `created`: The envelope is created as a draft. It can be modified and sent later.\n* `declined`: The envelope has been declined by the recipients.\n* `delivered`: The envelope has been delivered to the recipients.\n* `sent`: The envelope will be sent to the recipients after the envelope is created.\n* `signed`: The envelope has been signed by the recipients.\n* `voided`: The envelope is no longer valid and recipients cannot access or sign the envelope.\n',
            ),
          ),
        ),
        statusChangedDateTime: v.optional(
          v.pipe(v.string(), v.description('The data and time that the status changed.')),
        ),
        statusDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The DateTime that the envelope changed status (i.e. was created or sent.)',
            ),
          ),
        ),
        templateId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the template. If this is not provided, DocuSign will generate a value. ',
            ),
          ),
        ),
        templatesUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving the templates.')),
        ),
        transactionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              " Used to identify an envelope.\n\n The ID is a sender-generated value and is valid in the DocuSign system for 7 days.\n It is recommended that a transaction ID is used for offline\n signing to ensure that an envelope is not sent multiple times.\n The `transactionId` property can be used determine an envelope's\n status (i.e. was it created or not) in cases where the internet c\n onnection was lost before the envelope status was returned.",
            ),
          ),
        ),
        uri: v.optional(v.pipe(v.string(), v.description('A URI containing the user ID.'))),
        useDisclosure: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When **true,** the disclosure is shown to recipients in accordance with the account's Electronic Record and Signature Disclosure frequency setting. When **false,** the Electronic Record and Signature Disclosure is not shown to any envelope recipients. \n\nIf the `useDisclosure` property is not set, then the account's normal disclosure setting is used and the value of the `useDisclosure` property is not returned in responses when getting envelope information.",
            ),
          ),
        ),
        voidedDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('The date and time the envelope or template was voided.'),
          ),
        ),
        voidedReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason the envelope or template was voided.\n\n**Note:** The string is truncated to the first 200 characters.\n',
            ),
          ),
        ),
        workflow: v.optional(WorkflowSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateId: t.procedure
    .input(
      v.object({ accountId: v.string(), templateId: v.string(), include: v.optional(v.string()) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        accessControlListBase64: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        allowComments: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** users can add comments to the documents in the envelope. For example, if a signer has a question about the text in the document, they can add a comment to the document.',
            ),
          ),
        ),
        allowMarkup: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the Document Markup feature is enabled.\n\n**Note:**  To use this feature, Document Markup must be enabled at both the account and envelope levels. Only Admin users can change this setting at the account level.\n',
            ),
          ),
        ),
        allowReassign: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the recipient can redirect an envelope to a more appropriate recipient.',
            ),
          ),
        ),
        allowViewHistory: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** recipients can view the history of the envelope.'),
          ),
        ),
        anySigner: v.optional(
          v.pipe(
            v.string(),
            v.description('Deprecated. This feature has been replaced by signing groups.'),
          ),
        ),
        asynchronous: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the envelope is queued for\nprocessing and the value of the `status` property\nis set to `Processing`. Additionally, GET status\ncalls return `Processing` until completed.\n\n\n**Note:** A `transactionId` is required for this\ncall to work correctly. When the envelope is\ncreated, the status is `Processing` and an\n`envelopeId` is not returned in the response. To\nget the `envelopeId`, use a GET envelope query by\nusing the\n[transactionId](/docs/esign-rest-api/reference/envelopes/envelopes/create/) or by checking the\nConnect notification.',
            ),
          ),
        ),
        attachmentsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contains a URL for retrieving the attachments that are associated with the envelope.',
            ),
          ),
        ),
        authoritativeCopy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** marks all of the documents in the envelope as authoritative copies.\n\n**Note:** You can override this value for a specific document. For example, you can set the `authoritativeCopy` property to **true** at the envelope level, but turn it off for a single document by setting the `authoritativeCopy` property for the document to **false.**',
            ),
          ),
        ),
        authoritativeCopyDefault: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The default `authoritativeCopy` setting for documents in this envelope that do not have `authoritativeCopy` set.\nIf this property is not set, each document defaults to the envelope's `authoritativeCopy`.",
            ),
          ),
        ),
        autoMatch: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'By default, templates that have been used within\nthe last 60 days are included in auto-matching.\n\nBy explicitly setting `autoMatch`,\nyou can permanently include or exclude the template\nin auto matching.\n\nWhen **true** the template is included in auto-matching\nregardless of when it was last used.\n\nWhen **false** the template is never included in auto-matching.',
            ),
          ),
        ),
        autoMatchSpecifiedByUser: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the template has been explicitly included in or excluded from auto-matching. The default is false.\nThis is a read-only property.',
            ),
          ),
        ),
        autoNavigation: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** autonavigation is set for the recipient.\n'),
          ),
        ),
        brandId: v.optional(v.pipe(v.string(), v.description('The ID of the brand.'))),
        brandLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the `brandId` for the envelope is locked and senders cannot change the brand used for the envelope.',
            ),
          ),
        ),
        burnDefaultTabData: v.optional(v.pipe(v.string(), v.description(''))),
        certificateUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving certificate information.')),
        ),
        completedDateTime: v.optional(
          v.pipe(v.string(), v.description('Specifies the date and time this item was completed.')),
        ),
        copyRecipientData: v.optional(v.pipe(v.string(), v.description(''))),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description('The UTC DateTime when the workspace user authorization was created.'),
          ),
        ),
        createdDateTime: v.optional(
          v.pipe(v.string(), v.description('The UTC DateTime when the item was created.')),
        ),
        customFields: v.optional(AccountCustomFieldsSchema),
        customFieldsUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving custom fields.')),
        ),
        declinedDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date and time the recipient declined the document. This property is read-only.',
            ),
          ),
        ),
        deletedDateTime: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        deliveredDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date and time that the envelope was delivered to the recipient. This property is read-only.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A sender-defined description of the line item.\n')),
        ),
        disableResponsiveDocument: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** responsive documents are disabled for the envelope.'),
          ),
        ),
        documentBase64: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The document's bytes. This field can be used to include a base64 version of the document bytes within an envelope definition instead of sending the document using a multi-part HTTP request. The maximum document size is smaller if this field is used due to the overhead of the base64 encoding.",
            ),
          ),
        ),
        documents: v.optional(
          v.pipe(
            v.array(DocumentSchema),
            v.description(
              'A complex element that contains details about the documents associated with the envelope.',
            ),
          ),
        ),
        documentsCombinedUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for retrieving all of the documents associated with the envelope as a single PDF file.',
            ),
          ),
        ),
        documentsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for retrieving all of the documents associated with the envelope as separate files.',
            ),
          ),
        ),
        emailBlurb: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is the same as the email body. If the sender enters an email blurb, it is included in the email body for all envelope recipients.',
            ),
          ),
        ),
        emailSettings: v.optional(EmailSettingsSchema),
        emailSubject: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The subject line of the email message that is sent to all recipients.\n\nFor information about adding merge field information to the email subject, see [Template Email Subject Merge Fields](/docs/esign-rest-api/reference/templates/templates/create/#template-email-subject-merge-fields).\n\n**Note:** The subject line is limited to 100 characters, including any merged fields.It is not truncated. It is an error if the text is longer than 100 characters.\n',
            ),
          ),
        ),
        enableWetSign: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the signer is allowed to print the document and sign it on paper.',
            ),
          ),
        ),
        enforceSignerVisibility: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** signers can only view the documents on which they have tabs. Recipients that have an administrative role (Agent, Editor, or Intermediaries) or informational role (Certified Deliveries or Carbon Copies) can always see all of the documents in an envelope, unless they are specifically excluded by using this setting when an envelope is sent. Documents that do not have tabs are always visible to all recipients, unless they are specifically excluded by using this setting when an envelope is sent.\n\n**Note:** To use this functionality, [Document Visibility][docviz] must be enabled for the account by making the account setting `allowDocumentVisibility` **true.**\n\n[docviz]: /docs/esign-rest-api/reference/envelopes/envelopedocumentvisibility/',
            ),
          ),
        ),
        envelopeAttachments: v.optional(
          v.pipe(
            v.array(AttachmentSchema),
            v.description(
              'An array of attachment objects that provide information about the attachments that are associated with the envelope.',
            ),
          ),
        ),
        envelopeCustomMetadata: v.optional(EnvelopeCustomMetadataSchema),
        envelopeDocuments: v.optional(
          v.pipe(
            v.array(EnvelopeDocumentSchema),
            v.description(
              'An array containing information about the documents that are included in the envelope.',
            ),
          ),
        ),
        envelopeId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The envelope ID of an envelope that you want to use as\nthe basis for the template. The state of the envelope\ncan be `draft`, `sent`, or `completed`.\n\n',
            ),
          ),
        ),
        envelopeIdStamping: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** [Envelope ID Stamping](https://support.docusign.com/en/guides/ndse-user-guide-set-advanced-document-options) is enabled.\nAfter a document or attachment is stamped with an Envelope ID,\nthe ID is seen by all recipients\nand becomes a permanent part of the document\nand cannot be removed.',
            ),
          ),
        ),
        envelopeLocation: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        envelopeMetadata: v.optional(EnvelopeMetadataSchema),
        envelopeUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving the envelope or envelopes.')),
        ),
        expireAfter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        expireDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        expireEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        externalEnvelopeId: v.optional(
          v.pipe(v.string(), v.description('May contain an external identifier for the envelope.')),
        ),
        favoritedByMe: v.optional(v.pipe(v.string(), v.description(''))),
        folderId: v.optional(v.pipe(v.string(), v.description('The ID of the folder.'))),
        folderIds: v.optional(v.pipe(v.array(v.string()), v.description(''))),
        folderName: v.optional(v.pipe(v.string(), v.description(''))),
        folders: v.optional(
          v.pipe(v.array(FolderSchema), v.description('A list of folder objects.')),
        ),
        hasComments: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that users have added comments to the envelope.',
            ),
          ),
        ),
        hasFormDataChanged: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the data collected through form fields on a document has changed.',
            ),
          ),
        ),
        hasWavFile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that a .wav file used for voice authentication is included in the envelope. ',
            ),
          ),
        ),
        holder: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        initialSentDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time the envelope was initially sent.')),
        ),
        is21CFRPart11: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates compliance with United States Food and Drug Administration (FDA) regulations on electronic records and electronic signatures (ERES).',
            ),
          ),
        ),
        isDocGenTemplate: v.optional(v.pipe(v.string(), v.description(''))),
        isDynamicEnvelope: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** indicates that the envelope is a dynamic envelope.'),
          ),
        ),
        isSignatureProviderEnvelope: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the envelope is a signature-provided envelope.',
            ),
          ),
        ),
        lastModified: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The UTC date and time that the comment was last updated.\n\n**Note:** This can only be done by the creator.',
            ),
          ),
        ),
        lastModifiedBy: v.optional(UserInfoSchema),
        lastModifiedDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the item was last modified.')),
        ),
        lastUsed: v.optional(v.pipe(v.string(), v.description(''))),
        location: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        lockInformation: v.optional(EnvelopeLocksSchema),
        messageLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** prevents senders from changing the contents of `emailBlurb` and `emailSubject` properties for the envelope. \n\nAdditionally, this prevents users from making changes to the contents of `emailBlurb` and `emailSubject` properties when correcting envelopes. \n\nHowever, if the `messageLock` node is set to **true** and the `emailSubject` property is empty, senders and correctors are able to add a subject to the envelope.',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description(''))),
        newPassword: v.optional(v.pipe(v.string(), v.description("The user's new password."))),
        notification: v.optional(NotificationSchema),
        notificationUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving notifications.')),
        ),
        owner: v.optional(UserInfoSchema),
        pageCount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An integer value specifying the number of document pages in the template. ',
            ),
          ),
        ),
        password: v.optional(
          v.pipe(v.string(), v.description("The user's encrypted password hash.")),
        ),
        passwordProtected: v.optional(v.pipe(v.string(), v.description(''))),
        powerForm: v.optional(PowerFormSchema),
        powerForms: v.optional(
          v.pipe(v.array(PowerFormSchema), v.description('An array of PowerForm objects.')),
        ),
        purgeCompletedDate: v.optional(
          v.pipe(v.string(), v.description('The date that a purge was completed.')),
        ),
        purgeRequestDate: v.optional(
          v.pipe(v.string(), v.description('The date that a purge was requested.')),
        ),
        purgeState: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Shows the current purge state for the envelope. Valid values:\n\n- `unpurged`: There has been no successful request to purge documents.\n- `documents_queued`: The envelope documents have been added to the purge queue, but have not been purged.\n- `documents_dequeued`: The envelope documents have been taken out of the purge queue.\n- `documents_purged`: The envelope documents have been successfully purged.\n- `documents_and_metadata_queued`: The envelope documents and metadata have been added to the purge queue, but have not yet been purged.\n- `documents_and_metadata_purged`: The envelope documents and metadata have been successfully purged.\n- `documents_and_metadata_and_redact_queued`: The envelope documents and metadata have been added to the purge queue, but have not yet been purged, nor has personal information been redacted.\n- `documents_and_metadata_and_redact_purged`: The envelope documents and metadata have been successfully purged, and personal information has been redacted.\n\n**Related topics**\n\n- [Purging documents (eSingature Concepts)](/docs/esign-rest-api/esign101/concepts/documents/purging/)\n- [Purging documents in an envelope (blog post)](https://www.docusign.com/blog/developers/purging-documents-envelope)\n\n',
            ),
          ),
        ),
        recipients: v.optional(EnvelopeRecipientsSchema),
        recipientsLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** prevents senders from changing, correcting, or deleting the recipient information for the envelope.',
            ),
          ),
        ),
        recipientsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contains a URI for an endpoint that you can use to retrieve the recipients.',
            ),
          ),
        ),
        sender: v.optional(UserInfoSchema),
        sentDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The UTC DateTime when the envelope was sent. This property is read-only.',
            ),
          ),
        ),
        shared: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates the template is shared with the **Everyone** group,\nwhich includes all users on the account.\n\nWhen **false,** the template is shared only with the groups you specify.\n',
            ),
          ),
        ),
        signerCanSignOnMobile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** recipients can sign on a mobile device.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        signingLocation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the physical location where the signing takes place. It can have two enumeration values; `inPerson` and `online`. The default value is `online`.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates the envelope status. Valid values are:\n\n* `completed`: The recipients have finished working with the envelope: the documents are signed and all required tabs are filled in.\n* `created`: The envelope is created as a draft. It can be modified and sent later.\n* `declined`: The envelope has been declined by the recipients.\n* `delivered`: The envelope has been delivered to the recipients.\n* `sent`: The envelope will be sent to the recipients after the envelope is created.\n* `signed`: The envelope has been signed by the recipients.\n* `voided`: The envelope is no longer valid and recipients cannot access or sign the envelope.\n',
            ),
          ),
        ),
        statusChangedDateTime: v.optional(
          v.pipe(v.string(), v.description('The data and time that the status changed.')),
        ),
        statusDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The DateTime that the envelope changed status (i.e. was created or sent.)',
            ),
          ),
        ),
        templatesUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving the templates.')),
        ),
        transactionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              " Used to identify an envelope.\n\n The ID is a sender-generated value and is valid in the DocuSign system for 7 days.\n It is recommended that a transaction ID is used for offline\n signing to ensure that an envelope is not sent multiple times.\n The `transactionId` property can be used determine an envelope's\n status (i.e. was it created or not) in cases where the internet c\n onnection was lost before the envelope status was returned.",
            ),
          ),
        ),
        uri: v.optional(v.pipe(v.string(), v.description('A URI containing the user ID.'))),
        useDisclosure: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When **true,** the disclosure is shown to recipients in accordance with the account's Electronic Record and Signature Disclosure frequency setting. When **false,** the Electronic Record and Signature Disclosure is not shown to any envelope recipients. \n\nIf the `useDisclosure` property is not set, then the account's normal disclosure setting is used and the value of the `useDisclosure` property is not returned in responses when getting envelope information.",
            ),
          ),
        ),
        voidedDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('The date and time the envelope or template was voided.'),
          ),
        ),
        voidedReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason the envelope or template was voided.\n\n**Note:** The string is truncated to the first 200 characters.\n',
            ),
          ),
        ),
        workflow: v.optional(WorkflowSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdCustomFields: t.procedure
    .input(v.object({ accountId: v.string(), templateId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdCustomFields: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        listCustomFields: v.optional(
          v.pipe(v.array(ListCustomFieldSchema), v.description('An array of list custom fields.')),
        ),
        textCustomFields: v.optional(
          v.pipe(v.array(TextCustomFieldSchema), v.description('An array of text custom fields.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTemplatesTemplateIdCustomFields: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        listCustomFields: v.optional(
          v.pipe(v.array(ListCustomFieldSchema), v.description('An array of list custom fields.')),
        ),
        textCustomFields: v.optional(
          v.pipe(v.array(TextCustomFieldSchema), v.description('An array of text custom fields.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdCustomFields: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        listCustomFields: v.optional(
          v.pipe(v.array(ListCustomFieldSchema), v.description('An array of list custom fields.')),
        ),
        textCustomFields: v.optional(
          v.pipe(v.array(TextCustomFieldSchema), v.description('An array of text custom fields.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdDocuments: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        include_tabs: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdDocuments: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        accessControlListBase64: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        accessibility: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sets the document reading zones for screen reader applications.  This element can only be used if Document Accessibility is enabled for the account.\n\n**Note:** This information is currently generated from the DocuSign web console by setting the reading zones when creating a template, exporting the reading zone string information, and adding it here.',
            ),
          ),
        ),
        allowComments: v.optional(
          v.pipe(v.string(), v.description('When **true,** comments are allowed on the envelope.')),
        ),
        allowMarkup: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the Document Markup feature is enabled.\n\n**Note:**  To use this feature, Document Markup must be enabled at both the account and envelope levels. Only Admin users can change this setting at the account level.\n',
            ),
          ),
        ),
        allowReassign: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the recipient can redirect an envelope to a more appropriate recipient.',
            ),
          ),
        ),
        allowRecipientRecursion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** this enables the Recursive Recipients feature and allows a recipient to appear more than once in the routing order.',
            ),
          ),
        ),
        allowViewHistory: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** users can view the history of the envelope.'),
          ),
        ),
        anySigner: v.optional(
          v.pipe(
            v.string(),
            v.description('Deprecated. This feature has been replaced by signing groups.'),
          ),
        ),
        asynchronous: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the envelope is queued for\nprocessing and the value of the `status` property\nis set to `Processing`. Additionally, GET status\ncalls return `Processing` until completed.\n\n\n**Note:** A `transactionId` is required for this\ncall to work correctly. When the envelope is\ncreated, the status is `Processing` and an\n`envelopeId` is not returned in the response. To\nget the `envelopeId`, use a GET envelope query by\nusing the\n[transactionId](/docs/esign-rest-api/reference/envelopes/envelopes/create/) or by checking the\nConnect notification.',
            ),
          ),
        ),
        attachments: v.optional(
          v.pipe(
            v.array(AttachmentSchema),
            v.description(
              'An array of attachment objects containing details about any envelope attachments.',
            ),
          ),
        ),
        attachmentsUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving the envelope attachments.')),
        ),
        authoritativeCopy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** marks all of the documents in the envelope as authoritative copies.\n\n**Note:** You can override this value for a specific document. For example, you can set the `authoritativeCopy` property to **true** at the envelope level, but turn it off for a single document by setting the `authoritativeCopy` property for the document to **false.**',
            ),
          ),
        ),
        authoritativeCopyDefault: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The default `authoritativeCopy` setting for documents in this envelope that do not have `authoritativeCopy` set.\nIf this property is not set, each document defaults to the envelope's `authoritativeCopy`.",
            ),
          ),
        ),
        autoNavigation: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** autonavigation is set for the recipient.\n'),
          ),
        ),
        brandId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the brand, or text and formatting, to use for the envelope. To use brands, account branding must be enabled for the account.\n\n**Note:** When creating an envelope using a branded template, include this value to ensure that the brand is applied.',
            ),
          ),
        ),
        brandLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the `brandId` for the envelope is locked and senders cannot change the brand used for the envelope.',
            ),
          ),
        ),
        burnDefaultTabData: v.optional(v.pipe(v.string(), v.description(''))),
        certificateUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving certificate information.')),
        ),
        completedDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the envelope was completed.')),
        ),
        compositeTemplates: v.optional(
          v.pipe(
            v.array(CompositeTemplateSchema),
            v.description(
              'A complex type that can be added to create envelopes from a combination of DocuSign templates and PDF forms. The basic envelope remains the same, while the Composite Template adds new document and template overlays into the envelope. There can be any number of Composite Template structures in the envelope.',
            ),
          ),
        ),
        copyRecipientData: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This value is only applicable when copying an existing envelope. Provide the ID of the envelope to clone in `envelopeId`.\n\nWhen **true,** the recipient field values of the existing envelope are included. Only values from data entry fields, like checkboxes and radio buttons, will be copied. Fields that require an action, like signatures and initials, will not be included.',
            ),
          ),
        ),
        createdDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the envelope was created.')),
        ),
        customFields: v.optional(AccountCustomFieldsSchema),
        customFieldsUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving custom fields.')),
        ),
        declinedDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('The date and time that the recipient declined the envelope.'),
          ),
        ),
        deletedDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the envelope was deleted.')),
        ),
        deliveredDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date and time that the envelope was delivered to the recipient. This property is read-only.',
            ),
          ),
        ),
        disableResponsiveDocument: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the responsive document feature is turned off for the envelope.',
            ),
          ),
        ),
        documentBase64: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The document's bytes. This field can be used to include a base64 version of the document bytes within an envelope definition instead of sending the document using a multi-part HTTP request. The maximum document size is smaller if this field is used due to the overhead of the base64 encoding.",
            ),
          ),
        ),
        documents: v.optional(
          v.pipe(
            v.array(DocumentSchema),
            v.description(
              'A complex element that contains details about the documents associated with the envelope.',
            ),
          ),
        ),
        documentsCombinedUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for retrieving all of the documents associated with the envelope as a single PDF file.',
            ),
          ),
        ),
        documentsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for retrieving all of the documents associated with the envelope as separate files.',
            ),
          ),
        ),
        emailBlurb: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This optional element holds the body of the email message that is sent to all envelope recipients. \n\nMaximum Length: 10000 characters.',
            ),
          ),
        ),
        emailSettings: v.optional(EmailSettingsSchema),
        emailSubject: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The subject line of the email message that is sent to all recipients.\n\nFor information about adding merge field information to the email subject, see [Template Email Subject Merge Fields](/docs/esign-rest-api/reference/templates/templates/create/#template-email-subject-merge-fields).\n\n**Note:** The subject line is limited to 100 characters, including any merged fields.It is not truncated. It is an error if the text is longer than 100 characters.\n',
            ),
          ),
        ),
        enableWetSign: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the signer is allowed to print the document and sign it on paper.',
            ),
          ),
        ),
        enforceSignerVisibility: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** signers can only view the documents on which they have tabs. Recipients that have an administrative role (Agent, Editor, or Intermediaries) or informational role (Certified Deliveries or Carbon Copies) can always see all of the documents in an envelope, unless they are specifically excluded by using this setting when an envelope is sent. Documents that do not have tabs are always visible to all recipients, unless they are specifically excluded by using this setting when an envelope is sent.\n\n**Note:** To use this functionality, [Document Visibility][docviz] must be enabled for the account by making the account setting `allowDocumentVisibility` **true.**\n\n[docviz]: /docs/esign-rest-api/reference/envelopes/envelopedocumentvisibility/',
            ),
          ),
        ),
        envelopeAttachments: v.optional(
          v.pipe(
            v.array(AttachmentSchema),
            v.description(
              'An array of attachment objects that provide information about the attachments that are associated with the envelope.',
            ),
          ),
        ),
        envelopeCustomMetadata: v.optional(EnvelopeCustomMetadataSchema),
        envelopeDocuments: v.optional(
          v.pipe(
            v.array(EnvelopeDocumentSchema),
            v.description(
              'An array containing information about the documents that are included in the envelope.',
            ),
          ),
        ),
        envelopeId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The envelope ID.\n\nWhen used as a request body in [Envelopes: create](/docs/esign-rest-api/reference/envelopes/envelopes/create/), this is the ID of the envelope to clone.',
            ),
          ),
        ),
        envelopeIdStamping: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** [Envelope ID Stamping](https://support.docusign.com/en/guides/ndse-user-guide-set-advanced-document-options) is enabled.\nAfter a document or attachment is stamped with an Envelope ID,\nthe ID is seen by all recipients\nand becomes a permanent part of the document\nand cannot be removed.',
            ),
          ),
        ),
        envelopeLocation: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        envelopeMetadata: v.optional(EnvelopeMetadataSchema),
        envelopeUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving the envelope or envelopes.')),
        ),
        eventNotification: v.optional(EventNotificationSchema),
        expireAfter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        expireDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        expireEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        externalEnvelopeId: v.optional(
          v.pipe(v.string(), v.description('May contain an external identifier for the envelope.')),
        ),
        folders: v.optional(
          v.pipe(
            v.array(FolderSchema),
            v.description('An array of folders that the envelope belongs to.'),
          ),
        ),
        hasComments: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that users have added comments to the envelope.',
            ),
          ),
        ),
        hasFormDataChanged: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the form data associated with the envelope has changed since it was sent. When **false,** this property does not appear in the response.',
            ),
          ),
        ),
        hasWavFile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that a wave file (voice recording) is part of the envelope.',
            ),
          ),
        ),
        holder: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        initialSentDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the envelope was first sent.')),
        ),
        is21CFRPart11: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates compliance with United States Food and Drug Administration (FDA) regulations on electronic records and electronic signatures (ERES).',
            ),
          ),
        ),
        isDynamicEnvelope: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** indicates that the envelope is a dynamic envelope.'),
          ),
        ),
        isSignatureProviderEnvelope: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the envelope is a signature-provided envelope.',
            ),
          ),
        ),
        lastModifiedDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the item was last modified.')),
        ),
        location: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        lockInformation: v.optional(EnvelopeLocksSchema),
        messageLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** prevents senders from changing the contents of `emailBlurb` and `emailSubject` properties for the envelope. \n\nAdditionally, this prevents users from making changes to the contents of `emailBlurb` and `emailSubject` properties when correcting envelopes. \n\nHowever, if the `messageLock` node is set to **true** and the `emailSubject` property is empty, senders and correctors are able to add a subject to the envelope.',
            ),
          ),
        ),
        notification: v.optional(NotificationSchema),
        notificationUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving notifications.')),
        ),
        password: v.optional(
          v.pipe(v.string(), v.description("The user's encrypted password hash.")),
        ),
        powerForm: v.optional(PowerFormSchema),
        purgeCompletedDate: v.optional(
          v.pipe(v.string(), v.description('The date that a purge was completed.')),
        ),
        purgeRequestDate: v.optional(
          v.pipe(v.string(), v.description('The date that a purge was requested.')),
        ),
        purgeState: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Initiates a purge request. Valid values are:\n\n- `documents_queued`: Places envelope documents in the purge queue.\n- `documents_and_metadata_queued`: Places envelope documents\n   and metadata in the purge queue.\n- `documents_and_metadata_and_redact_queued`: Places envelope documents\n   and metadata in the purge queue and redacts personal information.\n\n**Related topics**\n\n- [Purging documents (eSingature Concepts)](/docs/esign-rest-api/esign101/concepts/documents/purging/)\n- [Purging documents in an envelope (blog post)](https://www.docusign.com/blog/developers/purging-documents-envelope)\n',
            ),
          ),
        ),
        recipientViewRequest: v.optional(RecipientViewRequestSchema),
        recipients: v.optional(EnvelopeRecipientsSchema),
        recipientsLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** prevents senders from changing, correcting, or deleting the recipient information for the envelope.',
            ),
          ),
        ),
        recipientsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contains a URI for an endpoint that you can use to retrieve the recipients.',
            ),
          ),
        ),
        sender: v.optional(UserInfoSchema),
        sentDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The UTC DateTime when the envelope was sent. This property is read-only.',
            ),
          ),
        ),
        signerCanSignOnMobile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** recipients can sign on a mobile device.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        signingLocation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the physical location where the signing takes place. It can have two enumeration values; `inPerson` and `online`. The default value is `online`.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates the envelope status. Valid values when creating an envelope are: \n\n* `created`: The envelope is created as a draft. It can be modified and sent later.\n* `sent`: The envelope will be sent to the recipients after the envelope is created.\n\nYou can query these additional statuses once the recipients have interacted with the envelope.\n\n* `completed`: The recipients have finished working with the envelope: the documents are signed and all required tabs are filled in.\n* `declined`: The envelope has been declined by the recipients.\n* `delivered`: The envelope has been delivered to the recipients.\n* `signed`: The envelope has been signed by the recipients.\n* `voided`: The envelope is no longer valid and recipients cannot access or sign the envelope.\n',
            ),
          ),
        ),
        statusChangedDateTime: v.optional(
          v.pipe(v.string(), v.description('The data and time that the status changed.')),
        ),
        statusDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The DateTime that the envelope changed status (i.e. was created or sent.)',
            ),
          ),
        ),
        templateRoles: v.optional(
          v.pipe(
            v.array(TemplateRoleSchema),
            v.description(
              "This object specifies the template recipients. Each `roleName` in the template must have a recipient assigned to it. This object is comprised of the following elements:\n\n* `email`: The recipient's email address.\n* `name`: The recipient's name.\n* `roleName`: The template roleName associated with the recipient.\n* `clientUserId`: An optional property that specifies whether the recipient is embedded or remote. If the `clientUserId` is not null, then the recipient is embedded. Note that if a `clientUserId` is used and the account settings `signerMustHaveAccount` or `signerMustLoginToSign` are **true,** an error is generated on sending.\n* `defaultRecipient`: Optional, When **true,** this recipient is the default recipient and any tabs generated by the `transformPdfFields` option are mapped to this recipient.\n* `routingOrder`: This specifies the routing order of the recipient in the envelope.\n* `accessCode`: This optional element specifies the access code a recipient has to enter to validate the identity. Maximum Length: 50 characters.\n* `inPersonSignerName`: Optional. If the template role is an in-person signer, this is the full legal name of the signer. Maximum Length: 100 characters.\n* `emailNotification`: This is an optional complex element that has a role-specific `emailSubject`, `emailBody`, and `language`. It follows the same format as the `emailNotification` property for recipients.\n* `tabs`: This property enables the tab values to be specified for matching to tabs in the template.\n",
            ),
          ),
        ),
        templatesUri: v.optional(
          v.pipe(
            v.string(),
            v.description('The URI for retrieving any templates associated with the envelope.'),
          ),
        ),
        transactionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              " Used to identify an envelope. The ID is a sender-generated value and is valid in the DocuSign system for 7 days. DocuSign recommends that you use a transaction ID for offline signing to ensure that an envelope is not sent multiple times. You can use the `transactionId` property to determine an envelope's status (i.e. was it created or not) in cases where the Internet connection was lost before the envelope status was returned.",
            ),
          ),
        ),
        useDisclosure: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When **true,** the disclosure is shown to recipients in accordance with the account's Electronic Record and Signature Disclosure frequency setting. When **false,** the Electronic Record and Signature Disclosure is not shown to any envelope recipients. \n\nIf the `useDisclosure` property is not set, then the account's normal disclosure setting is used and the value of the `useDisclosure` property is not returned in responses when getting envelope information.",
            ),
          ),
        ),
        voidedDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('The date and time the envelope or template was voided.'),
          ),
        ),
        voidedReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason the envelope or template was voided.\n\n**Note:** The string is truncated to the first 200 characters.\n',
            ),
          ),
        ),
        workflow: v.optional(WorkflowSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdDocuments: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        accessControlListBase64: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        accessibility: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sets the document reading zones for screen reader applications.  This element can only be used if Document Accessibility is enabled for the account.\n\n**Note:** This information is currently generated from the DocuSign web console by setting the reading zones when creating a template, exporting the reading zone string information, and adding it here.',
            ),
          ),
        ),
        allowComments: v.optional(
          v.pipe(v.string(), v.description('When **true,** comments are allowed on the envelope.')),
        ),
        allowMarkup: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the Document Markup feature is enabled.\n\n**Note:**  To use this feature, Document Markup must be enabled at both the account and envelope levels. Only Admin users can change this setting at the account level.\n',
            ),
          ),
        ),
        allowReassign: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the recipient can redirect an envelope to a more appropriate recipient.',
            ),
          ),
        ),
        allowRecipientRecursion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** this enables the Recursive Recipients feature and allows a recipient to appear more than once in the routing order.',
            ),
          ),
        ),
        allowViewHistory: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** users can view the history of the envelope.'),
          ),
        ),
        anySigner: v.optional(
          v.pipe(
            v.string(),
            v.description('Deprecated. This feature has been replaced by signing groups.'),
          ),
        ),
        asynchronous: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the envelope is queued for\nprocessing and the value of the `status` property\nis set to `Processing`. Additionally, GET status\ncalls return `Processing` until completed.\n\n\n**Note:** A `transactionId` is required for this\ncall to work correctly. When the envelope is\ncreated, the status is `Processing` and an\n`envelopeId` is not returned in the response. To\nget the `envelopeId`, use a GET envelope query by\nusing the\n[transactionId](/docs/esign-rest-api/reference/envelopes/envelopes/create/) or by checking the\nConnect notification.',
            ),
          ),
        ),
        attachments: v.optional(
          v.pipe(
            v.array(AttachmentSchema),
            v.description(
              'An array of attachment objects containing details about any envelope attachments.',
            ),
          ),
        ),
        attachmentsUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving the envelope attachments.')),
        ),
        authoritativeCopy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** marks all of the documents in the envelope as authoritative copies.\n\n**Note:** You can override this value for a specific document. For example, you can set the `authoritativeCopy` property to **true** at the envelope level, but turn it off for a single document by setting the `authoritativeCopy` property for the document to **false.**',
            ),
          ),
        ),
        authoritativeCopyDefault: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The default `authoritativeCopy` setting for documents in this envelope that do not have `authoritativeCopy` set.\nIf this property is not set, each document defaults to the envelope's `authoritativeCopy`.",
            ),
          ),
        ),
        autoNavigation: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** autonavigation is set for the recipient.\n'),
          ),
        ),
        brandId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the brand, or text and formatting, to use for the envelope. To use brands, account branding must be enabled for the account.\n\n**Note:** When creating an envelope using a branded template, include this value to ensure that the brand is applied.',
            ),
          ),
        ),
        brandLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the `brandId` for the envelope is locked and senders cannot change the brand used for the envelope.',
            ),
          ),
        ),
        burnDefaultTabData: v.optional(v.pipe(v.string(), v.description(''))),
        certificateUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving certificate information.')),
        ),
        completedDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the envelope was completed.')),
        ),
        compositeTemplates: v.optional(
          v.pipe(
            v.array(CompositeTemplateSchema),
            v.description(
              'A complex type that can be added to create envelopes from a combination of DocuSign templates and PDF forms. The basic envelope remains the same, while the Composite Template adds new document and template overlays into the envelope. There can be any number of Composite Template structures in the envelope.',
            ),
          ),
        ),
        copyRecipientData: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This value is only applicable when copying an existing envelope. Provide the ID of the envelope to clone in `envelopeId`.\n\nWhen **true,** the recipient field values of the existing envelope are included. Only values from data entry fields, like checkboxes and radio buttons, will be copied. Fields that require an action, like signatures and initials, will not be included.',
            ),
          ),
        ),
        createdDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the envelope was created.')),
        ),
        customFields: v.optional(AccountCustomFieldsSchema),
        customFieldsUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving custom fields.')),
        ),
        declinedDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('The date and time that the recipient declined the envelope.'),
          ),
        ),
        deletedDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the envelope was deleted.')),
        ),
        deliveredDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date and time that the envelope was delivered to the recipient. This property is read-only.',
            ),
          ),
        ),
        disableResponsiveDocument: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the responsive document feature is turned off for the envelope.',
            ),
          ),
        ),
        documentBase64: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The document's bytes. This field can be used to include a base64 version of the document bytes within an envelope definition instead of sending the document using a multi-part HTTP request. The maximum document size is smaller if this field is used due to the overhead of the base64 encoding.",
            ),
          ),
        ),
        documents: v.optional(
          v.pipe(
            v.array(DocumentSchema),
            v.description(
              'A complex element that contains details about the documents associated with the envelope.',
            ),
          ),
        ),
        documentsCombinedUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for retrieving all of the documents associated with the envelope as a single PDF file.',
            ),
          ),
        ),
        documentsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for retrieving all of the documents associated with the envelope as separate files.',
            ),
          ),
        ),
        emailBlurb: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This optional element holds the body of the email message that is sent to all envelope recipients. \n\nMaximum Length: 10000 characters.',
            ),
          ),
        ),
        emailSettings: v.optional(EmailSettingsSchema),
        emailSubject: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The subject line of the email message that is sent to all recipients.\n\nFor information about adding merge field information to the email subject, see [Template Email Subject Merge Fields](/docs/esign-rest-api/reference/templates/templates/create/#template-email-subject-merge-fields).\n\n**Note:** The subject line is limited to 100 characters, including any merged fields.It is not truncated. It is an error if the text is longer than 100 characters.\n',
            ),
          ),
        ),
        enableWetSign: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the signer is allowed to print the document and sign it on paper.',
            ),
          ),
        ),
        enforceSignerVisibility: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** signers can only view the documents on which they have tabs. Recipients that have an administrative role (Agent, Editor, or Intermediaries) or informational role (Certified Deliveries or Carbon Copies) can always see all of the documents in an envelope, unless they are specifically excluded by using this setting when an envelope is sent. Documents that do not have tabs are always visible to all recipients, unless they are specifically excluded by using this setting when an envelope is sent.\n\n**Note:** To use this functionality, [Document Visibility][docviz] must be enabled for the account by making the account setting `allowDocumentVisibility` **true.**\n\n[docviz]: /docs/esign-rest-api/reference/envelopes/envelopedocumentvisibility/',
            ),
          ),
        ),
        envelopeAttachments: v.optional(
          v.pipe(
            v.array(AttachmentSchema),
            v.description(
              'An array of attachment objects that provide information about the attachments that are associated with the envelope.',
            ),
          ),
        ),
        envelopeCustomMetadata: v.optional(EnvelopeCustomMetadataSchema),
        envelopeDocuments: v.optional(
          v.pipe(
            v.array(EnvelopeDocumentSchema),
            v.description(
              'An array containing information about the documents that are included in the envelope.',
            ),
          ),
        ),
        envelopeId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The envelope ID.\n\nWhen used as a request body in [Envelopes: create](/docs/esign-rest-api/reference/envelopes/envelopes/create/), this is the ID of the envelope to clone.',
            ),
          ),
        ),
        envelopeIdStamping: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** [Envelope ID Stamping](https://support.docusign.com/en/guides/ndse-user-guide-set-advanced-document-options) is enabled.\nAfter a document or attachment is stamped with an Envelope ID,\nthe ID is seen by all recipients\nand becomes a permanent part of the document\nand cannot be removed.',
            ),
          ),
        ),
        envelopeLocation: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        envelopeMetadata: v.optional(EnvelopeMetadataSchema),
        envelopeUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving the envelope or envelopes.')),
        ),
        eventNotification: v.optional(EventNotificationSchema),
        expireAfter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        expireDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        expireEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        externalEnvelopeId: v.optional(
          v.pipe(v.string(), v.description('May contain an external identifier for the envelope.')),
        ),
        folders: v.optional(
          v.pipe(
            v.array(FolderSchema),
            v.description('An array of folders that the envelope belongs to.'),
          ),
        ),
        hasComments: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that users have added comments to the envelope.',
            ),
          ),
        ),
        hasFormDataChanged: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the form data associated with the envelope has changed since it was sent. When **false,** this property does not appear in the response.',
            ),
          ),
        ),
        hasWavFile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that a wave file (voice recording) is part of the envelope.',
            ),
          ),
        ),
        holder: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        initialSentDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the envelope was first sent.')),
        ),
        is21CFRPart11: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates compliance with United States Food and Drug Administration (FDA) regulations on electronic records and electronic signatures (ERES).',
            ),
          ),
        ),
        isDynamicEnvelope: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** indicates that the envelope is a dynamic envelope.'),
          ),
        ),
        isSignatureProviderEnvelope: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the envelope is a signature-provided envelope.',
            ),
          ),
        ),
        lastModifiedDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the item was last modified.')),
        ),
        location: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        lockInformation: v.optional(EnvelopeLocksSchema),
        messageLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** prevents senders from changing the contents of `emailBlurb` and `emailSubject` properties for the envelope. \n\nAdditionally, this prevents users from making changes to the contents of `emailBlurb` and `emailSubject` properties when correcting envelopes. \n\nHowever, if the `messageLock` node is set to **true** and the `emailSubject` property is empty, senders and correctors are able to add a subject to the envelope.',
            ),
          ),
        ),
        notification: v.optional(NotificationSchema),
        notificationUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving notifications.')),
        ),
        password: v.optional(
          v.pipe(v.string(), v.description("The user's encrypted password hash.")),
        ),
        powerForm: v.optional(PowerFormSchema),
        purgeCompletedDate: v.optional(
          v.pipe(v.string(), v.description('The date that a purge was completed.')),
        ),
        purgeRequestDate: v.optional(
          v.pipe(v.string(), v.description('The date that a purge was requested.')),
        ),
        purgeState: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Initiates a purge request. Valid values are:\n\n- `documents_queued`: Places envelope documents in the purge queue.\n- `documents_and_metadata_queued`: Places envelope documents\n   and metadata in the purge queue.\n- `documents_and_metadata_and_redact_queued`: Places envelope documents\n   and metadata in the purge queue and redacts personal information.\n\n**Related topics**\n\n- [Purging documents (eSingature Concepts)](/docs/esign-rest-api/esign101/concepts/documents/purging/)\n- [Purging documents in an envelope (blog post)](https://www.docusign.com/blog/developers/purging-documents-envelope)\n',
            ),
          ),
        ),
        recipientViewRequest: v.optional(RecipientViewRequestSchema),
        recipients: v.optional(EnvelopeRecipientsSchema),
        recipientsLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** prevents senders from changing, correcting, or deleting the recipient information for the envelope.',
            ),
          ),
        ),
        recipientsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contains a URI for an endpoint that you can use to retrieve the recipients.',
            ),
          ),
        ),
        sender: v.optional(UserInfoSchema),
        sentDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The UTC DateTime when the envelope was sent. This property is read-only.',
            ),
          ),
        ),
        signerCanSignOnMobile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** recipients can sign on a mobile device.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        signingLocation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the physical location where the signing takes place. It can have two enumeration values; `inPerson` and `online`. The default value is `online`.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates the envelope status. Valid values when creating an envelope are: \n\n* `created`: The envelope is created as a draft. It can be modified and sent later.\n* `sent`: The envelope will be sent to the recipients after the envelope is created.\n\nYou can query these additional statuses once the recipients have interacted with the envelope.\n\n* `completed`: The recipients have finished working with the envelope: the documents are signed and all required tabs are filled in.\n* `declined`: The envelope has been declined by the recipients.\n* `delivered`: The envelope has been delivered to the recipients.\n* `signed`: The envelope has been signed by the recipients.\n* `voided`: The envelope is no longer valid and recipients cannot access or sign the envelope.\n',
            ),
          ),
        ),
        statusChangedDateTime: v.optional(
          v.pipe(v.string(), v.description('The data and time that the status changed.')),
        ),
        statusDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The DateTime that the envelope changed status (i.e. was created or sent.)',
            ),
          ),
        ),
        templateRoles: v.optional(
          v.pipe(
            v.array(TemplateRoleSchema),
            v.description(
              "This object specifies the template recipients. Each `roleName` in the template must have a recipient assigned to it. This object is comprised of the following elements:\n\n* `email`: The recipient's email address.\n* `name`: The recipient's name.\n* `roleName`: The template roleName associated with the recipient.\n* `clientUserId`: An optional property that specifies whether the recipient is embedded or remote. If the `clientUserId` is not null, then the recipient is embedded. Note that if a `clientUserId` is used and the account settings `signerMustHaveAccount` or `signerMustLoginToSign` are **true,** an error is generated on sending.\n* `defaultRecipient`: Optional, When **true,** this recipient is the default recipient and any tabs generated by the `transformPdfFields` option are mapped to this recipient.\n* `routingOrder`: This specifies the routing order of the recipient in the envelope.\n* `accessCode`: This optional element specifies the access code a recipient has to enter to validate the identity. Maximum Length: 50 characters.\n* `inPersonSignerName`: Optional. If the template role is an in-person signer, this is the full legal name of the signer. Maximum Length: 100 characters.\n* `emailNotification`: This is an optional complex element that has a role-specific `emailSubject`, `emailBody`, and `language`. It follows the same format as the `emailNotification` property for recipients.\n* `tabs`: This property enables the tab values to be specified for matching to tabs in the template.\n",
            ),
          ),
        ),
        templatesUri: v.optional(
          v.pipe(
            v.string(),
            v.description('The URI for retrieving any templates associated with the envelope.'),
          ),
        ),
        transactionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              " Used to identify an envelope. The ID is a sender-generated value and is valid in the DocuSign system for 7 days. DocuSign recommends that you use a transaction ID for offline signing to ensure that an envelope is not sent multiple times. You can use the `transactionId` property to determine an envelope's status (i.e. was it created or not) in cases where the Internet connection was lost before the envelope status was returned.",
            ),
          ),
        ),
        useDisclosure: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When **true,** the disclosure is shown to recipients in accordance with the account's Electronic Record and Signature Disclosure frequency setting. When **false,** the Electronic Record and Signature Disclosure is not shown to any envelope recipients. \n\nIf the `useDisclosure` property is not set, then the account's normal disclosure setting is used and the value of the `useDisclosure` property is not returned in responses when getting envelope information.",
            ),
          ),
        ),
        voidedDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('The date and time the envelope or template was voided.'),
          ),
        ),
        voidedReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason the envelope or template was voided.\n\n**Note:** The string is truncated to the first 200 characters.\n',
            ),
          ),
        ),
        workflow: v.optional(WorkflowSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        templateId: v.string(),
        encrypt: v.optional(v.string()),
        show_changes: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        templateId: v.string(),
        is_envelope_definition: v.optional(v.string()),
        accessControlListBase64: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        accessibility: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sets the document reading zones for screen reader applications.  This element can only be used if Document Accessibility is enabled for the account.\n\n**Note:** This information is currently generated from the DocuSign web console by setting the reading zones when creating a template, exporting the reading zone string information, and adding it here.',
            ),
          ),
        ),
        allowComments: v.optional(
          v.pipe(v.string(), v.description('When **true,** comments are allowed on the envelope.')),
        ),
        allowMarkup: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the Document Markup feature is enabled.\n\n**Note:**  To use this feature, Document Markup must be enabled at both the account and envelope levels. Only Admin users can change this setting at the account level.\n',
            ),
          ),
        ),
        allowReassign: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the recipient can redirect an envelope to a more appropriate recipient.',
            ),
          ),
        ),
        allowRecipientRecursion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** this enables the Recursive Recipients feature and allows a recipient to appear more than once in the routing order.',
            ),
          ),
        ),
        allowViewHistory: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** users can view the history of the envelope.'),
          ),
        ),
        anySigner: v.optional(
          v.pipe(
            v.string(),
            v.description('Deprecated. This feature has been replaced by signing groups.'),
          ),
        ),
        asynchronous: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the envelope is queued for\nprocessing and the value of the `status` property\nis set to `Processing`. Additionally, GET status\ncalls return `Processing` until completed.\n\n\n**Note:** A `transactionId` is required for this\ncall to work correctly. When the envelope is\ncreated, the status is `Processing` and an\n`envelopeId` is not returned in the response. To\nget the `envelopeId`, use a GET envelope query by\nusing the\n[transactionId](/docs/esign-rest-api/reference/envelopes/envelopes/create/) or by checking the\nConnect notification.',
            ),
          ),
        ),
        attachments: v.optional(
          v.pipe(
            v.array(AttachmentSchema),
            v.description(
              'An array of attachment objects containing details about any envelope attachments.',
            ),
          ),
        ),
        attachmentsUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving the envelope attachments.')),
        ),
        authoritativeCopy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** marks all of the documents in the envelope as authoritative copies.\n\n**Note:** You can override this value for a specific document. For example, you can set the `authoritativeCopy` property to **true** at the envelope level, but turn it off for a single document by setting the `authoritativeCopy` property for the document to **false.**',
            ),
          ),
        ),
        authoritativeCopyDefault: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The default `authoritativeCopy` setting for documents in this envelope that do not have `authoritativeCopy` set.\nIf this property is not set, each document defaults to the envelope's `authoritativeCopy`.",
            ),
          ),
        ),
        autoNavigation: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** autonavigation is set for the recipient.\n'),
          ),
        ),
        brandId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the brand, or text and formatting, to use for the envelope. To use brands, account branding must be enabled for the account.\n\n**Note:** When creating an envelope using a branded template, include this value to ensure that the brand is applied.',
            ),
          ),
        ),
        brandLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the `brandId` for the envelope is locked and senders cannot change the brand used for the envelope.',
            ),
          ),
        ),
        burnDefaultTabData: v.optional(v.pipe(v.string(), v.description(''))),
        certificateUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving certificate information.')),
        ),
        completedDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the envelope was completed.')),
        ),
        compositeTemplates: v.optional(
          v.pipe(
            v.array(CompositeTemplateSchema),
            v.description(
              'A complex type that can be added to create envelopes from a combination of DocuSign templates and PDF forms. The basic envelope remains the same, while the Composite Template adds new document and template overlays into the envelope. There can be any number of Composite Template structures in the envelope.',
            ),
          ),
        ),
        copyRecipientData: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This value is only applicable when copying an existing envelope. Provide the ID of the envelope to clone in `envelopeId`.\n\nWhen **true,** the recipient field values of the existing envelope are included. Only values from data entry fields, like checkboxes and radio buttons, will be copied. Fields that require an action, like signatures and initials, will not be included.',
            ),
          ),
        ),
        createdDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the envelope was created.')),
        ),
        customFields: v.optional(AccountCustomFieldsSchema),
        customFieldsUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving custom fields.')),
        ),
        declinedDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('The date and time that the recipient declined the envelope.'),
          ),
        ),
        deletedDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the envelope was deleted.')),
        ),
        deliveredDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date and time that the envelope was delivered to the recipient. This property is read-only.',
            ),
          ),
        ),
        disableResponsiveDocument: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the responsive document feature is turned off for the envelope.',
            ),
          ),
        ),
        documentBase64: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The document's bytes. This field can be used to include a base64 version of the document bytes within an envelope definition instead of sending the document using a multi-part HTTP request. The maximum document size is smaller if this field is used due to the overhead of the base64 encoding.",
            ),
          ),
        ),
        documents: v.optional(
          v.pipe(
            v.array(DocumentSchema),
            v.description(
              'A complex element that contains details about the documents associated with the envelope.',
            ),
          ),
        ),
        documentsCombinedUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for retrieving all of the documents associated with the envelope as a single PDF file.',
            ),
          ),
        ),
        documentsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for retrieving all of the documents associated with the envelope as separate files.',
            ),
          ),
        ),
        emailBlurb: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This optional element holds the body of the email message that is sent to all envelope recipients. \n\nMaximum Length: 10000 characters.',
            ),
          ),
        ),
        emailSettings: v.optional(EmailSettingsSchema),
        emailSubject: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The subject line of the email message that is sent to all recipients.\n\nFor information about adding merge field information to the email subject, see [Template Email Subject Merge Fields](/docs/esign-rest-api/reference/templates/templates/create/#template-email-subject-merge-fields).\n\n**Note:** The subject line is limited to 100 characters, including any merged fields.It is not truncated. It is an error if the text is longer than 100 characters.\n',
            ),
          ),
        ),
        enableWetSign: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the signer is allowed to print the document and sign it on paper.',
            ),
          ),
        ),
        enforceSignerVisibility: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** signers can only view the documents on which they have tabs. Recipients that have an administrative role (Agent, Editor, or Intermediaries) or informational role (Certified Deliveries or Carbon Copies) can always see all of the documents in an envelope, unless they are specifically excluded by using this setting when an envelope is sent. Documents that do not have tabs are always visible to all recipients, unless they are specifically excluded by using this setting when an envelope is sent.\n\n**Note:** To use this functionality, [Document Visibility][docviz] must be enabled for the account by making the account setting `allowDocumentVisibility` **true.**\n\n[docviz]: /docs/esign-rest-api/reference/envelopes/envelopedocumentvisibility/',
            ),
          ),
        ),
        envelopeAttachments: v.optional(
          v.pipe(
            v.array(AttachmentSchema),
            v.description(
              'An array of attachment objects that provide information about the attachments that are associated with the envelope.',
            ),
          ),
        ),
        envelopeCustomMetadata: v.optional(EnvelopeCustomMetadataSchema),
        envelopeDocuments: v.optional(
          v.pipe(
            v.array(EnvelopeDocumentSchema),
            v.description(
              'An array containing information about the documents that are included in the envelope.',
            ),
          ),
        ),
        envelopeId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The envelope ID.\n\nWhen used as a request body in [Envelopes: create](/docs/esign-rest-api/reference/envelopes/envelopes/create/), this is the ID of the envelope to clone.',
            ),
          ),
        ),
        envelopeIdStamping: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** [Envelope ID Stamping](https://support.docusign.com/en/guides/ndse-user-guide-set-advanced-document-options) is enabled.\nAfter a document or attachment is stamped with an Envelope ID,\nthe ID is seen by all recipients\nand becomes a permanent part of the document\nand cannot be removed.',
            ),
          ),
        ),
        envelopeLocation: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        envelopeMetadata: v.optional(EnvelopeMetadataSchema),
        envelopeUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving the envelope or envelopes.')),
        ),
        eventNotification: v.optional(EventNotificationSchema),
        expireAfter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        expireDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        expireEnabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not used. Use the\n[`expirations`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification_expirations)\nproperty in the [`notification`](/docs/esign-rest-api/reference/envelopes/envelopes/create/#definition__envelopedefinition_notification) object instead.',
            ),
          ),
        ),
        externalEnvelopeId: v.optional(
          v.pipe(v.string(), v.description('May contain an external identifier for the envelope.')),
        ),
        folders: v.optional(
          v.pipe(
            v.array(FolderSchema),
            v.description('An array of folders that the envelope belongs to.'),
          ),
        ),
        hasComments: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that users have added comments to the envelope.',
            ),
          ),
        ),
        hasFormDataChanged: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the form data associated with the envelope has changed since it was sent. When **false,** this property does not appear in the response.',
            ),
          ),
        ),
        hasWavFile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that a wave file (voice recording) is part of the envelope.',
            ),
          ),
        ),
        holder: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        initialSentDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the envelope was first sent.')),
        ),
        is21CFRPart11: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates compliance with United States Food and Drug Administration (FDA) regulations on electronic records and electronic signatures (ERES).',
            ),
          ),
        ),
        isDynamicEnvelope: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** indicates that the envelope is a dynamic envelope.'),
          ),
        ),
        isSignatureProviderEnvelope: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that the envelope is a signature-provided envelope.',
            ),
          ),
        ),
        lastModifiedDateTime: v.optional(
          v.pipe(v.string(), v.description('The date and time that the item was last modified.')),
        ),
        location: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        lockInformation: v.optional(EnvelopeLocksSchema),
        messageLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** prevents senders from changing the contents of `emailBlurb` and `emailSubject` properties for the envelope. \n\nAdditionally, this prevents users from making changes to the contents of `emailBlurb` and `emailSubject` properties when correcting envelopes. \n\nHowever, if the `messageLock` node is set to **true** and the `emailSubject` property is empty, senders and correctors are able to add a subject to the envelope.',
            ),
          ),
        ),
        notification: v.optional(NotificationSchema),
        notificationUri: v.optional(
          v.pipe(v.string(), v.description('The URI for retrieving notifications.')),
        ),
        password: v.optional(
          v.pipe(v.string(), v.description("The user's encrypted password hash.")),
        ),
        powerForm: v.optional(PowerFormSchema),
        purgeCompletedDate: v.optional(
          v.pipe(v.string(), v.description('The date that a purge was completed.')),
        ),
        purgeRequestDate: v.optional(
          v.pipe(v.string(), v.description('The date that a purge was requested.')),
        ),
        purgeState: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Initiates a purge request. Valid values are:\n\n- `documents_queued`: Places envelope documents in the purge queue.\n- `documents_and_metadata_queued`: Places envelope documents\n   and metadata in the purge queue.\n- `documents_and_metadata_and_redact_queued`: Places envelope documents\n   and metadata in the purge queue and redacts personal information.\n\n**Related topics**\n\n- [Purging documents (eSingature Concepts)](/docs/esign-rest-api/esign101/concepts/documents/purging/)\n- [Purging documents in an envelope (blog post)](https://www.docusign.com/blog/developers/purging-documents-envelope)\n',
            ),
          ),
        ),
        recipientViewRequest: v.optional(RecipientViewRequestSchema),
        recipients: v.optional(EnvelopeRecipientsSchema),
        recipientsLock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** prevents senders from changing, correcting, or deleting the recipient information for the envelope.',
            ),
          ),
        ),
        recipientsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contains a URI for an endpoint that you can use to retrieve the recipients.',
            ),
          ),
        ),
        sender: v.optional(UserInfoSchema),
        sentDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The UTC DateTime when the envelope was sent. This property is read-only.',
            ),
          ),
        ),
        signerCanSignOnMobile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** recipients can sign on a mobile device.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        signingLocation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the physical location where the signing takes place. It can have two enumeration values; `inPerson` and `online`. The default value is `online`.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates the envelope status. Valid values when creating an envelope are: \n\n* `created`: The envelope is created as a draft. It can be modified and sent later.\n* `sent`: The envelope will be sent to the recipients after the envelope is created.\n\nYou can query these additional statuses once the recipients have interacted with the envelope.\n\n* `completed`: The recipients have finished working with the envelope: the documents are signed and all required tabs are filled in.\n* `declined`: The envelope has been declined by the recipients.\n* `delivered`: The envelope has been delivered to the recipients.\n* `signed`: The envelope has been signed by the recipients.\n* `voided`: The envelope is no longer valid and recipients cannot access or sign the envelope.\n',
            ),
          ),
        ),
        statusChangedDateTime: v.optional(
          v.pipe(v.string(), v.description('The data and time that the status changed.')),
        ),
        statusDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The DateTime that the envelope changed status (i.e. was created or sent.)',
            ),
          ),
        ),
        templateRoles: v.optional(
          v.pipe(
            v.array(TemplateRoleSchema),
            v.description(
              "This object specifies the template recipients. Each `roleName` in the template must have a recipient assigned to it. This object is comprised of the following elements:\n\n* `email`: The recipient's email address.\n* `name`: The recipient's name.\n* `roleName`: The template roleName associated with the recipient.\n* `clientUserId`: An optional property that specifies whether the recipient is embedded or remote. If the `clientUserId` is not null, then the recipient is embedded. Note that if a `clientUserId` is used and the account settings `signerMustHaveAccount` or `signerMustLoginToSign` are **true,** an error is generated on sending.\n* `defaultRecipient`: Optional, When **true,** this recipient is the default recipient and any tabs generated by the `transformPdfFields` option are mapped to this recipient.\n* `routingOrder`: This specifies the routing order of the recipient in the envelope.\n* `accessCode`: This optional element specifies the access code a recipient has to enter to validate the identity. Maximum Length: 50 characters.\n* `inPersonSignerName`: Optional. If the template role is an in-person signer, this is the full legal name of the signer. Maximum Length: 100 characters.\n* `emailNotification`: This is an optional complex element that has a role-specific `emailSubject`, `emailBody`, and `language`. It follows the same format as the `emailNotification` property for recipients.\n* `tabs`: This property enables the tab values to be specified for matching to tabs in the template.\n",
            ),
          ),
        ),
        templatesUri: v.optional(
          v.pipe(
            v.string(),
            v.description('The URI for retrieving any templates associated with the envelope.'),
          ),
        ),
        transactionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              " Used to identify an envelope. The ID is a sender-generated value and is valid in the DocuSign system for 7 days. DocuSign recommends that you use a transaction ID for offline signing to ensure that an envelope is not sent multiple times. You can use the `transactionId` property to determine an envelope's status (i.e. was it created or not) in cases where the Internet connection was lost before the envelope status was returned.",
            ),
          ),
        ),
        useDisclosure: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When **true,** the disclosure is shown to recipients in accordance with the account's Electronic Record and Signature Disclosure frequency setting. When **false,** the Electronic Record and Signature Disclosure is not shown to any envelope recipients. \n\nIf the `useDisclosure` property is not set, then the account's normal disclosure setting is used and the value of the `useDisclosure` property is not returned in responses when getting envelope information.",
            ),
          ),
        ),
        voidedDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('The date and time the envelope or template was voided.'),
          ),
        ),
        voidedReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason the envelope or template was voided.\n\n**Note:** The string is truncated to the first 200 characters.\n',
            ),
          ),
        ),
        workflow: v.optional(WorkflowSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdFields: t.procedure
    .input(v.object({ accountId: v.string(), documentId: v.string(), templateId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdFields: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        templateId: v.string(),
        documentFields: v.optional(
          v.pipe(
            v.array(NameValueSchema),
            v.description(
              'The array of name/value custom data strings to be added to a document. Custom document field information is returned in the status, but otherwise is not used by DocuSign. The array contains the elements: \n\n* `name`: A string that can be a maximum of 50 characters. \n* `value`: A string that can be a maximum of 200 characters.\n\nIf you are using XML, the name/value pair is contained in a `nameValue` element. \n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdFields: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        templateId: v.string(),
        documentFields: v.optional(
          v.pipe(
            v.array(NameValueSchema),
            v.description(
              'The array of name/value custom data strings to be added to a document. Custom document field information is returned in the status, but otherwise is not used by DocuSign. The array contains the elements: \n\n* `name`: A string that can be a maximum of 50 characters. \n* `value`: A string that can be a maximum of 200 characters.\n\nIf you are using XML, the name/value pair is contained in a `nameValue` element. \n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdFields: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        templateId: v.string(),
        documentFields: v.optional(
          v.pipe(
            v.array(NameValueSchema),
            v.description(
              'The array of name/value custom data strings to be added to a document. Custom document field information is returned in the status, but otherwise is not used by DocuSign. The array contains the elements: \n\n* `name`: A string that can be a maximum of 50 characters. \n* `value`: A string that can be a maximum of 200 characters.\n\nIf you are using XML, the name/value pair is contained in a `nameValue` element. \n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdHtmlDefinitions: t.procedure
    .input(v.object({ accountId: v.string(), documentId: v.string(), templateId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdPages: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        templateId: v.string(),
        count: v.optional(v.string()),
        dpi: v.optional(v.string()),
        max_height: v.optional(v.string()),
        max_width: v.optional(v.string()),
        nocache: v.optional(v.string()),
        show_changes: v.optional(v.string()),
        start_position: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdPagesPageNumber: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        pageNumber: v.string(),
        templateId: v.string(),
        password: v.optional(
          v.pipe(v.string(), v.description("The user's encrypted password hash.")),
        ),
        rotate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sets the direction the page image is rotated. The possible settings are: left or right',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdPagesPageNumberPageImage: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        pageNumber: v.string(),
        templateId: v.string(),
        dpi: v.optional(v.string()),
        max_height: v.optional(v.string()),
        max_width: v.optional(v.string()),
        show_changes: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdPagesPageNumberPageImage: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        pageNumber: v.string(),
        templateId: v.string(),
        password: v.optional(
          v.pipe(v.string(), v.description("The user's encrypted password hash.")),
        ),
        rotate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sets the direction the page image is rotated. The possible settings are: left or right',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdPagesPageNumberTabs: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        pageNumber: v.string(),
        templateId: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdResponsiveHtmlPreview: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        templateId: v.string(),
        displayAnchorPrefix: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contains text that all display anchors must start with. Using at least four characters will improve anchor processing performance.',
            ),
          ),
        ),
        displayAnchors: v.optional(
          v.pipe(
            v.array(DocumentHtmlDisplayAnchorSchema),
            v.description(
              'An object that defines how to handle a section of the HTML in signing. This property enables an incoming request to make a section of the HTML collapsible and expandable or hidden from view.\n\nA start anchor, end anchor, or both are required.\nIf the anchors are not found, the display anchor will be ignored.\n\nFor a list of the available types, see the\n[`display` property](/docs/esign-rest-api/reference/envelopes/envelopes/create/#schema__envelopedefinition_documents_htmldefinition_displayanchors_displaysettings_display)\nof the\n[`displaySettings` object.](/docs/esign-rest-api/reference/envelopes/envelopes/create/#schema__envelopedefinition_documents_htmldefinition_displayanchors_displaysettings)',
            ),
          ),
        ),
        displayOrder: v.optional(
          v.pipe(
            v.string(),
            v.description('The position on the page where the display section appears.'),
          ),
        ),
        displayPageNumber: v.optional(
          v.pipe(
            v.string(),
            v.description('The number of the page on which the display section appears.'),
          ),
        ),
        documentGuid: v.optional(v.pipe(v.string(), v.description('The GUID of the document.'))),
        headerLabel: v.optional(
          v.pipe(
            v.string(),
            v.description('Header text or an HTML tag to place above the responsive HTML block.'),
          ),
        ),
        maxScreenWidth: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If set, the responsive HTML version of the signing document will only display on screens with the specified pixel width or less. If the screen is larger than the value that you specify, the default PDF version of the content displays instead.\n\nThis setting can also be configured at the account level.\n',
            ),
          ),
        ),
        removeEmptyTags: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Holds a comma-separated list of HTML tags to remove if they have no text within their node (including child nodes).',
            ),
          ),
        ),
        showMobileOptimizedToggle: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When **true** (the default), the **Mobile-Friendly** toggle displays at the top of the screen on the user's mobile device. When **false,** the toggle will not be displayed.\n\nthe **Mobile-Friendly** toggle lets the user switch between the mobile-friendly and the PDF versions of a document. For example, the recipient can use this toggle to review the document using the PDF view before they finish signing.\n",
            ),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the type of responsive signing that will be used with the document.\n\nIf the value of this property is valid HTML,\nand the [smart sections feature][] is enabled,\nthe HTML code is used to display the signing page:\n\n```\nsource: "<html> ... <body><p>hello world</p></body></html>"\n```\n\nIf the value of this property is the string `document`,\nthe HTML signing page is generated from the provided document.\n\n```\nsource: "document"\n```\n\n**Related topics**\n\n- [How to create a signable HTML document](/docs/esign-rest-api/how-to/creating-signable-html/)\n- [How to convert a PDF file into a signable HTML document](/docs/esign-rest-api/how-to/converting-pdf/)\n- [Responsive signing](/docs/esign-rest-api/esign101/concepts/responsive/)\n\n\n[smart sections feature]: https://support.docusign.com/s/document-item?language=en_US&bundleId=gbo1643332197980&topicId=qlx1578456478178.html&_LANG=enus',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdTabs: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        templateId: v.string(),
        page_numbers: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdTabs: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        templateId: v.string(),
        approveTabs: v.optional(
          v.pipe(
            v.array(ApproveSchema),
            v.description(
              "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        checkboxTabs: v.optional(
          v.pipe(
            v.array(CheckboxSchema),
            v.description(
              'A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        commentThreadTabs: v.optional(
          v.pipe(
            v.array(CommentThreadSchema),
            v.description(
              "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
            ),
          ),
        ),
        commissionCountyTabs: v.optional(
          v.pipe(
            v.array(CommissionCountySchema),
            v.description(
              "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionExpirationTabs: v.optional(
          v.pipe(
            v.array(CommissionExpirationSchema),
            v.description(
              "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionNumberTabs: v.optional(
          v.pipe(
            v.array(CommissionNumberSchema),
            v.description(
              "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionStateTabs: v.optional(
          v.pipe(
            v.array(CommissionStateSchema),
            v.description(
              "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        companyTabs: v.optional(
          v.pipe(
            v.array(CompanySchema),
            v.description(
              "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
            ),
          ),
        ),
        currencyTabs: v.optional(v.pipe(v.array(CurrencySchema), v.description(''))),
        dateSignedTabs: v.optional(
          v.pipe(
            v.array(DateSignedSchema),
            v.description(
              "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        dateTabs: v.optional(
          v.pipe(
            v.array(DateSchema),
            v.description(
              "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        declineTabs: v.optional(
          v.pipe(
            v.array(DeclineSchema),
            v.description(
              "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        drawTabs: v.optional(
          v.pipe(
            v.array(DrawSchema),
            v.description(
              'A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.',
            ),
          ),
        ),
        emailAddressTabs: v.optional(
          v.pipe(
            v.array(EmailAddressSchema),
            v.description(
              "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        emailTabs: v.optional(
          v.pipe(
            v.array(EmailSchema),
            v.description(
              'A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        envelopeIdTabs: v.optional(
          v.pipe(
            v.array(EnvelopeIdSchema),
            v.description(
              "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
            ),
          ),
        ),
        firstNameTabs: v.optional(
          v.pipe(
            v.array(FirstNameSchema),
            v.description(
              "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
            ),
          ),
        ),
        formulaTabs: v.optional(
          v.pipe(
            v.array(FormulaTabSchema),
            v.description(
              'A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        fullNameTabs: v.optional(
          v.pipe(
            v.array(FullNameSchema),
            v.description(
              "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        initialHereTabs: v.optional(
          v.pipe(
            v.array(InitialHereSchema),
            v.description(
              "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        lastNameTabs: v.optional(
          v.pipe(
            v.array(LastNameSchema),
            v.description(
              "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        listTabs: v.optional(
          v.pipe(
            v.array(ListSchema),
            v.description(
              "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        notarizeTabs: v.optional(
          v.pipe(
            v.array(NotarizeSchema),
            v.description(
              'A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        notarySealTabs: v.optional(
          v.pipe(
            v.array(NotarySealSchema),
            v.description(
              'A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/',
            ),
          ),
        ),
        noteTabs: v.optional(
          v.pipe(
            v.array(NoteSchema),
            v.description(
              'A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        numberTabs: v.optional(
          v.pipe(
            v.array(NumberSchema),
            v.description(
              'A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        numericalTabs: v.optional(v.pipe(v.array(NumericalSchema), v.description(''))),
        phoneNumberTabs: v.optional(
          v.pipe(
            v.array(PhoneNumberSchema),
            v.description(
              'A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/',
            ),
          ),
        ),
        polyLineOverlayTabs: v.optional(
          v.pipe(
            v.array(PolyLineOverlaySchema),
            v.description(
              "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
            ),
          ),
        ),
        prefillTabs: v.optional(PrefillTabsSchema),
        radioGroupTabs: v.optional(
          v.pipe(
            v.array(RadioGroupSchema),
            v.description(
              'A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        signHereTabs: v.optional(
          v.pipe(
            v.array(SignHereSchema),
            v.description(
              "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        signerAttachmentTabs: v.optional(
          v.pipe(
            v.array(SignerAttachmentSchema),
            v.description(
              "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        smartSectionTabs: v.optional(
          v.pipe(
            v.array(SmartSectionSchema),
            v.description(
              'A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.',
            ),
          ),
        ),
        ssnTabs: v.optional(
          v.pipe(
            v.array(SsnSchema),
            v.description(
              'A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        tabGroups: v.optional(
          v.pipe(
            v.array(TabGroupSchema),
            v.description(
              "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
            ),
          ),
        ),
        textTabs: v.optional(
          v.pipe(
            v.array(TextSchema),
            v.description(
              'A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        titleTabs: v.optional(
          v.pipe(
            v.array(TitleSchema),
            v.description(
              "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        viewTabs: v.optional(
          v.pipe(
            v.array(ViewSchema),
            v.description(
              'A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        zipTabs: v.optional(
          v.pipe(
            v.array(ZipSchema),
            v.description(
              'A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdTabs: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        templateId: v.string(),
        approveTabs: v.optional(
          v.pipe(
            v.array(ApproveSchema),
            v.description(
              "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        checkboxTabs: v.optional(
          v.pipe(
            v.array(CheckboxSchema),
            v.description(
              'A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        commentThreadTabs: v.optional(
          v.pipe(
            v.array(CommentThreadSchema),
            v.description(
              "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
            ),
          ),
        ),
        commissionCountyTabs: v.optional(
          v.pipe(
            v.array(CommissionCountySchema),
            v.description(
              "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionExpirationTabs: v.optional(
          v.pipe(
            v.array(CommissionExpirationSchema),
            v.description(
              "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionNumberTabs: v.optional(
          v.pipe(
            v.array(CommissionNumberSchema),
            v.description(
              "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionStateTabs: v.optional(
          v.pipe(
            v.array(CommissionStateSchema),
            v.description(
              "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        companyTabs: v.optional(
          v.pipe(
            v.array(CompanySchema),
            v.description(
              "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
            ),
          ),
        ),
        currencyTabs: v.optional(v.pipe(v.array(CurrencySchema), v.description(''))),
        dateSignedTabs: v.optional(
          v.pipe(
            v.array(DateSignedSchema),
            v.description(
              "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        dateTabs: v.optional(
          v.pipe(
            v.array(DateSchema),
            v.description(
              "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        declineTabs: v.optional(
          v.pipe(
            v.array(DeclineSchema),
            v.description(
              "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        drawTabs: v.optional(
          v.pipe(
            v.array(DrawSchema),
            v.description(
              'A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.',
            ),
          ),
        ),
        emailAddressTabs: v.optional(
          v.pipe(
            v.array(EmailAddressSchema),
            v.description(
              "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        emailTabs: v.optional(
          v.pipe(
            v.array(EmailSchema),
            v.description(
              'A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        envelopeIdTabs: v.optional(
          v.pipe(
            v.array(EnvelopeIdSchema),
            v.description(
              "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
            ),
          ),
        ),
        firstNameTabs: v.optional(
          v.pipe(
            v.array(FirstNameSchema),
            v.description(
              "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
            ),
          ),
        ),
        formulaTabs: v.optional(
          v.pipe(
            v.array(FormulaTabSchema),
            v.description(
              'A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        fullNameTabs: v.optional(
          v.pipe(
            v.array(FullNameSchema),
            v.description(
              "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        initialHereTabs: v.optional(
          v.pipe(
            v.array(InitialHereSchema),
            v.description(
              "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        lastNameTabs: v.optional(
          v.pipe(
            v.array(LastNameSchema),
            v.description(
              "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        listTabs: v.optional(
          v.pipe(
            v.array(ListSchema),
            v.description(
              "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        notarizeTabs: v.optional(
          v.pipe(
            v.array(NotarizeSchema),
            v.description(
              'A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        notarySealTabs: v.optional(
          v.pipe(
            v.array(NotarySealSchema),
            v.description(
              'A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/',
            ),
          ),
        ),
        noteTabs: v.optional(
          v.pipe(
            v.array(NoteSchema),
            v.description(
              'A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        numberTabs: v.optional(
          v.pipe(
            v.array(NumberSchema),
            v.description(
              'A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        numericalTabs: v.optional(v.pipe(v.array(NumericalSchema), v.description(''))),
        phoneNumberTabs: v.optional(
          v.pipe(
            v.array(PhoneNumberSchema),
            v.description(
              'A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/',
            ),
          ),
        ),
        polyLineOverlayTabs: v.optional(
          v.pipe(
            v.array(PolyLineOverlaySchema),
            v.description(
              "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
            ),
          ),
        ),
        prefillTabs: v.optional(PrefillTabsSchema),
        radioGroupTabs: v.optional(
          v.pipe(
            v.array(RadioGroupSchema),
            v.description(
              'A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        signHereTabs: v.optional(
          v.pipe(
            v.array(SignHereSchema),
            v.description(
              "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        signerAttachmentTabs: v.optional(
          v.pipe(
            v.array(SignerAttachmentSchema),
            v.description(
              "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        smartSectionTabs: v.optional(
          v.pipe(
            v.array(SmartSectionSchema),
            v.description(
              'A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.',
            ),
          ),
        ),
        ssnTabs: v.optional(
          v.pipe(
            v.array(SsnSchema),
            v.description(
              'A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        tabGroups: v.optional(
          v.pipe(
            v.array(TabGroupSchema),
            v.description(
              "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
            ),
          ),
        ),
        textTabs: v.optional(
          v.pipe(
            v.array(TextSchema),
            v.description(
              'A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        titleTabs: v.optional(
          v.pipe(
            v.array(TitleSchema),
            v.description(
              "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        viewTabs: v.optional(
          v.pipe(
            v.array(ViewSchema),
            v.description(
              'A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        zipTabs: v.optional(
          v.pipe(
            v.array(ZipSchema),
            v.description(
              'A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdTabs: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        templateId: v.string(),
        approveTabs: v.optional(
          v.pipe(
            v.array(ApproveSchema),
            v.description(
              "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        checkboxTabs: v.optional(
          v.pipe(
            v.array(CheckboxSchema),
            v.description(
              'A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        commentThreadTabs: v.optional(
          v.pipe(
            v.array(CommentThreadSchema),
            v.description(
              "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
            ),
          ),
        ),
        commissionCountyTabs: v.optional(
          v.pipe(
            v.array(CommissionCountySchema),
            v.description(
              "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionExpirationTabs: v.optional(
          v.pipe(
            v.array(CommissionExpirationSchema),
            v.description(
              "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionNumberTabs: v.optional(
          v.pipe(
            v.array(CommissionNumberSchema),
            v.description(
              "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionStateTabs: v.optional(
          v.pipe(
            v.array(CommissionStateSchema),
            v.description(
              "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        companyTabs: v.optional(
          v.pipe(
            v.array(CompanySchema),
            v.description(
              "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
            ),
          ),
        ),
        currencyTabs: v.optional(v.pipe(v.array(CurrencySchema), v.description(''))),
        dateSignedTabs: v.optional(
          v.pipe(
            v.array(DateSignedSchema),
            v.description(
              "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        dateTabs: v.optional(
          v.pipe(
            v.array(DateSchema),
            v.description(
              "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        declineTabs: v.optional(
          v.pipe(
            v.array(DeclineSchema),
            v.description(
              "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        drawTabs: v.optional(
          v.pipe(
            v.array(DrawSchema),
            v.description(
              'A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.',
            ),
          ),
        ),
        emailAddressTabs: v.optional(
          v.pipe(
            v.array(EmailAddressSchema),
            v.description(
              "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        emailTabs: v.optional(
          v.pipe(
            v.array(EmailSchema),
            v.description(
              'A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        envelopeIdTabs: v.optional(
          v.pipe(
            v.array(EnvelopeIdSchema),
            v.description(
              "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
            ),
          ),
        ),
        firstNameTabs: v.optional(
          v.pipe(
            v.array(FirstNameSchema),
            v.description(
              "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
            ),
          ),
        ),
        formulaTabs: v.optional(
          v.pipe(
            v.array(FormulaTabSchema),
            v.description(
              'A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        fullNameTabs: v.optional(
          v.pipe(
            v.array(FullNameSchema),
            v.description(
              "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        initialHereTabs: v.optional(
          v.pipe(
            v.array(InitialHereSchema),
            v.description(
              "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        lastNameTabs: v.optional(
          v.pipe(
            v.array(LastNameSchema),
            v.description(
              "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        listTabs: v.optional(
          v.pipe(
            v.array(ListSchema),
            v.description(
              "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        notarizeTabs: v.optional(
          v.pipe(
            v.array(NotarizeSchema),
            v.description(
              'A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        notarySealTabs: v.optional(
          v.pipe(
            v.array(NotarySealSchema),
            v.description(
              'A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/',
            ),
          ),
        ),
        noteTabs: v.optional(
          v.pipe(
            v.array(NoteSchema),
            v.description(
              'A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        numberTabs: v.optional(
          v.pipe(
            v.array(NumberSchema),
            v.description(
              'A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        numericalTabs: v.optional(v.pipe(v.array(NumericalSchema), v.description(''))),
        phoneNumberTabs: v.optional(
          v.pipe(
            v.array(PhoneNumberSchema),
            v.description(
              'A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/',
            ),
          ),
        ),
        polyLineOverlayTabs: v.optional(
          v.pipe(
            v.array(PolyLineOverlaySchema),
            v.description(
              "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
            ),
          ),
        ),
        prefillTabs: v.optional(PrefillTabsSchema),
        radioGroupTabs: v.optional(
          v.pipe(
            v.array(RadioGroupSchema),
            v.description(
              'A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        signHereTabs: v.optional(
          v.pipe(
            v.array(SignHereSchema),
            v.description(
              "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        signerAttachmentTabs: v.optional(
          v.pipe(
            v.array(SignerAttachmentSchema),
            v.description(
              "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        smartSectionTabs: v.optional(
          v.pipe(
            v.array(SmartSectionSchema),
            v.description(
              'A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.',
            ),
          ),
        ),
        ssnTabs: v.optional(
          v.pipe(
            v.array(SsnSchema),
            v.description(
              'A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        tabGroups: v.optional(
          v.pipe(
            v.array(TabGroupSchema),
            v.description(
              "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
            ),
          ),
        ),
        textTabs: v.optional(
          v.pipe(
            v.array(TextSchema),
            v.description(
              'A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        titleTabs: v.optional(
          v.pipe(
            v.array(TitleSchema),
            v.description(
              "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        viewTabs: v.optional(
          v.pipe(
            v.array(ViewSchema),
            v.description(
              'A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        zipTabs: v.optional(
          v.pipe(
            v.array(ZipSchema),
            v.description(
              'A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdHtmlDefinitions: t.procedure
    .input(v.object({ accountId: v.string(), templateId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdLock: t.procedure
    .input(v.object({ accountId: v.string(), templateId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdLock: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        lockDurationInSeconds: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of seconds to lock the envelope for editing.  Must be greater than 0 seconds.',
            ),
          ),
        ),
        lockType: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of lock.  Currently `edit` is the only supported type.'),
          ),
        ),
        lockedByApp: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A friendly name of the application used to lock the envelope.  Will be used in error messages to the user when lock conflicts occur.',
            ),
          ),
        ),
        templatePassword: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The [password for the template](https://support.docusign.com/en/guides/ndse-user-guide-template-passwords). If you are using a lock for a template that has a password or an envelope that is based on a template that has a password, you must enter the `templatePassword` to save the changes.',
            ),
          ),
        ),
        useScratchPad: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** a scratchpad is used to edit information.\n '),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTemplatesTemplateIdLock: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        lockDurationInSeconds: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of seconds to lock the envelope for editing.  Must be greater than 0 seconds.',
            ),
          ),
        ),
        lockType: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of lock.  Currently `edit` is the only supported type.'),
          ),
        ),
        lockedByApp: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A friendly name of the application used to lock the envelope.  Will be used in error messages to the user when lock conflicts occur.',
            ),
          ),
        ),
        templatePassword: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The [password for the template](https://support.docusign.com/en/guides/ndse-user-guide-template-passwords). If you are using a lock for a template that has a password or an envelope that is based on a template that has a password, you must enter the `templatePassword` to save the changes.',
            ),
          ),
        ),
        useScratchPad: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** a scratchpad is used to edit information.\n '),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdLock: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        lockDurationInSeconds: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of seconds to lock the envelope for editing.  Must be greater than 0 seconds.',
            ),
          ),
        ),
        lockType: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of lock.  Currently `edit` is the only supported type.'),
          ),
        ),
        lockedByApp: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A friendly name of the application used to lock the envelope.  Will be used in error messages to the user when lock conflicts occur.',
            ),
          ),
        ),
        templatePassword: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The [password for the template](https://support.docusign.com/en/guides/ndse-user-guide-template-passwords). If you are using a lock for a template that has a password or an envelope that is based on a template that has a password, you must enter the `templatePassword` to save the changes.',
            ),
          ),
        ),
        useScratchPad: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** a scratchpad is used to edit information.\n '),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdNotification: t.procedure
    .input(v.object({ accountId: v.string(), templateId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdNotification: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        expirations: v.optional(ExpirationsSchema),
        password: v.optional(
          v.pipe(v.string(), v.description("The user's encrypted password hash.")),
        ),
        reminders: v.optional(RemindersSchema),
        useAccountDefaults: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the account default notification settings are used for the envelope, overriding the reminders and expirations settings. When **false,** the reminders and expirations settings specified in this request are used. The default value is **false.**',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdRecipients: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        include_anchor_tab_locations: v.optional(v.string()),
        include_extended: v.optional(v.string()),
        include_tabs: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdRecipients: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        resend_envelope: v.optional(v.string()),
        agents: v.optional(
          v.pipe(
            v.array(AgentSchema),
            v.description('A list of agent recipients assigned to the documents.'),
          ),
        ),
        carbonCopies: v.optional(
          v.pipe(
            v.array(CarbonCopySchema),
            v.description('A list of carbon copy recipients assigned to the documents.'),
          ),
        ),
        certifiedDeliveries: v.optional(
          v.pipe(
            v.array(CertifiedDeliverySchema),
            v.description(
              'A complex type containing information on a recipient the must receive the completed documents for the envelope to be completed, but the recipient does not need to sign, initial, date, or add information to any of the documents.',
            ),
          ),
        ),
        currentRoutingOrder: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The routing order of the current recipient. If this value equals a particular signer's routing order, it indicates that the envelope has been sent to that recipient, but he or she has not completed the required actions.",
            ),
          ),
        ),
        editors: v.optional(
          v.pipe(
            v.array(EditorSchema),
            v.description('A list of users who can edit the envelope.'),
          ),
        ),
        errorDetails: v.optional(ErrorDetailsSchema),
        inPersonSigners: v.optional(
          v.pipe(
            v.array(InPersonSignerSchema),
            v.description(
              'Specifies a signer that is in the same physical location as a DocuSign user who will act as a Signing Host for the transaction. The recipient added is the Signing Host and new separate Signer Name field appears after Sign in person is selected.',
            ),
          ),
        ),
        intermediaries: v.optional(
          v.pipe(
            v.array(IntermediarySchema),
            v.description(
              'Identifies a recipient that can, but is not required to, add name and email information for recipients at the same or subsequent level in the routing order (until subsequent Agents, Editors or Intermediaries recipient types are added).',
            ),
          ),
        ),
        notaries: v.optional(
          v.pipe(
            v.array(NotaryRecipientSchema),
            v.description('A list of notary recipients on the envelope.'),
          ),
        ),
        participants: v.optional(v.pipe(v.array(ParticipantSchema), v.description(''))),
        recipientCount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The list of recipient event statuses that will trigger Connect to send updates to the url. It can be a two-part list with:\n\n* recipientEventStatusCode - The recipient status, this can be Sent, Delivered, Completed, Declined, AuthenticationFailed, and AutoResponded.\n* includeDocuments - When **true,** the envelope time zone information is included in the message.',
            ),
          ),
        ),
        seals: v.optional(
          v.pipe(
            v.array(SealSignSchema),
            v.description(
              'Specifies one or more electronic seals to apply on documents. For more information on Electronic Seals , see https://support.docusign.com/en/guides/ndse-user-guide-apply-electronic-seals',
            ),
          ),
        ),
        signers: v.optional(
          v.pipe(v.array(SignerSchema), v.description('A list of signers on the envelope.')),
        ),
        witnesses: v.optional(
          v.pipe(
            v.array(WitnessSchema),
            v.description('A list of signers who act as witnesses on the envelope.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTemplatesTemplateIdRecipients: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        resend_envelope: v.optional(v.string()),
        agents: v.optional(
          v.pipe(
            v.array(AgentSchema),
            v.description('A list of agent recipients assigned to the documents.'),
          ),
        ),
        carbonCopies: v.optional(
          v.pipe(
            v.array(CarbonCopySchema),
            v.description('A list of carbon copy recipients assigned to the documents.'),
          ),
        ),
        certifiedDeliveries: v.optional(
          v.pipe(
            v.array(CertifiedDeliverySchema),
            v.description(
              'A complex type containing information on a recipient the must receive the completed documents for the envelope to be completed, but the recipient does not need to sign, initial, date, or add information to any of the documents.',
            ),
          ),
        ),
        currentRoutingOrder: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The routing order of the current recipient. If this value equals a particular signer's routing order, it indicates that the envelope has been sent to that recipient, but he or she has not completed the required actions.",
            ),
          ),
        ),
        editors: v.optional(
          v.pipe(
            v.array(EditorSchema),
            v.description('A list of users who can edit the envelope.'),
          ),
        ),
        errorDetails: v.optional(ErrorDetailsSchema),
        inPersonSigners: v.optional(
          v.pipe(
            v.array(InPersonSignerSchema),
            v.description(
              'Specifies a signer that is in the same physical location as a DocuSign user who will act as a Signing Host for the transaction. The recipient added is the Signing Host and new separate Signer Name field appears after Sign in person is selected.',
            ),
          ),
        ),
        intermediaries: v.optional(
          v.pipe(
            v.array(IntermediarySchema),
            v.description(
              'Identifies a recipient that can, but is not required to, add name and email information for recipients at the same or subsequent level in the routing order (until subsequent Agents, Editors or Intermediaries recipient types are added).',
            ),
          ),
        ),
        notaries: v.optional(
          v.pipe(
            v.array(NotaryRecipientSchema),
            v.description('A list of notary recipients on the envelope.'),
          ),
        ),
        participants: v.optional(v.pipe(v.array(ParticipantSchema), v.description(''))),
        recipientCount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The list of recipient event statuses that will trigger Connect to send updates to the url. It can be a two-part list with:\n\n* recipientEventStatusCode - The recipient status, this can be Sent, Delivered, Completed, Declined, AuthenticationFailed, and AutoResponded.\n* includeDocuments - When **true,** the envelope time zone information is included in the message.',
            ),
          ),
        ),
        seals: v.optional(
          v.pipe(
            v.array(SealSignSchema),
            v.description(
              'Specifies one or more electronic seals to apply on documents. For more information on Electronic Seals , see https://support.docusign.com/en/guides/ndse-user-guide-apply-electronic-seals',
            ),
          ),
        ),
        signers: v.optional(
          v.pipe(v.array(SignerSchema), v.description('A list of signers on the envelope.')),
        ),
        witnesses: v.optional(
          v.pipe(
            v.array(WitnessSchema),
            v.description('A list of signers who act as witnesses on the envelope.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdRecipients: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        agents: v.optional(
          v.pipe(
            v.array(AgentSchema),
            v.description('A list of agent recipients assigned to the documents.'),
          ),
        ),
        carbonCopies: v.optional(
          v.pipe(
            v.array(CarbonCopySchema),
            v.description('A list of carbon copy recipients assigned to the documents.'),
          ),
        ),
        certifiedDeliveries: v.optional(
          v.pipe(
            v.array(CertifiedDeliverySchema),
            v.description(
              'A complex type containing information on a recipient the must receive the completed documents for the envelope to be completed, but the recipient does not need to sign, initial, date, or add information to any of the documents.',
            ),
          ),
        ),
        currentRoutingOrder: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The routing order of the current recipient. If this value equals a particular signer's routing order, it indicates that the envelope has been sent to that recipient, but he or she has not completed the required actions.",
            ),
          ),
        ),
        editors: v.optional(
          v.pipe(
            v.array(EditorSchema),
            v.description('A list of users who can edit the envelope.'),
          ),
        ),
        errorDetails: v.optional(ErrorDetailsSchema),
        inPersonSigners: v.optional(
          v.pipe(
            v.array(InPersonSignerSchema),
            v.description(
              'Specifies a signer that is in the same physical location as a DocuSign user who will act as a Signing Host for the transaction. The recipient added is the Signing Host and new separate Signer Name field appears after Sign in person is selected.',
            ),
          ),
        ),
        intermediaries: v.optional(
          v.pipe(
            v.array(IntermediarySchema),
            v.description(
              'Identifies a recipient that can, but is not required to, add name and email information for recipients at the same or subsequent level in the routing order (until subsequent Agents, Editors or Intermediaries recipient types are added).',
            ),
          ),
        ),
        notaries: v.optional(
          v.pipe(
            v.array(NotaryRecipientSchema),
            v.description('A list of notary recipients on the envelope.'),
          ),
        ),
        participants: v.optional(v.pipe(v.array(ParticipantSchema), v.description(''))),
        recipientCount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The list of recipient event statuses that will trigger Connect to send updates to the url. It can be a two-part list with:\n\n* recipientEventStatusCode - The recipient status, this can be Sent, Delivered, Completed, Declined, AuthenticationFailed, and AutoResponded.\n* includeDocuments - When **true,** the envelope time zone information is included in the message.',
            ),
          ),
        ),
        seals: v.optional(
          v.pipe(
            v.array(SealSignSchema),
            v.description(
              'Specifies one or more electronic seals to apply on documents. For more information on Electronic Seals , see https://support.docusign.com/en/guides/ndse-user-guide-apply-electronic-seals',
            ),
          ),
        ),
        signers: v.optional(
          v.pipe(v.array(SignerSchema), v.description('A list of signers on the envelope.')),
        ),
        witnesses: v.optional(
          v.pipe(
            v.array(WitnessSchema),
            v.description('A list of signers who act as witnesses on the envelope.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdRecipientsDocumentVisibility: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        documentVisibility: v.optional(
          v.pipe(
            v.array(DocumentVisibilitySchema),
            v.description(
              'An array of `documentVisibility` objects that specifies which documents are visible to which recipients.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        recipientId: v.string(),
        templateId: v.string(),
        agents: v.optional(
          v.pipe(
            v.array(AgentSchema),
            v.description('A list of agent recipients assigned to the documents.'),
          ),
        ),
        carbonCopies: v.optional(
          v.pipe(
            v.array(CarbonCopySchema),
            v.description('A list of carbon copy recipients assigned to the documents.'),
          ),
        ),
        certifiedDeliveries: v.optional(
          v.pipe(
            v.array(CertifiedDeliverySchema),
            v.description(
              'A complex type containing information on a recipient the must receive the completed documents for the envelope to be completed, but the recipient does not need to sign, initial, date, or add information to any of the documents.',
            ),
          ),
        ),
        currentRoutingOrder: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The routing order of the current recipient. If this value equals a particular signer's routing order, it indicates that the envelope has been sent to that recipient, but he or she has not completed the required actions.",
            ),
          ),
        ),
        editors: v.optional(
          v.pipe(
            v.array(EditorSchema),
            v.description('A list of users who can edit the envelope.'),
          ),
        ),
        errorDetails: v.optional(ErrorDetailsSchema),
        inPersonSigners: v.optional(
          v.pipe(
            v.array(InPersonSignerSchema),
            v.description(
              'Specifies a signer that is in the same physical location as a DocuSign user who will act as a Signing Host for the transaction. The recipient added is the Signing Host and new separate Signer Name field appears after Sign in person is selected.',
            ),
          ),
        ),
        intermediaries: v.optional(
          v.pipe(
            v.array(IntermediarySchema),
            v.description(
              'Identifies a recipient that can, but is not required to, add name and email information for recipients at the same or subsequent level in the routing order (until subsequent Agents, Editors or Intermediaries recipient types are added).',
            ),
          ),
        ),
        notaries: v.optional(
          v.pipe(
            v.array(NotaryRecipientSchema),
            v.description('A list of notary recipients on the envelope.'),
          ),
        ),
        participants: v.optional(v.pipe(v.array(ParticipantSchema), v.description(''))),
        recipientCount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The list of recipient event statuses that will trigger Connect to send updates to the url. It can be a two-part list with:\n\n* recipientEventStatusCode - The recipient status, this can be Sent, Delivered, Completed, Declined, AuthenticationFailed, and AutoResponded.\n* includeDocuments - When **true,** the envelope time zone information is included in the message.',
            ),
          ),
        ),
        seals: v.optional(
          v.pipe(
            v.array(SealSignSchema),
            v.description(
              'Specifies one or more electronic seals to apply on documents. For more information on Electronic Seals , see https://support.docusign.com/en/guides/ndse-user-guide-apply-electronic-seals',
            ),
          ),
        ),
        signers: v.optional(
          v.pipe(v.array(SignerSchema), v.description('A list of signers on the envelope.')),
        ),
        witnesses: v.optional(
          v.pipe(
            v.array(WitnessSchema),
            v.description('A list of signers who act as witnesses on the envelope.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdBulkRecipients: t.procedure
    .input(v.object({ accountId: v.string(), recipientId: v.string(), templateId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdDocumentVisibility: t.procedure
    .input(v.object({ accountId: v.string(), recipientId: v.string(), templateId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdDocumentVisibility: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        recipientId: v.string(),
        templateId: v.string(),
        documentVisibility: v.optional(
          v.pipe(
            v.array(DocumentVisibilitySchema),
            v.description(
              'An array of `documentVisibility` objects that specifies which documents are visible to which recipients.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdTabs: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        recipientId: v.string(),
        templateId: v.string(),
        include_anchor_tab_locations: v.optional(v.string()),
        include_metadata: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdTabs: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        recipientId: v.string(),
        templateId: v.string(),
        approveTabs: v.optional(
          v.pipe(
            v.array(ApproveSchema),
            v.description(
              "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        checkboxTabs: v.optional(
          v.pipe(
            v.array(CheckboxSchema),
            v.description(
              'A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        commentThreadTabs: v.optional(
          v.pipe(
            v.array(CommentThreadSchema),
            v.description(
              "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
            ),
          ),
        ),
        commissionCountyTabs: v.optional(
          v.pipe(
            v.array(CommissionCountySchema),
            v.description(
              "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionExpirationTabs: v.optional(
          v.pipe(
            v.array(CommissionExpirationSchema),
            v.description(
              "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionNumberTabs: v.optional(
          v.pipe(
            v.array(CommissionNumberSchema),
            v.description(
              "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionStateTabs: v.optional(
          v.pipe(
            v.array(CommissionStateSchema),
            v.description(
              "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        companyTabs: v.optional(
          v.pipe(
            v.array(CompanySchema),
            v.description(
              "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
            ),
          ),
        ),
        currencyTabs: v.optional(v.pipe(v.array(CurrencySchema), v.description(''))),
        dateSignedTabs: v.optional(
          v.pipe(
            v.array(DateSignedSchema),
            v.description(
              "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        dateTabs: v.optional(
          v.pipe(
            v.array(DateSchema),
            v.description(
              "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        declineTabs: v.optional(
          v.pipe(
            v.array(DeclineSchema),
            v.description(
              "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        drawTabs: v.optional(
          v.pipe(
            v.array(DrawSchema),
            v.description(
              'A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.',
            ),
          ),
        ),
        emailAddressTabs: v.optional(
          v.pipe(
            v.array(EmailAddressSchema),
            v.description(
              "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        emailTabs: v.optional(
          v.pipe(
            v.array(EmailSchema),
            v.description(
              'A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        envelopeIdTabs: v.optional(
          v.pipe(
            v.array(EnvelopeIdSchema),
            v.description(
              "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
            ),
          ),
        ),
        firstNameTabs: v.optional(
          v.pipe(
            v.array(FirstNameSchema),
            v.description(
              "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
            ),
          ),
        ),
        formulaTabs: v.optional(
          v.pipe(
            v.array(FormulaTabSchema),
            v.description(
              'A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        fullNameTabs: v.optional(
          v.pipe(
            v.array(FullNameSchema),
            v.description(
              "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        initialHereTabs: v.optional(
          v.pipe(
            v.array(InitialHereSchema),
            v.description(
              "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        lastNameTabs: v.optional(
          v.pipe(
            v.array(LastNameSchema),
            v.description(
              "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        listTabs: v.optional(
          v.pipe(
            v.array(ListSchema),
            v.description(
              "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        notarizeTabs: v.optional(
          v.pipe(
            v.array(NotarizeSchema),
            v.description(
              'A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        notarySealTabs: v.optional(
          v.pipe(
            v.array(NotarySealSchema),
            v.description(
              'A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/',
            ),
          ),
        ),
        noteTabs: v.optional(
          v.pipe(
            v.array(NoteSchema),
            v.description(
              'A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        numberTabs: v.optional(
          v.pipe(
            v.array(NumberSchema),
            v.description(
              'A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        numericalTabs: v.optional(v.pipe(v.array(NumericalSchema), v.description(''))),
        phoneNumberTabs: v.optional(
          v.pipe(
            v.array(PhoneNumberSchema),
            v.description(
              'A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/',
            ),
          ),
        ),
        polyLineOverlayTabs: v.optional(
          v.pipe(
            v.array(PolyLineOverlaySchema),
            v.description(
              "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
            ),
          ),
        ),
        prefillTabs: v.optional(PrefillTabsSchema),
        radioGroupTabs: v.optional(
          v.pipe(
            v.array(RadioGroupSchema),
            v.description(
              'A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        signHereTabs: v.optional(
          v.pipe(
            v.array(SignHereSchema),
            v.description(
              "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        signerAttachmentTabs: v.optional(
          v.pipe(
            v.array(SignerAttachmentSchema),
            v.description(
              "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        smartSectionTabs: v.optional(
          v.pipe(
            v.array(SmartSectionSchema),
            v.description(
              'A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.',
            ),
          ),
        ),
        ssnTabs: v.optional(
          v.pipe(
            v.array(SsnSchema),
            v.description(
              'A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        tabGroups: v.optional(
          v.pipe(
            v.array(TabGroupSchema),
            v.description(
              "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
            ),
          ),
        ),
        textTabs: v.optional(
          v.pipe(
            v.array(TextSchema),
            v.description(
              'A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        titleTabs: v.optional(
          v.pipe(
            v.array(TitleSchema),
            v.description(
              "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        viewTabs: v.optional(
          v.pipe(
            v.array(ViewSchema),
            v.description(
              'A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        zipTabs: v.optional(
          v.pipe(
            v.array(ZipSchema),
            v.description(
              'A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdTabs: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        recipientId: v.string(),
        templateId: v.string(),
        approveTabs: v.optional(
          v.pipe(
            v.array(ApproveSchema),
            v.description(
              "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        checkboxTabs: v.optional(
          v.pipe(
            v.array(CheckboxSchema),
            v.description(
              'A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        commentThreadTabs: v.optional(
          v.pipe(
            v.array(CommentThreadSchema),
            v.description(
              "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
            ),
          ),
        ),
        commissionCountyTabs: v.optional(
          v.pipe(
            v.array(CommissionCountySchema),
            v.description(
              "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionExpirationTabs: v.optional(
          v.pipe(
            v.array(CommissionExpirationSchema),
            v.description(
              "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionNumberTabs: v.optional(
          v.pipe(
            v.array(CommissionNumberSchema),
            v.description(
              "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionStateTabs: v.optional(
          v.pipe(
            v.array(CommissionStateSchema),
            v.description(
              "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        companyTabs: v.optional(
          v.pipe(
            v.array(CompanySchema),
            v.description(
              "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
            ),
          ),
        ),
        currencyTabs: v.optional(v.pipe(v.array(CurrencySchema), v.description(''))),
        dateSignedTabs: v.optional(
          v.pipe(
            v.array(DateSignedSchema),
            v.description(
              "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        dateTabs: v.optional(
          v.pipe(
            v.array(DateSchema),
            v.description(
              "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        declineTabs: v.optional(
          v.pipe(
            v.array(DeclineSchema),
            v.description(
              "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        drawTabs: v.optional(
          v.pipe(
            v.array(DrawSchema),
            v.description(
              'A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.',
            ),
          ),
        ),
        emailAddressTabs: v.optional(
          v.pipe(
            v.array(EmailAddressSchema),
            v.description(
              "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        emailTabs: v.optional(
          v.pipe(
            v.array(EmailSchema),
            v.description(
              'A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        envelopeIdTabs: v.optional(
          v.pipe(
            v.array(EnvelopeIdSchema),
            v.description(
              "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
            ),
          ),
        ),
        firstNameTabs: v.optional(
          v.pipe(
            v.array(FirstNameSchema),
            v.description(
              "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
            ),
          ),
        ),
        formulaTabs: v.optional(
          v.pipe(
            v.array(FormulaTabSchema),
            v.description(
              'A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        fullNameTabs: v.optional(
          v.pipe(
            v.array(FullNameSchema),
            v.description(
              "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        initialHereTabs: v.optional(
          v.pipe(
            v.array(InitialHereSchema),
            v.description(
              "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        lastNameTabs: v.optional(
          v.pipe(
            v.array(LastNameSchema),
            v.description(
              "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        listTabs: v.optional(
          v.pipe(
            v.array(ListSchema),
            v.description(
              "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        notarizeTabs: v.optional(
          v.pipe(
            v.array(NotarizeSchema),
            v.description(
              'A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        notarySealTabs: v.optional(
          v.pipe(
            v.array(NotarySealSchema),
            v.description(
              'A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/',
            ),
          ),
        ),
        noteTabs: v.optional(
          v.pipe(
            v.array(NoteSchema),
            v.description(
              'A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        numberTabs: v.optional(
          v.pipe(
            v.array(NumberSchema),
            v.description(
              'A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        numericalTabs: v.optional(v.pipe(v.array(NumericalSchema), v.description(''))),
        phoneNumberTabs: v.optional(
          v.pipe(
            v.array(PhoneNumberSchema),
            v.description(
              'A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/',
            ),
          ),
        ),
        polyLineOverlayTabs: v.optional(
          v.pipe(
            v.array(PolyLineOverlaySchema),
            v.description(
              "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
            ),
          ),
        ),
        prefillTabs: v.optional(PrefillTabsSchema),
        radioGroupTabs: v.optional(
          v.pipe(
            v.array(RadioGroupSchema),
            v.description(
              'A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        signHereTabs: v.optional(
          v.pipe(
            v.array(SignHereSchema),
            v.description(
              "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        signerAttachmentTabs: v.optional(
          v.pipe(
            v.array(SignerAttachmentSchema),
            v.description(
              "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        smartSectionTabs: v.optional(
          v.pipe(
            v.array(SmartSectionSchema),
            v.description(
              'A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.',
            ),
          ),
        ),
        ssnTabs: v.optional(
          v.pipe(
            v.array(SsnSchema),
            v.description(
              'A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        tabGroups: v.optional(
          v.pipe(
            v.array(TabGroupSchema),
            v.description(
              "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
            ),
          ),
        ),
        textTabs: v.optional(
          v.pipe(
            v.array(TextSchema),
            v.description(
              'A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        titleTabs: v.optional(
          v.pipe(
            v.array(TitleSchema),
            v.description(
              "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        viewTabs: v.optional(
          v.pipe(
            v.array(ViewSchema),
            v.description(
              'A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        zipTabs: v.optional(
          v.pipe(
            v.array(ZipSchema),
            v.description(
              'A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdTabs: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        recipientId: v.string(),
        templateId: v.string(),
        approveTabs: v.optional(
          v.pipe(
            v.array(ApproveSchema),
            v.description(
              "A list of\n[Approve tabs][approve].\n\nAn Approve tab enables\nthe recipient to approve documents without\nplacing a signature or initials on the document. If the\nrecipient clicks the tab during the signing process, the\nrecipient is considered to have signed the document. No\ninformation is shown on the document of the approval, but it\nis recorded as a signature in the envelope history.\nThe value of an approve tab can't be set.\n\n[approve]:\t\t      /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        checkboxTabs: v.optional(
          v.pipe(
            v.array(CheckboxSchema),
            v.description(
              'A list of\n[Checkbox tabs][checkbox].\n\n\nA Checkbox tab enables the recipient to select a yes/no (on/off) option. This value can be set.\n\n\n[checkbox]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        commentThreadTabs: v.optional(
          v.pipe(
            v.array(CommentThreadSchema),
            v.description(
              "An array of tabs that represents a collection of comments in a comment thread. For example, if a recipient has questions about the content of a document, they can add a comment to the document and control who else can see the comment. This value can't be set.",
            ),
          ),
        ),
        commissionCountyTabs: v.optional(
          v.pipe(
            v.array(CommissionCountySchema),
            v.description(
              "A list of\n[Commission County tabs][cc].\n\n\nA Commission County tab displays the county of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionExpirationTabs: v.optional(
          v.pipe(
            v.array(CommissionExpirationSchema),
            v.description(
              "A list of\n[Commission Expiration tabs][tabref].\n\n\nA Commission Expiration tab displays the expiration date of a notary's commission. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionNumberTabs: v.optional(
          v.pipe(
            v.array(CommissionNumberSchema),
            v.description(
              "A list of\n[Commission Number tabs][tabref].\n\n\nA Commission Number tab displays a notary's commission number. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[tabref]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        commissionStateTabs: v.optional(
          v.pipe(
            v.array(CommissionStateSchema),
            v.description(
              "A list of\n[Commission State tabs][cc].\n\n\nA Commission County tab displays the state in which a notary's commission was granted. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary]. The tab's value can be edited by the recipient.\n\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/",
            ),
          ),
        ),
        companyTabs: v.optional(
          v.pipe(
            v.array(CompanySchema),
            v.description(
              "A list of\n[Company tabs][company].\n\nA Company tab displays a field for the name of the recipient's company. This value can't be set.\n\n[company]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_company\n",
            ),
          ),
        ),
        currencyTabs: v.optional(v.pipe(v.array(CurrencySchema), v.description(''))),
        dateSignedTabs: v.optional(
          v.pipe(
            v.array(DateSignedSchema),
            v.description(
              "A list of\n[Date Signed tabs][dateSigned].\n\n\nA Date Signed tab displays the date that the recipient signed the document. This value can't be set.\n\n[dateSigned]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        dateTabs: v.optional(
          v.pipe(
            v.array(DateSchema),
            v.description(
              "A list of\n[Date tabs][date].\n\nA Date tab enables the recipient to enter a date. This value can't be set. The tooltip for this tab recommends the date format MM/DD/YYYY, but several other date formats are also accepted. The system retains the format that the recipient enters.\n\n**Note:** If you need to enforce a specific date format, DocuSign recommends that you use a Text tab with a validation pattern and validation message.\n\n\n[date]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        declineTabs: v.optional(
          v.pipe(
            v.array(DeclineSchema),
            v.description(
              "A list of\n[Decline tabs][decline].\n\nA Decline tab enables the recipient to decline the envelope. If the recipient clicks the tab during the signing process, the envelope is voided. The value of this tab can't be set.\n\n\n[decline]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        drawTabs: v.optional(
          v.pipe(
            v.array(DrawSchema),
            v.description(
              'A list of Draw Tabs.\n\nA Draw Tab allows the recipient to add a free-form drawing to the document.',
            ),
          ),
        ),
        emailAddressTabs: v.optional(
          v.pipe(
            v.array(EmailAddressSchema),
            v.description(
              "A list of\n[Email Address tabs][emailAddress].\n\nAn Email Address tab displays the recipient's email as entered in the recipient information. This value can't be set.\n\n\n[emailAddress]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        emailTabs: v.optional(
          v.pipe(
            v.array(EmailSchema),
            v.description(
              'A list of\n[Email tabs][email].\n\nAn Email tab enables the recipient to enter an email address.\nThis is a one-line field that checks that a valid email\naddress is entered. It uses the same parameters as a Text\ntab, with the validation message and pattern set for email\ninformation. This value can be set.\n\nWhen getting information that includes\nthis tab type, the original value of the tab when the\nassociated envelope was sent is included in the response.\n\n[email]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        envelopeIdTabs: v.optional(
          v.pipe(
            v.array(EnvelopeIdSchema),
            v.description(
              "A list of\n[Envelope ID tabs][envelopeId].\n\nAn Envelope ID tab  displays the envelope ID. Recipients cannot enter or change the information in this tab. This value can't be set.\n\n\n[envelopeId]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#response201_envelopeid\n",
            ),
          ),
        ),
        firstNameTabs: v.optional(
          v.pipe(
            v.array(FirstNameSchema),
            v.description(
              "A list of\n[First Name tabs][firstName].\n\nA First Name tab displays the recipient's first name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[firstName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/create/#parameters_firstname\n",
            ),
          ),
        ),
        formulaTabs: v.optional(
          v.pipe(
            v.array(FormulaTabSchema),
            v.description(
              'A list of [Formula tabs][formulaTab].\n\nThe value of a Formula tab is calculated from the values of other number or date tabs in the document. When the recipient completes the underlying fields, the Formula tab calculates and displays the result. This value can be set.\n\nThe `formula` property of the tab contains the references to the underlying tabs. To learn more about formulas, see [Calculated Fields][calculatedfields].\n\nIf a Formula tab contains a `paymentDetails` property, the tab is considered a payment item. To learn more about payments, see [Requesting Payments Along with Signatures][paymentguide].\n\n[calculatedfields]: https://support.docusign.com/en/guides/ndse-user-guide-calculated-fields\n[paymentguide]:     https://support.docusign.com/en/guides/requesting-payments-along-with-signatures\n[formulaTab]:\t    \t/docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        fullNameTabs: v.optional(
          v.pipe(
            v.array(FullNameSchema),
            v.description(
              "A list of\n[Full Name tabs][fullName].\n\nA Full Name tab displays the recipient's full name. This value can't be set.\n\n\n[fullName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        initialHereTabs: v.optional(
          v.pipe(
            v.array(InitialHereSchema),
            v.description(
              "A list of\n[Initial Here tabs][initialHere].\n\nThis type of tab enables the recipient to initial the document. May be optional. This value can't be set.\n\n[initialHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        lastNameTabs: v.optional(
          v.pipe(
            v.array(LastNameSchema),
            v.description(
              "A list of\n[Last Name tabs][lastName].\n\nA Last Name tab displays the recipient's last name. The system automatically populates this field by splitting the name in the recipient information on spaces. This value can't be set.\n\n\n[lastName]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        listTabs: v.optional(
          v.pipe(
            v.array(ListSchema),
            v.description(
              "An array of List tabs.\n\nA List tab enables the recipient to choose from a list of options. You specify the options in the `listItems` property. This value can't be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        notarizeTabs: v.optional(
          v.pipe(
            v.array(NotarizeSchema),
            v.description(
              'A list of  [Notarize tabs][notarize].\n\nA Notarize tab alerts notary recipients that they must take action on the page. This value can be set.\n\n**Note:** Only one notarize tab can appear on a page.\n\n[notarize]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        notarySealTabs: v.optional(
          v.pipe(
            v.array(NotarySealSchema),
            v.description(
              'A list of Notary Seal tabs.\n\nA Notary Seal tab enables the recipient to notarize a document. This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[notary]: /docs/notary-api/',
            ),
          ),
        ),
        noteTabs: v.optional(
          v.pipe(
            v.array(NoteSchema),
            v.description(
              'A list of\n[Note tabs][note].\n\nA Note tab displays additional information to the recipient in the form of a note. This value can be set.\n\n[note]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        numberTabs: v.optional(
          v.pipe(
            v.array(NumberSchema),
            v.description(
              'A list of\n[Number tabs][number].\n\nA Number tab enables the recipient to enter numbers and decimal points (.). This value can be set.\n\n\n\n[number]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        numericalTabs: v.optional(v.pipe(v.array(NumericalSchema), v.description(''))),
        phoneNumberTabs: v.optional(
          v.pipe(
            v.array(PhoneNumberSchema),
            v.description(
              'A list of\n[Phone Number tabs][cc].\n\n\nA Phone Number tab enables a recipient to enter a phone number.\n\n**Note:** This tab can only be assigned to a remote notary recipient using [DocuSign Notary][notary].\n\n[cc]:  /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n[notary]: /docs/notary-api/',
            ),
          ),
        ),
        polyLineOverlayTabs: v.optional(
          v.pipe(
            v.array(PolyLineOverlaySchema),
            v.description(
              "This type of tab enables the recipient to strike through document text. This value can't be set.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ",
            ),
          ),
        ),
        prefillTabs: v.optional(PrefillTabsSchema),
        radioGroupTabs: v.optional(
          v.pipe(
            v.array(RadioGroupSchema),
            v.description(
              'A list of [Radio Group tabs][radioGroup].\n\nA Radio Group tab places a group of radio buttons on a document. The `radios` property is used to add and place the radio\nbuttons associated with the group. Only one radio button can be selected in a group. This value can be set.\n\n\n[radioGroup]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        signHereTabs: v.optional(
          v.pipe(
            v.array(SignHereSchema),
            v.description(
              "A list of\n[Sign Here tabs][signHere].\n\nThis type of tab enables the recipient to sign a document. May be optional. This value can't be set.\n\n[signHere]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        signerAttachmentTabs: v.optional(
          v.pipe(
            v.array(SignerAttachmentSchema),
            v.description(
              "A list of\n[Signer Attachment tabs][signerAttachment].\n\nThis type of tab enables the recipient to attach supporting documents to an envelope. This value can't be set.\n\n\n[signerAttachment]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        smartSectionTabs: v.optional(
          v.pipe(
            v.array(SmartSectionSchema),
            v.description(
              'A list of [Smart Section](https://www.docusign.com/blog/dsdev-deep-dive-responsive-smart-sections) tabs.\n\nSmart Section tabs enhance responsive signing on mobile devices by enabling collapsible sections, page breaks, custom formatting options, and other advanced functionality.\n\n**Note:** Smart Sections are a premium feature. Responsive signing must also be enabled for your account.',
            ),
          ),
        ),
        ssnTabs: v.optional(
          v.pipe(
            v.array(SsnSchema),
            v.description(
              'A list of\n[SSN tabs][ssn].\n\nAn SSN tab contains a one-line field that enables the recipient to enter a Social Security Number (SSN) with or without\ndashes. It uses the same parameters as a Text tab, with the validation message and pattern set for SSN information. This value can be set.\n\n\n[ssn]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        tabGroups: v.optional(
          v.pipe(
            v.array(TabGroupSchema),
            v.description(
              "An array of `tabGroup` items.\n\nTo associate a tab with a tab group, add the tab group's `groupLabel` to the tab's `tabGroupLabels` array.\n",
            ),
          ),
        ),
        textTabs: v.optional(
          v.pipe(
            v.array(TextSchema),
            v.description(
              'A list of\nText tabs.\n\nA text tab enables the recipient to enter free text. This value can be set.\n\nFind descriptions of all tab types in\nthe [EnvelopeRecipientTabs Resource][ert].\n\n[ert]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        titleTabs: v.optional(
          v.pipe(
            v.array(TitleSchema),
            v.description(
              "A list of\n[Title tabs][title].\n\nA Title tab displays the recipient's title.  This value can't be set.\n\n\n[title]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n",
            ),
          ),
        ),
        viewTabs: v.optional(
          v.pipe(
            v.array(ViewSchema),
            v.description(
              'A list of\n[View tabs][view].\n\nA View tab is used with an Approve tab to handle supplemental documents.  This value can be set.\n\n[view]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
        zipTabs: v.optional(
          v.pipe(
            v.array(ZipSchema),
            v.description(
              'A list of\n[Zip tabs][zip].\n\nA Zip tab enables the recipient to enter a ZIP code. The ZIP code can be five digits or nine digits ( in ZIP+4 format), and can be entered with or without dashes. It uses the same parameters as a Text tab, with the validation message and pattern set for ZIP code information.  This value can be set.\n\n\n[zip]: /docs/esign-rest-api/reference/envelopes/enveloperecipienttabs/\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTemplatesTemplateIdResponsiveHtmlPreview: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        displayAnchorPrefix: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Contains text that all display anchors must start with. Using at least four characters will improve anchor processing performance.',
            ),
          ),
        ),
        displayAnchors: v.optional(
          v.pipe(
            v.array(DocumentHtmlDisplayAnchorSchema),
            v.description(
              'An object that defines how to handle a section of the HTML in signing. This property enables an incoming request to make a section of the HTML collapsible and expandable or hidden from view.\n\nA start anchor, end anchor, or both are required.\nIf the anchors are not found, the display anchor will be ignored.\n\nFor a list of the available types, see the\n[`display` property](/docs/esign-rest-api/reference/envelopes/envelopes/create/#schema__envelopedefinition_documents_htmldefinition_displayanchors_displaysettings_display)\nof the\n[`displaySettings` object.](/docs/esign-rest-api/reference/envelopes/envelopes/create/#schema__envelopedefinition_documents_htmldefinition_displayanchors_displaysettings)',
            ),
          ),
        ),
        displayOrder: v.optional(
          v.pipe(
            v.string(),
            v.description('The position on the page where the display section appears.'),
          ),
        ),
        displayPageNumber: v.optional(
          v.pipe(
            v.string(),
            v.description('The number of the page on which the display section appears.'),
          ),
        ),
        documentGuid: v.optional(v.pipe(v.string(), v.description('The GUID of the document.'))),
        documentId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Specifies the document ID number that the tab is placed on. This must refer to an existing Document's ID attribute.",
            ),
          ),
        ),
        headerLabel: v.optional(
          v.pipe(
            v.string(),
            v.description('Header text or an HTML tag to place above the responsive HTML block.'),
          ),
        ),
        maxScreenWidth: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If set, the responsive HTML version of the signing document will only display on screens with the specified pixel width or less. If the screen is larger than the value that you specify, the default PDF version of the content displays instead.\n\nThis setting can also be configured at the account level.\n',
            ),
          ),
        ),
        removeEmptyTags: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Holds a comma-separated list of HTML tags to remove if they have no text within their node (including child nodes).',
            ),
          ),
        ),
        showMobileOptimizedToggle: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When **true** (the default), the **Mobile-Friendly** toggle displays at the top of the screen on the user's mobile device. When **false,** the toggle will not be displayed.\n\nthe **Mobile-Friendly** toggle lets the user switch between the mobile-friendly and the PDF versions of a document. For example, the recipient can use this toggle to review the document using the PDF view before they finish signing.\n",
            ),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the type of responsive signing that will be used with the document.\n\nIf the value of this property is valid HTML,\nand the [smart sections feature][] is enabled,\nthe HTML code is used to display the signing page:\n\n```\nsource: "<html> ... <body><p>hello world</p></body></html>"\n```\n\nIf the value of this property is the string `document`,\nthe HTML signing page is generated from the provided document.\n\n```\nsource: "document"\n```\n\n**Related topics**\n\n- [How to create a signable HTML document](/docs/esign-rest-api/how-to/creating-signable-html/)\n- [How to convert a PDF file into a signable HTML document](/docs/esign-rest-api/how-to/converting-pdf/)\n- [Responsive signing](/docs/esign-rest-api/esign101/concepts/responsive/)\n\n\n[smart sections feature]: https://support.docusign.com/s/document-item?language=en_US&bundleId=gbo1643332197980&topicId=qlx1578456478178.html&_LANG=enus',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTemplatesTemplateIdViewsEdit: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        returnUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL to which the user should be redirected after the editing session is complete. It must be an absolute URL (e.g. `https://www.example.com` not `www.example.com`).\n\nThe maximum length is 470 characters. If the value exceeds this limit, the user is redirected to a truncated URL.\n\n**Note:** If this property is not provided, the user will have full access to the sending account.\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTemplatesTemplateIdViewsRecipientPreview: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        assertionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identifier of the authentication event executed by the client application.',
            ),
          ),
        ),
        authenticationInstant: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A sender-generated value that indicates the date and time that the signer was authenticated.',
            ),
          ),
        ),
        authenticationMethod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Choose a value that most closely matches the technique your application used to authenticate the recipient / signer. \n\nChoose a value from this list: \n* Biometric \n* Email\n* HTTPBasicAuth\n* Kerberos\n* KnowledgeBasedAuth\n* None\n* PaperDocuments\n* Password\n* RSASecureID\n* SingleSignOn_CASiteminder\n* SingleSignOn_InfoCard\n* SingleSignOn_MicrosoftActiveDirectory\n* SingleSignOn_Other\n* SingleSignOn_Passport\n* SingleSignOn_SAML\n* Smartcard\n* SSLMutualAuth\n* X509Certificate\n\nThis information is included in the Certificate of Completion.',
            ),
          ),
        ),
        clientURLs: v.optional(RecipientTokenClientURLsSchema),
        pingFrequency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Only used if `pingUrl` is specified. This is the interval, in seconds, between pings on the `pingUrl`.  The default is `300` seconds. Valid values are 60-1200 seconds.',
            ),
          ),
        ),
        pingUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The client URL that the DocuSign Signing experience should ping to indicate to the client that Signing is active. An HTTP GET call is executed against the client. The response from the client is ignored. The intent is for the client to reset its session timer when the request is received.',
            ),
          ),
        ),
        recipientId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique for the recipient. It is used by the tab element to indicate which recipient is to sign the Document.',
            ),
          ),
        ),
        returnUrl: v.optional(v.pipe(v.string(), v.description('This property is not supported.'))),
        securityDomain: v.optional(
          v.pipe(v.string(), v.description('The domain in which the user authenticated.')),
        ),
        xFrameOptions: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies whether a browser should be allowed to render a page in a frame or IFrame. Setting this property ensures that your content is not embedded into unauthorized pages or frames.\n\nValid values are:\n\n- `deny`: The page cannot be displayed in a frame.\n- `same_origin`: The page can only be displayed in a frame on the same origin as the page itself.\n- `allow_from`: The page can only be displayed in a frame on the origin specified by the `xFrameOptionsAllowFromUrl` property.',
            ),
          ),
        ),
        xFrameOptionsAllowFromUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When the value of `xFrameOptions` is `allow_from`, this property specifies the origin on which the page is allowed to display in a frame. If the value of `xFrameOptions` is `allow_from`, you must include a value for this property.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdWorkflow: t.procedure
    .input(v.object({ accountId: v.string(), templateId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdWorkflow: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        currentWorkflowStepId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The `workflowStepId` of the current step.\nThis is not an index into the `workflowSteps` array in this object.\nSee the `workflowStep` object.',
            ),
          ),
        ),
        resumeDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ISO 8601 timestamp of when the envelope is scheduled to be sent, if applicable. Its value is the maximum of the `resumeDate` property on `scheduledSending` and the `resumeDate` property on the current `workflowStep`.\n\nThis property is read-only.',
            ),
          ),
        ),
        scheduledSending: v.optional(ScheduledSendingSchema),
        workflowStatus: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the workflow:\n\n- `paused` if the workflow is paused\n- `in_progress` if the workflow is in progress',
            ),
          ),
        ),
        workflowSteps: v.optional(
          v.pipe(v.array(WorkflowStepSchema), v.description('An array of workflow steps.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdWorkflow: t.procedure
    .input(v.object({ accountId: v.string(), templateId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdWorkflowScheduledSending: t.procedure
    .input(v.object({ accountId: v.string(), templateId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdWorkflowScheduledSending: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        bulkListId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the bulk list. Set this optional value to use scheduled sending with a bulk send operation.',
            ),
          ),
        ),
        resumeDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp of when the envelope is scheduled to be sent in ISO 8601 format.\n\nThis property is read-only.\n',
            ),
          ),
        ),
        rules: v.optional(
          v.pipe(
            v.array(EnvelopeDelayRuleSchema),
            v.description(
              'User-specified rules indicating how and when the envelope should be scheduled for sending. Only one rule may be specified.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Status of the scheduled sending job. Valid values:\n\n* `pending`: The envelope has not yet been sent and the scheduled sending delay has not been initiated.\n* `started`: The sender has initiated the sending process. The delay has not elapsed, so the envelope has not yet been sent to the first recipient.\n* `completed`: The delay has elapsed and the envelope has been sent to the first recipient.\n\nThis property is read-only.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdWorkflowScheduledSending: t.procedure
    .input(v.object({ accountId: v.string(), templateId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdTemplatesTemplateIdWorkflowSteps: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates the action to perform. Valid values:\n\n- `pause_before`: The workflow should pause before the trigger described by `triggerOnItem` is reached.\n',
            ),
          ),
        ),
        completedDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp of when the workflow step transitioned to `completed` status.\n\nThis property is read-only.',
            ),
          ),
        ),
        delayedRouting: v.optional(DelayedRoutingSchema),
        itemId: v.optional(
          v.pipe(v.string(), v.description('The unique ID of the item being triggered.')),
        ),
        recipientRouting: v.optional(RecipientRoutingSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the step. Valid values:\n\n- `inactive`\n- `in_progress`\n- `paused`\n- `pending`\n- `completed`\n\nThis property is read-only.',
            ),
          ),
        ),
        triggerOnItem: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of item that triggers this workflow step. Valid values:\n\n* `routing_order`',
            ),
          ),
        ),
        triggeredDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp of when the workflow step transitioned to `in_progress` status.\n\nThis property is read-only.',
            ),
          ),
        ),
        workflowStepId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identifier for this workflow step.\n\nThis property is read-only.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsWorkflowStepId: t.procedure
    .input(v.object({ accountId: v.string(), templateId: v.string(), workflowStepId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsWorkflowStepId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        workflowStepId: v.string(),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates the action to perform. Valid values:\n\n- `pause_before`: The workflow should pause before the trigger described by `triggerOnItem` is reached.\n',
            ),
          ),
        ),
        completedDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp of when the workflow step transitioned to `completed` status.\n\nThis property is read-only.',
            ),
          ),
        ),
        delayedRouting: v.optional(DelayedRoutingSchema),
        itemId: v.optional(
          v.pipe(v.string(), v.description('The unique ID of the item being triggered.')),
        ),
        recipientRouting: v.optional(RecipientRoutingSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The status of the step. Valid values:\n\n- `inactive`\n- `in_progress`\n- `paused`\n- `pending`\n- `completed`\n\nThis property is read-only.',
            ),
          ),
        ),
        triggerOnItem: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of item that triggers this workflow step. Valid values:\n\n* `routing_order`',
            ),
          ),
        ),
        triggeredDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp of when the workflow step transitioned to `in_progress` status.\n\nThis property is read-only.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsWorkflowStepId: t.procedure
    .input(v.object({ accountId: v.string(), templateId: v.string(), workflowStepId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsWorkflowStepIdDelayedRouting: t.procedure
    .input(v.object({ accountId: v.string(), templateId: v.string(), workflowStepId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsWorkflowStepIdDelayedRouting: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        workflowStepId: v.string(),
        resumeDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ISO 8601 timestamp of when the envelope is scheduled to be sent to the recipients associated with the workflow step. This property is `null` if the workflow step has not been initiated.\n\nThis property is read-only.\n',
            ),
          ),
        ),
        rules: v.optional(
          v.pipe(
            v.array(EnvelopeDelayRuleSchema),
            v.description(
              'User-specified rules indicating how and when the envelope should sent for the workflow step and its associated recipients. Only one rule may be specified.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Status of the delayed routing step. Valid values:\n\n* `pending`: The workflow step has not been reached and the delay has not been initiated.\n* `started`: The workflow step has begun and the delay is in progress. The envelope has not yet been sent to the workflow step's recipients.\n* `completed`: The delay has elapsed and the envelope has been sent to the workflow step's recipients.\n\nThis property is read-only.",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsWorkflowStepIdDelayedRouting:
    t.procedure
      .input(
        v.object({ accountId: v.string(), templateId: v.string(), workflowStepId: v.string() }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putV21AccountsAccountIdTemplatesTemplateIdTemplatePart: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        templatePart: v.string(),
        endPosition: v.optional(
          v.pipe(v.string(), v.description('The last index position in the result set. ')),
        ),
        groups: v.optional(
          v.pipe(
            v.array(GroupSchema),
            v.description('A collection group objects containing information about the groups.'),
          ),
        ),
        nextUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for the next chunk of records based on the search request. It is `null` if this is the last set of results for the search. ',
            ),
          ),
        ),
        previousUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for the prior chunk of records based on the search request. It is `null` if this is the first set of results for the search. ',
            ),
          ),
        ),
        resultSetSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of results in this response. Because you can filter which entries are included in the response, this value is always less than or equal to the `totalSetSize`.',
            ),
          ),
        ),
        startPosition: v.optional(
          v.pipe(
            v.string(),
            v.description('The starting index position of the current result set.'),
          ),
        ),
        totalSetSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The total number of items in the result set. This value is always greater than or equal to the value of `resultSetSize`.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdTemplatesTemplateIdTemplatePart: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        templateId: v.string(),
        templatePart: v.string(),
        endPosition: v.optional(
          v.pipe(v.string(), v.description('The last index position in the result set. ')),
        ),
        groups: v.optional(
          v.pipe(
            v.array(GroupSchema),
            v.description('A collection group objects containing information about the groups.'),
          ),
        ),
        nextUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for the next chunk of records based on the search request. It is `null` if this is the last set of results for the search. ',
            ),
          ),
        ),
        previousUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for the prior chunk of records based on the search request. It is `null` if this is the first set of results for the search. ',
            ),
          ),
        ),
        resultSetSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of results in this response. Because you can filter which entries are included in the response, this value is always less than or equal to the `totalSetSize`.',
            ),
          ),
        ),
        startPosition: v.optional(
          v.pipe(
            v.string(),
            v.description('The starting index position of the current result set.'),
          ),
        ),
        totalSetSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The total number of items in the result set. This value is always greater than or equal to the value of `resultSetSize`.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUnsupportedFileTypes: t.procedure
    .input(v.object({ accountId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsers: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        additional_info: v.optional(v.string()),
        alternate_admins_only: v.optional(v.string()),
        count: v.optional(v.string()),
        domain_users_only: v.optional(v.string()),
        email: v.optional(v.string()),
        email_substring: v.optional(v.string()),
        group_id: v.optional(v.string()),
        include_usersettings_for_csv: v.optional(v.string()),
        login_status: v.optional(v.string()),
        not_group_id: v.optional(v.string()),
        start_position: v.optional(v.string()),
        status: v.optional(v.string()),
        user_name_substring: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdUsers: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        allow_all_languages: v.optional(v.string()),
        endPosition: v.optional(
          v.pipe(v.string(), v.description('The last index position in the result set. ')),
        ),
        nextUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for the next chunk of records based on the search request. It is `null` if this is the last set of results for the search. ',
            ),
          ),
        ),
        previousUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URI for the prior chunk of records based on the search request. It is `null` if this is the first set of results for the search. ',
            ),
          ),
        ),
        resultSetSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of results in this response. Because you can filter which entries are included in the response, this value is always less than or equal to the `totalSetSize`.',
            ),
          ),
        ),
        startPosition: v.optional(
          v.pipe(
            v.string(),
            v.description('The starting index position of the current result set.'),
          ),
        ),
        totalSetSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The total number of items in the result set. This value is always greater than or equal to the value of `resultSetSize`.',
            ),
          ),
        ),
        users: v.optional(
          v.pipe(v.array(UserInformationSchema), v.description('User management information.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdUsers: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        newUsers: v.optional(
          v.pipe(v.array(UserInformationSchema), v.description('A list of one or more new users.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdUsers: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        delete: v.optional(v.string()),
        users: v.optional(
          v.pipe(
            v.array(UserInfoSchema),
            v.description(
              'An array of `userInfo` objects containing information about the users in the group.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsersUserId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        userId: v.string(),
        additional_info: v.optional(v.string()),
        email: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdUsersUserId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        userId: v.string(),
        allow_all_languages: v.optional(v.string()),
        activationAccessCode: v.optional(
          v.pipe(
            v.string(),
            v.description('Access code provided to the user to activate the account.'),
          ),
        ),
        company: v.optional(v.pipe(v.string(), v.description("The name of the user's company."))),
        connectConfigurations: v.optional(
          v.pipe(
            v.array(ConnectUserObjectSchema),
            v.description("Object representing the user's custom Connect configuration."),
          ),
        ),
        countryCode: v.optional(
          v.pipe(v.string(), v.description("The three-letter code for the user's country.")),
        ),
        createdDateTime: v.optional(
          v.pipe(v.string(), v.description('The UTC DateTime when the item was created.')),
        ),
        customSettings: v.optional(
          v.pipe(
            v.array(NameValueSchema),
            v.description('The name/value pair information for the user custom setting.'),
          ),
        ),
        defaultAccountId: v.optional(
          v.pipe(v.string(), v.description('The default account ID associated with the user.')),
        ),
        email: v.optional(v.pipe(v.string(), v.description("The user's email address."))),
        enableConnectForUser: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean value that specifies whether the user is enabled for updates from DocuSign Connect.',
            ),
          ),
        ),
        errorDetails: v.optional(ErrorDetailsSchema),
        firstName: v.optional(
          v.pipe(
            v.string(),
            v.description("The user's first name. \nMaximum Length: 50 characters."),
          ),
        ),
        forgottenPasswordInfo: v.optional(ForgottenPasswordInformationSchema),
        groupList: v.optional(
          v.pipe(
            v.array(GroupSchema),
            v.description(
              "A list of the group information for groups to add the user to.\nUse [UserGroups: listGroups](/docs/esign-rest-api/reference/usergroups/groups/list/) to get information about groups.\n\nWhen setting a user's group, only the `groupId` is required.\n",
            ),
          ),
        ),
        hasRemoteNotary: v.optional(v.pipe(v.boolean(), v.description(''))),
        homeAddress: v.optional(AddressInformationSchema),
        initialsImageUri: v.optional(
          v.pipe(
            v.string(),
            v.description("The URI for retrieving the image of the user's initials."),
          ),
        ),
        isAdmin: v.optional(
          v.pipe(
            v.string(),
            v.description('Determines if the feature set is actively set as part of the plan.'),
          ),
        ),
        isAlternateAdmin: v.optional(v.pipe(v.string(), v.description(''))),
        isNAREnabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** National Association of Realtors (NAR) signature logos are enabled for the user.',
            ),
          ),
        ),
        jobTitle: v.optional(v.pipe(v.string(), v.description("The user's job title."))),
        lastLogin: v.optional(
          v.pipe(
            v.string(),
            v.description('The date and time when the user last logged in to the system.'),
          ),
        ),
        lastName: v.optional(
          v.pipe(
            v.string(),
            v.description("The user's last name. \nMaximum Length: 50 characters."),
          ),
        ),
        loginStatus: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean value that indicates whether the user is currently logged in or not.',
            ),
          ),
        ),
        middleName: v.optional(
          v.pipe(v.string(), v.description("The user's middle name. \nLimit: 50 characters.")),
        ),
        password: v.optional(
          v.pipe(v.string(), v.description("The user's encrypted password hash.")),
        ),
        passwordExpiration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "If password expiration is enabled, the date-time when the user's password expires.",
            ),
          ),
        ),
        permissionProfileId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the permission profile.\n\nUse [AccountPermissionProfiles: list](/docs/esign-rest-api/reference/accounts/accountpermissionprofiles/list/)\nto get a list of permission profiles and their IDs.\n\nYou can also download a CSV file of all permission profiles\nand their IDs from the **Settings > Permission Profiles** page\nof your eSignature account page.\n',
            ),
          ),
        ),
        permissionProfileName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the account permission profile. \n\nExample: `Account Administrator`',
            ),
          ),
        ),
        profileImageUri: v.optional(
          v.pipe(v.string(), v.description("The URL for retrieving the user's profile image.")),
        ),
        sendActivationEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This field is no longer supported for most accounts. To create an eSignature user without sending an activation email, use the Admin API by following [these steps](/docs/admin-api/how-to/create-active-user/).',
            ),
          ),
        ),
        sendActivationOnInvalidLogin: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When **true,** specifies that an additional activation email be sent if user's log on fails before the account is activated.",
            ),
          ),
        ),
        signatureImageUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "An endpoint URI that you can use to retrieve the user's signature image.",
            ),
          ),
        ),
        subscribe: v.optional(v.pipe(v.string(), v.description(''))),
        suffixName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The suffix for the user's name, such as Jr, IV, PhD, etc.\n\nLimit: 50 characters. ",
            ),
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.description('The title of the user.'))),
        uri: v.optional(v.pipe(v.string(), v.description('A URI containing the user ID.'))),
        userAddedToAccountDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('The date and time that the user was added to the account.'),
          ),
        ),
        userName: v.optional(v.pipe(v.string(), v.description('The name of the user.'))),
        userProfileLastModifiedDate: v.optional(
          v.pipe(
            v.string(),
            v.description("The date and time that the user's profile was last modified."),
          ),
        ),
        userSettings: v.optional(UserSettingsInformationSchema),
        userStatus: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Status of the user's account. One of:\n\n- `ActivationRequired`\n- `ActivationSent`\n- `Active`\n- `Closed`\n- `Disabled`\n",
            ),
          ),
        ),
        userType: v.optional(
          v.pipe(v.string(), v.description('The type of user, for example `CompanyUser`.')),
        ),
        workAddress: v.optional(AddressInformationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsersUserIdCloudStorage: t.procedure
    .input(
      v.object({ accountId: v.string(), userId: v.string(), redirectUrl: v.optional(v.string()) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdUsersUserIdCloudStorage: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        userId: v.string(),
        storageProviders: v.optional(
          v.pipe(
            v.array(CloudStorageProviderSchema),
            v.description('An Array containing the storage providers associated with the user.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdUsersUserIdCloudStorage: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        userId: v.string(),
        storageProviders: v.optional(
          v.pipe(
            v.array(CloudStorageProviderSchema),
            v.description('An Array containing the storage providers associated with the user.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsersUserIdCloudStorageServiceId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        serviceId: v.string(),
        userId: v.string(),
        redirectUrl: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdUsersUserIdCloudStorageServiceId: t.procedure
    .input(v.object({ accountId: v.string(), serviceId: v.string(), userId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsersUserIdCloudStorageServiceIdFolders: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        serviceId: v.string(),
        userId: v.string(),
        cloud_storage_folder_path: v.optional(v.string()),
        count: v.optional(v.string()),
        order: v.optional(v.string()),
        order_by: v.optional(v.string()),
        search_text: v.optional(v.string()),
        start_position: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsersUserIdCloudStorageServiceIdFoldersFolderId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        folderId: v.string(),
        serviceId: v.string(),
        userId: v.string(),
        cloud_storage_folder_path: v.optional(v.string()),
        cloud_storage_folderid_plain: v.optional(v.string()),
        count: v.optional(v.string()),
        order: v.optional(v.string()),
        order_by: v.optional(v.string()),
        search_text: v.optional(v.string()),
        start_position: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsersUserIdCustomSettings: t.procedure
    .input(v.object({ accountId: v.string(), userId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdUsersUserIdCustomSettings: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        userId: v.string(),
        customSettings: v.optional(
          v.pipe(
            v.array(NameValueSchema),
            v.description('The name/value pair information for the user custom setting.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdUsersUserIdCustomSettings: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        userId: v.string(),
        customSettings: v.optional(
          v.pipe(
            v.array(NameValueSchema),
            v.description('The name/value pair information for the user custom setting.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsersUserIdProfile: t.procedure
    .input(v.object({ accountId: v.string(), userId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdUsersUserIdProfile: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        userId: v.string(),
        address: v.optional(AddressInformationSchema),
        authenticationMethods: v.optional(
          v.pipe(
            v.array(AuthenticationMethodSchema),
            v.description(
              'Indicates the authentication methods that the user uses. These properties cannot be modified by the PUT operation. ',
            ),
          ),
        ),
        companyName: v.optional(
          v.pipe(v.string(), v.description("The name of the user's company.")),
        ),
        displayOrganizationInfo: v.optional(
          v.pipe(
            v.string(),
            v.description(
              " When **true,** the user's company and title information display on the ID card. ",
            ),
          ),
        ),
        displayPersonalInfo: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When **true,** the user's address and phone number display on the ID card.",
            ),
          ),
        ),
        displayProfile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When **true,** the user's ID card can be viewed from signed documents and envelope history.",
            ),
          ),
        ),
        displayUsageHistory: v.optional(
          v.pipe(
            v.string(),
            v.description("When **true,** the user's usage information displays on the ID card."),
          ),
        ),
        profileImageUri: v.optional(
          v.pipe(v.string(), v.description("The URL for retrieving the user's profile image.")),
        ),
        title: v.optional(v.pipe(v.string(), v.description('The title of the user.'))),
        usageHistory: v.optional(UsageHistorySchema),
        userDetails: v.optional(UserInformationSchema),
        userProfileLastModifiedDate: v.optional(
          v.pipe(
            v.string(),
            v.description("The date and time that the user's profile was last modified."),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsersUserIdProfileImage: t.procedure
    .input(
      v.object({ accountId: v.string(), userId: v.string(), encoding: v.optional(v.string()) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdUsersUserIdProfileImage: t.procedure
    .input(v.object({ accountId: v.string(), userId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdUsersUserIdProfileImage: t.procedure
    .input(v.object({ accountId: v.string(), userId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsersUserIdSettings: t.procedure
    .input(v.object({ accountId: v.string(), userId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdUsersUserIdSettings: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        userId: v.string(),
        allow_all_languages: v.optional(v.string()),
        accountManagementGranular: v.optional(UserAccountManagementGranularInformationSchema),
        adminOnly: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        adminOnlyMetadata: v.optional(SettingsMetadataSchema),
        allowAutoTagging: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the API returns suggested tabs for documents for this user.',
            ),
          ),
        ),
        allowEnvelopeTransferTo: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** this user can participate in envelope transfers on the account.',
            ),
          ),
        ),
        allowEnvelopeTransferToMetadata: v.optional(SettingsMetadataSchema),
        allowEsealRecipients: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** this user can create [electronic seal recipients][eseal].\n\n[eseal]: /docs/esign-rest-api/reference/envelopes/enveloperecipients/#seal-recipient',
            ),
          ),
        ),
        allowEsealRecipientsMetadata: v.optional(SettingsMetadataSchema),
        allowPowerFormsAdminToAccessAllPowerFormEnvelope: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true** and this user is an administrator, they can view all of the envelopes generated from PowerForms. The default value is **false.**',
            ),
          ),
        ),
        allowPowerFormsAdminToAccessAllPowerFormEnvelopeMetadata:
          v.optional(SettingsMetadataSchema),
        allowRecipientLanguageSelection: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** this user can set the language used in the standard email format for a recipient when creating an envelope.',
            ),
          ),
        ),
        allowRecipientLanguageSelectionMetadata: v.optional(SettingsMetadataSchema),
        allowSendOnBehalfOf: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** this user can send envelopes "on behalf of" other users through the API.',
            ),
          ),
        ),
        allowSendOnBehalfOfMetadata: v.optional(SettingsMetadataSchema),
        allowSupplementalDocuments: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** this user can include supplemental documents.'),
          ),
        ),
        allowSupplementalDocumentsMetadata: v.optional(SettingsMetadataSchema),
        anchorTagVersionedPlacementEnabled: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.\n')),
        ),
        apiAccountWideAccess: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** indicates that this user can send envelope-specific API requests on the account.',
            ),
          ),
        ),
        apiAccountWideAccessMetadata: v.optional(SettingsMetadataSchema),
        apiCanExportAC: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** this user can export authoritative copy for the account.',
            ),
          ),
        ),
        apiCanExportACMetadata: v.optional(SettingsMetadataSchema),
        bulkSend: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** this user can use the bulk send feature for the account.',
            ),
          ),
        ),
        bulkSendMetadata: v.optional(SettingsMetadataSchema),
        canChargeAccount: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        canChargeAccountMetadata: v.optional(SettingsMetadataSchema),
        canEditSharedAddressbook: v.optional(
          v.pipe(
            v.string(),
            v.description('When true, this user can edit the shared address book for the account.'),
          ),
        ),
        canEditSharedAddressbookMetadata: v.optional(SettingsMetadataSchema),
        canLockEnvelopes: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        canLockEnvelopesMetadata: v.optional(SettingsMetadataSchema),
        canManageAccount: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** this user is an administrator for the account.'),
          ),
        ),
        canManageAccountMetadata: v.optional(SettingsMetadataSchema),
        canManageDistributor: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        canManageDistributorMetadata: v.optional(SettingsMetadataSchema),
        canManageTemplates: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** this user can manage templates for the account.'),
          ),
        ),
        canManageTemplatesMetadata: v.optional(SettingsMetadataSchema),
        canSendAPIRequests: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** this user can send API requests on the account.'),
          ),
        ),
        canSendAPIRequestsMetadata: v.optional(SettingsMetadataSchema),
        canSendEnvelope: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** this user can send envelopes on the account.'),
          ),
        ),
        canSendEnvelopeMetadata: v.optional(SettingsMetadataSchema),
        canSendEnvelopesViaSMS: v.optional(v.pipe(v.string(), v.description(''))),
        canSendEnvelopesViaSMSMetadata: v.optional(SettingsMetadataSchema),
        canSignEnvelope: v.optional(
          v.pipe(v.string(), v.description('When **true,** this user can sign envelopes.')),
        ),
        canSignEnvelopeMetadata: v.optional(SettingsMetadataSchema),
        canUseScratchpad: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** this user can use a scratchpad to edit information.'),
          ),
        ),
        canUseScratchpadMetadata: v.optional(SettingsMetadataSchema),
        canUseSmartContracts: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        canUseSmartContractsMetadata: v.optional(SettingsMetadataSchema),
        disableDocumentUpload: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** this user is prohibited from uploading documents during sending.',
            ),
          ),
        ),
        disableDocumentUploadMetadata: v.optional(SettingsMetadataSchema),
        disableOtherActions: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** this user can access the **Other Actions** menu.'),
          ),
        ),
        disableOtherActionsMetadata: v.optional(SettingsMetadataSchema),
        enableDSPro: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        enableDSProMetadata: v.optional(SettingsMetadataSchema),
        enableKeyTermsSuggestionsByDocumentType: v.optional(v.pipe(v.string(), v.description(''))),
        enableKeyTermsSuggestionsByDocumentTypeMetadata: v.optional(SettingsMetadataSchema),
        enableSequentialSigningAPI: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the account can define the routing\norder of recipients for envelopes sent by using the eSignature API.\n\n**Note:** Only SysAdmin users can change this setting.',
            ),
          ),
        ),
        enableSequentialSigningAPIMetadata: v.optional(SettingsMetadataSchema),
        enableSequentialSigningUI: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the account can define the routing order\nof recipients for envelopes sent by using the DocuSign application.\n\n**Note:** Only SysAdmin users can change this setting.\n',
            ),
          ),
        ),
        enableSequentialSigningUIMetadata: v.optional(SettingsMetadataSchema),
        enableSignOnPaperOverride: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** a user can override the default default account setting for the Sign on Paper option, which specifies whether signers can sign documents on paper as an option to signing electronically.\n\n**Note:** Only Admin users can change this setting.',
            ),
          ),
        ),
        enableSignOnPaperOverrideMetadata: v.optional(SettingsMetadataSchema),
        enableSignerAttachments: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** this user can use the signing attachments feature.'),
          ),
        ),
        enableSignerAttachmentsMetadata: v.optional(SettingsMetadataSchema),
        enableTransactionPoint: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        enableTransactionPointMetadata: v.optional(SettingsMetadataSchema),
        enableVaulting: v.optional(
          v.pipe(v.string(), v.description('When **true,** Vaulting is enabled for the account.')),
        ),
        enableVaultingMetadata: v.optional(SettingsMetadataSchema),
        expressSendOnly: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **false,** this user can apply tabs to documents during the sending experience.',
            ),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The user's locale code. Valid values are:\n- `zh_CN`\n- `zh_TW`\n- `nl`\n- `en`\n- `fr`\n- `de`\n- `it`\n- `ja`\n- `ko`\n- `pt`\n- `pt_BR`\n- `ru`\n- `es`",
            ),
          ),
        ),
        localeMetadata: v.optional(SettingsMetadataSchema),
        localePolicy: v.optional(LocalePolicySchema),
        manageClickwrapsMode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** this user can create and manage [Clickwraps](/docs/click-api/).',
            ),
          ),
        ),
        manageClickwrapsModeMetadata: v.optional(SettingsMetadataSchema),
        modifiedBy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user ID (GUID) of the user who last modified this user record. This property is read-only.',
            ),
          ),
        ),
        modifiedByMetadata: v.optional(SettingsMetadataSchema),
        modifiedDate: v.optional(
          v.pipe(
            v.string(),
            v.description('The date on which this user record was last modified.'),
          ),
        ),
        modifiedDateMetadata: v.optional(SettingsMetadataSchema),
        modifiedPage: v.optional(
          v.pipe(
            v.string(),
            v.description('Note referencing the page that modified this user record.'),
          ),
        ),
        modifiedPageMetadata: v.optional(SettingsMetadataSchema),
        newSendUI: v.optional(v.pipe(v.string(), v.description('Reserved for DocuSign.'))),
        newSendUIMetadata: v.optional(SettingsMetadataSchema),
        powerFormMode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates the Power Form mode setting for the user:\n- `none`\n- `admin`\n- `user`',
            ),
          ),
        ),
        powerFormModeMetadata: v.optional(SettingsMetadataSchema),
        recipientViewedNotification: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** this user receives notifications when envelopes are viewed.',
            ),
          ),
        ),
        recipientViewedNotificationMetadata: v.optional(SettingsMetadataSchema),
        sealIdentifiers: v.optional(
          v.pipe(
            v.array(SealIdentifierSchema),
            v.description('Information about the seals associated with this user.'),
          ),
        ),
        selfSignedRecipientEmailDocument: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sets how self-signed documents are presented to the email recipients.\nValid values are:\n\n- `include_pdf`: A PDF of the completed document is attached to the email.\n- `include_link`: A secure link to the self-signed documents is included\n   in the email.\n\n**Note:** Only Admin users can change this setting.\n',
            ),
          ),
        ),
        selfSignedRecipientEmailDocumentMetadata: v.optional(SettingsMetadataSchema),
        senderEmailNotifications: v.optional(SenderEmailNotificationsSchema),
        signerEmailNotifications: v.optional(SignerEmailNotificationsSchema),
        supplementalDocumentIncludeInDownload: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** this user gets supplemental documents when downloading documents.',
            ),
          ),
        ),
        supplementalDocumentsMustAccept: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** this user must accept supplemental documents.'),
          ),
        ),
        supplementalDocumentsMustAcceptMetadata: v.optional(SettingsMetadataSchema),
        supplementalDocumentsMustRead: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** this user must both view and accept supplemental documents.',
            ),
          ),
        ),
        supplementalDocumentsMustReadMetadata: v.optional(SettingsMetadataSchema),
        supplementalDocumentsMustView: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** this user must view supplemental documents.'),
          ),
        ),
        supplementalDocumentsMustViewMetadata: v.optional(SettingsMetadataSchema),
        templateActiveCreation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** a new template is created each time the user sends an envelope.',
            ),
          ),
        ),
        templateActiveCreationMetadata: v.optional(SettingsMetadataSchema),
        templateApplyNotify: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the system notifies this user before applying a matching template.',
            ),
          ),
        ),
        templateApplyNotifyMetadata: v.optional(SettingsMetadataSchema),
        templateAutoMatching: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the system automatically applies a matching template to a document if only one template matches. If there are multiple matches, it displays a list of matches to select from.',
            ),
          ),
        ),
        templateAutoMatchingMetadata: v.optional(SettingsMetadataSchema),
        templateMatchingSensitivity: v.optional(
          v.pipe(v.string(), v.description('Percentage used when matching templates.')),
        ),
        templateMatchingSensitivityMetadata: v.optional(SettingsMetadataSchema),
        templatePageLevelMatching: v.optional(
          v.pipe(
            v.string(),
            v.description('When **true,** users see template matching functionality.'),
          ),
        ),
        templatePageLevelMatchingMetadata: v.optional(SettingsMetadataSchema),
        timezoneDST: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When true, daylight savings time is in effect for this user's time zone.",
            ),
          ),
        ),
        timezoneDSTMetadata: v.optional(SettingsMetadataSchema),
        timezoneMask: v.optional(
          v.pipe(v.string(), v.description('The custom DateTime format setting for this user.')),
        ),
        timezoneMaskMetadata: v.optional(SettingsMetadataSchema),
        timezoneOffset: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timezone offset for the user. Valid values:\n- `tz_01_afghanistan`\n- `tz_02_alaskan`\n- `tz_03_arab`\n- `tz_04_arabian`\n- `tz_05_arabic`\n- `tz_06_argentina`\n- `tz_07_atlantic`\n- `tz_08_aus_central`\n- `tz_09_aus_eastern`\n- `tz_10_azerbaijan`\n- `tz_11_azores`\n- `tz_12_bangladesh`\n- `tz_13_canada_central`\n- `tz_14_cape_verde`\n- `tz_15_caucasus`\n- `tz_16_central_australia`\n- `tz_17_central_america`\n- `tz_18_central_asia`\n- `tz_19_central_brazilian`\n- `tz_20_central_europe`\n- `tz_21_central_european`\n- `tz_22_central_pacific`\n- `tz_23_central`\n- `tz_24_central_mexico`\n- `tz_25_china`\n- `tz_26_dateline`\n- `tz_27_east_africa`\n- `tz_28_east_australia`\n- `tz_29_east_europe`\n- `tz_30_east_south_america`\n- `tz_31_eastern`\n- `tz_32_egypt`\n- `tz_33_ekaterinburg`\n- `tz_34_fiji`\n- `tz_35_fli`\n- `tz_36_georgian`\n- `tz_37_gmt`\n- `tz_38_greenland`\n- `tz_39_greenwich`\n- `tz_40_gtb`\n- `tz_41_hawaiian`\n- `tz_42_india`\n- `tz_43_iran`\n- `tz_44_israel`\n- `tz_45_jordan`\n- `tz_46_kaliningrad`\n- `tz_47_kamchatka`\n- `tz_48_korea`\n- `tz_49_magadan`\n- `tz_50_mauritius`\n- `tz_51_mid_atlantic`\n- `tz_52_middle_east`\n- `tz_53_montevideo`\n- `tz_54_morocco`\n- `tz_55_mountain`\n- `tz_56_mountain_mexico`\n- `tz_57_myanmar`\n- `tz_58_north_central_asia`\n- `tz_59_namibia`\n- `tz_60_nepal`\n- `tz_61_new_zealand`\n- `tz_62_new_foundland`\n- `tz_63_north_asia_east`\n- `tz_64_north_asia`\n- `tz_65_pacific_sa`\n- `tz_66_pacific`\n- `tz_67_pacific_mexico`\n- `tz_68_pakistan`\n- `tz_69_paraguay`\n- `tz_70_romance`\n- `tz_71_russian`\n- `tz_72_sa_eastern`\n- `tz_73_sa_pacific`\n- `tz_74_sa_western`\n- `tz_75_samoa`\n- `tz_76_se_asia`\n- `tz_77_singapore`\n- `tz_78_south_africa`\n- `tz_79_sriLanka`\n- `tz_80_syria`\n- `tz_81_taipei`\n- `tz_82_tasmania`\n- `tz_83_tokyo`\n- `tz_84_tonga`\n- `tz_85_turkey`\n- `tz_86_ulaanbaatar`\n- `tz_87_us_eastern`\n- `tz_88_us_mountain`\n- `tz_89_venezuela`\n- `tz_90_vladivostok`\n- `tz_91_west_australia`\n- `tz_92_west_central_africa`\n- `tz_93_west_europe`\n- `tz_94_west_asia`\n- `tz_95_west_pacific`\n- `tz_96_yakutsk`',
            ),
          ),
        ),
        timezoneOffsetMetadata: v.optional(SettingsMetadataSchema),
        timezoneSendingPref: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        timezoneSendingPrefMetadata: v.optional(SettingsMetadataSchema),
        timezoneSigningPref: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        timezoneSigningPrefMetadata: v.optional(SettingsMetadataSchema),
        transactionPointSiteNameURL: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        transactionPointSiteNameURLMetadata: v.optional(SettingsMetadataSchema),
        transactionPointUserName: v.optional(
          v.pipe(v.string(), v.description('Reserved for DocuSign.')),
        ),
        transactionPointUserNameMetadata: v.optional(SettingsMetadataSchema),
        vaultingMode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates the specified Vaulting mode:\n- `none`\n- `estored`\n- `electronic_original`',
            ),
          ),
        ),
        vaultingModeMetadata: v.optional(SettingsMetadataSchema),
        webForms: v.optional(v.pipe(v.string(), v.description(''))),
        webFormsMetadata: v.optional(SettingsMetadataSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsersUserIdSignatures: t.procedure
    .input(
      v.object({ accountId: v.string(), userId: v.string(), stamp_type: v.optional(v.string()) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdUsersUserIdSignatures: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        userId: v.string(),
        userSignatures: v.optional(
          v.pipe(
            v.array(UserSignatureSchema),
            v.description('An array of  `userSignature` objects.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdUsersUserIdSignatures: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        userId: v.string(),
        userSignatures: v.optional(
          v.pipe(
            v.array(UserSignatureSchema),
            v.description('An array of  `userSignature` objects.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsersUserIdSignaturesSignatureId: t.procedure
    .input(v.object({ accountId: v.string(), signatureId: v.string(), userId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdUsersUserIdSignaturesSignatureId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        signatureId: v.string(),
        userId: v.string(),
        close_existing_signature: v.optional(v.string()),
        dateStampProperties: v.optional(DateStampPropertiesSchema),
        disallowUserResizeStamp: v.optional(
          v.pipe(v.string(), v.description('When **true,** users may not resize the stamp.')),
        ),
        externalID: v.optional(
          v.pipe(
            v.string(),
            v.description("Optionally specify an external identifier for the user's signature."),
          ),
        ),
        imageType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specificies the type of image. Valid values:\n\n- `stamp_image`\n- `signature_image`\n- `initials_image`',
            ),
          ),
        ),
        isDefault: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean that specifies whether the signature is the default signature for the user.',
            ),
          ),
        ),
        nrdsId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The National Association of Realtors (NAR) membership ID for a user who is a realtor.',
            ),
          ),
        ),
        nrdsLastName: v.optional(v.pipe(v.string(), v.description("The realtor's last name."))),
        phoneticName: v.optional(
          v.pipe(v.string(), v.description('The phonetic spelling of the `signatureName`.')),
        ),
        signatureFont: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The font type to use for the signature if the signature is not drawn. The following font styles  are supported. The quotes are to indicate that these values are strings, not `enums`.\n\n- `"1_DocuSign"`\n- `"2_DocuSign"`\n- `"3_DocuSign"`\n- `"4_DocuSign"`\n- `"5_DocuSign"`\n- `"6_DocuSign"`\n- `"7_DocuSign"`\n- `"8_DocuSign"`\n- `"Mistral"`\n- `"Rage Italic"`\n',
            ),
          ),
        ),
        signatureInitials: v.optional(
          v.pipe(v.string(), v.description("Specifies the user's signature in initials format.")),
        ),
        signatureName: v.optional(
          v.pipe(v.string(), v.description("Specifies the user's signature name.")),
        ),
        signatureType: v.optional(
          v.pipe(v.string(), v.description('Specifies the type of signature.')),
        ),
        stampFormat: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The format of a stamp. Valid values are:\n\n- `NameHanko`: The stamp represents only the signer's name.\n- `NameDateHanko`: The stamp represents the signer's name and the date. ",
            ),
          ),
        ),
        stampSizeMM: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The physical height of the stamp image (in millimeters) that the stamp vendor recommends for displaying the image in PDF documents.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdUsersUserIdSignaturesSignatureId: t.procedure
    .input(v.object({ accountId: v.string(), signatureId: v.string(), userId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdUsersUserIdSignaturesSignatureIdImageType: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        imageType: v.string(),
        signatureId: v.string(),
        userId: v.string(),
        include_chrome: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdUsersUserIdSignaturesSignatureIdImageType: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        imageType: v.string(),
        signatureId: v.string(),
        userId: v.string(),
        transparent_png: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdUsersUserIdSignaturesSignatureIdImageType: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        imageType: v.string(),
        signatureId: v.string(),
        userId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdViewsConsole: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        envelopeId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of an envelope. If the envelope has been sent, the endpoint returns a URL for a view of the documents. If the envelope has not yet been sent, the endpoint returns a URL for the sender view.\n\nThis property is optional. If no value is provided, the endpoint returns a URL for the front page of the demo UI.',
            ),
          ),
        ),
        returnUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL to which the user should be redirected. This is only used when the `envelopeId` is specified as a draft envelope. In this case, the endpoint returns a URL for the sender view. When the user exits the sender view, they will be redirected to the `returnUrl` value. If no value is provided, there is no option to leave the sender view.\n\nIn other cases, the user is not redirected out of the console view.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdWatermark: t.procedure
    .input(v.object({ accountId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdWatermark: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        displayAngle: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The display angle of the watermark. Valid values:\n\n* 0 (horizontal)\n* 45 (diagonal)\n* 90 (vertical)',
            ),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the watermark will be applied to documents that are still in progress. When **false,** the watermark will not be applied.',
            ),
          ),
        ),
        font: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The watermark's font. Valid values:\n\n- `courier`\n- `helvetica`\n- `timesnewroman`\n",
            ),
          ),
        ),
        fontColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The watermark's font color. Valid values:\n\n* `black`\n* `blue`\n* `red`\n* `gray`\n* `yellow`",
            ),
          ),
        ),
        fontSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The watermark's font size. Valid values:\n\n* `30`\n* `40`\n* `50`\n* `60`\n* `70`\n* `80`\n* `90`",
            ),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the watermark.'))),
        imageBase64: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Base64 representation of the watermark image.\n\nThis property is read-only.',
            ),
          ),
        ),
        transparency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The transparency percentage of the watermark image. Valid values:\n\n* `5`\n* `10`\n* `15`\n* `20`\n* `25`\n* `30`\n* `35`\n* `40`\n* `45`',
            ),
          ),
        ),
        watermarkText: v.optional(v.pipe(v.string(), v.description('The text for the watermark.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdWatermarkPreview: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        displayAngle: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The display angle of the watermark. Valid values:\n\n* 0 (horizontal)\n* 45 (diagonal)\n* 90 (vertical)',
            ),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When **true,** the watermark will be applied to documents that are still in progress. When **false,** the watermark will not be applied.',
            ),
          ),
        ),
        font: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The watermark's font. Valid values:\n\n- `courier`\n- `helvetica`\n- `timesnewroman`\n",
            ),
          ),
        ),
        fontColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The watermark's font color. Valid values:\n\n* `black`\n* `blue`\n* `red`\n* `gray`\n* `yellow`",
            ),
          ),
        ),
        fontSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The watermark's font size. Valid values:\n\n* `30`\n* `40`\n* `50`\n* `60`\n* `70`\n* `80`\n* `90`",
            ),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the watermark.'))),
        imageBase64: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Base64 representation of the watermark image.\n\nThis property is read-only.',
            ),
          ),
        ),
        transparency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The transparency percentage of the watermark image. Valid values:\n\n* `5`\n* `10`\n* `15`\n* `20`\n* `25`\n* `30`\n* `35`\n* `40`\n* `45`',
            ),
          ),
        ),
        watermarkText: v.optional(v.pipe(v.string(), v.description('The text for the watermark.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdWorkspaces: t.procedure
    .input(v.object({ accountId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdWorkspaces: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        billableAccountId: v.optional(
          v.pipe(v.string(), v.description('The ID of the account to bill.')),
        ),
        callerInformation: v.optional(WorkspaceUserSchema),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description('The UTC DateTime when the workspace user authorization was created.'),
          ),
        ),
        createdByInformation: v.optional(WorkspaceUserSchema),
        lastModified: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Utc date and time the comment was last updated (can only be done by creator.)',
            ),
          ),
        ),
        lastModifiedByInformation: v.optional(WorkspaceUserSchema),
        settings: v.optional(WorkspaceSettingsSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates the envelope status. Valid values are:\n\n* sent - The envelope is sent to the recipients. \n* created - The envelope is saved as a draft and can be modified and sent later.',
            ),
          ),
        ),
        workspaceBaseUrl: v.optional(
          v.pipe(v.string(), v.description('The relative URL for accessing the workspace.')),
        ),
        workspaceDescription: v.optional(
          v.pipe(v.string(), v.description('Text describing the purpose of the workspace.')),
        ),
        workspaceId: v.optional(
          v.pipe(v.string(), v.description('The ID of the workspace, always populated.')),
        ),
        workspaceName: v.optional(v.pipe(v.string(), v.description('The name of the workspace.'))),
        workspaceUri: v.optional(
          v.pipe(v.string(), v.description('The relative URI for accessing the workspace.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdWorkspacesWorkspaceId: t.procedure
    .input(v.object({ accountId: v.string(), workspaceId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdWorkspacesWorkspaceId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        workspaceId: v.string(),
        billableAccountId: v.optional(
          v.pipe(v.string(), v.description('The ID of the account to bill.')),
        ),
        callerInformation: v.optional(WorkspaceUserSchema),
        created: v.optional(
          v.pipe(
            v.string(),
            v.description('The UTC DateTime when the workspace user authorization was created.'),
          ),
        ),
        createdByInformation: v.optional(WorkspaceUserSchema),
        lastModified: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Utc date and time the comment was last updated (can only be done by creator.)',
            ),
          ),
        ),
        lastModifiedByInformation: v.optional(WorkspaceUserSchema),
        settings: v.optional(WorkspaceSettingsSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates the envelope status. Valid values are:\n\n* sent - The envelope is sent to the recipients. \n* created - The envelope is saved as a draft and can be modified and sent later.',
            ),
          ),
        ),
        workspaceBaseUrl: v.optional(
          v.pipe(v.string(), v.description('The relative URL for accessing the workspace.')),
        ),
        workspaceDescription: v.optional(
          v.pipe(v.string(), v.description('Text describing the purpose of the workspace.')),
        ),
        workspaceName: v.optional(v.pipe(v.string(), v.description('The name of the workspace.'))),
        workspaceUri: v.optional(
          v.pipe(v.string(), v.description('The relative URI for accessing the workspace.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdWorkspacesWorkspaceId: t.procedure
    .input(v.object({ accountId: v.string(), workspaceId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdWorkspacesWorkspaceIdFoldersFolderId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        folderId: v.string(),
        workspaceId: v.string(),
        count: v.optional(v.string()),
        include_files: v.optional(v.string()),
        include_sub_folders: v.optional(v.string()),
        include_thumbnails: v.optional(v.string()),
        include_user_detail: v.optional(v.string()),
        start_position: v.optional(v.string()),
        workspace_user_id: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21AccountsAccountIdWorkspacesWorkspaceIdFoldersFolderId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        folderId: v.string(),
        workspaceId: v.string(),
        items: v.optional(
          v.pipe(v.array(WorkspaceItemSchema), v.description('A list of workspace items.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV21AccountsAccountIdWorkspacesWorkspaceIdFoldersFolderIdFiles: t.procedure
    .input(v.object({ accountId: v.string(), folderId: v.string(), workspaceId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdWorkspacesWorkspaceIdFoldersFolderIdFilesFileId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        fileId: v.string(),
        folderId: v.string(),
        workspaceId: v.string(),
        is_download: v.optional(v.string()),
        pdf_version: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21AccountsAccountIdWorkspacesWorkspaceIdFoldersFolderIdFilesFileId: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        fileId: v.string(),
        folderId: v.string(),
        workspaceId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21AccountsAccountIdWorkspacesWorkspaceIdFoldersFolderIdFilesFileIdPages: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        fileId: v.string(),
        folderId: v.string(),
        workspaceId: v.string(),
        count: v.optional(v.string()),
        dpi: v.optional(v.string()),
        max_height: v.optional(v.string()),
        max_width: v.optional(v.string()),
        start_position: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21BillingPlans: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV21BillingPlansBillingPlanId: t.procedure
    .input(v.object({ billingPlanId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21CurrentUserNotary: t.procedure
    .input(v.partial(v.object({ include_jurisdictions: v.string() })))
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
      v.partial(
        v.object({ count: v.string(), search_text: v.string(), start_position: v.string() }),
      ),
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
    .input(v.object({ jurisdictionId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV21CurrentUserNotaryJurisdictionsJurisdictionId: t.procedure
    .input(
      v.object({
        jurisdictionId: v.string(),
        commissionExpiration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The expiration date of the notary's commission in format: `MM/DD/YYYY`.",
            ),
          ),
        ),
        commissionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The notary's commission identification. This varies from jurisdiction to jurisdiction.",
            ),
          ),
        ),
        county: v.optional(
          v.pipe(v.string(), v.description('The county that the commission is valid in.')),
        ),
        errorDetails: v.optional(ErrorDetailsSchema),
        jurisdiction: v.optional(JurisdictionSchema),
        registeredName: v.optional(
          v.pipe(v.string(), v.description('The registered name of the notary.')),
        ),
        sealType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The seal type used for this juridiction.\n\n- `not_available`\n- `system_created`\n- `user_uploaded`',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21CurrentUserNotaryJurisdictionsJurisdictionId: t.procedure
    .input(v.object({ jurisdictionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV21CurrentUserPasswordRules: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV21DiagnosticsRequestLogs: t.procedure
    .input(v.partial(v.object({ encoding: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV21DiagnosticsRequestLogs: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV21DiagnosticsRequestLogsRequestLogId: t.procedure
    .input(v.object({ requestLogId: v.string() }))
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
