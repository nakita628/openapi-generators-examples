import { Schema, SchemaTransformation } from 'effect'

export const ActionSchema = Schema.Struct({ id: Schema.optionalKey(Schema.String) })

export type ActionSchema = Schema.Schema.Type<typeof ActionSchema>

export const AddRequestResponseSchema = Schema.Struct({
  ergoPayUrl: Schema.String,
  requestId: Schema.String,
})

export type AddRequestResponseSchema = Schema.Schema.Type<typeof AddRequestResponseSchema>

export const AgeUsdExchangeInfoSchema = Schema.Struct({
  bankFeeAmount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  bankFeeDescription: Schema.String,
  ergAmount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ergAmountDescription: Schema.String,
  exchangeRate: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  jayFeeAmount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  jayFeeDescription: Schema.String,
  totalAmount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
})

export type AgeUsdExchangeInfoSchema = Schema.Schema.Type<typeof AgeUsdExchangeInfoSchema>

export const AgeUsdInfoSchema = Schema.Struct({
  reserveRatio: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  sigRsvPrice: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  sigUsdPrice: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
})

export type AgeUsdInfoSchema = Schema.Schema.Type<typeof AgeUsdInfoSchema>

export const GenuineTokenSchema = Schema.Struct({
  issuer: Schema.optionalKey(Schema.String),
  tokenId: Schema.String,
  tokenName: Schema.String,
  uniqueName: Schema.Boolean,
})

export type GenuineTokenSchema = Schema.Schema.Type<typeof GenuineTokenSchema>

export const CheckResponseSchema = Schema.Struct({
  genuine: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Flag with 0 unknown, 1 verified, 2 suspicious, 3 blocked (see EIP-21)',
  }),
  token: Schema.optionalKey(GenuineTokenSchema),
})

export type CheckResponseSchema = Schema.Schema.Type<typeof CheckResponseSchema>

export const CreatePaymentRequestSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  nanoErg: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  receiverAddress: Schema.String,
  senderAddress: Schema.optionalKey(Schema.String),
  tokenId: Schema.optionalKey(Schema.String),
  tokenRawAmount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type CreatePaymentRequestSchema = Schema.Schema.Type<typeof CreatePaymentRequestSchema>

export const ErgoPayResponseSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String),
  addresses: Schema.optionalKey(Schema.Array(Schema.String)),
  message: Schema.optionalKey(Schema.String),
  messageSeverity: Schema.optionalKey(Schema.Literals(['NONE', 'INFORMATION', 'WARNING', 'ERROR'])),
  reducedTx: Schema.optionalKey(Schema.String),
  reducedTxList: Schema.optionalKey(Schema.Array(Schema.String)),
  replyTo: Schema.optionalKey(Schema.String),
})

export type ErgoPayResponseSchema = Schema.Schema.Type<typeof ErgoPayResponseSchema>

export const FetchActionResponseSchema = Schema.Struct({
  action: Schema.optionalKey(ActionSchema),
  appVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type FetchActionResponseSchema = Schema.Schema.Type<typeof FetchActionResponseSchema>

export const MosaikManifestSchema = Schema.Struct({
  appDescription: Schema.optionalKey(Schema.String),
  appName: Schema.optionalKey(Schema.String),
  appVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  cacheLifetime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  errorReportUrl: Schema.optionalKey(Schema.String),
  iconUrl: Schema.optionalKey(Schema.String),
  notificationCheckUrl: Schema.optionalKey(Schema.String),
  onAppLoadedAction: Schema.optionalKey(Schema.String),
  onResizeAction: Schema.optionalKey(Schema.String),
  targetCanvasDimension: Schema.optionalKey(
    Schema.Literals(['COMPACT_WIDTH', 'MEDIUM_WIDTH', 'FULL_WIDTH']),
  ),
  targetMosaikVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type MosaikManifestSchema = Schema.Schema.Type<typeof MosaikManifestSchema>

export const ViewElementSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  onClickAction: Schema.optionalKey(Schema.String),
  onLongPressAction: Schema.optionalKey(Schema.String),
  visible: Schema.optionalKey(Schema.Boolean),
})

export type ViewElementSchema = Schema.Schema.Type<typeof ViewElementSchema>

export const MosaikAppSchema = Schema.Struct({
  actions: Schema.optionalKey(Schema.Array(ActionSchema)),
  manifest: Schema.optionalKey(MosaikManifestSchema),
  view: Schema.optionalKey(ViewElementSchema),
})

export type MosaikAppSchema = Schema.Schema.Type<typeof MosaikAppSchema>

export const NodePeerSchema = Schema.Struct({
  blockHeight: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  blockchainApi: Schema.Boolean,
  headerHeight: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  lastSeen: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  name: Schema.String,
  openRestApi: Schema.Boolean,
  responseTime: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  url: Schema.String,
})

export type NodePeerSchema = Schema.Schema.Type<typeof NodePeerSchema>

export const NotificationCheckResponseSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  messageTs: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  nextCheck: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type NotificationCheckResponseSchema = Schema.Schema.Type<
  typeof NotificationCheckResponseSchema
>

export const PaymentRequestStateResponseSchema = Schema.Struct({
  paymentRequestState: Schema.Literals(['CREATED', 'WAITING', 'EXECUTED', 'INVALID']),
  requestId: Schema.String,
  txId: Schema.optionalKey(Schema.String),
})

export type PaymentRequestStateResponseSchema = Schema.Schema.Type<
  typeof PaymentRequestStateResponseSchema
>

export const TokenPriceSchema = Schema.Struct({
  available: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  displayName: Schema.String,
  lastUpdated: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  price: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  tokenId: Schema.String,
  volumeLastDay: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
})

export type TokenPriceSchema = Schema.Schema.Type<typeof TokenPriceSchema>
