import * as z from 'zod'

export const AccountActivitySchema = z
  .object({
    activityLevel: z
      .enum([
        'ACTIVITY_LEVEL_UNSPECIFIED',
        'UNEVALUATED',
        'UNUSUAL',
        'UNKNOWN',
        'TYPICAL_BASIC',
        'TYPICAL_STRONG',
      ])
      .meta({ description: 'Required. Indicates the activity level of the account.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains a signal helping apps differentiating between likely genuine users and likely non-genuine traffic (such as accounts being used for fraud, accounts used by automated traffic, or accounts used in device farms) based on the presence and volume of Play store activity.',
  })

export type AccountActivitySchema = z.infer<typeof AccountActivitySchema>

export const AccountDetailsSchema = z
  .object({
    accountActivity: AccountActivitySchema.meta({
      description: 'Details about the account activity for the user in the scope.',
    }).exactOptional(),
    appLicensingVerdict: z
      .enum(['UNKNOWN', 'LICENSED', 'UNLICENSED', 'UNEVALUATED'])
      .meta({
        description:
          'Required. Details about the licensing status of the user for the app in the scope.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the account information such as the licensing status for the user in the scope.',
  })

export type AccountDetailsSchema = z.infer<typeof AccountDetailsSchema>

export const AppIntegritySchema = z
  .object({
    appRecognitionVerdict: z
      .enum(['UNKNOWN', 'PLAY_RECOGNIZED', 'UNRECOGNIZED_VERSION', 'UNEVALUATED'])
      .meta({ description: 'Required. Details about the app recognition verdict' })
      .exactOptional(),
    certificateSha256Digest: z
      .array(z.string())
      .meta({
        description:
          "The SHA256 hash of the requesting app's signing certificates (base64 web-safe encoded). Set iff app_recognition_verdict != UNEVALUATED.",
      })
      .exactOptional(),
    packageName: z
      .string()
      .meta({
        description:
          'Package name of the application under attestation. Set iff app_recognition_verdict != UNEVALUATED.',
      })
      .exactOptional(),
    versionCode: z
      .string()
      .meta({
        description:
          'Version code of the application. Set iff app_recognition_verdict != UNEVALUATED.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains the application integrity information.' })

export type AppIntegritySchema = z.infer<typeof AppIntegritySchema>

export const DecodeIntegrityTokenRequestSchema = z
  .object({
    integrityToken: z.string().meta({ description: 'Encoded integrity token.' }).exactOptional(),
  })
  .meta({ description: 'Request to decode the integrity token.' })

export type DecodeIntegrityTokenRequestSchema = z.infer<typeof DecodeIntegrityTokenRequestSchema>

export const DeviceIntegritySchema = z
  .object({
    deviceRecognitionVerdict: z
      .array(
        z.enum([
          'UNKNOWN',
          'MEETS_BASIC_INTEGRITY',
          'MEETS_DEVICE_INTEGRITY',
          'MEETS_STRONG_INTEGRITY',
          'MEETS_VIRTUAL_INTEGRITY',
        ]),
      )
      .meta({ description: 'Details about the integrity of the device the app is running on' })
      .exactOptional(),
  })
  .meta({ description: 'Contains the device attestation information.' })

export type DeviceIntegritySchema = z.infer<typeof DeviceIntegritySchema>

export const RequestDetailsSchema = z
  .object({
    nonce: z
      .string()
      .meta({
        description: 'Nonce that was provided in the request (which is base64 web-safe no-wrap).',
      })
      .exactOptional(),
    requestHash: z
      .string()
      .meta({ description: 'Request hash that was provided in the request.' })
      .exactOptional(),
    requestPackageName: z
      .string()
      .meta({
        description:
          'Required. Application package name this attestation was requested for. Note: This field makes no guarantees or promises on the caller integrity. For details on application integrity, check application_integrity.',
      })
      .exactOptional(),
    timestampMillis: z
      .string()
      .meta({
        description: 'Required. Timestamp, in milliseconds, of the integrity application request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains the integrity request information.' })

export type RequestDetailsSchema = z.infer<typeof RequestDetailsSchema>

export const TestingDetailsSchema = z
  .object({
    isTestingResponse: z
      .boolean()
      .meta({
        description:
          'Required. Indicates that the information contained in this payload is a testing response that is statically overridden for a tester.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains additional information generated for testing responses.' })

export type TestingDetailsSchema = z.infer<typeof TestingDetailsSchema>

export const TokenPayloadExternalSchema = z
  .object({
    accountDetails: AccountDetailsSchema.meta({
      description: 'Required. Details about the Play Store account.',
    }).exactOptional(),
    appIntegrity: AppIntegritySchema.meta({
      description: 'Required. Details about the application integrity.',
    }).exactOptional(),
    deviceIntegrity: DeviceIntegritySchema.meta({
      description: 'Required. Details about the device integrity.',
    }).exactOptional(),
    requestDetails: RequestDetailsSchema.meta({
      description: 'Required. Details about the integrity request.',
    }).exactOptional(),
    testingDetails: TestingDetailsSchema.meta({
      description:
        'Indicates that this payload is generated for testing purposes and contains any additional data that is linked with testing status.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Contains basic app information and integrity signals like device attestation and licensing details.',
  })

export type TokenPayloadExternalSchema = z.infer<typeof TokenPayloadExternalSchema>

export const DecodeIntegrityTokenResponseSchema = z
  .object({
    tokenPayloadExternal: TokenPayloadExternalSchema.meta({
      description: 'Plain token payload generated from the decoded integrity token.',
    }).exactOptional(),
  })
  .meta({ description: 'Response containing the decoded integrity payload.' })

export type DecodeIntegrityTokenResponseSchema = z.infer<typeof DecodeIntegrityTokenResponseSchema>
