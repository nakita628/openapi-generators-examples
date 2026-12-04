import * as z from 'zod'

export const PeriodicitySchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
])

export type PeriodicitySchema = z.infer<typeof PeriodicitySchema>

export const FrequencySchema = z.strictObject({
  interval: z.int32().exactOptional(),
  periodicity: PeriodicitySchema.exactOptional(),
  periodicityAsString: z.string().nullable().exactOptional(),
})

export type FrequencySchema = z.infer<typeof FrequencySchema>

export const FrequencyRequestSchema = z
  .strictObject({
    interval: z
      .int32()
      .meta({
        description:
          'Time interval configured between subscription orders, which depends on the periodicity. For a `DAILY` periodicity, the value will be days, for `MONTHLY` it will be months, and so on.',
        examples: [3],
      }),
    periodicity: z
      .string()
      .nullable()
      .meta({
        description:
          'Defines the subscriptions recurrence period. The possible values are: \r\n- `DAILY` \r\n- `WEEKLY` \r\n- `MONTHLY` \r\n- `YEARLY`',
        examples: ['MONTHLY'],
      }),
  })
  .meta({ description: "Information about subscriptions' recurrence." })

export type FrequencyRequestSchema = z.infer<typeof FrequencyRequestSchema>

export const FrequencyResponseSchema = z.strictObject({
  interval: z.int32(),
  periodicity: z.string().nullable(),
})

export type FrequencyResponseSchema = z.infer<typeof FrequencyResponseSchema>

export const ItemAttachmentSchema = z.strictObject({
  content: z.record(z.string(), z.string()).nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type ItemAttachmentSchema = z.infer<typeof ItemAttachmentSchema>

export const ItemSimulationStatusSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
])

export type ItemSimulationStatusSchema = z.infer<typeof ItemSimulationStatusSchema>

export const LogisticsInfoDeliveryWindowSchema = z.strictObject({
  endDateUtc: z.iso.datetime({ offset: true }).exactOptional(),
  price: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  startDateUtc: z.iso.datetime({ offset: true }).exactOptional(),
})

export type LogisticsInfoDeliveryWindowSchema = z.infer<typeof LogisticsInfoDeliveryWindowSchema>

export const LogisticsInfoSLASchema = z.strictObject({
  availableDeliveryWindows: z.array(LogisticsInfoDeliveryWindowSchema).nullable().exactOptional(),
  deliveryChannel: z.string().nullable().exactOptional(),
  deliveryWindows: z.array(LogisticsInfoDeliveryWindowSchema).nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  lockTtl: z.string().nullable().exactOptional(),
  pickupPointId: z.string().nullable().exactOptional(),
  price: z.int32().exactOptional(),
  shippingEstimate: z.string().nullable().exactOptional(),
})

export type LogisticsInfoSLASchema = z.infer<typeof LogisticsInfoSLASchema>

export const LogisticsInfoSchema = z.strictObject({
  addressId: z.string().nullable().exactOptional(),
  deliveryWindow: LogisticsInfoDeliveryWindowSchema.exactOptional(),
  itemIndex: z.int32().exactOptional(),
  lockTtl: z.string().nullable().exactOptional(),
  pickupId: z.string().nullable().exactOptional(),
  price: z.int32().exactOptional(),
  quantity: z
    .int32()
    .meta({ description: 'Amount of units in the cart.', examples: [5] })
    .exactOptional(),
  selectedDeliveryChannel: z.string().nullable().exactOptional(),
  selectedSla: z.string().nullable().exactOptional(),
  shippingEstimate: z.string().nullable().exactOptional(),
  slAs: z.array(LogisticsInfoSLASchema).nullable().exactOptional(),
})

export type LogisticsInfoSchema = z.infer<typeof LogisticsInfoSchema>

