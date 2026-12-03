import { type } from 'arktype'

export const SimpleSuccessSchema = type({ 'success?': 'boolean' })

export type SimpleSuccessSchema = typeof SimpleSuccessSchema.infer

export const SimpleErrorSchema = type({ 'error?': 'string' })

export type SimpleErrorSchema = typeof SimpleErrorSchema.infer

export const ShareLinkEntrySchema = type({
  'folder?': 'string',
  'file?': 'string',
  'expires?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'password?': 'string | null',
  'token?': 'string',
  'sourceId?': 'string',
  'sourceName?': 'string',
})

export type ShareLinkEntrySchema = typeof ShareLinkEntrySchema.infer

export const ShareLinksMapSchema = type({ '[string]': ShareLinkEntrySchema })

export type ShareLinksMapSchema = typeof ShareLinksMapSchema.infer

export const ShareFolderLinkEntrySchema = type({
  'folder?': 'string',
  'expires?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'password?': 'string | null',
  'allowUpload?': 'number.integer',
  'token?': 'string',
  'sourceId?': 'string',
  'sourceName?': 'string',
})

export type ShareFolderLinkEntrySchema = typeof ShareFolderLinkEntrySchema.infer

export const ShareFolderLinksMapSchema = type({ '[string]': ShareFolderLinkEntrySchema })

export type ShareFolderLinksMapSchema = typeof ShareFolderLinksMapSchema.infer

export const LoginOptionsPublicSchema = type({
  'disableFormLogin?': 'boolean',
  'disableBasicAuth?': 'boolean',
  'disableOIDCLogin?': 'boolean',
})

export type LoginOptionsPublicSchema = typeof LoginOptionsPublicSchema.infer

export const LoginOptionsAdminExtraSchema = type({
  'authBypass?': 'boolean | null',
  'authHeaderName?': 'string | null',
})

export type LoginOptionsAdminExtraSchema = typeof LoginOptionsAdminExtraSchema.infer

export const OIDCConfigPublicSchema = type({ 'providerUrl?': 'string', 'redirectUri?': 'string' })

export type OIDCConfigPublicSchema = typeof OIDCConfigPublicSchema.infer

export const AdminGetConfigPublicSchema = type({
  header_title: 'string',
  loginOptions: LoginOptionsPublicSchema,
  globalOtpauthUrl: 'string',
  enableWebDAV: 'boolean',
  sharedMaxUploadSize: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  uploads: type({
    'resumableChunkMb?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(0.5)
      .atMost(100),
    'resumableTtlHours?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(0.5)
      .atMost(168),
    '+': 'reject',
  }),
  oidc: OIDCConfigPublicSchema,
})

export type AdminGetConfigPublicSchema = typeof AdminGetConfigPublicSchema.infer

export const AdminGetConfigAdminSchema = type(AdminGetConfigPublicSchema).and(
  type({ 'loginOptions?': type(LoginOptionsPublicSchema).and(LoginOptionsAdminExtraSchema) }),
)

export type AdminGetConfigAdminSchema = typeof AdminGetConfigAdminSchema.infer

export const AdminUpdateConfigRequestSchema = type({
  'header_title?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'loginOptions?': type({
    'disableFormLogin?': 'boolean',
    'disableBasicAuth?': 'boolean',
    'disableOIDCLogin?': type('boolean').describe('false = OIDC enabled'),
    'authBypass?': 'boolean',
    'authHeaderName?': type('string')
      .and(/^[A-Za-z0-9\\-]+$/)
      .describe('Letters/numbers/dashes only'),
    '+': 'reject',
  }),
  'globalOtpauthUrl?': 'string',
  'enableWebDAV?': 'boolean',
  'sharedMaxUploadSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  'uploads?': type({
    'resumableChunkMb?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(0.5)
      .atMost(100),
    'resumableTtlHours?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(0.5)
      .atMost(168),
    '+': 'reject',
  }),
  'oidc?': type({
    'providerUrl?': 'string.url',
    'clientId?': 'string',
    'clientSecret?': 'string',
    'redirectUri?': 'string.url',
    'groupClaim?': 'string | null',
    'extraScopes?': 'string | null',
    '+': 'reject',
  }).describe(
    'When disableOIDCLogin=false (OIDC enabled), providerUrl, redirectUri, and clientId are required.',
  ),
  '+': 'reject',
})

export type AdminUpdateConfigRequestSchema = typeof AdminUpdateConfigRequestSchema.infer
