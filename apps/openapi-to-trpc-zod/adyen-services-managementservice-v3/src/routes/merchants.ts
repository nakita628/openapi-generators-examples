import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccelInfoSchema,
  AccelUpdateInfoSchema,
  AdditionalCommissionSchema,
  AdditionalSettingsSchema,
  AddressSchema,
  AffirmInfoSchema,
  AffirmUpdateInfoSchema,
  AfterpayTouchInfoSchema,
  AlipayPlusInfoSchema,
  AllowedOriginSchema,
  AllowedOriginsResponseSchema,
  AmexInfoSchema,
  AncvInfoSchema,
  ApiCredentialSchema,
  ApplePayInfoSchema,
  ApplePayResponseInfoSchema,
  BcmcInfoSchema,
  BcmcUpdateInfoSchema,
  BillingEntitiesResponseSchema,
  BoncardInfoSchema,
  BoncardUpdateInfoSchema,
  CardholderReceiptSchema,
  CarnetInfoSchema,
  CartesBancairesInfoSchema,
  CartesBancairesUpdateInfoSchema,
  CashAppUpdateInfoSchema,
  ClearpayInfoSchema,
  CommissionSchema,
  ConnectivitySchema,
  ContactSchema,
  CreateApiCredentialResponseSchema,
  CreateMerchantRequestSchema,
  CreateMerchantResponseSchema,
  CreateThemeResponseSchema,
  CreateUserResponseSchema,
  CustomNotificationSchema,
  DccSchema,
  DinersInfoSchema,
  EbtInfoSchema,
  EbtUpdateInfoSchema,
  GenerateApiKeyResponseSchema,
  GenerateClientKeyResponseSchema,
  GenerateHmacKeyResponseSchema,
  GenericPmWithTdiInfoSchema,
  GenericPmWithTdiUpdateInfoSchema,
  GivexInfoSchema,
  GooglePayInfoSchema,
  GratuitySchema,
  HardwareSchema,
  HomeScreenSettingsSchema,
  JCBInfoSchema,
  KioskModeSettingsSchema,
  KlarnaInfoSchema,
  LinksSchema,
  ListMerchantApiCredentialsResponseSchema,
  ListMerchantResponseSchema,
  ListMerchantUsersResponseSchema,
  ListStoresResponseSchema,
  ListThemesResponseSchema,
  ListWebhooksResponseSchema,
  LocalizationSchema,
  LocalizedInformationSchema,
  LogoSchema,
  MealVoucherFRInfoSchema,
  MerchantSchema,
  MotoSchema,
  Name2Schema,
  NameSchema,
  NexoSchema,
  NyceInfoSchema,
  NyceUpdateInfoSchema,
  OfflineProcessingSchema,
  OpiSchema,
  OrderItemSchema,
  PasscodesSchema,
  PayAtTableSchema,
  PayByBankPlaidInfoSchema,
  PayByBankPlaidUpdateInfoSchema,
  PayMeInfoSchema,
  PayPalInfoSchema,
  PayToInfoSchema,
  PaymentMethodResponseSchema,
  PaymentMethodSchema,
  PaymentSchema,
  PayoutSettingsResponseSchema,
  PayoutSettingsSchema,
  PixInfoSchema,
  PulseInfoSchema,
  PulseUpdateInfoSchema,
  ReceiptOptionsSchema,
  ReceiptPrintingSchema,
  RefundsSchema,
  RequestActivationResponseSchema,
  SepaDirectDebitInfoSchema,
  SepaDirectDebitUpdateInfoSchema,
  ShippingLocationSchema,
  ShippingLocationsResponseSchema,
  SignatureSchema,
  SodexoInfoSchema,
  SofortInfoSchema,
  SplitConfigurationListSchema,
  SplitConfigurationLogicSchema,
  SplitConfigurationRuleSchema,
  SplitConfigurationSchema,
  SplitDccSchema,
  StandaloneSchema,
  StarInfoSchema,
  StarUpdateInfoSchema,
  StoreAndForwardSchema,
  StoreLocationSchema,
  StoreSchema,
  StoreSplitConfigurationSchema,
  SubMerchantDataSchema,
  SurchargeSchema,
  SvsInfoSchema,
  SwishInfoSchema,
  TapToPaySchema,
  TerminalInstructionsSchema,
  TerminalModelsResponseSchema,
  TerminalOrderSchema,
  TerminalOrdersResponseSchema,
  TerminalProductsResponseSchema,
  TerminalSettingsSchema,
  TestWebhookResponseSchema,
  ThemeAssetSchema,
  ThemeModeSchema,
  ThemeWithAssetDetailsSchema,
  TicketInfoSchema,
  TimeoutsSchema,
  TwintInfoSchema,
  UpdatableAddressSchema,
  UpdateThemeResponseSchema,
  UserSchema,
  ValuelinkInfoSchema,
  VippsInfoSchema,
  WeChatPayInfoSchema,
  WeChatPayPosInfoSchema,
  WebhookSchema,
  WifiProfilesSchema,
} from '../components'

const t = initTRPC.create()