export const PriceTagSchema = z.strictObject({
  identifier: z.string().nullable().exactOptional(),
  isPercentual: z.boolean().exactOptional(),
  name: z.string().nullable().exactOptional(),
  rawValue: z.number().exactOptional(),
  valueAsInt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PriceTagSchema = z.infer<typeof PriceTagSchema>

export const OrderItemSchema = z.strictObject({
  attachments: z.array(ItemAttachmentSchema).nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  isGift: z.boolean().exactOptional(),
  name: z.string().nullable().exactOptional(),
  price: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  priceTags: z.array(PriceTagSchema).nullable().exactOptional(),
  quantity: z
    .int32()
    .meta({ description: 'Amount of units in the cart.', examples: [5] })
    .exactOptional(),
  seller: z.string().nullable().exactOptional(),
  sellingPrice: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  unitMultiplier: z.number().nullable().exactOptional(),
})

export type OrderItemSchema = z.infer<typeof OrderItemSchema>

export const PaymentFieldSchema = z.strictObject({
  name: z.string().nullable().exactOptional(),
  value: z.string().nullable().exactOptional(),
})

export type PaymentFieldSchema = z.infer<typeof PaymentFieldSchema>

export const PaymentSchema = z.strictObject({
  accountId: z.string().nullable().exactOptional(),
  bin: z.string().nullable().exactOptional(),
  cardNumber: z.string().nullable().exactOptional(),
  fields: z.array(PaymentFieldSchema).nullable().exactOptional(),
  group: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  installments: z.int32().exactOptional(),
  parentAccountId: z.string().nullable().exactOptional(),
  paymentSystem: z.string().nullable().exactOptional(),
  referenceValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  url: z.string().nullable().exactOptional(),
  value: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PaymentSchema = z.infer<typeof PaymentSchema>

export const TransactionSchema = z.strictObject({
  isActive: z.boolean().exactOptional(),
  payments: z.array(PaymentSchema).nullable().exactOptional(),
})

export type TransactionSchema = z.infer<typeof TransactionSchema>

export const PaymentDataSchema = z.strictObject({
  payments: z.array(PaymentSchema).nullable().exactOptional(),
  transactions: z.array(TransactionSchema).nullable().exactOptional(),
})

export type PaymentDataSchema = z.infer<typeof PaymentDataSchema>

export const PaymentMethodResponseSchema = z.strictObject({
  installments: z.int32().nullable().exactOptional(),
  paymentAccountId: z.string().nullable().exactOptional(),
  paymentSystem: z.string().nullable(),
})

export type PaymentMethodResponseSchema = z.infer<typeof PaymentMethodResponseSchema>

export const PaymentMethodThinRequestSchema = z
  .strictObject({
    installments: z
      .int32()
      .nullable()
      .meta({ description: 'Number of payment installments.', examples: [3] })
      .exactOptional(),
    paymentAccountId: z
      .string()
      .nullable()
      .meta({
        description:
          "Data about shoppers' profiles and documents. For example, their credit card number. To obtain that information, use the endpoint [Get client profile by email](https://developers.vtex.com/docs/api-reference/checkout-api#get-/api/checkout/pub/profiles).",
        examples: ['340357032569595'],
      })
      .exactOptional(),
    paymentSystem: z
      .string()
      .nullable()
      .meta({ description: "Payment system's ID.", examples: ['4'] }),
  })
  .meta({ description: 'Object containing information about the payment method.' })

export type PaymentMethodThinRequestSchema = z.infer<typeof PaymentMethodThinRequestSchema>

export const PurchaseDaySchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
  z.literal(6),
  z.literal(7),
  z.literal(8),
  z.literal(9),
  z.literal(10),
  z.literal(11),
  z.literal(12),
  z.literal(13),
  z.literal(14),
  z.literal(15),
  z.literal(16),
  z.literal(17),
  z.literal(18),
  z.literal(19),
  z.literal(20),
  z.literal(21),
  z.literal(22),
  z.literal(23),
  z.literal(24),
  z.literal(25),
  z.literal(26),
  z.literal(27),
  z.literal(28),
  z.literal(29),
  z.literal(30),
  z.literal(31),
  z.literal(999),
  z.literal(-6),
  z.literal(-5),
  z.literal(-4),
  z.literal(-3),
  z.literal(-2),
  z.literal(-1),
])

export type PurchaseDaySchema = z.infer<typeof PurchaseDaySchema>

export const ValidityResponseSchema = z.strictObject({
  begin: z.iso.datetime({ offset: true }),
  end: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type ValidityResponseSchema = z.infer<typeof ValidityResponseSchema>

export const PlanResponseSchema = z.strictObject({
  frequency: FrequencyResponseSchema,
  id: z.string().nullable(),
  purchaseDay: PurchaseDaySchema,
  validity: ValidityResponseSchema,
})

export type PlanResponseSchema = z.infer<typeof PlanResponseSchema>

export const ValidityRequestSchema = z
  .strictObject({
    begin: z
      .string()
      .nullable()
      .meta({
        description: "Subscription's beginning date with the format `yyyy-mm-ddThh:mm:ss`.",
        examples: ['2022-06-10T00:00:00'],
      })
      .exactOptional(),
    end: z
      .string()
      .nullable()
      .meta({
        description: "Subscription's ending date with the format `yyyy-mm-ddThh:mm:ss`.",
        examples: ['2023-06-10T00:00:00'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Information about the period during which the subscription will be valid.',
  })

export type ValidityRequestSchema = z.infer<typeof ValidityRequestSchema>

export const PlanThinRequestSchema = z
  .strictObject({
    frequency: FrequencyRequestSchema,
    id: z
      .string()
      .nullable()
      .meta({ description: 'ID of the plan.', examples: ['store.subscription'] }),
    purchaseDay: z
      .string()
      .nullable()
      .meta({ description: 'Day in which recurrent orders will be created.', examples: ['15'] }),
    validity: ValidityRequestSchema.exactOptional(),
  })
  .meta({ description: 'Information about the plan.' })

export type PlanThinRequestSchema = z.infer<typeof PlanThinRequestSchema>

export const PurchaseContextAvailableGiftResponseSchema = z.strictObject({
  attachments: z.array(ItemAttachmentSchema).nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  isGift: z.boolean().exactOptional(),
  isSelected: z.boolean().exactOptional(),
  name: z.string().nullable().exactOptional(),
  price: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  priceTags: z.array(PriceTagSchema).nullable().exactOptional(),
  quantity: z
    .int32()
    .meta({ description: 'Amount of units in the cart.', examples: [5] })
    .exactOptional(),
  seller: z.string().nullable().exactOptional(),
  sellingPrice: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  unitMultiplier: z.number().nullable().exactOptional(),
})

export type PurchaseContextAvailableGiftResponseSchema = z.infer<
  typeof PurchaseContextAvailableGiftResponseSchema
>

export const PurchaseContextSelectableGiftsResponseSchema = z.strictObject({
  availableGifts: z.array(PurchaseContextAvailableGiftResponseSchema).nullable().exactOptional(),
  availableQuantity: z.int32().exactOptional(),
  id: z.string().nullable().exactOptional(),
})

export type PurchaseContextSelectableGiftsResponseSchema = z.infer<
  typeof PurchaseContextSelectableGiftsResponseSchema
>

export const PurchaseSettingsResponseSchema = z.strictObject({
  currencyCode: z.string().nullable(),
  paymentMethod: PaymentMethodResponseSchema,
})

export type PurchaseSettingsResponseSchema = z.infer<typeof PurchaseSettingsResponseSchema>

export const PurchaseSettingsThinRequestSchema = z
  .strictObject({
    paymentMethod: PaymentMethodThinRequestSchema,
    salesChannel: z
      .string()
      .default('1')
      .meta({
        description:
          'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV)) applied to the subscription being created. You can associate only one sales channel to each subscription. The default value is the main sales channel, which corresponds to `1`.',
      }),
  })
  .meta({ description: 'Object containing purchase settings information.' })

export type PurchaseSettingsThinRequestSchema = z.infer<typeof PurchaseSettingsThinRequestSchema>

export const ReportResponseSchema = z.strictObject({
  canceled: z.boolean().exactOptional(),
  completedDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  enqueueDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  errorCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  finished: z.boolean().exactOptional(),
  id: z.string().nullable().exactOptional(),
  lastErrorMessage: z.string().nullable().exactOptional(),
  lastUpdateTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  linkToDownload: z.string().nullable().exactOptional(),
  outputType: z.string().nullable().exactOptional(),
  percentageProcessed: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  recordsProcessed: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true })
    .exactOptional(),
  recordsSum: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  startDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  statusMessage: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  zipped: z.boolean().exactOptional(),
})

export type ReportResponseSchema = z.infer<typeof ReportResponseSchema>

export const ShippingAddressResponseSchema = z.strictObject({
  addressId: z.string().nullable(),
  addressType: z.string().nullable(),
})

export type ShippingAddressResponseSchema = z.infer<typeof ShippingAddressResponseSchema>

export const ShippingEstimateSchema = z.strictObject({
  allItemsMatched: z.boolean().exactOptional(),
  estimate: z.string().nullable().exactOptional(),
  estimateDeliveryDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  nextPurchaseDate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type ShippingEstimateSchema = z.infer<typeof ShippingEstimateSchema>

export const SimulateMessageResponseSchema = z.strictObject({
  code: z.string().nullable().exactOptional(),
  status: z.string().nullable().exactOptional(),
  text: z.string().nullable().exactOptional(),
})

export type SimulateMessageResponseSchema = z.infer<typeof SimulateMessageResponseSchema>

export const SimulationItemResultSchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  quantity: z
    .int32()
    .meta({ description: 'Amount of units in the cart.', examples: [5] })
    .exactOptional(),
  status: ItemSimulationStatusSchema.exactOptional(),
  statusName: z.string().nullable().exactOptional(),
  unitPrice: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
})

export type SimulationItemResultSchema = z.infer<typeof SimulationItemResultSchema>

export const TotalizationResponseSchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  valueAsInt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type TotalizationResponseSchema = z.infer<typeof TotalizationResponseSchema>

export const SimulateResponseSchema = z.strictObject({
  country: z.string().nullable().exactOptional(),
  items: z.array(OrderItemSchema).nullable().exactOptional(),
  logisticsInfo: z.array(LogisticsInfoSchema).nullable().exactOptional(),
  messages: z.array(SimulateMessageResponseSchema).nullable().exactOptional(),
  paymentData: PaymentDataSchema.exactOptional(),
  postalCode: z.string().nullable().exactOptional(),
  selectableGiftsResponse: z
    .array(PurchaseContextSelectableGiftsResponseSchema)
    .nullable()
    .exactOptional(),
  simulationItems: z.array(SimulationItemResultSchema).nullable().exactOptional(),
  totals: z.array(TotalizationResponseSchema).nullable().exactOptional(),
})

export type SimulateResponseSchema = z.infer<typeof SimulateResponseSchema>

export const TotalizationSchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  value: z.number().exactOptional(),
})

export type TotalizationSchema = z.infer<typeof TotalizationSchema>

export const SimulateResponseVOSchema = z.strictObject({
  shippingEstimate: ShippingEstimateSchema.exactOptional(),
  simulateResponse: SimulateResponseSchema.exactOptional(),
  simulationItems: z.array(SimulationItemResultSchema).nullable().exactOptional(),
  totals: z.array(TotalizationSchema).nullable().exactOptional(),
})

export type SimulateResponseVOSchema = z.infer<typeof SimulateResponseVOSchema>

export const StatusSchema = z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])

export type StatusSchema = z.infer<typeof StatusSchema>

export const StorePlanSchema = z.strictObject({
  frequencies: z.array(FrequencySchema).nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
})

export type StorePlanSchema = z.infer<typeof StorePlanSchema>

export const SubscriptionCycleItemContextSchema = z.strictObject({
  cycleCount: z.int32().exactOptional(),
  isSkipped: z.boolean().exactOptional(),
  quantity: z
    .int32()
    .meta({ description: 'Amount of units in the cart.', examples: [5] })
    .exactOptional(),
  skuId: z
    .string()
    .nullable()
    .meta({ description: 'SKU ID.', examples: ['12'] })
    .exactOptional(),
  status: StatusSchema.exactOptional(),
  subscriptionItemId: z.string().nullable().exactOptional(),
})

export type SubscriptionCycleItemContextSchema = z.infer<typeof SubscriptionCycleItemContextSchema>

export const SubscriptionCycleContextSchema = z.strictObject({
  addressId: z.string().nullable().exactOptional(),
  addressType: z.string().nullable().exactOptional(),
  items: z.array(SubscriptionCycleItemContextSchema).nullable().exactOptional(),
  paymentAccountId: z.string().nullable().exactOptional(),
  paymentSystem: z.string().nullable().exactOptional(),
  paymentSystemGroup: z.string().nullable().exactOptional(),
  paymentSystemName: z.string().nullable().exactOptional(),
})

export type SubscriptionCycleContextSchema = z.infer<typeof SubscriptionCycleContextSchema>

export const SubscriptionCycleOrderInfoSchema = z.strictObject({
  orderGroup: z.string().nullable().exactOptional(),
  orderId: z.string().nullable().exactOptional(),
  paymentURL: z.string().nullable().exactOptional(),
  value: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type SubscriptionCycleOrderInfoSchema = z.infer<typeof SubscriptionCycleOrderInfoSchema>

export const SubscriptionCycleResponseSchema = z.strictObject({
  context: SubscriptionCycleContextSchema.exactOptional(),
  customerEmail: z.string().nullable().exactOptional(),
  cycleCount: z.int32().exactOptional(),
  date: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.string().nullable().exactOptional(),
  isInRetry: z.boolean().exactOptional(),
  lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
  message: z.string().nullable().exactOptional(),
  orderInfo: SubscriptionCycleOrderInfoSchema.exactOptional(),
  simulationItems: z.array(SimulationItemResultSchema).nullable().exactOptional(),
  status: z.string().nullable().exactOptional(),
  subscriptionId: z.string().nullable().exactOptional(),
})

export type SubscriptionCycleResponseSchema = z.infer<typeof SubscriptionCycleResponseSchema>

export const SubscriptionThinItemRequestSchema = z.strictObject({
  manualPrice: z
    .int32()
    .nullable()
    .default(null)
    .meta({ description: 'Manual price.', examples: [40] })
    .exactOptional(),
  quantity: z
    .int32()
    .meta({ description: 'Amount of units in the cart.', examples: [5] })
    .exactOptional(),
  skuId: z
    .string()
    .nullable()
    .meta({ description: 'SKU ID.', examples: ['12'] })
    .exactOptional(),
})

export type SubscriptionThinItemRequestSchema = z.infer<typeof SubscriptionThinItemRequestSchema>

export const ShippingAddressSchema = z.strictObject({
  addressId: z
    .string()
    .nullable()
    .meta({ description: 'Shipping address ID.', examples: ['8109266555005'] }),
  addressType: z
    .string()
    .nullable()
    .meta({
      description: 'Type of the address. Possible values are `residential` or `pickup`.',
      examples: ['residential'],
    }),
})

export type ShippingAddressSchema = z.infer<typeof ShippingAddressSchema>

export const SubscriptionGroupRequestSchema = z.strictObject({
  catalogAttachment: z.string().nullable().exactOptional(),
  customerEmail: z.string().nullable(),
  items: z.array(SubscriptionThinItemRequestSchema).nullable(),
  nextPurchaseDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  plan: PlanThinRequestSchema,
  purchaseSettings: PurchaseSettingsThinRequestSchema,
  shippingAddress: ShippingAddressSchema,
  status: z.string().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type SubscriptionGroupRequestSchema = z.infer<typeof SubscriptionGroupRequestSchema>

export const SubscriptionItemResponseSchema = z.strictObject({
  id: z.string().nullable(),
  isSkipped: z.boolean(),
  manualPrice: z
    .int32()
    .nullable()
    .default(null)
    .meta({ description: 'Manual price.', examples: [40] })
    .exactOptional(),
  originalOrderId: z.string().nullable().exactOptional(),
  quantity: z.int32().meta({ description: 'Amount of units in the cart.', examples: [5] }),
  skuId: z
    .string()
    .nullable()
    .meta({ description: 'SKU ID.', examples: ['12'] }),
  status: z.string().nullable(),
})

export type SubscriptionItemResponseSchema = z.infer<typeof SubscriptionItemResponseSchema>

export const SubscriptionGroupResponseSchema = z.strictObject({
  createdAt: z.iso.datetime({ offset: true }),
  customerEmail: z.string().nullable(),
  customerId: z.string().nullable(),
  cycleCount: z.int32(),
  id: z.string().nullable(),
  isSkipped: z.boolean(),
  items: z.array(SubscriptionItemResponseSchema).nullable(),
  lastPurchaseDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  lastUpdate: z.iso.datetime({ offset: true }),
  nextPurchaseDate: z.iso.datetime({ offset: true }),
  plan: PlanResponseSchema,
  purchaseSettings: PurchaseSettingsResponseSchema,
  shippingAddress: ShippingAddressResponseSchema,
  status: z.string().nullable(),
  title: z.string().nullable().exactOptional(),
})

export type SubscriptionGroupResponseSchema = z.infer<typeof SubscriptionGroupResponseSchema>

export const SubscriptionReportParamSchema = z.strictObject({
  name: z.string().nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
  value: z.any().nullable().exactOptional(),
})

export type SubscriptionReportParamSchema = z.infer<typeof SubscriptionReportParamSchema>

export const SubscriptionReportSchema = z.strictObject({
  account: z.string().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  entity: z.string().nullable().exactOptional(),
  key: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  params: z.array(SubscriptionReportParamSchema).nullable().exactOptional(),
  query: z.string().nullable().exactOptional(),
  requesterEmail: z.string().nullable().exactOptional(),
  schema: z.string().nullable().exactOptional(),
})

export type SubscriptionReportSchema = z.infer<typeof SubscriptionReportSchema>

export const SubscriptionUpdateRequestV3Schema = z.strictObject({
  isSkipped: z
    .boolean()
    .nullable()
    .meta({
      description:
        'When set as `true`, it means the shopper asked to skip the next subscription order, and when set as `false`, no subscription order is going to be skipped.',
      examples: [false],
    })
    .exactOptional(),
  plan: PlanThinRequestSchema.exactOptional(),
  purchaseSettings: PurchaseSettingsThinRequestSchema.exactOptional(),
  shippingAddress: ShippingAddressSchema.exactOptional(),
  status: z
    .string()
    .nullable()
    .meta({
      description:
        'Status to which you wish to update the subscription. The accepted values are: \r\n- `ACTIVE` \r\n- `PAUSED` \r\n- `CANCELLED` \r\n- `EXPIRED` \r\n- `MISSING`',
      examples: ['ACTIVE'],
    })
    .exactOptional(),
  title: z
    .string()
    .nullable()
    .meta({ description: 'Name of the subscription.', examples: ['catFood'] })
    .exactOptional(),
})

export type SubscriptionUpdateRequestV3Schema = z.infer<typeof SubscriptionUpdateRequestV3Schema>

export const UpdateItemInputSchema = z.strictObject({
  isSkipped: z.boolean().nullable().exactOptional(),
  manualPrice: z
    .int32()
    .nullable()
    .default(null)
    .meta({ description: 'Manual price.', examples: [40] })
    .exactOptional(),
  quantity: z
    .int32()
    .meta({ description: 'Amount of units in the cart.', examples: [5] })
    .exactOptional(),
  status: z.string().nullable().exactOptional(),
})

export type UpdateItemInputSchema = z.infer<typeof UpdateItemInputSchema>

export const SettingsSchema = z
  .object({
    defaultSla: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'Default delivery method.', examples: [null] }),
    deliveryChannels: z
      .array(
        z
          .string()
          .meta({
            description:
              'Type of delivery channel. The values that are possible are: `pickupInPoint` for pickup point and `delivery` for regular delivery.',
            examples: ['delivery'],
          }),
      )
      .default([])
      .meta({ description: 'Array containing delivery channels.', examples: ['delivery'] }),
    executionHourInUtc: z
      .int()
      .default(0)
      .meta({
        description: 'Indicates the time future subscription orders will be generated.',
        examples: [9],
      }),
    isMultipleInstallmentsEnabledOnCreation: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Defines whether or not multiple installments are enabled when a subscription is created.',
        examples: [false],
      }),
    isMultipleInstallmentsEnabledOnUpdate: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Defines whether or not multiple installments are enabled when a subscription is updated.',
        examples: [false],
      }),
    isUsingV3: z
      .boolean()
      .default(false)
      .meta({
        description: 'Indicates whether or not Subscriptions V3 is enabled.',
        examples: [true],
      }),
    manualPriceAllowed: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When set to `true`, this property enables manual price configuration in subscription items. This is valid for all existing subscriptions, provided that there is a manual price configured and that `isUsingV3` is `true`.',
        examples: [false],
      }),
    onMigrationProcess: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates whether or not the account is in the migration process to Subscriptions V3.',
        examples: [false],
      }),
    orderCustomDataAppId: z
      .string()
      .meta({
        description:
          'When filled, this field passes along the `customData` infomration in the order to the future recurrent subscription orders.',
        examples: [null],
      }),
    postponeExpiration: z
      .boolean()
      .default(false)
      .meta({
        description: 'Defines whether or not the expiration of subscriptions can be postponed.',
        examples: [false],
      }),
    randomIdGeneration: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Defines whether or not the subscription order IDs will be randomly generated.',
        examples: [false],
      }),
    slaOption: z
      .string()
      .default('')
      .meta({ description: 'Delivery method.', examples: ['NONE'] }),
    useItemPriceFromOriginalOrder: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When set to `true`, this property enables using the manual price for each item from the original subscription order. This is only valid for new subscriptions, created from the moment this configuration is enabled. For this to work, it is mandatory that the `manualPriceAllowed` property is set to `true` and that `isUsingV3` is `true`.',
        examples: [false],
      }),
    workflowVersion: z
      .string()
      .default('')
      .meta({ description: 'Workflow version.', examples: ['1.1'] }),
  })
  .meta({
    description: 'Subscriptions settings',
    examples: [
      [
        {
          defaultSla: null,
          deliveryChannels: ['delivery'],
          executionHourInUtc: 9,
          isMultipleInstallmentsEnabledOnCreation: false,
          isMultipleInstallmentsEnabledOnUpdate: false,
          isUsingV3: true,
          manualPriceAllowed: false,
          onMigrationProcess: false,
          orderCustomDataAppId: null,
          postponeExpiration: false,
          randomIdGeneration: false,
          slaOption: 'NONE',
          useItemPriceFromOriginalOrder: false,
          workflowVersion: '1.1',
        },
      ],
    ],
  })

export type SettingsSchema = z.infer<typeof SettingsSchema>
