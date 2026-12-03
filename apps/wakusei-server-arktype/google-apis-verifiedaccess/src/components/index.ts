import { type } from 'arktype'

export const ChallengeSchema = type({
  'alternativeChallenge?': type('string').describe(
    'Challenge generated with the old signing key, the bytes representation of SignedData (this will only be present during key rotation).',
  ),
  'challenge?': type('string').describe(
    'Generated challenge, the bytes representation of SignedData.',
  ),
}).describe('Result message for VerifiedAccess.GenerateChallenge.')

export type ChallengeSchema = typeof ChallengeSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type EmptySchema = typeof EmptySchema.infer

export const VerifyChallengeResponseRequestSchema = type({
  'challengeResponse?': type('string').describe(
    'Required. The generated response to the challenge, the bytes representation of SignedData.',
  ),
  'expectedIdentity?': type('string').describe(
    "Optional. Service can optionally provide identity information about the device or user associated with the key. For an EMK, this value is the enrolled domain. For an EUK, this value is the user's email address. If present, this value will be checked against contents of the response, and verification will fail if there is no match.",
  ),
}).describe('Signed ChallengeResponse.')

export type VerifyChallengeResponseRequestSchema = typeof VerifyChallengeResponseRequestSchema.infer

export const VerifyChallengeResponseResultSchema = type({
  'customerId?': type('string').describe(
    'Unique customer id that this device belongs to, as defined by the Google Admin SDK at https://developers.google.com/admin-sdk/directory/v1/guides/manage-customers',
  ),
  'devicePermanentId?': type('string').describe(
    'Device permanent id is returned in this field (for the machine response only).',
  ),
  'deviceSignal?': type('string').describe('Device signal in json string representation.'),
  'keyTrustLevel?': type(
    "'KEY_TRUST_LEVEL_UNSPECIFIED' | 'CHROME_OS_VERIFIED_MODE' | 'CHROME_OS_DEVELOPER_MODE' | 'CHROME_BROWSER_HW_KEY' | 'CHROME_BROWSER_OS_KEY'",
  ).describe('Device attested key trust level.'),
  'signedPublicKeyAndChallenge?': type('string').describe(
    'Certificate Signing Request (in the SPKAC format, base64 encoded) is returned in this field. This field will be set only if device has included CSR in its challenge response. (the option to include CSR is now available for both user and machine responses)',
  ),
  'virtualDeviceId?': type('string').describe(
    'Virtual device id of the device. The definition of virtual device id is platform-specific.',
  ),
}).describe('Result message for VerifiedAccess.VerifyChallengeResponse.')

export type VerifyChallengeResponseResultSchema = typeof VerifyChallengeResponseResultSchema.infer