export const merchantsRouter = t.router({
  getMerchants: t.procedure
    .input(z.object({ pageNumber: z.int32().exactOptional(), pageSize: z.int32().exactOptional() }))
    .output(ListMerchantResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchants: t.procedure
    .input(CreateMerchantRequestSchema)
    .output(CreateMerchantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantId: t.procedure
    .input(z.object({ merchantId: z.string() }))
    .output(MerchantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdActivate: t.procedure
    .input(z.object({ merchantId: z.string() }))
    .output(RequestActivationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdApiCredentials: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        pageNumber: z.int32().exactOptional(),
        pageSize: z.int32().exactOptional(),
      }),
    )
    .output(ListMerchantApiCredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdApiCredentials: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        allowedOrigins: z
          .array(z.string())
          .meta({
            description:
              'The list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the new API credential.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description of the API credential.' })
          .exactOptional(),
        roles: z
          .array(z.string())
          .meta({
            description:
              "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
          })
          .exactOptional(),
      }),
    )
    .output(CreateApiCredentialResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdApiCredentialsApiCredentialId: t.procedure
    .input(z.object({ merchantId: z.string(), apiCredentialId: z.string() }))
    .output(ApiCredentialSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdApiCredentialsApiCredentialId: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        apiCredentialId: z.string(),
        active: z
          .boolean()
          .meta({ description: 'Indicates if the API credential is enabled.' })
          .exactOptional(),
        allowedOrigins: z
          .array(z.string())
          .meta({
            description:
              'The new list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description of the API credential.' })
          .exactOptional(),
        roles: z
          .array(z.string())
          .meta({
            description:
              "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
          })
          .exactOptional(),
        subjectDN: z
          .string()
          .meta({ description: 'The subject DN of the certificate issued by Adyen.' })
          .exactOptional(),
      }),
    )
    .output(ApiCredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOrigins: t.procedure
    .input(z.object({ merchantId: z.string(), apiCredentialId: z.string() }))
    .output(AllowedOriginsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOrigins: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        apiCredentialId: z.string(),
        _links: LinksSchema.meta({
          description: 'References to resources linked to the allowed origin.',
        }).exactOptional(),
        domain: z
          .string()
          .meta({ description: 'Domain of the allowed origin.', examples: ['https://adyen.com'] }),
        id: z
          .string()
          .meta({ description: 'Unique identifier of the allowed origin.' })
          .exactOptional(),
      }),
    )
    .output(AllowedOriginSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginId: t.procedure
    .input(z.object({ merchantId: z.string(), apiCredentialId: z.string(), originId: z.string() }))
    .output(AllowedOriginSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginId: t.procedure
    .input(z.object({ merchantId: z.string(), apiCredentialId: z.string(), originId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateApiKey: t.procedure
    .input(z.object({ merchantId: z.string(), apiCredentialId: z.string() }))
    .output(GenerateApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateClientKey: t.procedure
    .input(z.object({ merchantId: z.string(), apiCredentialId: z.string() }))
    .output(GenerateClientKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdBillingEntities: t.procedure
    .input(z.object({ merchantId: z.string(), name: z.string().exactOptional() }))
    .output(BillingEntitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdPaymentMethodSettings: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        storeId: z.string().exactOptional(),
        businessLineId: z.string().exactOptional(),
        pageSize: z.int32().exactOptional(),
        pageNumber: z.int32().exactOptional(),
      }),
    )
    .output(PaymentMethodResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdPaymentMethodSettings: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        accel: AccelInfoSchema.meta({
          description: 'Details to provide if `type` is **accel**.',
        }).exactOptional(),
        affirm: AffirmInfoSchema.meta({
          description: 'Details to provide if `type` is **affirm**.',
        }).exactOptional(),
        afterpayTouch: AfterpayTouchInfoSchema.meta({
          description: 'Details to provide if `type` is **afterpaytouch**.',
        }).exactOptional(),
        alipayPlus: AlipayPlusInfoSchema.meta({
          description: 'Details to provide if `type` is **alipay_plus**.',
        }).exactOptional(),
        amex: AmexInfoSchema.meta({
          description:
            'Details to provide if `type` is **amex**.\nFor merchants operating in Australia, New Zealand & Canada, JCB and American Express are automatically requested together.',
        }).exactOptional(),
        ancv: AncvInfoSchema.meta({
          description: 'Details to provide if `type` is **ancv**.',
        }).exactOptional(),
        applePay: ApplePayInfoSchema.meta({
          description: 'Details to provide if `type` is **applepay**.',
        }).exactOptional(),
        bcmc: BcmcInfoSchema.meta({
          description: 'Details to provide if `type` is **bcmc** (Bancontact).',
        }).exactOptional(),
        boncard: BoncardInfoSchema.meta({
          description: 'Details to provide if `type` is **boncard**.',
        }).exactOptional(),
        businessLineId: z
          .string()
          .meta({
            description:
              'The unique identifier of the business line. Required if you are a [platform model](https://docs.adyen.com/platforms).',
          })
          .exactOptional(),
        carnet: CarnetInfoSchema.meta({
          description: 'Details to provide if `type` is **carnet**.',
        }).exactOptional(),
        cartesBancaires: CartesBancairesInfoSchema.meta({
          description: 'Details to provide if `type` is **cartebancaire**.',
        }).exactOptional(),
        clearpay: ClearpayInfoSchema.meta({
          description: 'Details to provide if `type` is **clearpay**.',
        }).exactOptional(),
        countries: z
          .array(z.string())
          .meta({
            description:
              'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
          })
          .exactOptional(),
        cup: GenericPmWithTdiInfoSchema.meta({
          description: 'Details to provide if `type` is **cup** (China Union Pay).',
        }).exactOptional(),
        currencies: z
          .array(z.string())
          .meta({
            description:
              'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
          })
          .exactOptional(),
        customRoutingFlags: z
          .array(z.string())
          .meta({
            description:
              'The list of custom routing flags to route payment to the intended acquirer.',
          })
          .exactOptional(),
        diners: DinersInfoSchema.meta({
          description:
            'Details to provide if `type` is **diners**.\nFor merchants operating in Japan, Diners payments are processed through the JCB network. This means that you must include [JCB-specific fields](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-jcb) in this object.',
        }).exactOptional(),
        discover: GenericPmWithTdiInfoSchema.meta({
          description:
            'Details to provide if `type` is **discover**.\nFor merchants operating in Japan, request [Diners](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-diners) payment method instead. Discover is automatically requested, together with Diners.',
        }).exactOptional(),
        ebt: EbtInfoSchema.meta({
          description: 'Details to provide if `type` is **ebt**.',
        }).exactOptional(),
        eft_directdebit_CA: GenericPmWithTdiInfoSchema.meta({
          description: 'Details to provide if `type` is **eft_directdebit_CA** (EFT PAD).',
        }).exactOptional(),
        eftpos_australia: GenericPmWithTdiInfoSchema.meta({
          description: 'Details to provide if `type` is **eftpos_australia**.',
        }).exactOptional(),
        girocard: GenericPmWithTdiInfoSchema.meta({
          description: 'Details to provide if `type` is **girocard**.',
        }).exactOptional(),
        givex: GivexInfoSchema.meta({
          description: 'Details to provide if `type` is **givex**.',
        }).exactOptional(),
        googlePay: GooglePayInfoSchema.meta({
          description: 'Details to provide if `type` is **googlepay**.',
        }).exactOptional(),
        ideal: GenericPmWithTdiInfoSchema.meta({
          description: 'Details to provide if `type` is **ideal**.',
        }).exactOptional(),
        interac_card: GenericPmWithTdiInfoSchema.meta({
          description: 'Details to provide if `type` is **interac_card**.',
        }).exactOptional(),
        jcb: JCBInfoSchema.meta({
          description:
            'Details to provide if `type` is **jcb**.\nFor merchants operating in Japan, `midNumber`, `reuseMidNumber`, and `serviceLevel` fields are required.\nFor merchants operating outside of Japan, these fields are not required.\nFor merchants operating in Australia, New Zealand & Canada, JCB and American Express are automatically requested together.',
        }).exactOptional(),
        klarna: KlarnaInfoSchema.meta({
          description:
            'Details to provide if `type` is **klarna** or its variant.\n\nYou can use the following payment method `type` values for Klarna:\n* **klarna**: Klarna Pay Later\n* **klarna_account**: Klarna Pay over time\n* **klarna_paynow**: Klarna Pay now\n* **klarna_b2b**: [Billie via Klarna](https://docs.adyen.com/payment-methods/klarna/billie)\n',
        }).exactOptional(),
        maestro: GenericPmWithTdiInfoSchema.meta({
          description:
            'Details to provide if `type` is **maestro**.\nIn the US, `maestro` is not supported; use `maestro_usa` instead. ',
        }).exactOptional(),
        maestro_usa: GenericPmWithTdiInfoSchema.meta({
          description:
            'Details to provide if `type` is **maestro_usa**.\nOnly for Maestro USA, otherwise use `maestro`.',
        }).exactOptional(),
        mc: GenericPmWithTdiInfoSchema.meta({
          description: 'Details to provide if `type` is **mc**.',
        }).exactOptional(),
        mealVoucher_FR: MealVoucherFRInfoSchema.meta({
          description: 'Details to provide if `type` is **mealVoucher_FR**.',
        }).exactOptional(),
        nyce: NyceInfoSchema.meta({
          description: 'Details to provide if `type` is **nyce**.',
        }).exactOptional(),
        paybybank_plaid: PayByBankPlaidInfoSchema.meta({
          description: 'Details to provide if `type` is **paybybank_plaid**.',
        }).exactOptional(),
        paybybank_plaid_ca: PayByBankPlaidInfoSchema.meta({
          description: 'Details to provide if `type` is **paybybank_plaid_ca**.',
        }).exactOptional(),
        payme: PayMeInfoSchema.meta({
          description: 'Details to provide if `type` is **payme**.',
        }).exactOptional(),
        paypal: PayPalInfoSchema.meta({
          description: 'Details to provide if `type` is **paypal**.',
        }).exactOptional(),
        payto: PayToInfoSchema.meta({
          description: 'Details to provide if `type` is **payto**.',
        }).exactOptional(),
        pix: PixInfoSchema.meta({
          description: 'Details to provide if `type` is **pix**.',
        }).exactOptional(),
        pulse: PulseInfoSchema.meta({
          description: 'Details to provide if `type` is **pulse**.',
        }).exactOptional(),
        reference: z
          .string()
          .max(150)
          .meta({
            description:
              'Your reference for the payment method. Supported characters a-z, A-Z, 0-9.',
          })
          .exactOptional(),
        sepadirectdebit: SepaDirectDebitInfoSchema.meta({
          description: 'Details to provide if `type` is **sepadirectdebit**.',
        }).exactOptional(),
        shopperInteraction: z
          .enum(['eCommerce', 'pos', 'moto', 'contAuth'])
          .meta({
            description:
              'The sales channel. Required if:\n- The merchant account does not have a sales channel.\n- `type` is **alipay**.\n\nWhen you provide this field, it overrides the default sales channel set on the merchant account.\n\nPossible values: **eCommerce**, **pos**, **contAuth**, and **moto**. ',
          })
          .exactOptional(),
        sodexo: SodexoInfoSchema.meta({
          description: 'Details to provide if `type` is **sodexo**.',
        }).exactOptional(),
        sofort: SofortInfoSchema.meta({
          description: 'Sofort details.',
          deprecated: true,
        }).exactOptional(),
        star: StarInfoSchema.meta({
          description: 'Details to provide if `type` is **star**.',
        }).exactOptional(),
        storeIds: z
          .array(z.string())
          .meta({
            description:
              'The unique identifier of the store for which to configure the payment method, if any.',
          })
          .exactOptional(),
        svs: SvsInfoSchema.meta({
          description: 'Details to provide if `type` is **svs**.',
        }).exactOptional(),
        swish: SwishInfoSchema.meta({
          description:
            "Details to provide if `type` is **swish**.\n - This field is required only if you have a contract with Swish. Swish handles settlement directly with you (not through Adyen).\n - If not specified then it's assumed that you are using Adyen's contract with Swish.You don't have a direct relationship with Swish.\n",
        }).exactOptional(),
        ticket: TicketInfoSchema.meta({
          description: 'Details to provide if `type` is **ticket** (Edenred Brazil).',
        }).exactOptional(),
        twint: TwintInfoSchema.meta({
          description: 'Details to provide if `type` is **twint**.',
        }).exactOptional(),
        type: z
          .enum([
            'abrapetite',
            'abrapetite_credit',
            'abrapetite_debit',
            'abrapetite_prepaid',
            'accel',
            'ach',
            'affirm',
            'afterpaytouch',
            'alelo',
            'alipay',
            'alipay_hk',
            'alipay_plus',
            'alipay_plus_alipay_cn',
            'alipay_plus_alipay_hk',
            'alipay_plus_dana',
            'alipay_plus_gcash',
            'alipay_plus_kakaopay',
            'alipay_plus_kplus',
            'alipay_plus_naverpay',
            'alipay_plus_rabbitlinepay',
            'alipay_plus_tosspay',
            'alipay_plus_touchngo',
            'alipay_plus_truemoney',
            'alipay_wap',
            'amex',
            'ancv',
            'applepay',
            'avancard',
            'avancard_credit',
            'avancard_debit',
            'banese_card',
            'banese_card_credit',
            'banese_card_debit',
            'banese_card_prepaid',
            'bcmc',
            'blik',
            'blik_pos',
            'boncard',
            'br_schemes',
            'carnet',
            'cartebancaire',
            'cashapp',
            'clearpay',
            'clicktopay',
            'cooper',
            'cooper_credit',
            'cooper_debit',
            'cooper_food_debit',
            'cooper_meal_debit',
            'cooper_prepaid',
            'cooper_private_credit',
            'cooper_retail_credit',
            'credtodos',
            'credtodos_private_credit',
            'credtodos_private_debit',
            'cup',
            'diners',
            'directdebit_GB',
            'discover',
            'ebanking_FI',
            'ebt',
            'eft_directdebit_CA',
            'eftpos_australia',
            'elo',
            'elocredit',
            'elodebit',
            'girocard',
            'givex',
            'googlepay',
            'green_card',
            'green_card_credit',
            'green_card_debit',
            'green_card_food_prepaid',
            'green_card_meal_prepaid',
            'green_card_prepaid',
            'hiper',
            'hipercard',
            'ideal',
            'interac_card',
            'jcb',
            'klarna',
            'klarna_account',
            'klarna_b2b',
            'klarna_paynow',
            'le_card',
            'le_card_credit',
            'le_card_debit',
            'maestro',
            'maestro_usa',
            'maxifrota',
            'maxifrota_prepaid',
            'mbway',
            'mc',
            'mcdebit',
            'mealVoucher_FR',
            'megaleve',
            'megaleve_credit',
            'megaleve_debit',
            'mobilepay',
            'multibanco',
            'nutricash',
            'nutricash_prepaid',
            'nyce',
            'onlineBanking_PL',
            'paybybank',
            'paybybank_plaid',
            'paybybank_plaid_ca',
            'payme',
            'payme_pos',
            'paynow',
            'paynow_pos',
            'paypal',
            'payto',
            'personal_card',
            'personal_card_credit',
            'personal_card_debit',
            'pix',
            'pulse',
            'romcard',
            'romcard_credit',
            'romcard_debit',
            'senff',
            'senff_credit',
            'sepadirectdebit',
            'sodexo',
            'star',
            'svs',
            'swish',
            'ticket',
            'todo_giftcard',
            'trustly',
            'twint',
            'twint_pos',
            'up_brazil',
            'up_brazil_credit',
            'up_brazil_debit',
            'up_brazil_prepaid',
            'vale_refeicao',
            'vale_refeicao_prepaid',
            'valuelink',
            'vegas_card',
            'vegas_card_credit',
            'vegas_card_debit',
            'vero_card',
            'vero_card_credit',
            'vero_card_debit',
            'vero_card_prepaid',
            'vipps',
            'visa',
            'visadebit',
            'vpay',
            'wechatpay',
            'wechatpay_pos',
            'wero',
          ])
          .meta({
            description:
              'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object of the response.',
          }),
        valuelink: ValuelinkInfoSchema.meta({
          description: 'Details to provide if `type` is **valuelink**.',
        }).exactOptional(),
        vipps: VippsInfoSchema.meta({
          description: 'Details to provide if `type` is **vipps**.',
        }).exactOptional(),
        visa: GenericPmWithTdiInfoSchema.meta({
          description: 'Details to provide if `type` is **visa**.',
        }).exactOptional(),
        wechatpay: WeChatPayInfoSchema.meta({
          description: 'Details to provide if `type` is **wechatpay**.',
        }).exactOptional(),
        wechatpay_pos: WeChatPayPosInfoSchema.meta({
          description: 'Details to provide if `type` is **wechatpay_pos**.',
        }).exactOptional(),
      }),
    )
    .output(PaymentMethodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodId: t.procedure
    .input(z.object({ merchantId: z.string(), paymentMethodId: z.string() }))
    .output(PaymentMethodSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdPaymentMethodSettingsPaymentMethodId: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        paymentMethodId: z.string(),
        accel: AccelUpdateInfoSchema.meta({
          description: 'Details to provide if `type` is **accel**.',
        }).exactOptional(),
        affirm: AffirmUpdateInfoSchema.meta({
          description: 'Details to provide if `type` is **affirm**.',
        }).exactOptional(),
        bcmc: BcmcUpdateInfoSchema.meta({
          description: 'Details to provide if `type` is **bcmc** (Bancontact).',
        }).exactOptional(),
        boncard: BoncardUpdateInfoSchema.meta({
          description: 'Details to provide if `type` is **boncard**.',
        }).exactOptional(),
        carnet: GenericPmWithTdiUpdateInfoSchema.meta({
          description: 'Details to provide if `type` is **carnet**.',
        }).exactOptional(),
        cartesBancaires: CartesBancairesUpdateInfoSchema.meta({
          description: 'Details to provide if `type` is **cartebancaire**.',
        }).exactOptional(),
        cashapp: CashAppUpdateInfoSchema.meta({
          description: 'Details to provide if `type` is **cashapp**.',
        }).exactOptional(),
        countries: z
          .array(z.string())
          .meta({
            description:
              'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
          })
          .exactOptional(),
        cup: GenericPmWithTdiUpdateInfoSchema.meta({
          description: 'Details to provide if `type` is **cup** (China Union Pay).',
        }).exactOptional(),
        currencies: z
          .array(z.string())
          .meta({
            description:
              'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
          })
          .exactOptional(),
        customRoutingFlags: z
          .array(z.string())
          .meta({ description: 'Custom routing flags for acquirer routing.' })
          .exactOptional(),
        diners: GenericPmWithTdiUpdateInfoSchema.meta({
          description:
            'Details to provide if `type` is **diners**.\nFor merchants operating in Japan, Diners payments are processed through the JCB network. This means that you must include [JCB-specific fields](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-jcb) in this object.',
        }).exactOptional(),
        discover: GenericPmWithTdiUpdateInfoSchema.meta({
          description:
            'Details to provide if `type` is **discover**.\nFor merchants operating in Japan, request [Diners](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-diners) payment method instead. Discover is automatically requested, together with Diners.',
        }).exactOptional(),
        ebt: EbtUpdateInfoSchema.meta({
          description: 'Details to provide if `type` is **ebt**.',
        }).exactOptional(),
        eft_directdebit_CA: GenericPmWithTdiUpdateInfoSchema.meta({
          description: 'Details to provide if `type` is **eft_directdebit_CA** (EFT PAD).',
        }).exactOptional(),
        eftpos_australia: GenericPmWithTdiUpdateInfoSchema.meta({
          description: 'Details to provide if `type` is **eftpos_australia**.',
        }).exactOptional(),
        enabled: z
          .boolean()
          .meta({
            description:
              'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
          })
          .exactOptional(),
        girocard: GenericPmWithTdiUpdateInfoSchema.meta({
          description: 'Details to provide if `type` is **girocard**.',
        }).exactOptional(),
        ideal: GenericPmWithTdiUpdateInfoSchema.meta({
          description: 'Details to provide if `type` is **ideal**.',
        }).exactOptional(),
        interac_card: GenericPmWithTdiUpdateInfoSchema.meta({
          description: 'Details to provide if `type` is **interac_card**.',
        }).exactOptional(),
        jcb: GenericPmWithTdiUpdateInfoSchema.meta({
          description:
            'Details to provide if `type` is **jcb**.\nFor merchants operating in Japan, `midNumber`, `reuseMidNumber`, and `serviceLevel` fields are required.\nFor merchants operating outside of Japan, these fields are not required.',
        }).exactOptional(),
        maestro: GenericPmWithTdiUpdateInfoSchema.meta({
          description:
            'Details to provide if `type` is **maestro**.\nIn the US, `maestro` is not supported; use `maestro_usa` instead. ',
        }).exactOptional(),
        maestro_usa: GenericPmWithTdiUpdateInfoSchema.meta({
          description:
            'Details to provide if `type` is **maestro_usa**.\nOnly for Maestro USA, otherwise use `maestro`.',
        }).exactOptional(),
        mc: GenericPmWithTdiUpdateInfoSchema.meta({
          description: 'Details to provide if `type` is **mc**.',
        }).exactOptional(),
        nyce: NyceUpdateInfoSchema.meta({
          description: 'Details to provide if `type` is **nyce**.',
        }).exactOptional(),
        paybybank_plaid: PayByBankPlaidUpdateInfoSchema.meta({
          description: 'Details to provide if `type` is **paybybank_plaid**.',
        }).exactOptional(),
        paybybank_plaid_ca: PayByBankPlaidUpdateInfoSchema.meta({
          description: 'Details to provide if `type` is **paybybank_plaid_ca**.',
        }).exactOptional(),
        pulse: PulseUpdateInfoSchema.meta({
          description: 'Details to provide if `type` is **pulse**.',
        }).exactOptional(),
        sepadirectdebit: SepaDirectDebitUpdateInfoSchema.meta({
          description: 'Details to provide if `type` is **sepadirectdebit**.',
        }).exactOptional(),
        star: StarUpdateInfoSchema.meta({
          description: 'Details to provide if `type` is **star**.',
        }).exactOptional(),
        storeId: z
          .string()
          .meta({ description: 'The store for this payment method' })
          .exactOptional(),
        storeIds: z
          .array(z.string())
          .meta({ description: 'The list of stores for this payment method', deprecated: true })
          .exactOptional(),
        visa: GenericPmWithTdiUpdateInfoSchema.meta({
          description: 'Details to provide if `type` is **visa**.',
        }).exactOptional(),
      }),
    )
    .output(PaymentMethodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdAddApplePayDomains: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        paymentMethodId: z.string(),
        domains: z
          .array(z.string())
          .meta({
            description:
              'The list of merchant domains. Maximum: 99 domains per request.\n\nFor more information, see [Apple Pay documentation](https://docs.adyen.com/payment-methods/apple-pay/web-drop-in?tab=adyen-certificate-live_1#going-live).',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomains: t.procedure
    .input(z.object({ merchantId: z.string(), paymentMethodId: z.string() }))
    .output(ApplePayResponseInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdPayoutSettings: t.procedure
    .input(z.object({ merchantId: z.string() }))
    .output(PayoutSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdPayoutSettings: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        enabled: z
          .boolean()
          .meta({
            description:
              'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
          })
          .exactOptional(),
        enabledFromDate: z
          .string()
          .meta({
            description:
              'The date when Adyen starts paying out to this bank account.\n\nFormat: [ISO 8601](https://www.w3.org/TR/NOTE-datetime), for example, **2019-11-23T12:25:28Z** or **2020-05-27T20:25:28+08:00**.\n\nIf not specified, the `enabled` field indicates if payouts are enabled for this bank account.\n\nIf a date is specified and:\n\n* `enabled`: **true**, payouts are enabled starting the specified date.\n* `enabled`: **false**, payouts are disabled until the specified date. On the specified date, `enabled` changes to **true** and this field is reset to **null**.',
          })
          .exactOptional(),
        transferInstrumentId: z
          .string()
          .meta({
            description:
              'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments) that contains the details of the bank account.',
          }),
      }),
    )
    .output(PayoutSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdPayoutSettingsPayoutSettingsId: t.procedure
    .input(z.object({ merchantId: z.string(), payoutSettingsId: z.string() }))
    .output(PayoutSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdPayoutSettingsPayoutSettingsId: t.procedure
    .input(z.object({ merchantId: z.string(), payoutSettingsId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdPayoutSettingsPayoutSettingsId: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        payoutSettingsId: z.string(),
        enabled: z
          .boolean()
          .meta({
            description:
              'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
          })
          .exactOptional(),
      }),
    )
    .output(PayoutSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdShippingLocations: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        name: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(ShippingLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdShippingLocations: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        address: AddressSchema.meta({
          description: 'The address details of the shipping location.',
        }).exactOptional(),
        contact: ContactSchema.meta({
          description: 'The contact details for the shipping location.',
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The unique identifier of the shipping location, for use as `shippingLocationId` when creating an order.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The unique name of the shipping location.' })
          .exactOptional(),
      }),
    )
    .output(ShippingLocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdSplitConfigurations: t.procedure
    .input(z.object({ merchantId: z.string() }))
    .output(SplitConfigurationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdSplitConfigurations: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        description: z
          .string()
          .max(300)
          .meta({ description: 'Your description for the split configuration.' }),
        rules: z
          .array(SplitConfigurationRuleSchema)
          .meta({ description: 'Array of rules that define the split configuration behavior.' }),
        splitConfigurationId: z
          .string()
          .meta({ description: 'Unique identifier of the split configuration.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(SplitConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdSplitConfigurationsSplitConfigurationId: t.procedure
    .input(z.object({ merchantId: z.string(), splitConfigurationId: z.string() }))
    .output(SplitConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdSplitConfigurationsSplitConfigurationId: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        splitConfigurationId: z.string(),
        cardRegion: z
          .enum(['international', 'intraEEA', 'intraRegional', 'interRegional', 'domestic', 'ANY'])
          .meta({
            description:
              'The card region condition that determines whether the [split logic](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic) applies to the transaction.\n\nPossible values:\n* **domestic**: The card issuer and the store where the transaction is processed are registered in the same country.\n* **international**: The card issuer and the store where the transaction is processed are registered in different countries or regions. Includes all **interRegional** and **intraRegional** transactions.\n* **interRegional**: The card issuer and the store where the transaction is processed are registered in different regions.\n* **intraRegional**: The card issuer and the store where the transaction is processed are registered in different countries, but in the same region.\n* **intraEEA**: The card issuer and the store where the transaction is processed are registered in different countries, but in the European Economic Area (EEA).\n* **ANY**: Applies to all transactions, regardless of the processing and issuing country/region.',
          })
          .exactOptional(),
        cardUsageType: z
          .enum(['commercial', 'consumer', 'ANY'])
          .meta({
            description:
              'The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards.\n\n* **ANY** (default): The split logic applies to all cards, regardless of its usage type.\n* **commercial**: The split logic applies to commercial cards only.\n* **consumer**: The split logic applies to consumer cards only.',
          })
          .exactOptional(),
        currency: z
          .string()
          .meta({
            description:
              'The currency condition that defines whether the split logic applies.\nIts value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
          }),
        fundingSource: z
          .enum(['charged', 'credit', 'debit', 'deferred_debit', 'prepaid', 'ANY'])
          .meta({
            description:
              'The funding source of the payment method.\n\nPossible values:\n* **credit**\n* **debit**\n* **prepaid**\n* **deferred_debit**\n* **charged**\n* **ANY**',
          }),
        paymentMethod: z
          .string()
          .meta({
            description:
              'The payment method condition that defines whether the split logic applies.\n\nPossible values:\n* [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method.\n* **ANY**: Apply the split logic for all available payment methods.',
          }),
        ruleId: z
          .string()
          .meta({
            description: 'The unique identifier of the split configuration rule.',
            readOnly: true,
          })
          .exactOptional(),
        shopperInteraction: z
          .enum(['Ecommerce', 'ContAuth', 'Moto', 'POS', 'ANY'])
          .meta({
            description:
              'The sales channel condition that defines whether the split logic applies.\n\nPossible values:\n* **Ecommerce**: Online transactions where the cardholder is present.\n* **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer).\n* **Moto**: Mail-order and telephone-order transactions where the customer is in contact with the merchant via email or telephone.\n* **POS**: Point-of-sale transactions where the customer is physically present to make a payment using a secure payment terminal.\n* **ANY**: All sales channels.',
          }),
        splitLogic: SplitConfigurationLogicSchema.meta({
          description: 'Contains the split logic that is applied if the rule conditions are met.',
        }),
      }),
    )
    .output(SplitConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationId: t.procedure
    .input(z.object({ merchantId: z.string(), splitConfigurationId: z.string() }))
    .output(SplitConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationId: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        splitConfigurationId: z.string(),
        description: z
          .string()
          .max(300)
          .meta({ description: 'Your description for the split configuration.' }),
      }),
    )
    .output(SplitConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleId: t.procedure
    .input(
      z.object({ merchantId: z.string(), splitConfigurationId: z.string(), ruleId: z.string() }),
    )
    .output(SplitConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleId: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        splitConfigurationId: z.string(),
        ruleId: z.string(),
        cardUsageType: z
          .enum(['commercial', 'consumer', 'ANY'])
          .meta({
            description:
              'The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards.\n\n* **ANY** (default): The split logic applies to all cards, regardless of its usage type.\n* **commercial**: The split logic applies to commercial cards only.\n* **consumer**: The split logic applies to consumer cards only.',
          })
          .exactOptional(),
        currency: z
          .string()
          .meta({
            description:
              'The currency condition that defines whether the split logic applies.\nIts value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
          }),
        fundingSource: z
          .string()
          .meta({
            description:
              'The funding source of the payment method.\n\nPossible values:\n* **credit**\n* **debit**\n* **prepaid**\n* **deferred_debit**\n* **charged**\n* **ANY**',
          }),
        paymentMethod: z
          .string()
          .meta({
            description:
              'The payment method condition that defines whether the split logic applies.\n\nPossible values:\n* [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method.\n* **ANY**: Apply the split logic for all available payment methods.',
          }),
        shopperInteraction: z
          .string()
          .meta({
            description:
              'The sales channel condition that defines whether the split logic applies.\n\nPossible values:\n* **Ecommerce**: Online transactions where the cardholder is present.\n* **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer).\n* **Moto**: Mail-order and telephone-order transactions where the customer is in contact with the merchant via email or telephone.\n* **POS**: Point-of-sale transactions where the customer is physically present to make a payment using a secure payment terminal.\n* **ANY**: All sales channels.',
          }),
      }),
    )
    .output(SplitConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdSplitLogicSplitLogicId:
    t.procedure
      .input(
        z.object({
          merchantId: z.string(),
          splitConfigurationId: z.string(),
          ruleId: z.string(),
          splitLogicId: z.string(),
          acquiringFees: z
            .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
            .meta({
              description:
                'Deducts the acquiring fees (the aggregated amount of interchange and scheme fee) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
            })
            .exactOptional(),
          additionalCommission: AdditionalCommissionSchema.meta({
            description:
              "Defines whether to book an additional commission for payments to your user's balance account. The commission amount can be defined as a fixed amount (specified in minor units), a percentage (specified in basis points), or both.",
          }).exactOptional(),
          adyenCommission: z
            .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
            .meta({
              description:
                'Deducts the transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
            })
            .exactOptional(),
          adyenFees: z
            .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
            .meta({
              description:
                'Deducts the fees due to Adyen (markup or commission) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
            })
            .exactOptional(),
          adyenMarkup: z
            .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
            .meta({
              description:
                'Deducts the transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/what-is-interchange) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
            })
            .exactOptional(),
          chargeback: z
            .enum([
              'deductFromLiableAccount',
              'deductFromOneBalanceAccount',
              'deductAccordingToSplitRatio',
            ])
            .meta({
              description:
                'Specifies how and from which balance account(s) to deduct the chargeback amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
            })
            .exactOptional(),
          chargebackCostAllocation: z
            .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
            .meta({
              description:
                'Deducts the chargeback costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
            })
            .exactOptional(),
          commission: CommissionSchema.meta({
            description:
              "Defines your platform's commission for the processed payments as a fixed amount (specified in minor units), a percentage (specified in basis points), or both. The commission is booked to your platform's liable balance account.",
          }),
          dcc: SplitDccSchema.meta({
            description:
              'Defines the logic for booking the markup paid by the customer for Dynamic Currency Conversion (DCC).\n\n> This field is in pilot phase, and not yet available for all platforms.',
          }).exactOptional(),
          interchange: z
            .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
            .meta({
              description:
                'Deducts the interchange fee from specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
            })
            .exactOptional(),
          paymentFee: z
            .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
            .meta({
              description:
                "Deducts all transaction fees incurred by the payment from the specified balance account. The transaction fees include the acquiring fees (interchange and scheme fee), and the fees due to Adyen (markup or commission). You can book any and all these fees to different balance account by specifying other transaction fee parameters in your split configuration profile:\n\n- [`adyenCommission`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenCommission): The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`adyenMarkup`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenMarkup): The transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`schemeFee`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-schemeFee): The fee paid to the card scheme for using their network.\n- [`interchange`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-interchange): The fee paid to the issuer for each payment transaction made with the card network.\n- [`adyenFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenFees): The aggregated amount of Adyen's commission and markup.\n- [`acquiringFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-acquiringFees): The aggregated amount of the interchange and scheme fees.\n\nIf you don't include at least one transaction fee type in the `splitLogic` object, Adyen updates the payment request with the `paymentFee` parameter, booking all transaction fees to your platform's liable balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.",
            })
            .exactOptional(),
          refund: z
            .enum([
              'deductFromLiableAccount',
              'deductFromOneBalanceAccount',
              'deductAccordingToSplitRatio',
            ])
            .meta({
              description:
                'Specifies how and from which balance account(s) to deduct the refund amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**',
            })
            .exactOptional(),
          refundCostAllocation: z
            .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
            .meta({
              description:
                'Deducts the refund costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
            })
            .exactOptional(),
          remainder: z
            .enum(['addToLiableAccount', 'addToOneBalanceAccount'])
            .meta({
              description:
                'Books the amount left over after currency conversion to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
            })
            .exactOptional(),
          schemeFee: z
            .enum(['deductFromLiableAccount', 'deductFromOneBalanceAccount'])
            .meta({
              description:
                'Deducts the scheme fee from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
            })
            .exactOptional(),
          surcharge: z
            .enum(['addToLiableAccount', 'addToOneBalanceAccount'])
            .meta({
              description:
                'Books the surcharge amount to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**',
            })
            .exactOptional(),
          tip: z
            .enum(['addToLiableAccount', 'addToOneBalanceAccount'])
            .meta({
              description:
                'Books the tips (gratuity) to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
            })
            .exactOptional(),
        }),
      )
      .output(SplitConfigurationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getMerchantsMerchantIdStores: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        pageNumber: z.int32().exactOptional(),
        pageSize: z.int32().exactOptional(),
        reference: z.string().exactOptional(),
      }),
    )
    .output(ListStoresResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdStores: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        address: StoreLocationSchema.meta({ description: 'The address of the store.' }),
        businessLineIds: z
          .array(z.string())
          .meta({
            description:
              'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/legalentity/latest/post/businessLines#responses-200-id) that the store is associated with.\nIf not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
          })
          .exactOptional(),
        description: z.string().meta({ description: 'Your description of the store.' }),
        externalReferenceId: z
          .string()
          .meta({
            description:
              'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
          })
          .exactOptional(),
        localizedInformation: LocalizedInformationSchema.meta({
          description: 'Localized information about the store.',
        }).exactOptional(),
        phoneNumber: z
          .string()
          .meta({
            description:
              'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
          }),
        reference: z
          .string()
          .meta({
            description:
              'Your reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_).\n\nIf you do not provide a reference in your POST request, it is populated with the Adyen-generated [id](https://docs.adyen.com/api-explorer/Management/latest/post/stores#responses-200-id).',
          })
          .exactOptional(),
        shopperStatement: z
          .string()
          .meta({
            description:
              "The store name to be shown on the shopper's bank or credit card statement and on the shopper receipt.\nMaximum length: 22 characters; can't be all numbers.",
          }),
        splitConfiguration: StoreSplitConfigurationSchema.meta({
          description:
            'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
        }).exactOptional(),
        subMerchantData: SubMerchantDataSchema.meta({
          description:
            'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
        }).exactOptional(),
      }),
    )
    .output(StoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdStoresReferenceTerminalLogos: t.procedure
    .input(z.object({ merchantId: z.string(), reference: z.string(), model: z.string() }))
    .output(LogoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdStoresReferenceTerminalLogos: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        reference: z.string(),
        model: z.string(),
        data: z
          .string()
          .max(350000)
          .meta({
            description:
              'The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal.',
          })
          .exactOptional(),
      }),
    )
    .output(LogoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdStoresReferenceTerminalSettings: t.procedure
    .input(z.object({ merchantId: z.string(), reference: z.string() }))
    .output(TerminalSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdStoresReferenceTerminalSettings: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        reference: z.string(),
        cardholderReceipt: CardholderReceiptSchema.nullable()
          .meta({ description: 'Settings to define the header of the shopper receipt.' })
          .exactOptional(),
        connectivity: ConnectivitySchema.nullable()
          .meta({ description: 'Settings for terminal connectivity features.' })
          .exactOptional(),
        dcc: DccSchema.nullable()
          .meta({ description: 'Settings for Dynamic Currency Conversion (DCC).' })
          .exactOptional(),
        gratuities: z
          .array(GratuitySchema)
          .nullable()
          .meta({
            description:
              'Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip.',
          })
          .exactOptional(),
        hardware: HardwareSchema.nullable()
          .meta({ description: 'Settings for terminal hardware features.' })
          .exactOptional(),
        homeScreen: HomeScreenSettingsSchema.nullable()
          .meta({ description: 'Settings for the home screen.' })
          .exactOptional(),
        kioskMode: KioskModeSettingsSchema.nullable()
          .meta({ description: 'Settings for kiosk mode.' })
          .exactOptional(),
        localization: LocalizationSchema.nullable()
          .meta({ description: 'Settings for localization.' })
          .exactOptional(),
        moto: MotoSchema.nullable()
          .meta({ description: 'Settings for Mail Order/Telephone Order transactions.' })
          .exactOptional(),
        nexo: NexoSchema.nullable()
          .meta({ description: 'Settings for a Terminal API integration.' })
          .exactOptional(),
        offlineProcessing: OfflineProcessingSchema.nullable()
          .meta({
            description:
              'Settings for EMV [offline payment](https://docs.adyen.com/point-of-sale/offline-payments) features.',
          })
          .exactOptional(),
        opi: OpiSchema.nullable()
          .meta({ description: 'Settings for an Oracle Payment Interface (OPI) integration.' })
          .exactOptional(),
        passcodes: PasscodesSchema.nullable()
          .meta({
            description:
              'Settings for [passcodes](https://docs.adyen.com/point-of-sale/managing-terminals/menu-access?tab=manage_passcodes_with_an_api_call_2#manage-passcodes) features.',
          })
          .exactOptional(),
        payAtTable: PayAtTableSchema.nullable()
          .meta({
            description:
              'Settings for [Pay-at-table](https://docs.adyen.com/point-of-sale/pay-at-x) features.',
          })
          .exactOptional(),
        payment: PaymentSchema.nullable()
          .meta({ description: 'Settings for payment features.' })
          .exactOptional(),
        receiptOptions: ReceiptOptionsSchema.nullable()
          .meta({ description: 'Generic receipt settings.' })
          .exactOptional(),
        receiptPrinting: ReceiptPrintingSchema.nullable()
          .meta({
            description:
              'Transaction outcomes that you want the terminal to print a merchant receipt or a shopper receipt for.',
          })
          .exactOptional(),
        refunds: RefundsSchema.nullable()
          .meta({ description: 'Settings for refunds.' })
          .exactOptional(),
        showCalculatedPercentageTippingAmount: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment.',
          })
          .exactOptional(),
        signature: SignatureSchema.nullable()
          .meta({ description: 'Settings to skip signature, sign on display, or sign on receipt.' })
          .exactOptional(),
        skipTipConfirmationOnTerminal: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**.',
          })
          .exactOptional(),
        standalone: StandaloneSchema.nullable()
          .meta({
            description:
              'Settings for [standalone](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#set-up-standalone-using-an-api-call) features.',
          })
          .exactOptional(),
        storeAndForward: StoreAndForwardSchema.nullable()
          .meta({
            description:
              'Settings for store-and-forward offline payments. The `maxAmount`, `maxPayments`, and `supportedCardTypes` parameters must be configured, either in the request or inherited from a higher level in your account structure.',
          })
          .exactOptional(),
        surcharge: SurchargeSchema.nullable()
          .meta({
            description:
              'Settings for payment [surcharge](https://docs.adyen.com/point-of-sale/surcharge) features.',
          })
          .exactOptional(),
        tapToPay: TapToPaySchema.nullable()
          .meta({ description: 'Settings for Tap to Pay.' })
          .exactOptional(),
        terminalInstructions: TerminalInstructionsSchema.nullable()
          .meta({ description: 'Settings to define the behaviour of the payment terminal.' })
          .exactOptional(),
        timeouts: TimeoutsSchema.nullable()
          .meta({
            description:
              'Settings for device [time-outs](https://docs.adyen.com/point-of-sale/pos-timeouts#device-time-out).',
          })
          .exactOptional(),
        wifiProfiles: WifiProfilesSchema.nullable()
          .meta({
            description: 'Remote Wi-Fi profiles for WPA and WPA2 PSK and EAP Wi-Fi networks.',
          })
          .exactOptional(),
      }),
    )
    .output(TerminalSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdStoresStoreId: t.procedure
    .input(z.object({ merchantId: z.string(), storeId: z.string() }))
    .output(StoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdStoresStoreId: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        storeId: z.string(),
        address: UpdatableAddressSchema.meta({
          description:
            'The address of the store. It is not possible to update the country of the store.',
        }).exactOptional(),
        businessLineIds: z
          .array(z.string())
          .meta({
            description:
              'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines__resParam_id) that the store is associated with.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of the store.' })
          .exactOptional(),
        externalReferenceId: z
          .string()
          .meta({
            description:
              'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
          })
          .exactOptional(),
        phoneNumber: z
          .string()
          .meta({
            description:
              'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
          })
          .exactOptional(),
        splitConfiguration: StoreSplitConfigurationSchema.meta({
          description:
            'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
        }).exactOptional(),
        status: z
          .enum(['active', 'closed', 'inactive'])
          .meta({
            description:
              "The status of the store. Possible values are:\n\n- **active**: This value is assigned automatically when a store is created. \n- **inactive**: The maximum [transaction limits and number of Store-and-Forward transactions](https://docs.adyen.com/point-of-sale/determine-account-structure/configure-features#payment-features) for the store are set to 0. This blocks new transactions, but captures are still possible.\n- **closed**: The terminals of the store are reassigned to the merchant inventory, so they can't process payments.\n\nYou can change the status from **active** to **inactive**, and from **inactive** to **active** or **closed**. \nOnce **closed**, a store can't be reopened.",
          })
          .exactOptional(),
        subMerchantData: SubMerchantDataSchema.meta({
          description:
            'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
        }).exactOptional(),
      }),
    )
    .output(StoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdTerminalLogos: t.procedure
    .input(z.object({ merchantId: z.string(), model: z.string() }))
    .output(LogoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdTerminalLogos: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        model: z.string(),
        data: z
          .string()
          .max(350000)
          .meta({
            description:
              'The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal.',
          })
          .exactOptional(),
      }),
    )
    .output(LogoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdTerminalModels: t.procedure
    .input(z.object({ merchantId: z.string() }))
    .output(TerminalModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdTerminalOrders: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        customerOrderReference: z.string().exactOptional(),
        status: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(TerminalOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdTerminalOrders: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        billingEntityId: z
          .string()
          .meta({
            description:
              'The identification of the billing entity to use for the order. \n\n > When ordering products in Brazil, you do not need to include the `billingEntityId` in the request.',
          })
          .exactOptional(),
        customerOrderReference: z
          .string()
          .meta({ description: 'The merchant-defined purchase order reference.' })
          .exactOptional(),
        items: z
          .array(OrderItemSchema)
          .meta({ description: 'The products included in the order.' })
          .exactOptional(),
        orderType: z.string().meta({ description: 'Type of order' }).exactOptional(),
        shippingLocationId: z
          .string()
          .meta({
            description: 'The identification of the shipping location to use for the order.',
          })
          .exactOptional(),
        taxId: z
          .string()
          .meta({ description: 'The tax number of the billing entity.' })
          .exactOptional(),
      }),
    )
    .output(TerminalOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdTerminalOrdersOrderId: t.procedure
    .input(z.object({ merchantId: z.string(), orderId: z.string() }))
    .output(TerminalOrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdTerminalOrdersOrderId: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        orderId: z.string(),
        billingEntityId: z
          .string()
          .meta({
            description:
              'The identification of the billing entity to use for the order. \n\n > When ordering products in Brazil, you do not need to include the `billingEntityId` in the request.',
          })
          .exactOptional(),
        customerOrderReference: z
          .string()
          .meta({ description: 'The merchant-defined purchase order reference.' })
          .exactOptional(),
        items: z
          .array(OrderItemSchema)
          .meta({ description: 'The products included in the order.' })
          .exactOptional(),
        orderType: z.string().meta({ description: 'Type of order' }).exactOptional(),
        shippingLocationId: z
          .string()
          .meta({
            description: 'The identification of the shipping location to use for the order.',
          })
          .exactOptional(),
        taxId: z
          .string()
          .meta({ description: 'The tax number of the billing entity.' })
          .exactOptional(),
      }),
    )
    .output(TerminalOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdTerminalOrdersOrderIdCancel: t.procedure
    .input(z.object({ merchantId: z.string(), orderId: z.string() }))
    .output(TerminalOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdTerminalProducts: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        country: z.string(),
        terminalModelId: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(TerminalProductsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdTerminalSettings: t.procedure
    .input(z.object({ merchantId: z.string() }))
    .output(TerminalSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdTerminalSettings: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        cardholderReceipt: CardholderReceiptSchema.nullable()
          .meta({ description: 'Settings to define the header of the shopper receipt.' })
          .exactOptional(),
        connectivity: ConnectivitySchema.nullable()
          .meta({ description: 'Settings for terminal connectivity features.' })
          .exactOptional(),
        dcc: DccSchema.nullable()
          .meta({ description: 'Settings for Dynamic Currency Conversion (DCC).' })
          .exactOptional(),
        gratuities: z
          .array(GratuitySchema)
          .nullable()
          .meta({
            description:
              'Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip.',
          })
          .exactOptional(),
        hardware: HardwareSchema.nullable()
          .meta({ description: 'Settings for terminal hardware features.' })
          .exactOptional(),
        homeScreen: HomeScreenSettingsSchema.nullable()
          .meta({ description: 'Settings for the home screen.' })
          .exactOptional(),
        kioskMode: KioskModeSettingsSchema.nullable()
          .meta({ description: 'Settings for kiosk mode.' })
          .exactOptional(),
        localization: LocalizationSchema.nullable()
          .meta({ description: 'Settings for localization.' })
          .exactOptional(),
        moto: MotoSchema.nullable()
          .meta({ description: 'Settings for Mail Order/Telephone Order transactions.' })
          .exactOptional(),
        nexo: NexoSchema.nullable()
          .meta({ description: 'Settings for a Terminal API integration.' })
          .exactOptional(),
        offlineProcessing: OfflineProcessingSchema.nullable()
          .meta({
            description:
              'Settings for EMV [offline payment](https://docs.adyen.com/point-of-sale/offline-payments) features.',
          })
          .exactOptional(),
        opi: OpiSchema.nullable()
          .meta({ description: 'Settings for an Oracle Payment Interface (OPI) integration.' })
          .exactOptional(),
        passcodes: PasscodesSchema.nullable()
          .meta({
            description:
              'Settings for [passcodes](https://docs.adyen.com/point-of-sale/managing-terminals/menu-access?tab=manage_passcodes_with_an_api_call_2#manage-passcodes) features.',
          })
          .exactOptional(),
        payAtTable: PayAtTableSchema.nullable()
          .meta({
            description:
              'Settings for [Pay-at-table](https://docs.adyen.com/point-of-sale/pay-at-x) features.',
          })
          .exactOptional(),
        payment: PaymentSchema.nullable()
          .meta({ description: 'Settings for payment features.' })
          .exactOptional(),
        receiptOptions: ReceiptOptionsSchema.nullable()
          .meta({ description: 'Generic receipt settings.' })
          .exactOptional(),
        receiptPrinting: ReceiptPrintingSchema.nullable()
          .meta({
            description:
              'Transaction outcomes that you want the terminal to print a merchant receipt or a shopper receipt for.',
          })
          .exactOptional(),
        refunds: RefundsSchema.nullable()
          .meta({ description: 'Settings for refunds.' })
          .exactOptional(),
        showCalculatedPercentageTippingAmount: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment.',
          })
          .exactOptional(),
        signature: SignatureSchema.nullable()
          .meta({ description: 'Settings to skip signature, sign on display, or sign on receipt.' })
          .exactOptional(),
        skipTipConfirmationOnTerminal: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**.',
          })
          .exactOptional(),
        standalone: StandaloneSchema.nullable()
          .meta({
            description:
              'Settings for [standalone](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#set-up-standalone-using-an-api-call) features.',
          })
          .exactOptional(),
        storeAndForward: StoreAndForwardSchema.nullable()
          .meta({
            description:
              'Settings for store-and-forward offline payments. The `maxAmount`, `maxPayments`, and `supportedCardTypes` parameters must be configured, either in the request or inherited from a higher level in your account structure.',
          })
          .exactOptional(),
        surcharge: SurchargeSchema.nullable()
          .meta({
            description:
              'Settings for payment [surcharge](https://docs.adyen.com/point-of-sale/surcharge) features.',
          })
          .exactOptional(),
        tapToPay: TapToPaySchema.nullable()
          .meta({ description: 'Settings for Tap to Pay.' })
          .exactOptional(),
        terminalInstructions: TerminalInstructionsSchema.nullable()
          .meta({ description: 'Settings to define the behaviour of the payment terminal.' })
          .exactOptional(),
        timeouts: TimeoutsSchema.nullable()
          .meta({
            description:
              'Settings for device [time-outs](https://docs.adyen.com/point-of-sale/pos-timeouts#device-time-out).',
          })
          .exactOptional(),
        wifiProfiles: WifiProfilesSchema.nullable()
          .meta({
            description: 'Remote Wi-Fi profiles for WPA and WPA2 PSK and EAP Wi-Fi networks.',
          })
          .exactOptional(),
      }),
    )
    .output(TerminalSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdUsers: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        pageNumber: z.int32().exactOptional(),
        pageSize: z.int32().exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .output(ListMerchantUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdUsers: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        accountGroups: z
          .array(z.string())
          .meta({
            description:
              'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
          })
          .exactOptional(),
        email: z.string().meta({ description: 'The email address of the user.' }),
        loginMethod: z
          .string()
          .meta({
            description:
              'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
          })
          .exactOptional(),
        name: NameSchema.meta({
          description: "The user's full name.\n\nAllowed length: 1—80 characters.",
        }),
        roles: z
          .array(z.string())
          .meta({
            description:
              'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
          })
          .exactOptional(),
        timeZoneCode: z
          .string()
          .meta({
            description:
              'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
          })
          .exactOptional(),
        username: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              "The user's email address that will be their username. Must be the same as the one in the `email` field.",
          }),
      }),
    )
    .output(CreateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdUsersUserId: t.procedure
    .input(z.object({ merchantId: z.string(), userId: z.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdUsersUserId: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        userId: z.string(),
        accountGroups: z
          .array(z.string())
          .meta({
            description:
              'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({
            description:
              'Sets the status of the user to active (**true**) or inactive (**false**).',
          })
          .exactOptional(),
        email: z.string().meta({ description: 'The email address of the user.' }).exactOptional(),
        loginMethod: z
          .string()
          .meta({
            description:
              'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
          })
          .exactOptional(),
        name: Name2Schema.meta({ description: "The user's full name." }).exactOptional(),
        roles: z
          .array(z.string())
          .meta({
            description:
              'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
          })
          .exactOptional(),
        timeZoneCode: z
          .string()
          .meta({
            description:
              'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
          })
          .exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdWebhooks: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        pageNumber: z.int32().exactOptional(),
        pageSize: z.int32().exactOptional(),
      }),
    )
    .output(ListWebhooksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdWebhooks: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        acceptsExpiredCertificate: z
          .boolean()
          .meta({
            description:
              'Indicates if expired SSL certificates are accepted. Default value: **false**.',
          })
          .exactOptional(),
        acceptsSelfSignedCertificate: z
          .boolean()
          .meta({
            description:
              'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
          })
          .exactOptional(),
        acceptsUntrustedRootCertificate: z
          .boolean()
          .meta({
            description:
              'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({
            description:
              'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
          }),
        additionalSettings: AdditionalSettingsSchema.meta({
          description:
            'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
        }).exactOptional(),
        communicationFormat: z
          .enum(['http', 'json', 'soap'])
          .meta({
            description:
              'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
            examples: ['soap'],
          }),
        description: z
          .string()
          .meta({ description: 'Your description for this webhook configuration.' })
          .exactOptional(),
        encryptionProtocol: z
          .enum(['HTTP', 'TLSv1.2', 'TLSv1.3'])
          .meta({
            description:
              'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
            examples: ['TLSv1.2'],
          })
          .exactOptional(),
        networkType: z
          .enum(['local', 'public'])
          .meta({
            description:
              'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
          })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'Password to access the webhook URL.' })
          .exactOptional(),
        populateSoapActionHeader: z
          .boolean()
          .meta({
            description:
              'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'The type of webhook that is being created. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **rreq-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
          }),
        url: z
          .string()
          .meta({
            description:
              'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
            examples: ['http://www.adyen.com'],
          }),
        username: z
          .string()
          .max(255)
          .meta({ description: 'Username to access the webhook URL.' })
          .exactOptional(),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdWebhooksWebhookId: t.procedure
    .input(z.object({ merchantId: z.string(), webhookId: z.string() }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdWebhooksWebhookId: t.procedure
    .input(z.object({ merchantId: z.string(), webhookId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdWebhooksWebhookId: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        webhookId: z.string(),
        acceptsExpiredCertificate: z
          .boolean()
          .meta({
            description:
              'Indicates if expired SSL certificates are accepted. Default value: **false**.',
          })
          .exactOptional(),
        acceptsSelfSignedCertificate: z
          .boolean()
          .meta({
            description:
              'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
          })
          .exactOptional(),
        acceptsUntrustedRootCertificate: z
          .boolean()
          .meta({
            description:
              'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({
            description:
              'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
          })
          .exactOptional(),
        additionalSettings: AdditionalSettingsSchema.meta({
          description:
            'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
        }).exactOptional(),
        communicationFormat: z
          .enum(['http', 'json', 'soap'])
          .meta({
            description:
              'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
            examples: ['soap'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Your description for this webhook configuration.' })
          .exactOptional(),
        encryptionProtocol: z
          .enum(['HTTP', 'TLSv1.2', 'TLSv1.3'])
          .meta({
            description:
              'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
            examples: ['TLSv1.2'],
          })
          .exactOptional(),
        networkType: z
          .enum(['local', 'public'])
          .meta({
            description:
              'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
          })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'Password to access the webhook URL.' })
          .exactOptional(),
        populateSoapActionHeader: z
          .boolean()
          .meta({
            description:
              'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
            examples: ['http://www.adyen.com'],
          })
          .exactOptional(),
        username: z
          .string()
          .max(255)
          .meta({ description: 'Username to access the webhook URL.' })
          .exactOptional(),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdWebhooksWebhookIdGenerateHmac: t.procedure
    .input(z.object({ merchantId: z.string(), webhookId: z.string() }))
    .output(GenerateHmacKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdWebhooksWebhookIdTest: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        webhookId: z.string(),
        notification: CustomNotificationSchema.meta({
          description:
            'Custom test notification object. Required when the [`types`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_types) list contains **CUSTOM**.',
        }).exactOptional(),
        types: z
          .array(z.string())
          .meta({
            description:
              'List of event codes for which to send test notifications. Only the webhook types below are supported. \n\nPossible values if webhook `type`: **standard**:\n\n* **AUTHORISATION**\n* **CHARGEBACK_REVERSED**\n* **ORDER_CLOSED**\n* **ORDER_OPENED**\n* **PAIDOUT_REVERSED**\n* **PAYOUT_THIRDPARTY**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**\n* **REPORT_AVAILABLE**\n* **CUSTOM** - set your custom notification fields in the [`notification`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_notification) object.\n\nPossible values if webhook `type`: **banktransfer-notification**:\n\n* **PENDING**\n\nPossible values if webhook `type`: **report-notification**:\n\n* **REPORT_AVAILABLE**\n\nPossible values if webhook `type`: **ideal-notification**:\n\n* **AUTHORISATION**\n\nPossible values if webhook `type`: **pending-notification**:\n\n* **PENDING**\n',
          })
          .exactOptional(),
      }),
    )
    .output(TestWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdTerminalThemes: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        pageSize: z.int32().min(1).max(100).default(10).exactOptional(),
        page: z.int32().min(1).max(10000).default(1).exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(ListThemesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdTerminalThemes: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        mode: ThemeModeSchema.meta({
          description:
            'The terminal display mode. Possible values: **dark** for a dark screen background, or **light** for a light screen background.',
        }),
        name: z
          .string()
          .min(0)
          .max(255)
          .meta({
            description:
              'The name of the theme. Must be unique within the account specified in the path. Maximum 255 characters.',
          }),
      }),
    )
    .output(CreateThemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdTerminalThemesUnapply: t.procedure
    .input(z.object({ merchantId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdTerminalThemesId: t.procedure
    .input(z.object({ merchantId: z.string(), id: z.string() }))
    .output(ThemeWithAssetDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdTerminalThemesId: t.procedure
    .input(z.object({ merchantId: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdTerminalThemesId: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        id: z.string(),
        mode: z
          .enum(['dark', 'light'])
          .meta({ description: 'The terminal display mode. Possible values: **dark**, **light**.' })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({
            description:
              'The name of the theme. Must be unique per account within the same company context.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateThemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdTerminalThemesIdApply: t.procedure
    .input(z.object({ merchantId: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdTerminalThemesIdAssets: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        id: z.string(),
        type: z.enum([
          'logo',
          'homeScreen',
          'idleScreen',
          'afterPaymentScreen',
          'shopperEngagementScreen',
        ]),
        model: z.enum([
          'All',
          'SFO1',
          'M450',
          'S1F2',
          'S1E2L',
          'S1F2L',
          'S1F4Pro',
          'S1E4Pro',
          'S1U2',
          'S1U2M4',
          'LDN1',
          'AMS1',
          'P630',
        ]),
      }),
    )
    .output(ThemeAssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdTerminalThemesIdAssets: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        id: z.string(),
        type: z.enum([
          'logo',
          'homeScreen',
          'idleScreen',
          'afterPaymentScreen',
          'shopperEngagementScreen',
        ]),
        model: z.enum([
          'All',
          'SFO1',
          'M450',
          'S1F2',
          'S1E2L',
          'S1F2L',
          'S1F4Pro',
          'S1E4Pro',
          'S1U2',
          'S1U2M4',
          'LDN1',
          'AMS1',
          'P630',
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdTerminalThemesIdAssetsReplace: t.procedure
    .input(
      z.object({
        merchantId: z.string(),
        id: z.string(),
        type: z.enum([
          'logo',
          'homeScreen',
          'idleScreen',
          'afterPaymentScreen',
          'shopperEngagementScreen',
        ]),
        model: z.enum([
          'All',
          'SFO1',
          'M450',
          'S1F2',
          'S1E2L',
          'S1F2L',
          'S1F4Pro',
          'S1E4Pro',
          'S1U2',
          'S1U2M4',
          'LDN1',
          'AMS1',
          'P630',
        ]),
      }),
    )
    .output(ThemeAssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
