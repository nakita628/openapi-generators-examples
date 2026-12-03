import { Schema } from 'effect'

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type EmptySchema = Schema.Schema.Type<typeof EmptySchema>

export const PosixAccountSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A POSIX account identifier.',
      readOnly: true,
    }),
  ),
  gecos: Schema.optionalKey(
    Schema.String.annotate({ description: 'The GECOS (user information) entry for this account.' }),
  ),
  gid: Schema.optionalKey(Schema.String.annotate({ description: 'The default group ID.' })),
  homeDirectory: Schema.optionalKey(
    Schema.String.annotate({ description: 'The path to the home directory for this account.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The canonical resource name.',
      readOnly: true,
    }),
  ),
  operatingSystemType: Schema.optionalKey(
    Schema.Literals(['OPERATING_SYSTEM_TYPE_UNSPECIFIED', 'LINUX', 'WINDOWS']).annotate({
      description: 'The operating system type where this account applies.',
    }),
  ),
  primary: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Only one POSIX account can be marked as primary.' }),
  ),
  shell: Schema.optionalKey(
    Schema.String.annotate({ description: 'The path to the logic shell for this account.' }),
  ),
  systemId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'System identifier for which account the username or uid applies to. By default, the empty value is used.',
    }),
  ),
  uid: Schema.optionalKey(Schema.String.annotate({ description: 'The user ID.' })),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'The username of the POSIX account.' }),
  ),
}).annotate({ description: 'The POSIX account information associated with a Google account.' })

export type PosixAccountSchema = Schema.Schema.Type<typeof PosixAccountSchema>

export const UniversalTwoFactorSchema = Schema.Struct({
  appId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Application ID for the U2F protocol.' }),
  ),
}).annotate({ description: 'Security key information specific to the U2F protocol.' })

export type UniversalTwoFactorSchema = Schema.Schema.Type<typeof UniversalTwoFactorSchema>

export const WebAuthnSchema = Schema.Struct({
  rpId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Relying party ID for Web Authentication.' }),
  ),
}).annotate({
  description: 'Security key information specific to the Web Authentication protocol.',
})

export type WebAuthnSchema = Schema.Schema.Type<typeof WebAuthnSchema>

export const SecurityKeySchema = Schema.Struct({
  privateKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hardware-backed private key text in SSH format.' }),
  ),
  publicKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Public key text in SSH format, defined by [RFC4253]("https://www.ietf.org/rfc/rfc4253.txt") section 6.6.',
    }),
  ),
  universalTwoFactor: Schema.optionalKey(
    UniversalTwoFactorSchema.annotate({ description: 'The U2F protocol type.' }),
  ),
  webAuthn: Schema.optionalKey(
    WebAuthnSchema.annotate({ description: 'The Web Authentication protocol type.' }),
  ),
}).annotate({ description: 'The credential information for a Google registered security key.' })

export type SecurityKeySchema = Schema.Schema.Type<typeof SecurityKeySchema>

export const SshPublicKeySchema = Schema.Struct({
  expirationTimeUsec: Schema.optionalKey(
    Schema.String.annotate({ description: 'An expiration time in microseconds since epoch.' }),
  ),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The SHA-256 fingerprint of the SSH public key.',
      readOnly: true,
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Public key text in SSH format, defined by RFC4253 section 6.6.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The canonical resource name.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The SSH public key information associated with a Google account.' })

export type SshPublicKeySchema = Schema.Schema.Type<typeof SshPublicKeySchema>

export const LoginProfileSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Required. A unique user ID.' })),
  posixAccounts: Schema.optionalKey(
    Schema.Array(PosixAccountSchema).annotate({
      description: 'The list of POSIX accounts associated with the user.',
    }),
  ),
  securityKeys: Schema.optionalKey(
    Schema.Array(SecurityKeySchema).annotate({
      description: 'The registered security key credentials for a user.',
    }),
  ),
  sshPublicKeys: Schema.optionalKey(
    Schema.Record(Schema.String, SshPublicKeySchema).annotate({
      description: 'A map from SSH public key fingerprint to the associated key object.',
    }),
  ),
}).annotate({
  description:
    'The user profile information used for logging in to a virtual machine on Google Compute Engine.',
})

export type LoginProfileSchema = Schema.Schema.Type<typeof LoginProfileSchema>

export const ImportSshPublicKeyResponseSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.String.annotate({ description: 'Detailed information about import results.' }),
  ),
  loginProfile: Schema.optionalKey(
    LoginProfileSchema.annotate({ description: 'The login profile information for the user.' }),
  ),
}).annotate({ description: 'A response message for importing an SSH public key.' })

export type ImportSshPublicKeyResponseSchema = Schema.Schema.Type<
  typeof ImportSshPublicKeyResponseSchema
>
