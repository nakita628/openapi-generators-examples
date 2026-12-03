import * as z from 'zod'

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type EmptySchema = z.infer<typeof EmptySchema>

export const PosixAccountSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'Output only. A POSIX account identifier.', readOnly: true })
      .exactOptional(),
    gecos: z
      .string()
      .meta({ description: 'The GECOS (user information) entry for this account.' })
      .exactOptional(),
    gid: z.string().meta({ description: 'The default group ID.' }).exactOptional(),
    homeDirectory: z
      .string()
      .meta({ description: 'The path to the home directory for this account.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The canonical resource name.', readOnly: true })
      .exactOptional(),
    operatingSystemType: z
      .enum(['OPERATING_SYSTEM_TYPE_UNSPECIFIED', 'LINUX', 'WINDOWS'])
      .meta({ description: 'The operating system type where this account applies.' })
      .exactOptional(),
    primary: z
      .boolean()
      .meta({ description: 'Only one POSIX account can be marked as primary.' })
      .exactOptional(),
    shell: z
      .string()
      .meta({ description: 'The path to the logic shell for this account.' })
      .exactOptional(),
    systemId: z
      .string()
      .meta({
        description:
          'System identifier for which account the username or uid applies to. By default, the empty value is used.',
      })
      .exactOptional(),
    uid: z.string().meta({ description: 'The user ID.' }).exactOptional(),
    username: z
      .string()
      .meta({ description: 'The username of the POSIX account.' })
      .exactOptional(),
  })
  .meta({ description: 'The POSIX account information associated with a Google account.' })

export type PosixAccountSchema = z.infer<typeof PosixAccountSchema>

export const UniversalTwoFactorSchema = z
  .object({
    appId: z.string().meta({ description: 'Application ID for the U2F protocol.' }).exactOptional(),
  })
  .meta({ description: 'Security key information specific to the U2F protocol.' })

export type UniversalTwoFactorSchema = z.infer<typeof UniversalTwoFactorSchema>

export const WebAuthnSchema = z
  .object({
    rpId: z
      .string()
      .meta({ description: 'Relying party ID for Web Authentication.' })
      .exactOptional(),
  })
  .meta({ description: 'Security key information specific to the Web Authentication protocol.' })

export type WebAuthnSchema = z.infer<typeof WebAuthnSchema>

export const SecurityKeySchema = z
  .object({
    privateKey: z
      .string()
      .meta({ description: 'Hardware-backed private key text in SSH format.' })
      .exactOptional(),
    publicKey: z
      .string()
      .meta({
        description:
          'Public key text in SSH format, defined by [RFC4253]("https://www.ietf.org/rfc/rfc4253.txt") section 6.6.',
      })
      .exactOptional(),
    universalTwoFactor: UniversalTwoFactorSchema.meta({
      description: 'The U2F protocol type.',
    }).exactOptional(),
    webAuthn: WebAuthnSchema.meta({
      description: 'The Web Authentication protocol type.',
    }).exactOptional(),
  })
  .meta({ description: 'The credential information for a Google registered security key.' })

export type SecurityKeySchema = z.infer<typeof SecurityKeySchema>

export const SshPublicKeySchema = z
  .object({
    expirationTimeUsec: z
      .string()
      .meta({ description: 'An expiration time in microseconds since epoch.' })
      .exactOptional(),
    fingerprint: z
      .string()
      .meta({
        description: 'Output only. The SHA-256 fingerprint of the SSH public key.',
        readOnly: true,
      })
      .exactOptional(),
    key: z
      .string()
      .meta({ description: 'Public key text in SSH format, defined by RFC4253 section 6.6.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The canonical resource name.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The SSH public key information associated with a Google account.' })

export type SshPublicKeySchema = z.infer<typeof SshPublicKeySchema>

export const LoginProfileSchema = z
  .object({
    name: z.string().meta({ description: 'Required. A unique user ID.' }).exactOptional(),
    posixAccounts: z
      .array(PosixAccountSchema)
      .meta({ description: 'The list of POSIX accounts associated with the user.' })
      .exactOptional(),
    securityKeys: z
      .array(SecurityKeySchema)
      .meta({ description: 'The registered security key credentials for a user.' })
      .exactOptional(),
    sshPublicKeys: z
      .record(z.string(), SshPublicKeySchema)
      .meta({ description: 'A map from SSH public key fingerprint to the associated key object.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The user profile information used for logging in to a virtual machine on Google Compute Engine.',
  })

export type LoginProfileSchema = z.infer<typeof LoginProfileSchema>

export const ImportSshPublicKeyResponseSchema = z
  .object({
    details: z
      .string()
      .meta({ description: 'Detailed information about import results.' })
      .exactOptional(),
    loginProfile: LoginProfileSchema.meta({
      description: 'The login profile information for the user.',
    }).exactOptional(),
  })
  .meta({ description: 'A response message for importing an SSH public key.' })

export type ImportSshPublicKeyResponseSchema = z.infer<typeof ImportSshPublicKeyResponseSchema>
