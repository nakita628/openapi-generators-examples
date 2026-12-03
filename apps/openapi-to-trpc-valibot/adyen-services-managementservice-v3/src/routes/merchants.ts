import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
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
    .input(v.object({ merchantId: v.string() }))
    .output(MerchantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdActivate: t.procedure
    .input(v.object({ merchantId: v.string() }))
    .output(RequestActivationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdApiCredentials: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(ListMerchantApiCredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdApiCredentials: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        allowedOrigins: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the new API credential.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the API credential.')),
        ),
        roles: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
            ),
          ),
        ),
      }),
    )
    .output(CreateApiCredentialResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdApiCredentialsApiCredentialId: t.procedure
    .input(v.object({ merchantId: v.string(), apiCredentialId: v.string() }))
    .output(ApiCredentialSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdApiCredentialsApiCredentialId: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        apiCredentialId: v.string(),
        active: v.optional(
          v.pipe(v.boolean(), v.description('Indicates if the API credential is enabled.')),
        ),
        allowedOrigins: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The new list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the API credential.')),
        ),
        roles: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
            ),
          ),
        ),
        subjectDN: v.optional(
          v.pipe(v.string(), v.description('The subject DN of the certificate issued by Adyen.')),
        ),
      }),
    )
    .output(ApiCredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOrigins: t.procedure
    .input(v.object({ merchantId: v.string(), apiCredentialId: v.string() }))
    .output(AllowedOriginsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOrigins: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        apiCredentialId: v.string(),
        _links: v.optional(
          v.pipe(
            LinksSchema,
            v.description('References to resources linked to the allowed origin.'),
          ),
        ),
        domain: v.pipe(
          v.string(),
          v.description('Domain of the allowed origin.'),
          v.metadata({ examples: ['https://adyen.com'] }),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description('Unique identifier of the allowed origin.')),
        ),
      }),
    )
    .output(AllowedOriginSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginId: t.procedure
    .input(v.object({ merchantId: v.string(), apiCredentialId: v.string(), originId: v.string() }))
    .output(AllowedOriginSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginId: t.procedure
    .input(v.object({ merchantId: v.string(), apiCredentialId: v.string(), originId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateApiKey: t.procedure
    .input(v.object({ merchantId: v.string(), apiCredentialId: v.string() }))
    .output(GenerateApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateClientKey: t.procedure
    .input(v.object({ merchantId: v.string(), apiCredentialId: v.string() }))
    .output(GenerateClientKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdBillingEntities: t.procedure
    .input(v.object({ merchantId: v.string(), name: v.optional(v.string()) }))
    .output(BillingEntitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdPaymentMethodSettings: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        storeId: v.optional(v.string()),
        businessLineId: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PaymentMethodResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdPaymentMethodSettings: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        accel: v.optional(
          v.pipe(AccelInfoSchema, v.description('Details to provide if `type` is **accel**.')),
        ),
        affirm: v.optional(
          v.pipe(AffirmInfoSchema, v.description('Details to provide if `type` is **affirm**.')),
        ),
        afterpayTouch: v.optional(
          v.pipe(
            AfterpayTouchInfoSchema,
            v.description('Details to provide if `type` is **afterpaytouch**.'),
          ),
        ),
        alipayPlus: v.optional(
          v.pipe(
            AlipayPlusInfoSchema,
            v.description('Details to provide if `type` is **alipay_plus**.'),
          ),
        ),
        amex: v.optional(
          v.pipe(
            AmexInfoSchema,
            v.description(
              'Details to provide if `type` is **amex**.\nFor merchants operating in Australia, New Zealand & Canada, JCB and American Express are automatically requested together.',
            ),
          ),
        ),
        ancv: v.optional(
          v.pipe(AncvInfoSchema, v.description('Details to provide if `type` is **ancv**.')),
        ),
        applePay: v.optional(
          v.pipe(
            ApplePayInfoSchema,
            v.description('Details to provide if `type` is **applepay**.'),
          ),
        ),
        bcmc: v.optional(
          v.pipe(
            BcmcInfoSchema,
            v.description('Details to provide if `type` is **bcmc** (Bancontact).'),
          ),
        ),
        boncard: v.optional(
          v.pipe(BoncardInfoSchema, v.description('Details to provide if `type` is **boncard**.')),
        ),
        businessLineId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the business line. Required if you are a [platform model](https://docs.adyen.com/platforms).',
            ),
          ),
        ),
        carnet: v.optional(
          v.pipe(CarnetInfoSchema, v.description('Details to provide if `type` is **carnet**.')),
        ),
        cartesBancaires: v.optional(
          v.pipe(
            CartesBancairesInfoSchema,
            v.description('Details to provide if `type` is **cartebancaire**.'),
          ),
        ),
        clearpay: v.optional(
          v.pipe(
            ClearpayInfoSchema,
            v.description('Details to provide if `type` is **clearpay**.'),
          ),
        ),
        countries: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
            ),
          ),
        ),
        cup: v.optional(
          v.pipe(
            GenericPmWithTdiInfoSchema,
            v.description('Details to provide if `type` is **cup** (China Union Pay).'),
          ),
        ),
        currencies: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
            ),
          ),
        ),
        customRoutingFlags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The list of custom routing flags to route payment to the intended acquirer.',
            ),
          ),
        ),
        diners: v.optional(
          v.pipe(
            DinersInfoSchema,
            v.description(
              'Details to provide if `type` is **diners**.\nFor merchants operating in Japan, Diners payments are processed through the JCB network. This means that you must include [JCB-specific fields](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-jcb) in this object.',
            ),
          ),
        ),
        discover: v.optional(
          v.pipe(
            GenericPmWithTdiInfoSchema,
            v.description(
              'Details to provide if `type` is **discover**.\nFor merchants operating in Japan, request [Diners](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-diners) payment method instead. Discover is automatically requested, together with Diners.',
            ),
          ),
        ),
        ebt: v.optional(
          v.pipe(EbtInfoSchema, v.description('Details to provide if `type` is **ebt**.')),
        ),
        eft_directdebit_CA: v.optional(
          v.pipe(
            GenericPmWithTdiInfoSchema,
            v.description('Details to provide if `type` is **eft_directdebit_CA** (EFT PAD).'),
          ),
        ),
        eftpos_australia: v.optional(
          v.pipe(
            GenericPmWithTdiInfoSchema,
            v.description('Details to provide if `type` is **eftpos_australia**.'),
          ),
        ),
        girocard: v.optional(
          v.pipe(
            GenericPmWithTdiInfoSchema,
            v.description('Details to provide if `type` is **girocard**.'),
          ),
        ),
        givex: v.optional(
          v.pipe(GivexInfoSchema, v.description('Details to provide if `type` is **givex**.')),
        ),
        googlePay: v.optional(
          v.pipe(
            GooglePayInfoSchema,
            v.description('Details to provide if `type` is **googlepay**.'),
          ),
        ),
        ideal: v.optional(
          v.pipe(
            GenericPmWithTdiInfoSchema,
            v.description('Details to provide if `type` is **ideal**.'),
          ),
        ),
        interac_card: v.optional(
          v.pipe(
            GenericPmWithTdiInfoSchema,
            v.description('Details to provide if `type` is **interac_card**.'),
          ),
        ),
        jcb: v.optional(
          v.pipe(
            JCBInfoSchema,
            v.description(
              'Details to provide if `type` is **jcb**.\nFor merchants operating in Japan, `midNumber`, `reuseMidNumber`, and `serviceLevel` fields are required.\nFor merchants operating outside of Japan, these fields are not required.\nFor merchants operating in Australia, New Zealand & Canada, JCB and American Express are automatically requested together.',
            ),
          ),
        ),
        klarna: v.optional(
          v.pipe(
            KlarnaInfoSchema,
            v.description(
              'Details to provide if `type` is **klarna** or its variant.\n\nYou can use the following payment method `type` values for Klarna:\n* **klarna**: Klarna Pay Later\n* **klarna_account**: Klarna Pay over time\n* **klarna_paynow**: Klarna Pay now\n* **klarna_b2b**: [Billie via Klarna](https://docs.adyen.com/payment-methods/klarna/billie)\n',
            ),
          ),
        ),
        maestro: v.optional(
          v.pipe(
            GenericPmWithTdiInfoSchema,
            v.description(
              'Details to provide if `type` is **maestro**.\nIn the US, `maestro` is not supported; use `maestro_usa` instead. ',
            ),
          ),
        ),
        maestro_usa: v.optional(
          v.pipe(
            GenericPmWithTdiInfoSchema,
            v.description(
              'Details to provide if `type` is **maestro_usa**.\nOnly for Maestro USA, otherwise use `maestro`.',
            ),
          ),
        ),
        mc: v.optional(
          v.pipe(
            GenericPmWithTdiInfoSchema,
            v.description('Details to provide if `type` is **mc**.'),
          ),
        ),
        mealVoucher_FR: v.optional(
          v.pipe(
            MealVoucherFRInfoSchema,
            v.description('Details to provide if `type` is **mealVoucher_FR**.'),
          ),
        ),
        nyce: v.optional(
          v.pipe(NyceInfoSchema, v.description('Details to provide if `type` is **nyce**.')),
        ),
        paybybank_plaid: v.optional(
          v.pipe(
            PayByBankPlaidInfoSchema,
            v.description('Details to provide if `type` is **paybybank_plaid**.'),
          ),
        ),
        paybybank_plaid_ca: v.optional(
          v.pipe(
            PayByBankPlaidInfoSchema,
            v.description('Details to provide if `type` is **paybybank_plaid_ca**.'),
          ),
        ),
        payme: v.optional(
          v.pipe(PayMeInfoSchema, v.description('Details to provide if `type` is **payme**.')),
        ),
        paypal: v.optional(
          v.pipe(PayPalInfoSchema, v.description('Details to provide if `type` is **paypal**.')),
        ),
        payto: v.optional(
          v.pipe(PayToInfoSchema, v.description('Details to provide if `type` is **payto**.')),
        ),
        pix: v.optional(
          v.pipe(PixInfoSchema, v.description('Details to provide if `type` is **pix**.')),
        ),
        pulse: v.optional(
          v.pipe(PulseInfoSchema, v.description('Details to provide if `type` is **pulse**.')),
        ),
        reference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(150)),
            v.description(
              'Your reference for the payment method. Supported characters a-z, A-Z, 0-9.',
            ),
          ),
        ),
        sepadirectdebit: v.optional(
          v.pipe(
            SepaDirectDebitInfoSchema,
            v.description('Details to provide if `type` is **sepadirectdebit**.'),
          ),
        ),
        shopperInteraction: v.optional(
          v.pipe(
            v.picklist(['eCommerce', 'pos', 'moto', 'contAuth']),
            v.description(
              'The sales channel. Required if:\n- The merchant account does not have a sales channel.\n- `type` is **alipay**.\n\nWhen you provide this field, it overrides the default sales channel set on the merchant account.\n\nPossible values: **eCommerce**, **pos**, **contAuth**, and **moto**. ',
            ),
          ),
        ),
        sodexo: v.optional(
          v.pipe(SodexoInfoSchema, v.description('Details to provide if `type` is **sodexo**.')),
        ),
        sofort: v.optional(
          v.pipe(
            SofortInfoSchema,
            v.description('Sofort details.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        star: v.optional(
          v.pipe(StarInfoSchema, v.description('Details to provide if `type` is **star**.')),
        ),
        storeIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The unique identifier of the store for which to configure the payment method, if any.',
            ),
          ),
        ),
        svs: v.optional(
          v.pipe(SvsInfoSchema, v.description('Details to provide if `type` is **svs**.')),
        ),
        swish: v.optional(
          v.pipe(
            SwishInfoSchema,
            v.description(
              "Details to provide if `type` is **swish**.\n - This field is required only if you have a contract with Swish. Swish handles settlement directly with you (not through Adyen).\n - If not specified then it's assumed that you are using Adyen's contract with Swish.You don't have a direct relationship with Swish.\n",
            ),
          ),
        ),
        ticket: v.optional(
          v.pipe(
            TicketInfoSchema,
            v.description('Details to provide if `type` is **ticket** (Edenred Brazil).'),
          ),
        ),
        twint: v.optional(
          v.pipe(TwintInfoSchema, v.description('Details to provide if `type` is **twint**.')),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object of the response.',
          ),
        ),
        valuelink: v.optional(
          v.pipe(
            ValuelinkInfoSchema,
            v.description('Details to provide if `type` is **valuelink**.'),
          ),
        ),
        vipps: v.optional(
          v.pipe(VippsInfoSchema, v.description('Details to provide if `type` is **vipps**.')),
        ),
        visa: v.optional(
          v.pipe(
            GenericPmWithTdiInfoSchema,
            v.description('Details to provide if `type` is **visa**.'),
          ),
        ),
        wechatpay: v.optional(
          v.pipe(
            WeChatPayInfoSchema,
            v.description('Details to provide if `type` is **wechatpay**.'),
          ),
        ),
        wechatpay_pos: v.optional(
          v.pipe(
            WeChatPayPosInfoSchema,
            v.description('Details to provide if `type` is **wechatpay_pos**.'),
          ),
        ),
      }),
    )
    .output(PaymentMethodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodId: t.procedure
    .input(v.object({ merchantId: v.string(), paymentMethodId: v.string() }))
    .output(PaymentMethodSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdPaymentMethodSettingsPaymentMethodId: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        paymentMethodId: v.string(),
        accel: v.optional(
          v.pipe(
            AccelUpdateInfoSchema,
            v.description('Details to provide if `type` is **accel**.'),
          ),
        ),
        affirm: v.optional(
          v.pipe(
            AffirmUpdateInfoSchema,
            v.description('Details to provide if `type` is **affirm**.'),
          ),
        ),
        bcmc: v.optional(
          v.pipe(
            BcmcUpdateInfoSchema,
            v.description('Details to provide if `type` is **bcmc** (Bancontact).'),
          ),
        ),
        boncard: v.optional(
          v.pipe(
            BoncardUpdateInfoSchema,
            v.description('Details to provide if `type` is **boncard**.'),
          ),
        ),
        carnet: v.optional(
          v.pipe(
            GenericPmWithTdiUpdateInfoSchema,
            v.description('Details to provide if `type` is **carnet**.'),
          ),
        ),
        cartesBancaires: v.optional(
          v.pipe(
            CartesBancairesUpdateInfoSchema,
            v.description('Details to provide if `type` is **cartebancaire**.'),
          ),
        ),
        cashapp: v.optional(
          v.pipe(
            CashAppUpdateInfoSchema,
            v.description('Details to provide if `type` is **cashapp**.'),
          ),
        ),
        countries: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
            ),
          ),
        ),
        cup: v.optional(
          v.pipe(
            GenericPmWithTdiUpdateInfoSchema,
            v.description('Details to provide if `type` is **cup** (China Union Pay).'),
          ),
        ),
        currencies: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
            ),
          ),
        ),
        customRoutingFlags: v.optional(
          v.pipe(v.array(v.string()), v.description('Custom routing flags for acquirer routing.')),
        ),
        diners: v.optional(
          v.pipe(
            GenericPmWithTdiUpdateInfoSchema,
            v.description(
              'Details to provide if `type` is **diners**.\nFor merchants operating in Japan, Diners payments are processed through the JCB network. This means that you must include [JCB-specific fields](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-jcb) in this object.',
            ),
          ),
        ),
        discover: v.optional(
          v.pipe(
            GenericPmWithTdiUpdateInfoSchema,
            v.description(
              'Details to provide if `type` is **discover**.\nFor merchants operating in Japan, request [Diners](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-diners) payment method instead. Discover is automatically requested, together with Diners.',
            ),
          ),
        ),
        ebt: v.optional(
          v.pipe(EbtUpdateInfoSchema, v.description('Details to provide if `type` is **ebt**.')),
        ),
        eft_directdebit_CA: v.optional(
          v.pipe(
            GenericPmWithTdiUpdateInfoSchema,
            v.description('Details to provide if `type` is **eft_directdebit_CA** (EFT PAD).'),
          ),
        ),
        eftpos_australia: v.optional(
          v.pipe(
            GenericPmWithTdiUpdateInfoSchema,
            v.description('Details to provide if `type` is **eftpos_australia**.'),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
            ),
          ),
        ),
        girocard: v.optional(
          v.pipe(
            GenericPmWithTdiUpdateInfoSchema,
            v.description('Details to provide if `type` is **girocard**.'),
          ),
        ),
        ideal: v.optional(
          v.pipe(
            GenericPmWithTdiUpdateInfoSchema,
            v.description('Details to provide if `type` is **ideal**.'),
          ),
        ),
        interac_card: v.optional(
          v.pipe(
            GenericPmWithTdiUpdateInfoSchema,
            v.description('Details to provide if `type` is **interac_card**.'),
          ),
        ),
        jcb: v.optional(
          v.pipe(
            GenericPmWithTdiUpdateInfoSchema,
            v.description(
              'Details to provide if `type` is **jcb**.\nFor merchants operating in Japan, `midNumber`, `reuseMidNumber`, and `serviceLevel` fields are required.\nFor merchants operating outside of Japan, these fields are not required.',
            ),
          ),
        ),
        maestro: v.optional(
          v.pipe(
            GenericPmWithTdiUpdateInfoSchema,
            v.description(
              'Details to provide if `type` is **maestro**.\nIn the US, `maestro` is not supported; use `maestro_usa` instead. ',
            ),
          ),
        ),
        maestro_usa: v.optional(
          v.pipe(
            GenericPmWithTdiUpdateInfoSchema,
            v.description(
              'Details to provide if `type` is **maestro_usa**.\nOnly for Maestro USA, otherwise use `maestro`.',
            ),
          ),
        ),
        mc: v.optional(
          v.pipe(
            GenericPmWithTdiUpdateInfoSchema,
            v.description('Details to provide if `type` is **mc**.'),
          ),
        ),
        nyce: v.optional(
          v.pipe(NyceUpdateInfoSchema, v.description('Details to provide if `type` is **nyce**.')),
        ),
        paybybank_plaid: v.optional(
          v.pipe(
            PayByBankPlaidUpdateInfoSchema,
            v.description('Details to provide if `type` is **paybybank_plaid**.'),
          ),
        ),
        paybybank_plaid_ca: v.optional(
          v.pipe(
            PayByBankPlaidUpdateInfoSchema,
            v.description('Details to provide if `type` is **paybybank_plaid_ca**.'),
          ),
        ),
        pulse: v.optional(
          v.pipe(
            PulseUpdateInfoSchema,
            v.description('Details to provide if `type` is **pulse**.'),
          ),
        ),
        sepadirectdebit: v.optional(
          v.pipe(
            SepaDirectDebitUpdateInfoSchema,
            v.description('Details to provide if `type` is **sepadirectdebit**.'),
          ),
        ),
        star: v.optional(
          v.pipe(StarUpdateInfoSchema, v.description('Details to provide if `type` is **star**.')),
        ),
        storeId: v.optional(v.pipe(v.string(), v.description('The store for this payment method'))),
        storeIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The list of stores for this payment method'),
            v.metadata({ deprecated: true }),
          ),
        ),
        visa: v.optional(
          v.pipe(
            GenericPmWithTdiUpdateInfoSchema,
            v.description('Details to provide if `type` is **visa**.'),
          ),
        ),
      }),
    )
    .output(PaymentMethodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdAddApplePayDomains: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        paymentMethodId: v.string(),
        domains: v.pipe(
          v.array(v.string()),
          v.description(
            'The list of merchant domains. Maximum: 99 domains per request.\n\nFor more information, see [Apple Pay documentation](https://docs.adyen.com/payment-methods/apple-pay/web-drop-in?tab=adyen-certificate-live_1#going-live).',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomains: t.procedure
    .input(v.object({ merchantId: v.string(), paymentMethodId: v.string() }))
    .output(ApplePayResponseInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdPayoutSettings: t.procedure
    .input(v.object({ merchantId: v.string() }))
    .output(PayoutSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdPayoutSettings: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
            ),
          ),
        ),
        enabledFromDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date when Adyen starts paying out to this bank account.\n\nFormat: [ISO 8601](https://www.w3.org/TR/NOTE-datetime), for example, **2019-11-23T12:25:28Z** or **2020-05-27T20:25:28+08:00**.\n\nIf not specified, the `enabled` field indicates if payouts are enabled for this bank account.\n\nIf a date is specified and:\n\n* `enabled`: **true**, payouts are enabled starting the specified date.\n* `enabled`: **false**, payouts are disabled until the specified date. On the specified date, `enabled` changes to **true** and this field is reset to **null**.',
            ),
          ),
        ),
        transferInstrumentId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments) that contains the details of the bank account.',
          ),
        ),
      }),
    )
    .output(PayoutSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdPayoutSettingsPayoutSettingsId: t.procedure
    .input(v.object({ merchantId: v.string(), payoutSettingsId: v.string() }))
    .output(PayoutSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdPayoutSettingsPayoutSettingsId: t.procedure
    .input(v.object({ merchantId: v.string(), payoutSettingsId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdPayoutSettingsPayoutSettingsId: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        payoutSettingsId: v.string(),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
            ),
          ),
        ),
      }),
    )
    .output(PayoutSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdShippingLocations: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        name: v.optional(v.string()),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(ShippingLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdShippingLocations: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        address: v.optional(
          v.pipe(AddressSchema, v.description('The address details of the shipping location.')),
        ),
        contact: v.optional(
          v.pipe(ContactSchema, v.description('The contact details for the shipping location.')),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the shipping location, for use as `shippingLocationId` when creating an order.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The unique name of the shipping location.')),
        ),
      }),
    )
    .output(ShippingLocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdSplitConfigurations: t.procedure
    .input(v.object({ merchantId: v.string() }))
    .output(SplitConfigurationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdSplitConfigurations: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(300)),
          v.description('Your description for the split configuration.'),
        ),
        rules: v.pipe(
          v.array(SplitConfigurationRuleSchema),
          v.description('Array of rules that define the split configuration behavior.'),
        ),
        splitConfigurationId: v.optional(
          v.pipe(
            v.string(),
            v.description('Unique identifier of the split configuration.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(SplitConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdSplitConfigurationsSplitConfigurationId: t.procedure
    .input(v.object({ merchantId: v.string(), splitConfigurationId: v.string() }))
    .output(SplitConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdSplitConfigurationsSplitConfigurationId: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        splitConfigurationId: v.string(),
        cardRegion: v.optional(
          v.pipe(
            v.picklist([
              'international',
              'intraEEA',
              'intraRegional',
              'interRegional',
              'domestic',
              'ANY',
            ]),
            v.description(
              'The card region condition that determines whether the [split logic](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic) applies to the transaction.\n\nPossible values:\n* **domestic**: The card issuer and the store where the transaction is processed are registered in the same country.\n* **international**: The card issuer and the store where the transaction is processed are registered in different countries or regions. Includes all **interRegional** and **intraRegional** transactions.\n* **interRegional**: The card issuer and the store where the transaction is processed are registered in different regions.\n* **intraRegional**: The card issuer and the store where the transaction is processed are registered in different countries, but in the same region.\n* **intraEEA**: The card issuer and the store where the transaction is processed are registered in different countries, but in the European Economic Area (EEA).\n* **ANY**: Applies to all transactions, regardless of the processing and issuing country/region.',
            ),
          ),
        ),
        cardUsageType: v.optional(
          v.pipe(
            v.picklist(['commercial', 'consumer', 'ANY']),
            v.description(
              'The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards.\n\n* **ANY** (default): The split logic applies to all cards, regardless of its usage type.\n* **commercial**: The split logic applies to commercial cards only.\n* **consumer**: The split logic applies to consumer cards only.',
            ),
          ),
        ),
        currency: v.pipe(
          v.string(),
          v.description(
            'The currency condition that defines whether the split logic applies.\nIts value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
          ),
        ),
        fundingSource: v.pipe(
          v.picklist(['charged', 'credit', 'debit', 'deferred_debit', 'prepaid', 'ANY']),
          v.description(
            'The funding source of the payment method.\n\nPossible values:\n* **credit**\n* **debit**\n* **prepaid**\n* **deferred_debit**\n* **charged**\n* **ANY**',
          ),
        ),
        paymentMethod: v.pipe(
          v.string(),
          v.description(
            'The payment method condition that defines whether the split logic applies.\n\nPossible values:\n* [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method.\n* **ANY**: Apply the split logic for all available payment methods.',
          ),
        ),
        ruleId: v.optional(
          v.pipe(
            v.string(),
            v.description('The unique identifier of the split configuration rule.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        shopperInteraction: v.pipe(
          v.picklist(['Ecommerce', 'ContAuth', 'Moto', 'POS', 'ANY']),
          v.description(
            'The sales channel condition that defines whether the split logic applies.\n\nPossible values:\n* **Ecommerce**: Online transactions where the cardholder is present.\n* **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer).\n* **Moto**: Mail-order and telephone-order transactions where the customer is in contact with the merchant via email or telephone.\n* **POS**: Point-of-sale transactions where the customer is physically present to make a payment using a secure payment terminal.\n* **ANY**: All sales channels.',
          ),
        ),
        splitLogic: v.pipe(
          SplitConfigurationLogicSchema,
          v.description('Contains the split logic that is applied if the rule conditions are met.'),
        ),
      }),
    )
    .output(SplitConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationId: t.procedure
    .input(v.object({ merchantId: v.string(), splitConfigurationId: v.string() }))
    .output(SplitConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationId: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        splitConfigurationId: v.string(),
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(300)),
          v.description('Your description for the split configuration.'),
        ),
      }),
    )
    .output(SplitConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleId: t.procedure
    .input(
      v.object({ merchantId: v.string(), splitConfigurationId: v.string(), ruleId: v.string() }),
    )
    .output(SplitConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleId: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        splitConfigurationId: v.string(),
        ruleId: v.string(),
        cardUsageType: v.optional(
          v.pipe(
            v.picklist(['commercial', 'consumer', 'ANY']),
            v.description(
              'The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards.\n\n* **ANY** (default): The split logic applies to all cards, regardless of its usage type.\n* **commercial**: The split logic applies to commercial cards only.\n* **consumer**: The split logic applies to consumer cards only.',
            ),
          ),
        ),
        currency: v.pipe(
          v.string(),
          v.description(
            'The currency condition that defines whether the split logic applies.\nIts value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
          ),
        ),
        fundingSource: v.pipe(
          v.string(),
          v.description(
            'The funding source of the payment method.\n\nPossible values:\n* **credit**\n* **debit**\n* **prepaid**\n* **deferred_debit**\n* **charged**\n* **ANY**',
          ),
        ),
        paymentMethod: v.pipe(
          v.string(),
          v.description(
            'The payment method condition that defines whether the split logic applies.\n\nPossible values:\n* [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method.\n* **ANY**: Apply the split logic for all available payment methods.',
          ),
        ),
        shopperInteraction: v.pipe(
          v.string(),
          v.description(
            'The sales channel condition that defines whether the split logic applies.\n\nPossible values:\n* **Ecommerce**: Online transactions where the cardholder is present.\n* **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer).\n* **Moto**: Mail-order and telephone-order transactions where the customer is in contact with the merchant via email or telephone.\n* **POS**: Point-of-sale transactions where the customer is physically present to make a payment using a secure payment terminal.\n* **ANY**: All sales channels.',
          ),
        ),
      }),
    )
    .output(SplitConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdSplitLogicSplitLogicId:
    t.procedure
      .input(
        v.object({
          merchantId: v.string(),
          splitConfigurationId: v.string(),
          ruleId: v.string(),
          splitLogicId: v.string(),
          acquiringFees: v.optional(
            v.pipe(
              v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
              v.description(
                'Deducts the acquiring fees (the aggregated amount of interchange and scheme fee) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
              ),
            ),
          ),
          additionalCommission: v.optional(
            v.pipe(
              AdditionalCommissionSchema,
              v.description(
                "Defines whether to book an additional commission for payments to your user's balance account. The commission amount can be defined as a fixed amount (specified in minor units), a percentage (specified in basis points), or both.",
              ),
            ),
          ),
          adyenCommission: v.optional(
            v.pipe(
              v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
              v.description(
                'Deducts the transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
              ),
            ),
          ),
          adyenFees: v.optional(
            v.pipe(
              v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
              v.description(
                'Deducts the fees due to Adyen (markup or commission) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
              ),
            ),
          ),
          adyenMarkup: v.optional(
            v.pipe(
              v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
              v.description(
                'Deducts the transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/what-is-interchange) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
              ),
            ),
          ),
          chargeback: v.optional(
            v.pipe(
              v.picklist([
                'deductFromLiableAccount',
                'deductFromOneBalanceAccount',
                'deductAccordingToSplitRatio',
              ]),
              v.description(
                'Specifies how and from which balance account(s) to deduct the chargeback amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
              ),
            ),
          ),
          chargebackCostAllocation: v.optional(
            v.pipe(
              v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
              v.description(
                'Deducts the chargeback costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
              ),
            ),
          ),
          commission: v.pipe(
            CommissionSchema,
            v.description(
              "Defines your platform's commission for the processed payments as a fixed amount (specified in minor units), a percentage (specified in basis points), or both. The commission is booked to your platform's liable balance account.",
            ),
          ),
          dcc: v.optional(
            v.pipe(
              SplitDccSchema,
              v.description(
                'Defines the logic for booking the markup paid by the customer for Dynamic Currency Conversion (DCC).\n\n> This field is in pilot phase, and not yet available for all platforms.',
              ),
            ),
          ),
          interchange: v.optional(
            v.pipe(
              v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
              v.description(
                'Deducts the interchange fee from specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
              ),
            ),
          ),
          paymentFee: v.optional(
            v.pipe(
              v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
              v.description(
                "Deducts all transaction fees incurred by the payment from the specified balance account. The transaction fees include the acquiring fees (interchange and scheme fee), and the fees due to Adyen (markup or commission). You can book any and all these fees to different balance account by specifying other transaction fee parameters in your split configuration profile:\n\n- [`adyenCommission`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenCommission): The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`adyenMarkup`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenMarkup): The transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`schemeFee`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-schemeFee): The fee paid to the card scheme for using their network.\n- [`interchange`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-interchange): The fee paid to the issuer for each payment transaction made with the card network.\n- [`adyenFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenFees): The aggregated amount of Adyen's commission and markup.\n- [`acquiringFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-acquiringFees): The aggregated amount of the interchange and scheme fees.\n\nIf you don't include at least one transaction fee type in the `splitLogic` object, Adyen updates the payment request with the `paymentFee` parameter, booking all transaction fees to your platform's liable balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.",
              ),
            ),
          ),
          refund: v.optional(
            v.pipe(
              v.picklist([
                'deductFromLiableAccount',
                'deductFromOneBalanceAccount',
                'deductAccordingToSplitRatio',
              ]),
              v.description(
                'Specifies how and from which balance account(s) to deduct the refund amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**',
              ),
            ),
          ),
          refundCostAllocation: v.optional(
            v.pipe(
              v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
              v.description(
                'Deducts the refund costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
              ),
            ),
          ),
          remainder: v.optional(
            v.pipe(
              v.picklist(['addToLiableAccount', 'addToOneBalanceAccount']),
              v.description(
                'Books the amount left over after currency conversion to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
              ),
            ),
          ),
          schemeFee: v.optional(
            v.pipe(
              v.picklist(['deductFromLiableAccount', 'deductFromOneBalanceAccount']),
              v.description(
                'Deducts the scheme fee from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
              ),
            ),
          ),
          surcharge: v.optional(
            v.pipe(
              v.picklist(['addToLiableAccount', 'addToOneBalanceAccount']),
              v.description(
                'Books the surcharge amount to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**',
              ),
            ),
          ),
          tip: v.optional(
            v.pipe(
              v.picklist(['addToLiableAccount', 'addToOneBalanceAccount']),
              v.description(
                'Books the tips (gratuity) to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
              ),
            ),
          ),
        }),
      )
      .output(SplitConfigurationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getMerchantsMerchantIdStores: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        reference: v.optional(v.string()),
      }),
    )
    .output(ListStoresResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdStores: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        address: v.pipe(StoreLocationSchema, v.description('The address of the store.')),
        businessLineIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/legalentity/latest/post/businessLines#responses-200-id) that the store is associated with.\nIf not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
            ),
          ),
        ),
        description: v.pipe(v.string(), v.description('Your description of the store.')),
        externalReferenceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
            ),
          ),
        ),
        localizedInformation: v.optional(
          v.pipe(
            LocalizedInformationSchema,
            v.description('Localized information about the store.'),
          ),
        ),
        phoneNumber: v.pipe(
          v.string(),
          v.description(
            'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Your reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_).\n\nIf you do not provide a reference in your POST request, it is populated with the Adyen-generated [id](https://docs.adyen.com/api-explorer/Management/latest/post/stores#responses-200-id).',
            ),
          ),
        ),
        shopperStatement: v.pipe(
          v.string(),
          v.description(
            "The store name to be shown on the shopper's bank or credit card statement and on the shopper receipt.\nMaximum length: 22 characters; can't be all numbers.",
          ),
        ),
        splitConfiguration: v.optional(
          v.pipe(
            StoreSplitConfigurationSchema,
            v.description(
              'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
            ),
          ),
        ),
        subMerchantData: v.optional(
          v.pipe(
            SubMerchantDataSchema,
            v.description(
              'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
            ),
          ),
        ),
      }),
    )
    .output(StoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdStoresReferenceTerminalLogos: t.procedure
    .input(v.object({ merchantId: v.string(), reference: v.string(), model: v.string() }))
    .output(LogoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdStoresReferenceTerminalLogos: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        reference: v.string(),
        model: v.string(),
        data: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(350000)),
            v.description(
              'The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal.',
            ),
          ),
        ),
      }),
    )
    .output(LogoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdStoresReferenceTerminalSettings: t.procedure
    .input(v.object({ merchantId: v.string(), reference: v.string() }))
    .output(TerminalSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdStoresReferenceTerminalSettings: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        reference: v.string(),
        cardholderReceipt: v.optional(
          v.pipe(
            v.nullable(CardholderReceiptSchema),
            v.description('Settings to define the header of the shopper receipt.'),
          ),
        ),
        connectivity: v.optional(
          v.pipe(
            v.nullable(ConnectivitySchema),
            v.description('Settings for terminal connectivity features.'),
          ),
        ),
        dcc: v.optional(
          v.pipe(
            v.nullable(DccSchema),
            v.description('Settings for Dynamic Currency Conversion (DCC).'),
          ),
        ),
        gratuities: v.optional(
          v.pipe(
            v.nullable(v.array(GratuitySchema)),
            v.description(
              'Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip.',
            ),
          ),
        ),
        hardware: v.optional(
          v.pipe(
            v.nullable(HardwareSchema),
            v.description('Settings for terminal hardware features.'),
          ),
        ),
        homeScreen: v.optional(
          v.pipe(
            v.nullable(HomeScreenSettingsSchema),
            v.description('Settings for the home screen.'),
          ),
        ),
        kioskMode: v.optional(
          v.pipe(v.nullable(KioskModeSettingsSchema), v.description('Settings for kiosk mode.')),
        ),
        localization: v.optional(
          v.pipe(v.nullable(LocalizationSchema), v.description('Settings for localization.')),
        ),
        moto: v.optional(
          v.pipe(
            v.nullable(MotoSchema),
            v.description('Settings for Mail Order/Telephone Order transactions.'),
          ),
        ),
        nexo: v.optional(
          v.pipe(v.nullable(NexoSchema), v.description('Settings for a Terminal API integration.')),
        ),
        offlineProcessing: v.optional(
          v.pipe(
            v.nullable(OfflineProcessingSchema),
            v.description(
              'Settings for EMV [offline payment](https://docs.adyen.com/point-of-sale/offline-payments) features.',
            ),
          ),
        ),
        opi: v.optional(
          v.pipe(
            v.nullable(OpiSchema),
            v.description('Settings for an Oracle Payment Interface (OPI) integration.'),
          ),
        ),
        passcodes: v.optional(
          v.pipe(
            v.nullable(PasscodesSchema),
            v.description(
              'Settings for [passcodes](https://docs.adyen.com/point-of-sale/managing-terminals/menu-access?tab=manage_passcodes_with_an_api_call_2#manage-passcodes) features.',
            ),
          ),
        ),
        payAtTable: v.optional(
          v.pipe(
            v.nullable(PayAtTableSchema),
            v.description(
              'Settings for [Pay-at-table](https://docs.adyen.com/point-of-sale/pay-at-x) features.',
            ),
          ),
        ),
        payment: v.optional(
          v.pipe(v.nullable(PaymentSchema), v.description('Settings for payment features.')),
        ),
        receiptOptions: v.optional(
          v.pipe(v.nullable(ReceiptOptionsSchema), v.description('Generic receipt settings.')),
        ),
        receiptPrinting: v.optional(
          v.pipe(
            v.nullable(ReceiptPrintingSchema),
            v.description(
              'Transaction outcomes that you want the terminal to print a merchant receipt or a shopper receipt for.',
            ),
          ),
        ),
        refunds: v.optional(
          v.pipe(v.nullable(RefundsSchema), v.description('Settings for refunds.')),
        ),
        showCalculatedPercentageTippingAmount: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment.',
            ),
          ),
        ),
        signature: v.optional(
          v.pipe(
            v.nullable(SignatureSchema),
            v.description('Settings to skip signature, sign on display, or sign on receipt.'),
          ),
        ),
        skipTipConfirmationOnTerminal: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**.',
            ),
          ),
        ),
        standalone: v.optional(
          v.pipe(
            v.nullable(StandaloneSchema),
            v.description(
              'Settings for [standalone](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#set-up-standalone-using-an-api-call) features.',
            ),
          ),
        ),
        storeAndForward: v.optional(
          v.pipe(
            v.nullable(StoreAndForwardSchema),
            v.description(
              'Settings for store-and-forward offline payments. The `maxAmount`, `maxPayments`, and `supportedCardTypes` parameters must be configured, either in the request or inherited from a higher level in your account structure.',
            ),
          ),
        ),
        surcharge: v.optional(
          v.pipe(
            v.nullable(SurchargeSchema),
            v.description(
              'Settings for payment [surcharge](https://docs.adyen.com/point-of-sale/surcharge) features.',
            ),
          ),
        ),
        tapToPay: v.optional(
          v.pipe(v.nullable(TapToPaySchema), v.description('Settings for Tap to Pay.')),
        ),
        terminalInstructions: v.optional(
          v.pipe(
            v.nullable(TerminalInstructionsSchema),
            v.description('Settings to define the behaviour of the payment terminal.'),
          ),
        ),
        timeouts: v.optional(
          v.pipe(
            v.nullable(TimeoutsSchema),
            v.description(
              'Settings for device [time-outs](https://docs.adyen.com/point-of-sale/pos-timeouts#device-time-out).',
            ),
          ),
        ),
        wifiProfiles: v.optional(
          v.pipe(
            v.nullable(WifiProfilesSchema),
            v.description('Remote Wi-Fi profiles for WPA and WPA2 PSK and EAP Wi-Fi networks.'),
          ),
        ),
      }),
    )
    .output(TerminalSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdStoresStoreId: t.procedure
    .input(v.object({ merchantId: v.string(), storeId: v.string() }))
    .output(StoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdStoresStoreId: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        storeId: v.string(),
        address: v.optional(
          v.pipe(
            UpdatableAddressSchema,
            v.description(
              'The address of the store. It is not possible to update the country of the store.',
            ),
          ),
        ),
        businessLineIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines__resParam_id) that the store is associated with.',
            ),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('The description of the store.'))),
        externalReferenceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
            ),
          ),
        ),
        phoneNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
            ),
          ),
        ),
        splitConfiguration: v.optional(
          v.pipe(
            StoreSplitConfigurationSchema,
            v.description(
              'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'closed', 'inactive']),
            v.description(
              "The status of the store. Possible values are:\n\n- **active**: This value is assigned automatically when a store is created. \n- **inactive**: The maximum [transaction limits and number of Store-and-Forward transactions](https://docs.adyen.com/point-of-sale/determine-account-structure/configure-features#payment-features) for the store are set to 0. This blocks new transactions, but captures are still possible.\n- **closed**: The terminals of the store are reassigned to the merchant inventory, so they can't process payments.\n\nYou can change the status from **active** to **inactive**, and from **inactive** to **active** or **closed**. \nOnce **closed**, a store can't be reopened.",
            ),
          ),
        ),
        subMerchantData: v.optional(
          v.pipe(
            SubMerchantDataSchema,
            v.description(
              'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
            ),
          ),
        ),
      }),
    )
    .output(StoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdTerminalLogos: t.procedure
    .input(v.object({ merchantId: v.string(), model: v.string() }))
    .output(LogoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdTerminalLogos: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        model: v.string(),
        data: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(350000)),
            v.description(
              'The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal.',
            ),
          ),
        ),
      }),
    )
    .output(LogoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdTerminalModels: t.procedure
    .input(v.object({ merchantId: v.string() }))
    .output(TerminalModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdTerminalOrders: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        customerOrderReference: v.optional(v.string()),
        status: v.optional(v.string()),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(TerminalOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdTerminalOrders: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        billingEntityId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identification of the billing entity to use for the order. \n\n > When ordering products in Brazil, you do not need to include the `billingEntityId` in the request.',
            ),
          ),
        ),
        customerOrderReference: v.optional(
          v.pipe(v.string(), v.description('The merchant-defined purchase order reference.')),
        ),
        items: v.optional(
          v.pipe(v.array(OrderItemSchema), v.description('The products included in the order.')),
        ),
        orderType: v.optional(v.pipe(v.string(), v.description('Type of order'))),
        shippingLocationId: v.optional(
          v.pipe(
            v.string(),
            v.description('The identification of the shipping location to use for the order.'),
          ),
        ),
        taxId: v.optional(
          v.pipe(v.string(), v.description('The tax number of the billing entity.')),
        ),
      }),
    )
    .output(TerminalOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdTerminalOrdersOrderId: t.procedure
    .input(v.object({ merchantId: v.string(), orderId: v.string() }))
    .output(TerminalOrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdTerminalOrdersOrderId: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        orderId: v.string(),
        billingEntityId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identification of the billing entity to use for the order. \n\n > When ordering products in Brazil, you do not need to include the `billingEntityId` in the request.',
            ),
          ),
        ),
        customerOrderReference: v.optional(
          v.pipe(v.string(), v.description('The merchant-defined purchase order reference.')),
        ),
        items: v.optional(
          v.pipe(v.array(OrderItemSchema), v.description('The products included in the order.')),
        ),
        orderType: v.optional(v.pipe(v.string(), v.description('Type of order'))),
        shippingLocationId: v.optional(
          v.pipe(
            v.string(),
            v.description('The identification of the shipping location to use for the order.'),
          ),
        ),
        taxId: v.optional(
          v.pipe(v.string(), v.description('The tax number of the billing entity.')),
        ),
      }),
    )
    .output(TerminalOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdTerminalOrdersOrderIdCancel: t.procedure
    .input(v.object({ merchantId: v.string(), orderId: v.string() }))
    .output(TerminalOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdTerminalProducts: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        country: v.string(),
        terminalModelId: v.optional(v.string()),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(TerminalProductsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdTerminalSettings: t.procedure
    .input(v.object({ merchantId: v.string() }))
    .output(TerminalSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdTerminalSettings: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        cardholderReceipt: v.optional(
          v.pipe(
            v.nullable(CardholderReceiptSchema),
            v.description('Settings to define the header of the shopper receipt.'),
          ),
        ),
        connectivity: v.optional(
          v.pipe(
            v.nullable(ConnectivitySchema),
            v.description('Settings for terminal connectivity features.'),
          ),
        ),
        dcc: v.optional(
          v.pipe(
            v.nullable(DccSchema),
            v.description('Settings for Dynamic Currency Conversion (DCC).'),
          ),
        ),
        gratuities: v.optional(
          v.pipe(
            v.nullable(v.array(GratuitySchema)),
            v.description(
              'Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip.',
            ),
          ),
        ),
        hardware: v.optional(
          v.pipe(
            v.nullable(HardwareSchema),
            v.description('Settings for terminal hardware features.'),
          ),
        ),
        homeScreen: v.optional(
          v.pipe(
            v.nullable(HomeScreenSettingsSchema),
            v.description('Settings for the home screen.'),
          ),
        ),
        kioskMode: v.optional(
          v.pipe(v.nullable(KioskModeSettingsSchema), v.description('Settings for kiosk mode.')),
        ),
        localization: v.optional(
          v.pipe(v.nullable(LocalizationSchema), v.description('Settings for localization.')),
        ),
        moto: v.optional(
          v.pipe(
            v.nullable(MotoSchema),
            v.description('Settings for Mail Order/Telephone Order transactions.'),
          ),
        ),
        nexo: v.optional(
          v.pipe(v.nullable(NexoSchema), v.description('Settings for a Terminal API integration.')),
        ),
        offlineProcessing: v.optional(
          v.pipe(
            v.nullable(OfflineProcessingSchema),
            v.description(
              'Settings for EMV [offline payment](https://docs.adyen.com/point-of-sale/offline-payments) features.',
            ),
          ),
        ),
        opi: v.optional(
          v.pipe(
            v.nullable(OpiSchema),
            v.description('Settings for an Oracle Payment Interface (OPI) integration.'),
          ),
        ),
        passcodes: v.optional(
          v.pipe(
            v.nullable(PasscodesSchema),
            v.description(
              'Settings for [passcodes](https://docs.adyen.com/point-of-sale/managing-terminals/menu-access?tab=manage_passcodes_with_an_api_call_2#manage-passcodes) features.',
            ),
          ),
        ),
        payAtTable: v.optional(
          v.pipe(
            v.nullable(PayAtTableSchema),
            v.description(
              'Settings for [Pay-at-table](https://docs.adyen.com/point-of-sale/pay-at-x) features.',
            ),
          ),
        ),
        payment: v.optional(
          v.pipe(v.nullable(PaymentSchema), v.description('Settings for payment features.')),
        ),
        receiptOptions: v.optional(
          v.pipe(v.nullable(ReceiptOptionsSchema), v.description('Generic receipt settings.')),
        ),
        receiptPrinting: v.optional(
          v.pipe(
            v.nullable(ReceiptPrintingSchema),
            v.description(
              'Transaction outcomes that you want the terminal to print a merchant receipt or a shopper receipt for.',
            ),
          ),
        ),
        refunds: v.optional(
          v.pipe(v.nullable(RefundsSchema), v.description('Settings for refunds.')),
        ),
        showCalculatedPercentageTippingAmount: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment.',
            ),
          ),
        ),
        signature: v.optional(
          v.pipe(
            v.nullable(SignatureSchema),
            v.description('Settings to skip signature, sign on display, or sign on receipt.'),
          ),
        ),
        skipTipConfirmationOnTerminal: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**.',
            ),
          ),
        ),
        standalone: v.optional(
          v.pipe(
            v.nullable(StandaloneSchema),
            v.description(
              'Settings for [standalone](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#set-up-standalone-using-an-api-call) features.',
            ),
          ),
        ),
        storeAndForward: v.optional(
          v.pipe(
            v.nullable(StoreAndForwardSchema),
            v.description(
              'Settings for store-and-forward offline payments. The `maxAmount`, `maxPayments`, and `supportedCardTypes` parameters must be configured, either in the request or inherited from a higher level in your account structure.',
            ),
          ),
        ),
        surcharge: v.optional(
          v.pipe(
            v.nullable(SurchargeSchema),
            v.description(
              'Settings for payment [surcharge](https://docs.adyen.com/point-of-sale/surcharge) features.',
            ),
          ),
        ),
        tapToPay: v.optional(
          v.pipe(v.nullable(TapToPaySchema), v.description('Settings for Tap to Pay.')),
        ),
        terminalInstructions: v.optional(
          v.pipe(
            v.nullable(TerminalInstructionsSchema),
            v.description('Settings to define the behaviour of the payment terminal.'),
          ),
        ),
        timeouts: v.optional(
          v.pipe(
            v.nullable(TimeoutsSchema),
            v.description(
              'Settings for device [time-outs](https://docs.adyen.com/point-of-sale/pos-timeouts#device-time-out).',
            ),
          ),
        ),
        wifiProfiles: v.optional(
          v.pipe(
            v.nullable(WifiProfilesSchema),
            v.description('Remote Wi-Fi profiles for WPA and WPA2 PSK and EAP Wi-Fi networks.'),
          ),
        ),
      }),
    )
    .output(TerminalSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdUsers: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        username: v.optional(v.string()),
      }),
    )
    .output(ListMerchantUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdUsers: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        accountGroups: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
            ),
          ),
        ),
        email: v.pipe(v.string(), v.description('The email address of the user.')),
        loginMethod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
            ),
          ),
        ),
        name: v.pipe(
          NameSchema,
          v.description("The user's full name.\n\nAllowed length: 1—80 characters."),
        ),
        roles: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
            ),
          ),
        ),
        timeZoneCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
            ),
          ),
        ),
        username: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            "The user's email address that will be their username. Must be the same as the one in the `email` field.",
          ),
        ),
      }),
    )
    .output(CreateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdUsersUserId: t.procedure
    .input(v.object({ merchantId: v.string(), userId: v.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdUsersUserId: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        userId: v.string(),
        accountGroups: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
            ),
          ),
        ),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Sets the status of the user to active (**true**) or inactive (**false**).',
            ),
          ),
        ),
        email: v.optional(v.pipe(v.string(), v.description('The email address of the user.'))),
        loginMethod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
            ),
          ),
        ),
        name: v.optional(v.pipe(Name2Schema, v.description("The user's full name."))),
        roles: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
            ),
          ),
        ),
        timeZoneCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
            ),
          ),
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdWebhooks: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(ListWebhooksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdWebhooks: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        acceptsExpiredCertificate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if expired SSL certificates are accepted. Default value: **false**.',
            ),
          ),
        ),
        acceptsSelfSignedCertificate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
            ),
          ),
        ),
        acceptsUntrustedRootCertificate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
            ),
          ),
        ),
        active: v.pipe(
          v.boolean(),
          v.description(
            'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
          ),
        ),
        additionalSettings: v.optional(
          v.pipe(
            AdditionalSettingsSchema,
            v.description(
              'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
            ),
          ),
        ),
        communicationFormat: v.pipe(
          v.picklist(['http', 'json', 'soap']),
          v.description(
            'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
          ),
          v.metadata({ examples: ['soap'] }),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Your description for this webhook configuration.')),
        ),
        encryptionProtocol: v.optional(
          v.pipe(
            v.picklist(['HTTP', 'TLSv1.2', 'TLSv1.3']),
            v.description(
              'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
            ),
            v.metadata({ examples: ['TLSv1.2'] }),
          ),
        ),
        networkType: v.optional(
          v.pipe(
            v.picklist(['local', 'public']),
            v.description(
              'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
            ),
          ),
        ),
        password: v.optional(
          v.pipe(v.string(), v.description('Password to access the webhook URL.')),
        ),
        populateSoapActionHeader: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
            ),
          ),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'The type of webhook that is being created. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **rreq-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
          ),
          v.metadata({ examples: ['http://www.adyen.com'] }),
        ),
        username: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Username to access the webhook URL.'),
          ),
        ),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdWebhooksWebhookId: t.procedure
    .input(v.object({ merchantId: v.string(), webhookId: v.string() }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdWebhooksWebhookId: t.procedure
    .input(v.object({ merchantId: v.string(), webhookId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdWebhooksWebhookId: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        webhookId: v.string(),
        acceptsExpiredCertificate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if expired SSL certificates are accepted. Default value: **false**.',
            ),
          ),
        ),
        acceptsSelfSignedCertificate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
            ),
          ),
        ),
        acceptsUntrustedRootCertificate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
            ),
          ),
        ),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
            ),
          ),
        ),
        additionalSettings: v.optional(
          v.pipe(
            AdditionalSettingsSchema,
            v.description(
              'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
            ),
          ),
        ),
        communicationFormat: v.optional(
          v.pipe(
            v.picklist(['http', 'json', 'soap']),
            v.description(
              'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
            ),
            v.metadata({ examples: ['soap'] }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Your description for this webhook configuration.')),
        ),
        encryptionProtocol: v.optional(
          v.pipe(
            v.picklist(['HTTP', 'TLSv1.2', 'TLSv1.3']),
            v.description(
              'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
            ),
            v.metadata({ examples: ['TLSv1.2'] }),
          ),
        ),
        networkType: v.optional(
          v.pipe(
            v.picklist(['local', 'public']),
            v.description(
              'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
            ),
          ),
        ),
        password: v.optional(
          v.pipe(v.string(), v.description('Password to access the webhook URL.')),
        ),
        populateSoapActionHeader: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
            ),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
            ),
            v.metadata({ examples: ['http://www.adyen.com'] }),
          ),
        ),
        username: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Username to access the webhook URL.'),
          ),
        ),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdWebhooksWebhookIdGenerateHmac: t.procedure
    .input(v.object({ merchantId: v.string(), webhookId: v.string() }))
    .output(GenerateHmacKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdWebhooksWebhookIdTest: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        webhookId: v.string(),
        notification: v.optional(
          v.pipe(
            CustomNotificationSchema,
            v.description(
              'Custom test notification object. Required when the [`types`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_types) list contains **CUSTOM**.',
            ),
          ),
        ),
        types: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of event codes for which to send test notifications. Only the webhook types below are supported. \n\nPossible values if webhook `type`: **standard**:\n\n* **AUTHORISATION**\n* **CHARGEBACK_REVERSED**\n* **ORDER_CLOSED**\n* **ORDER_OPENED**\n* **PAIDOUT_REVERSED**\n* **PAYOUT_THIRDPARTY**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**\n* **REPORT_AVAILABLE**\n* **CUSTOM** - set your custom notification fields in the [`notification`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_notification) object.\n\nPossible values if webhook `type`: **banktransfer-notification**:\n\n* **PENDING**\n\nPossible values if webhook `type`: **report-notification**:\n\n* **REPORT_AVAILABLE**\n\nPossible values if webhook `type`: **ideal-notification**:\n\n* **AUTHORISATION**\n\nPossible values if webhook `type`: **pending-notification**:\n\n* **PENDING**\n',
            ),
          ),
        ),
      }),
    )
    .output(TestWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdTerminalThemes: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          10,
        ),
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(10000),
          ),
          1,
        ),
        search: v.optional(v.string()),
      }),
    )
    .output(ListThemesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdTerminalThemes: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        mode: v.pipe(
          ThemeModeSchema,
          v.description(
            'The terminal display mode. Possible values: **dark** for a dark screen background, or **light** for a light screen background.',
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
          v.description(
            'The name of the theme. Must be unique within the account specified in the path. Maximum 255 characters.',
          ),
        ),
      }),
    )
    .output(CreateThemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdTerminalThemesUnapply: t.procedure
    .input(v.object({ merchantId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdTerminalThemesId: t.procedure
    .input(v.object({ merchantId: v.string(), id: v.string() }))
    .output(ThemeWithAssetDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdTerminalThemesId: t.procedure
    .input(v.object({ merchantId: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdTerminalThemesId: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        id: v.string(),
        mode: v.optional(
          v.pipe(
            v.picklist(['dark', 'light']),
            v.description('The terminal display mode. Possible values: **dark**, **light**.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The name of the theme. Must be unique per account within the same company context.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateThemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdTerminalThemesIdApply: t.procedure
    .input(v.object({ merchantId: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdTerminalThemesIdAssets: t.procedure
    .input(
      v.object({
        merchantId: v.string(),
        id: v.string(),
        type: v.picklist([
          'logo',
          'homeScreen',
          'idleScreen',
          'afterPaymentScreen',
          'shopperEngagementScreen',
        ]),
        model: v.picklist([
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
      v.object({
        merchantId: v.string(),
        id: v.string(),
        type: v.picklist([
          'logo',
          'homeScreen',
          'idleScreen',
          'afterPaymentScreen',
          'shopperEngagementScreen',
        ]),
        model: v.picklist([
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
      v.object({
        merchantId: v.string(),
        id: v.string(),
        type: v.picklist([
          'logo',
          'homeScreen',
          'idleScreen',
          'afterPaymentScreen',
          'shopperEngagementScreen',
        ]),
        model: v.picklist([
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
