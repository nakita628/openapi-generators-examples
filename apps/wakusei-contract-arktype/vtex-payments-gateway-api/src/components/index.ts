import { type } from 'arktype'

export const _1CreateanewtransactionRequestSchema = type({
  channel: 'string',
  referenceId: 'string',
  salesChannel: 'string',
  'urn?': 'string',
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type _1CreateanewtransactionRequestSchema = typeof _1CreateanewtransactionRequestSchema.infer

export const FieldsSchema = type({
  accountId: 'string',
  address: 'string | null',
  callbackUrl: 'string',
  cardNumber: 'string',
  document: 'string',
  dueDate: 'string',
  holderName: 'string',
  validationCode: 'string',
})

export type FieldsSchema = typeof FieldsSchema.infer

export const TransactionSchema = type({ id: 'string', merchantName: 'string' })

export type TransactionSchema = typeof TransactionSchema.infer

export const _2SendPaymentsPrivateRequestSchema = type({
  currencyCode: 'string',
  fields: FieldsSchema,
  installments: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  installmentsInterestRate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  installmentsValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  paymentSystem: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  referenceValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  transaction: TransactionSchema,
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type _2SendPaymentsPrivateRequestSchema = typeof _2SendPaymentsPrivateRequestSchema.infer

export const _2SendPaymentsPublicRequestSchema = type({
  currencyCode: 'string',
  fields: FieldsSchema,
  installments: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  installmentsInterestRate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  installmentsValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  paymentSystem: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  referenceValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  transaction: TransactionSchema,
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type _2SendPaymentsPublicRequestSchema = typeof _2SendPaymentsPublicRequestSchema.infer

export const Fields3Schema = type({
  accountId: 'string',
  address: 'string | null',
  callbackUrl: 'string',
  firstDigits: 'string',
  validationCode: 'string',
})

export type Fields3Schema = typeof Fields3Schema.infer

export const _2SendPaymentsWithSavedCreditCardRequestSchema = type({
  currencyCode: 'string',
  fields: Fields3Schema,
  installments: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  installmentsInterestRate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  installmentsValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  paymentSystem: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  referenceValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  transaction: TransactionSchema,
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type _2SendPaymentsWithSavedCreditCardRequestSchema =
  typeof _2SendPaymentsWithSavedCreditCardRequestSchema.infer

export const _3SendAdditionalDataRequestSchema = type({ name: 'string', value: 'string' })

export type _3SendAdditionalDataRequestSchema = typeof _3SendAdditionalDataRequestSchema.infer

export const _4DoauthorizationRequestSchema = type({
  prepareForRecurrency: 'boolean',
  softDescriptor: 'string',
  transactionId: 'string',
})

export type _4DoauthorizationRequestSchema = typeof _4DoauthorizationRequestSchema.infer

export const Payment1Schema = type({ href: 'string' })

export type Payment1Schema = typeof Payment1Schema.infer

export const ActionSchema = type({
  connectorResponse: 'string | null',
  date: 'string',
  payment: Payment1Schema,
  paymentId: 'string',
  type: 'string',
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ActionSchema = typeof ActionSchema.infer

export const AntifraudSchema = type({
  affiliationId: 'string | null',
  implementation: 'string | null',
})

export type AntifraudSchema = typeof AntifraudSchema.infer

export const Antifraud1Schema = type({ affiliationId: 'string' })

export type Antifraud1Schema = typeof Antifraud1Schema.infer

export const CancellationsSchema = type({ href: 'string' })

export type CancellationsSchema = typeof CancellationsSchema.infer

export const CancelthetransactionRequestSchema = type({
  'minicart?': type({
    'freight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'items?': 'unknown[]',
    'tax?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }).describe(
    'This field is filled with the content of the cart of the transaction, which can be obtained using [Get Orders](https://developers.vtex.com/vtex-rest-api/reference/orders#getorder) or [Transaction Details](https://developers.vtex.com/vtex-rest-api/reference/transaction-process#transactiondetails) endpoints. It should only be included for transactions with split payment.',
  ),
  value: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Value of the purchase.',
  ),
})

export type CancelthetransactionRequestSchema = typeof CancelthetransactionRequestSchema.infer

export const ConfigurationSchema = type({ name: 'string', value: 'string' })

export type ConfigurationSchema = typeof ConfigurationSchema.infer

export const ConnectorSchema = type({ affiliationId: 'string', implementation: 'string' })

export type ConnectorSchema = typeof ConnectorSchema.infer

export const ErrorSchema = type({ code: 'string', exception: 'string | null', message: 'string' })

export type ErrorSchema = typeof ErrorSchema.infer

export const FieldSchema = type({ name: 'string', value: 'string' })

export type FieldSchema = typeof FieldSchema.infer

export const Fields1Schema = type({ name: 'string', value: 'string' })

export type Fields1Schema = typeof Fields1Schema.infer

export const InsertAffiliationRequestSchema = type({
  configuration: type(ConfigurationSchema).array().describe(''),
  implementation: 'string',
  isConfigured: 'boolean',
  isdelivered: 'boolean',
  name: 'string',
})

export type InsertAffiliationRequestSchema = typeof InsertAffiliationRequestSchema.infer

export const IssuerSchema = type({ name: 'string | null' })

export type IssuerSchema = typeof IssuerSchema.infer

export const PaymentSystemSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  implementation: 'string | null',
  name: 'string',
})

export type PaymentSystemSchema = typeof PaymentSystemSchema.infer

export const SalesChannelSchema = type({ id: 'string' })

export type SalesChannelSchema = typeof SalesChannelSchema.infer

export const InsertRuleRequestSchema = type({
  antifraud: AntifraudSchema,
  beginDate: 'string | null',
  condition: 'string | null',
  connector: ConnectorSchema,
  country: 'string | null',
  dateIntervals: 'string | null',
  enabled: 'boolean',
  endDate: 'string | null',
  installmentOptions: 'string | null',
  installmentsService: 'string | null',
  isDefault: 'boolean',
  isSelfAuthorized: 'string | null',
  issuer: IssuerSchema,
  multiMerchantList: 'string | null',
  name: 'string',
  paymentSystem: PaymentSystemSchema,
  requiresAuthentication: 'string | null',
  salesChannels: type(SalesChannelSchema).array().describe(''),
})

export type InsertRuleRequestSchema = typeof InsertRuleRequestSchema.infer

export const OptionSchema = type({
  interestRate: 'number',
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  value: 'number',
})

export type OptionSchema = typeof OptionSchema.infer

export const SelfSchema = type({ href: 'string' })

export type SelfSchema = typeof SelfSchema.infer

export const PaymentSchema = type({
  bin: 'string | null',
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  isDefault: 'boolean',
  name: 'string | null',
  self: SelfSchema,
  value: 'number',
})

export type PaymentSchema = typeof PaymentSchema.infer

export const InstallmentSchema = type({
  options: type(OptionSchema).array().describe(''),
  payment: PaymentSchema,
})

export type InstallmentSchema = typeof InstallmentSchema.infer

export const InstallmentOptionsSchema = type({ interestRateMethod: 'string | null' })

export type InstallmentOptionsSchema = typeof InstallmentOptionsSchema.infer

export const InteractionsSchema = type({ href: 'string' })

export type InteractionsSchema = typeof InteractionsSchema.infer

export const InvalidRequestValueSchema = type({ error: ErrorSchema })

export type InvalidRequestValueSchema = typeof InvalidRequestValueSchema.infer

export const PaymentDetailsResponseSchema = type({
  ConnectorResponses: 'string | null',
  ShowConnectorResponses: 'boolean',
  allowInstallments: 'boolean',
  allowIssuer: 'boolean',
  allowNotification: 'boolean',
  connector: 'string',
  connectorResponse: 'string | null',
  currencyCode: 'string | null',
  description: 'string | null',
  fields: type(Fields1Schema).array().describe(''),
  group: 'string',
  id: 'string',
  installments: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  installmentsInterestRate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  installmentsValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  isAvailable: 'boolean',
  isCustom: 'boolean',
  merchantName: 'string | null',
  paymentSystem: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  paymentSystemName: 'string',
  provider: 'string | null',
  referenceValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  returnCode: 'string | null',
  returnMessage: 'string | null',
  self: SelfSchema,
  sheets: 'string | null',
  status: 'string',
  tid: 'string | null',
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type PaymentDetailsResponseSchema = typeof PaymentDetailsResponseSchema.infer

export const RuleSchema = type({
  antifraudImplementation: 'string | null',
  connectorImplementation: 'string',
  id: 'string',
})

export type RuleSchema = typeof RuleSchema.infer

export const ValidatorSchema = type({
  cardCodeMask: 'string | null',
  cardCodeRegex: 'string | null',
  mask: 'string | null',
  regex: 'string | null',
  useBillingAddress: 'boolean',
  useCardHolderName: 'boolean',
  useCvv: 'boolean',
  useExpirationDate: 'boolean',
  validCardLengths: 'string | null',
  weights: type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .or('null')
    .describe(''),
})

export type ValidatorSchema = typeof ValidatorSchema.infer

export const PaymentSystemsResponseSchema = type({
  affiliationId: 'string | null',
  allowCommercialCondition: 'boolean',
  allowCommercialPolicy: 'boolean',
  allowCountry: 'boolean',
  allowInstallments: 'boolean',
  allowIssuer: 'boolean',
  allowMultiple: 'boolean',
  allowNotification: 'boolean',
  allowPeriod: 'boolean',
  antifraudConnectorImplementation: 'string | null',
  connectorId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  connectorImplementation: 'string',
  description: 'string | null',
  dueDate: 'string',
  fields: 'string | null',
  groupName: 'string',
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  implementation: 'string',
  isAvailable: 'boolean',
  isCustom: 'boolean',
  isSelfAuthorized: 'boolean',
  name: 'string',
  requiresDocument: 'boolean',
  requiresPhone: 'boolean',
  rules: type(RuleSchema).array().describe(''),
  validator: ValidatorSchema,
})

export type PaymentSystemsResponseSchema = typeof PaymentSystemsResponseSchema.infer

export const PaymentsSchema = type({ href: 'string' })

export type PaymentsSchema = typeof PaymentsSchema.infer

export const PaymentsByTransactionResponseSchema = type({
  ConnectorResponses: 'string | null',
  ShowConnectorResponses: 'boolean',
  allowInstallments: 'boolean',
  allowIssuer: 'boolean',
  allowNotification: 'boolean',
  connector: 'string',
  connectorResponse: 'string | null',
  currencyCode: 'string | null',
  description: 'string | null',
  fields: type(Fields1Schema).array().describe(''),
  group: 'string',
  id: 'string',
  installments: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  installmentsInterestRate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  installmentsValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  isAvailable: 'boolean',
  isCustom: 'boolean',
  merchantName: 'string | null',
  paymentSystem: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  paymentSystemName: 'string',
  provider: 'string | null',
  referenceValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  returnCode: 'string | null',
  returnMessage: 'string | null',
  self: SelfSchema,
  sheets: 'string | null',
  status: 'string',
  tid: 'string | null',
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type PaymentsByTransactionResponseSchema = typeof PaymentsByTransactionResponseSchema.infer

export const ReceivePaymentsResponseSchema = type({
  ConnectorResponses: 'string | null',
  ShowConnectorResponses: 'boolean',
  allowInstallments: 'boolean',
  allowIssuer: 'boolean',
  allowNotification: 'boolean',
  connector: 'string',
  connectorResponse: 'string | null',
  currencyCode: 'string | null',
  description: 'string | null',
  fields: type(Fields1Schema).array().describe(''),
  group: 'string',
  id: 'string',
  installments: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  installmentsInterestRate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  installmentsValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  isAvailable: 'boolean',
  isCustom: 'boolean',
  merchantName: 'string | null',
  paymentSystem: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  paymentSystemName: 'string',
  provider: 'string | null',
  referenceValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  returnCode: 'string | null',
  returnMessage: 'string | null',
  self: SelfSchema,
  sheets: 'string | null',
  status: 'string',
  tid: 'string | null',
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ReceivePaymentsResponseSchema = typeof ReceivePaymentsResponseSchema.infer

export const RefundsSchema = type({ href: 'string' })

export type RefundsSchema = typeof RefundsSchema.infer

export const RefundthetransactionRequestSchema = type({
  'minicart?': type({
    'freight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'items?': 'unknown[]',
    'tax?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }).describe(
    'This field is filled with the content of the cart of the transaction, which can be obtained using [Get Orders](https://developers.vtex.com/vtex-rest-api/reference/orders#getorder) or [Transaction Details](https://developers.vtex.com/vtex-rest-api/reference/transaction-process#transactiondetails) endpoints. It should only be included for transactions with split payment.',
  ),
  value: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Value of the purchase.',
  ),
})

export type RefundthetransactionRequestSchema = typeof RefundthetransactionRequestSchema.infer

export const RequestSchema = type({
  date: 'string',
  id: 'string',
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type RequestSchema = typeof RequestSchema.infer

export const RuleByIdRequestSchema = type({
  antifraud: Antifraud1Schema,
  beginDate: 'string',
  condition: 'string | null',
  connector: ConnectorSchema,
  country: 'string | null',
  dateIntervals: 'string | null',
  enabled: 'boolean',
  endDate: 'string',
  id: 'string',
  installmentOptions: InstallmentOptionsSchema,
  isDefault: 'string | null',
  isSelfAuthorized: 'string | null',
  issuer: IssuerSchema,
  multiMerchantList: 'string | null',
  name: 'string',
  paymentSystem: PaymentSystemSchema,
  salesChannels: type(SalesChannelSchema).array().describe(''),
})

export type RuleByIdRequestSchema = typeof RuleByIdRequestSchema.infer

export const SettleResponseSchema = type({
  cancelledValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  connectorRefundedValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  message: 'string | null',
  processingDate: 'string',
  refundedToken: 'string | null',
  refundedValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  status: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  statusDetail: 'string',
  token: 'string',
})

export type SettleResponseSchema = typeof SettleResponseSchema.infer

export const SettlementsSchema = type({ href: 'string' })

export type SettlementsSchema = typeof SettlementsSchema.infer

export const SettlethetransactionRequestSchema = type({
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type SettlethetransactionRequestSchema = typeof SettlethetransactionRequestSchema.infer

export const StartTransactionResponseSchema = type({
  acceptHeader: 'string | null',
  antifraudAffiliationId: 'string | null',
  antifraudTid: 'string | null',
  authorizationDate: 'string | null',
  authorizationToken: 'string | null',
  buyer: 'string | null',
  cancelationDate: 'string | null',
  cancelationToken: 'string | null',
  cancellations: CancellationsSchema,
  channel: 'string',
  commitmentDate: 'string | null',
  commitmentToken: 'string | null',
  fields: type(FieldSchema).array().describe(''),
  id: 'string',
  interactions: InteractionsSchema,
  ipAddress: 'string | null',
  markedForRecurrence: 'boolean',
  owner: 'string',
  payments: PaymentsSchema,
  receiverUri: 'string',
  referenceKey: 'string',
  refundingDate: 'string | null',
  refundingToken: 'string | null',
  refunds: RefundsSchema,
  salesChannel: 'string',
  settlements: SettlementsSchema,
  softDescriptor: 'string | null',
  startDate: 'string',
  status: 'string',
  timeoutStatus: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  totalRefunds: 'number',
  transactionId: 'string',
  urn: 'string | null',
  userAgent: 'string | null',
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type StartTransactionResponseSchema = typeof StartTransactionResponseSchema.infer

export const TransactionDetailsResponseSchema = type({
  acceptHeader: 'string',
  antifraudAffiliationId: 'string | null',
  antifraudTid: 'string | null',
  authorizationDate: 'string | null',
  authorizationToken: 'string | null',
  buyer: 'string | null',
  cancelationDate: 'string | null',
  cancelationToken: 'string | null',
  cancellations: CancellationsSchema,
  channel: 'string',
  commitmentDate: 'string | null',
  commitmentToken: 'string | null',
  fields: type(Fields1Schema).array().describe(''),
  id: 'string',
  interactions: InteractionsSchema,
  ipAddress: 'string',
  markedForRecurrence: 'boolean',
  owner: 'string',
  payments: PaymentsSchema,
  receiverUri: 'string | null',
  referenceKey: 'string',
  refundingDate: 'string | null',
  refundingToken: 'string | null',
  refunds: RefundsSchema,
  salesChannel: 'string',
  settlements: SettlementsSchema,
  softDescriptor: 'string | null',
  startDate: 'string',
  status: 'string',
  timeoutStatus: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  totalRefunds: 'number',
  transactionId: 'string',
  urn: 'string | null',
  userAgent: 'string',
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TransactionDetailsResponseSchema = typeof TransactionDetailsResponseSchema.infer

export const TransactionSettlementDetailsSchema = type({
  actions: type(ActionSchema).array().describe(''),
  requests: type(RequestSchema).array().describe(''),
})

export type TransactionSettlementDetailsSchema = typeof TransactionSettlementDetailsSchema.infer

export const UpdateAffiliationRequestSchema = type({
  configuration: type(ConfigurationSchema).array().describe(''),
  id: 'string',
  implementation: 'string',
  isConfigured: 'boolean',
  isdelivered: 'boolean',
  name: 'string',
})

export type UpdateAffiliationRequestSchema = typeof UpdateAffiliationRequestSchema.infer

export const ValidRequestSchema = type({
  installments: type(InstallmentSchema).array().describe(''),
  value: 'number',
})

export type ValidRequestSchema = typeof ValidRequestSchema.infer
