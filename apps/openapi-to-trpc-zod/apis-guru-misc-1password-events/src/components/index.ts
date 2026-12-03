import * as z from 'zod'

export const ActionSchema = z.any()

export type ActionSchema = z.infer<typeof ActionSchema>

export const ClientSchema = z
  .object({
    app_name: z
      .string()
      .meta({ examples: ['1Password Extension'] })
      .exactOptional(),
    app_version: z
      .string()
      .meta({ examples: ['20127'] })
      .exactOptional(),
    ip_address: z
      .string()
      .meta({ examples: ['13.227.95.22'] })
      .exactOptional(),
    os_name: z
      .string()
      .meta({ examples: ['MacOSX'] })
      .exactOptional(),
    os_version: z
      .string()
      .meta({ examples: ['10.15.6'] })
      .exactOptional(),
    platform_name: z
      .string()
      .meta({ examples: ['Chrome'] })
      .exactOptional(),
    platform_version: z
      .string()
      .meta({
        description:
          "Depending on the platform used, this can be the version of the browser that the client extension is installed, the model of computer that the native application is installed or the machine's CPU version that the CLI was installed",
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata gathered about the client' })

export type ClientSchema = z.infer<typeof ClientSchema>

export const CursorSchema = z
  .object({
    cursor: z
      .string()
      .meta({
        description:
          'Cursor to fetch more data if available or continue the polling process if required',
        examples: ['aGVsbG8hIGlzIGl0IG1lIHlvdSBhcmUgbG9va2luZyBmb3IK'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Cursor' })

export type CursorSchema = z.infer<typeof CursorSchema>

export const CursorCollectionSchema = z
  .intersection(
    CursorSchema,
    z.object({
      has_more: z
        .boolean()
        .meta({
          description:
            'Whether there may still be more data to fetch using the returned cursor. If true, the subsequent request could still be empty.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Common cursor properties for collection responses' })

export type CursorCollectionSchema = z.infer<typeof CursorCollectionSchema>

export const DateTimeRFC3339Schema = z.iso
  .datetime({ offset: true })
  .meta({ examples: ['2020-06-11T16:32:50-03:00'] })

export type DateTimeRFC3339Schema = z.infer<typeof DateTimeRFC3339Schema>

export const DetailsSchema = z
  .object({
    value: z
      .string()
      .meta({
        description:
          'For firewall prevented sign-ins, the value is the chosen continent, country, etc. that blocked the sign-in attempt',
        examples: ['Europe'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Additional information about the sign-in attempt' })

export type DetailsSchema = z.infer<typeof DetailsSchema>

export const ErrorSchema = z.object({
  Error: z
    .object({ Message: z.string().meta({ description: 'The error message.' }).exactOptional() })
    .exactOptional(),
})

export type ErrorSchema = z.infer<typeof ErrorSchema>

export const IntrospectionSchema = z.object({
  Features: z
    .array(z.string())
    .meta({ examples: [['itemusages', 'signinattempts']] })
    .exactOptional(),
  IssuedAt: DateTimeRFC3339Schema.exactOptional(),
  UUID: z.string().exactOptional(),
})

export type IntrospectionSchema = z.infer<typeof IntrospectionSchema>

export const UUIDSchema = z.string().meta({ examples: ['56YE2TYN2VFYRLNSHKPW5NVT5E'] })

export type UUIDSchema = z.infer<typeof UUIDSchema>

export const UserSchema = z
  .object({
    email: z.email().exactOptional(),
    name: z
      .string()
      .meta({ description: 'Full name', examples: ["Jack O'Neill"] })
      .exactOptional(),
    uuid: UUIDSchema.exactOptional(),
  })
  .meta({ description: 'User object' })

export type UserSchema = z.infer<typeof UserSchema>

export const ItemUsageSchema = z
  .object({
    action: ActionSchema.exactOptional(),
    client: ClientSchema.exactOptional(),
    item_uuid: UUIDSchema.exactOptional(),
    timestamp: DateTimeRFC3339Schema.exactOptional(),
    used_version: z.int().exactOptional(),
    user: UserSchema.exactOptional(),
    uuid: UUIDSchema.exactOptional(),
    vault_uuid: UUIDSchema.exactOptional(),
  })
  .meta({ description: 'A single item usage object' })

export type ItemUsageSchema = z.infer<typeof ItemUsageSchema>

export const ItemUsageItemsSchema = z
  .intersection(
    z.object({ items: z.array(ItemUsageSchema).exactOptional() }),
    CursorCollectionSchema,
  )
  .meta({ description: 'An object wrapping cursor properties and a list of items usages' })

export type ItemUsageItemsSchema = z.infer<typeof ItemUsageItemsSchema>

export const ResetCursorSchema = z
  .object({
    end_time: DateTimeRFC3339Schema.exactOptional(),
    limit: z.number().min(1).max(1000).exactOptional(),
    start_time: DateTimeRFC3339Schema.exactOptional(),
  })
  .meta({ description: 'Reset cursor' })

export type ResetCursorSchema = z.infer<typeof ResetCursorSchema>

export const SignInAttemptSchema = z
  .object({
    category: z
      .enum([
        'success',
        'credentials_failed',
        'mfa_failed',
        'modern_version_failed',
        'firewall_failed',
        'firewall_reported_success',
      ])
      .meta({ examples: ['firewall_failed'] })
      .exactOptional(),
    client: ClientSchema.exactOptional(),
    country: z
      .string()
      .meta({ description: 'Country ISO Code', examples: ['France'] })
      .exactOptional(),
    details: DetailsSchema.exactOptional(),
    session_uuid: UUIDSchema.exactOptional(),
    target_user: UserSchema.exactOptional(),
    timestamp: DateTimeRFC3339Schema.exactOptional(),
    type: z
      .enum([
        'credentials_ok',
        'mfa_ok',
        'password_secret_bad',
        'mfa_missing',
        'totp_disabled',
        'totp_bad',
        'totp_timeout',
        'u2f_disabled',
        'u2f_bad',
        'u2f_timout',
        'duo_disabled',
        'duo_bad',
        'duo_timeout',
        'duo_native_bad',
        'platform_secret_disabled',
        'platform_secret_bad',
        'platform_secret_proxy',
        'code_disabled',
        'code_bad',
        'code_timeout',
        'ip_blocked',
        'continent_blocked',
        'country_blocked',
        'anonymous_blocked',
        'all_blocked',
        'modern_version_missing',
        'modern_version_old',
      ])
      .meta({ examples: ['continent_blocked'] })
      .exactOptional(),
    uuid: UUIDSchema.exactOptional(),
  })
  .meta({ description: 'A single sign-in attempt object' })

export type SignInAttemptSchema = z.infer<typeof SignInAttemptSchema>

export const SignInAttemptItemsSchema = z
  .intersection(
    z.object({ items: z.array(SignInAttemptSchema).exactOptional() }),
    CursorCollectionSchema,
  )
  .meta({ description: 'An object wrapping cursor properties and a list of sign-in attempts' })

export type SignInAttemptItemsSchema = z.infer<typeof SignInAttemptItemsSchema>
