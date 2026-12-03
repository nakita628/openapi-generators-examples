import * as z from 'zod'

export const SimpleSuccessSchema = z.object({
  success: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
})

export type SimpleSuccessSchema = z.infer<typeof SimpleSuccessSchema>

export const SimpleErrorSchema = z.object({
  error: z
    .string()
    .meta({ examples: ['Something went wrong'] })
    .exactOptional(),
})

export type SimpleErrorSchema = z.infer<typeof SimpleErrorSchema>

export const ShareLinkEntrySchema = z.object({
  folder: z
    .string()
    .meta({ examples: ['root'] })
    .exactOptional(),
  file: z
    .string()
    .meta({ examples: ['invoice.pdf'] })
    .exactOptional(),
  expires: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1735689600] })
    .exactOptional(),
  password: z
    .string()
    .nullable()
    .meta({ examples: ['***'] })
    .exactOptional(),
  token: z
    .string()
    .meta({ examples: ['0123456789abcdef0123456789abcdef'] })
    .exactOptional(),
  sourceId: z
    .string()
    .meta({ examples: ['local'] })
    .exactOptional(),
  sourceName: z
    .string()
    .meta({ examples: ['Local'] })
    .exactOptional(),
})

export type ShareLinkEntrySchema = z.infer<typeof ShareLinkEntrySchema>

export const ShareLinksMapSchema = z.record(z.string(), ShareLinkEntrySchema)

export type ShareLinksMapSchema = z.infer<typeof ShareLinksMapSchema>

export const ShareFolderLinkEntrySchema = z.object({
  folder: z
    .string()
    .meta({ examples: ['shared/reports'] })
    .exactOptional(),
  expires: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1735689600] })
    .exactOptional(),
  password: z
    .string()
    .nullable()
    .meta({ examples: ['***'] })
    .exactOptional(),
  allowUpload: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  token: z
    .string()
    .meta({ examples: ['0123456789abcdef0123456789abcdef'] })
    .exactOptional(),
  sourceId: z
    .string()
    .meta({ examples: ['local'] })
    .exactOptional(),
  sourceName: z
    .string()
    .meta({ examples: ['Local'] })
    .exactOptional(),
})

export type ShareFolderLinkEntrySchema = z.infer<typeof ShareFolderLinkEntrySchema>

export const ShareFolderLinksMapSchema = z.record(z.string(), ShareFolderLinkEntrySchema)

export type ShareFolderLinksMapSchema = z.infer<typeof ShareFolderLinksMapSchema>

export const LoginOptionsPublicSchema = z.object({
  disableFormLogin: z.boolean().exactOptional(),
  disableBasicAuth: z.boolean().exactOptional(),
  disableOIDCLogin: z.boolean().exactOptional(),
})

export type LoginOptionsPublicSchema = z.infer<typeof LoginOptionsPublicSchema>

export const LoginOptionsAdminExtraSchema = z.object({
  authBypass: z.boolean().nullable().exactOptional(),
  authHeaderName: z
    .string()
    .nullable()
    .meta({ examples: ['X-Remote-User'] })
    .exactOptional(),
})

export type LoginOptionsAdminExtraSchema = z.infer<typeof LoginOptionsAdminExtraSchema>

export const OIDCConfigPublicSchema = z.object({
  providerUrl: z
    .string()
    .meta({ examples: ['https://accounts.example.com'] })
    .exactOptional(),
  redirectUri: z
    .string()
    .meta({ examples: ['https://your.filerise.app/callback'] })
    .exactOptional(),
})

export type OIDCConfigPublicSchema = z.infer<typeof OIDCConfigPublicSchema>

export const AdminGetConfigPublicSchema = z.object({
  header_title: z.string().meta({ examples: ['FileRise'] }),
  loginOptions: LoginOptionsPublicSchema,
  globalOtpauthUrl: z.string(),
  enableWebDAV: z.boolean(),
  sharedMaxUploadSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  uploads: z.strictObject({
    resumableChunkMb: z
      .float32()
      .min(0.5)
      .max(100)
      .meta({ examples: [1.5] })
      .exactOptional(),
    resumableTtlHours: z
      .float32()
      .min(0.5)
      .max(168)
      .meta({ examples: [6] })
      .exactOptional(),
  }),
  oidc: OIDCConfigPublicSchema,
})

export type AdminGetConfigPublicSchema = z.infer<typeof AdminGetConfigPublicSchema>

export const AdminGetConfigAdminSchema = z.intersection(
  AdminGetConfigPublicSchema,
  z.object({
    loginOptions: z
      .intersection(LoginOptionsPublicSchema, LoginOptionsAdminExtraSchema)
      .exactOptional(),
  }),
)

export type AdminGetConfigAdminSchema = z.infer<typeof AdminGetConfigAdminSchema>

export const AdminUpdateConfigRequestSchema = z.strictObject({
  header_title: z
    .string()
    .max(100)
    .meta({ examples: ['FileRise'] })
    .exactOptional(),
  loginOptions: z
    .strictObject({
      disableFormLogin: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      disableBasicAuth: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      disableOIDCLogin: z
        .boolean()
        .meta({ description: 'false = OIDC enabled', examples: [true] })
        .exactOptional(),
      authBypass: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      authHeaderName: z
        .string()
        .regex(/^[A-Za-z0-9\\-]+$/)
        .meta({ description: 'Letters/numbers/dashes only', examples: ['X-Remote-User'] })
        .exactOptional(),
    })
    .exactOptional(),
  globalOtpauthUrl: z
    .string()
    .meta({ examples: ['otpauth://totp/{label}?secret={secret}&issuer=FileRise'] })
    .exactOptional(),
  enableWebDAV: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  sharedMaxUploadSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(0n))
    .meta({ examples: [52428800] })
    .exactOptional(),
  uploads: z
    .strictObject({
      resumableChunkMb: z
        .float32()
        .min(0.5)
        .max(100)
        .meta({ examples: [1.5] })
        .exactOptional(),
      resumableTtlHours: z
        .float32()
        .min(0.5)
        .max(168)
        .meta({ examples: [6] })
        .exactOptional(),
    })
    .exactOptional(),
  oidc: z
    .strictObject({
      providerUrl: z
        .url()
        .meta({ examples: ['https://issuer.example.com'] })
        .exactOptional(),
      clientId: z
        .string()
        .meta({ examples: ['my-client-id'] })
        .exactOptional(),
      clientSecret: z
        .string()
        .meta({ examples: ['***'], writeOnly: true })
        .exactOptional(),
      redirectUri: z
        .url()
        .meta({ examples: ['https://app.example.com/auth/callback'] })
        .exactOptional(),
      groupClaim: z
        .string()
        .nullable()
        .meta({ examples: ['groups'] })
        .exactOptional(),
      extraScopes: z
        .string()
        .nullable()
        .meta({ examples: ['groups'] })
        .exactOptional(),
    })
    .meta({
      description:
        'When disableOIDCLogin=false (OIDC enabled), providerUrl, redirectUri, and clientId are required.',
    })
    .exactOptional(),
})

export type AdminUpdateConfigRequestSchema = z.infer<typeof AdminUpdateConfigRequestSchema>
