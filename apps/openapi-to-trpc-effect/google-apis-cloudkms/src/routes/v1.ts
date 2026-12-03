import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AsymmetricDecryptResponseSchema,
  AsymmetricSignResponseSchema,
  CryptoKeySchema,
  CryptoKeyVersionSchema,
  CryptoKeyVersionTemplateSchema,
  DecryptResponseSchema,
  DigestSchema,
  EkmConnectionSchema,
  EncryptResponseSchema,
  ExternalProtectionLevelOptionsSchema,
  GenerateRandomBytesResponseSchema,
  ImportJobSchema,
  KeyOperationAttestationSchema,
  KeyRingSchema,
  ListCryptoKeyVersionsResponseSchema,
  ListCryptoKeysResponseSchema,
  ListEkmConnectionsResponseSchema,
  ListImportJobsResponseSchema,
  ListKeyRingsResponseSchema,
  ListLocationsResponseSchema,
  MacSignResponseSchema,
  MacVerifyResponseSchema,
  PolicySchema,
  PublicKeySchema,
  ServiceResolverSchema,
  TestIamPermissionsResponseSchema,
  VerifyConnectivityResponseSchema,
  WrappingPublicKeySchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1LocationGenerateRandomBytes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          location: Schema.String,
          lengthBytes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The length in bytes of the amount of randomness to retrieve. Minimum 8 bytes, maximum 1024 bytes.',
            }),
          ),
          protectionLevel: Schema.optionalKey(
            Schema.Literals([
              'PROTECTION_LEVEL_UNSPECIFIED',
              'SOFTWARE',
              'HSM',
              'EXTERNAL',
              'EXTERNAL_VPC',
            ]).annotate({
              description:
                'The ProtectionLevel to use when generating the random data. Currently, only HSM protection level is supported.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenerateRandomBytesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          algorithm: Schema.optionalKey(
            Schema.Literals([
              'CRYPTO_KEY_VERSION_ALGORITHM_UNSPECIFIED',
              'GOOGLE_SYMMETRIC_ENCRYPTION',
              'RSA_SIGN_PSS_2048_SHA256',
              'RSA_SIGN_PSS_3072_SHA256',
              'RSA_SIGN_PSS_4096_SHA256',
              'RSA_SIGN_PSS_4096_SHA512',
              'RSA_SIGN_PKCS1_2048_SHA256',
              'RSA_SIGN_PKCS1_3072_SHA256',
              'RSA_SIGN_PKCS1_4096_SHA256',
              'RSA_SIGN_PKCS1_4096_SHA512',
              'RSA_SIGN_RAW_PKCS1_2048',
              'RSA_SIGN_RAW_PKCS1_3072',
              'RSA_SIGN_RAW_PKCS1_4096',
              'RSA_DECRYPT_OAEP_2048_SHA256',
              'RSA_DECRYPT_OAEP_3072_SHA256',
              'RSA_DECRYPT_OAEP_4096_SHA256',
              'RSA_DECRYPT_OAEP_4096_SHA512',
              'RSA_DECRYPT_OAEP_2048_SHA1',
              'RSA_DECRYPT_OAEP_3072_SHA1',
              'RSA_DECRYPT_OAEP_4096_SHA1',
              'EC_SIGN_P256_SHA256',
              'EC_SIGN_P384_SHA384',
              'EC_SIGN_SECP256K1_SHA256',
              'HMAC_SHA256',
              'HMAC_SHA1',
              'HMAC_SHA384',
              'HMAC_SHA512',
              'HMAC_SHA224',
              'EXTERNAL_SYMMETRIC_ENCRYPTION',
            ]).annotate({
              description:
                'Output only. The CryptoKeyVersionAlgorithm that this CryptoKeyVersion supports.',
              readOnly: true,
            }),
          ),
          attestation: Schema.optionalKey(
            KeyOperationAttestationSchema.annotate({
              description:
                'Output only. Statement that was generated and signed by the HSM at key creation time. Use this statement to verify attributes of the key as stored on the HSM, independently of Google. Only provided for key versions with protection_level HSM.',
              readOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time at which this CryptoKeyVersion was created.',
              readOnly: true,
            }),
          ),
          destroyEventTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. The time this CryptoKeyVersion's key material was destroyed. Only present if state is DESTROYED.",
              readOnly: true,
            }),
          ),
          destroyTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. The time this CryptoKeyVersion's key material is scheduled for destruction. Only present if state is DESTROY_SCHEDULED.",
              readOnly: true,
            }),
          ),
          externalDestructionFailureReason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The root cause of the most recent external destruction failure. Only present if state is EXTERNAL_DESTRUCTION_FAILED.',
              readOnly: true,
            }),
          ),
          externalProtectionLevelOptions: Schema.optionalKey(
            ExternalProtectionLevelOptionsSchema.annotate({
              description:
                'ExternalProtectionLevelOptions stores a group of additional fields for configuring a CryptoKeyVersion that are specific to the EXTERNAL protection level and EXTERNAL_VPC protection levels.',
            }),
          ),
          generateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. The time this CryptoKeyVersion's key material was generated.",
              readOnly: true,
            }),
          ),
          generationFailureReason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The root cause of the most recent generation failure. Only present if state is GENERATION_FAILED.',
              readOnly: true,
            }),
          ),
          importFailureReason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The root cause of the most recent import failure. Only present if state is IMPORT_FAILED.',
              readOnly: true,
            }),
          ),
          importJob: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The name of the ImportJob used in the most recent import of this CryptoKeyVersion. Only present if the underlying key material was imported.',
              readOnly: true,
            }),
          ),
          importTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. The time at which this CryptoKeyVersion's key material was most recently imported.",
              readOnly: true,
            }),
          ),
          protectionLevel: Schema.optionalKey(
            Schema.Literals([
              'PROTECTION_LEVEL_UNSPECIFIED',
              'SOFTWARE',
              'HSM',
              'EXTERNAL',
              'EXTERNAL_VPC',
            ]).annotate({
              description:
                'Output only. The ProtectionLevel describing how crypto operations are performed with this CryptoKeyVersion.',
              readOnly: true,
            }),
          ),
          reimportEligible: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Whether or not this key version is eligible for reimport, by being specified as a target in ImportCryptoKeyVersionRequest.crypto_key_version.',
              readOnly: true,
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'CRYPTO_KEY_VERSION_STATE_UNSPECIFIED',
              'PENDING_GENERATION',
              'ENABLED',
              'DISABLED',
              'DESTROYED',
              'DESTROY_SCHEDULED',
              'PENDING_IMPORT',
              'IMPORT_FAILED',
              'GENERATION_FAILED',
              'PENDING_EXTERNAL_DESTRUCTION',
              'EXTERNAL_DESTRUCTION_FAILED',
            ]).annotate({ description: 'The current state of the CryptoKeyVersion.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CryptoKeyVersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListLocationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NamePublicKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameAsymmetricDecrypt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          ciphertext: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The data encrypted with the named CryptoKeyVersion's public key using OAEP.",
            }),
          ),
          ciphertextCrc32c: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. An optional CRC32C checksum of the AsymmetricDecryptRequest.ciphertext. If specified, KeyManagementService will verify the integrity of the received AsymmetricDecryptRequest.ciphertext using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(AsymmetricDecryptRequest.ciphertext) is equal to AsymmetricDecryptRequest.ciphertext_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsymmetricDecryptResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameAsymmetricSign: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          data: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Optional. The data to sign. It can't be supplied if AsymmetricSignRequest.digest is supplied.",
            }),
          ),
          dataCrc32c: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. An optional CRC32C checksum of the AsymmetricSignRequest.data. If specified, KeyManagementService will verify the integrity of the received AsymmetricSignRequest.data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(AsymmetricSignRequest.data) is equal to AsymmetricSignRequest.data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
            }),
          ),
          digest: Schema.optionalKey(
            DigestSchema.annotate({
              description:
                "Optional. The digest of the data to sign. The digest must be produced with the same digest algorithm as specified by the key version's algorithm. This field may not be supplied if AsymmetricSignRequest.data is supplied.",
            }),
          ),
          digestCrc32c: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. An optional CRC32C checksum of the AsymmetricSignRequest.digest. If specified, KeyManagementService will verify the integrity of the received AsymmetricSignRequest.digest using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(AsymmetricSignRequest.digest) is equal to AsymmetricSignRequest.digest_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsymmetricSignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameDecrypt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          additionalAuthenticatedData: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. Optional data that must match the data originally supplied in EncryptRequest.additional_authenticated_data.',
            }),
          ),
          additionalAuthenticatedDataCrc32c: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. An optional CRC32C checksum of the DecryptRequest.additional_authenticated_data. If specified, KeyManagementService will verify the integrity of the received DecryptRequest.additional_authenticated_data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(DecryptRequest.additional_authenticated_data) is equal to DecryptRequest.additional_authenticated_data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
            }),
          ),
          ciphertext: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The encrypted data originally returned in EncryptResponse.ciphertext.',
            }),
          ),
          ciphertextCrc32c: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. An optional CRC32C checksum of the DecryptRequest.ciphertext. If specified, KeyManagementService will verify the integrity of the received DecryptRequest.ciphertext using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(DecryptRequest.ciphertext) is equal to DecryptRequest.ciphertext_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DecryptResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameDestroy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CryptoKeyVersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameEncrypt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          additionalAuthenticatedData: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Optional. Optional data that, if specified, must also be provided during decryption through DecryptRequest.additional_authenticated_data. The maximum size depends on the key version's protection_level. For SOFTWARE, EXTERNAL, and EXTERNAL_VPC keys the AAD must be no larger than 64KiB. For HSM keys, the combined length of the plaintext and additional_authenticated_data fields must be no larger than 8KiB.",
            }),
          ),
          additionalAuthenticatedDataCrc32c: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. An optional CRC32C checksum of the EncryptRequest.additional_authenticated_data. If specified, KeyManagementService will verify the integrity of the received EncryptRequest.additional_authenticated_data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(EncryptRequest.additional_authenticated_data) is equal to EncryptRequest.additional_authenticated_data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
            }),
          ),
          plaintext: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The data to encrypt. Must be no larger than 64KiB. The maximum size depends on the key version's protection_level. For SOFTWARE, EXTERNAL, and EXTERNAL_VPC keys, the plaintext must be no larger than 64KiB. For HSM keys, the combined length of the plaintext and additional_authenticated_data fields must be no larger than 8KiB.",
            }),
          ),
          plaintextCrc32c: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. An optional CRC32C checksum of the EncryptRequest.plaintext. If specified, KeyManagementService will verify the integrity of the received EncryptRequest.plaintext using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(EncryptRequest.plaintext) is equal to EncryptRequest.plaintext_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EncryptResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameMacSign: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          data: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The data to sign. The MAC tag is computed over this data field based on the specific algorithm.',
            }),
          ),
          dataCrc32c: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. An optional CRC32C checksum of the MacSignRequest.data. If specified, KeyManagementService will verify the integrity of the received MacSignRequest.data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(MacSignRequest.data) is equal to MacSignRequest.data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MacSignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameMacVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          data: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The data used previously as a MacSignRequest.data to generate the MAC tag.',
            }),
          ),
          dataCrc32c: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. An optional CRC32C checksum of the MacVerifyRequest.data. If specified, KeyManagementService will verify the integrity of the received MacVerifyRequest.data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(MacVerifyRequest.data) is equal to MacVerifyRequest.data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
            }),
          ),
          mac: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required. The signature to verify.' }),
          ),
          macCrc32c: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. An optional CRC32C checksum of the MacVerifyRequest.mac. If specified, KeyManagementService will verify the integrity of the received MacVerifyRequest.mac using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(MacVerifyRequest.tag) is equal to MacVerifyRequest.mac_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MacVerifyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CryptoKeyVersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameUpdatePrimaryVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          cryptoKeyVersionId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The id of the child CryptoKeyVersion to use as primary.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CryptoKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameVerifyConnectivity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VerifyConnectivityResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentCryptoKeyVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(
            Schema.Literals(['CRYPTO_KEY_VERSION_VIEW_UNSPECIFIED', 'FULL']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCryptoKeyVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentCryptoKeyVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          algorithm: Schema.optionalKey(
            Schema.Literals([
              'CRYPTO_KEY_VERSION_ALGORITHM_UNSPECIFIED',
              'GOOGLE_SYMMETRIC_ENCRYPTION',
              'RSA_SIGN_PSS_2048_SHA256',
              'RSA_SIGN_PSS_3072_SHA256',
              'RSA_SIGN_PSS_4096_SHA256',
              'RSA_SIGN_PSS_4096_SHA512',
              'RSA_SIGN_PKCS1_2048_SHA256',
              'RSA_SIGN_PKCS1_3072_SHA256',
              'RSA_SIGN_PKCS1_4096_SHA256',
              'RSA_SIGN_PKCS1_4096_SHA512',
              'RSA_SIGN_RAW_PKCS1_2048',
              'RSA_SIGN_RAW_PKCS1_3072',
              'RSA_SIGN_RAW_PKCS1_4096',
              'RSA_DECRYPT_OAEP_2048_SHA256',
              'RSA_DECRYPT_OAEP_3072_SHA256',
              'RSA_DECRYPT_OAEP_4096_SHA256',
              'RSA_DECRYPT_OAEP_4096_SHA512',
              'RSA_DECRYPT_OAEP_2048_SHA1',
              'RSA_DECRYPT_OAEP_3072_SHA1',
              'RSA_DECRYPT_OAEP_4096_SHA1',
              'EC_SIGN_P256_SHA256',
              'EC_SIGN_P384_SHA384',
              'EC_SIGN_SECP256K1_SHA256',
              'HMAC_SHA256',
              'HMAC_SHA1',
              'HMAC_SHA384',
              'HMAC_SHA512',
              'HMAC_SHA224',
              'EXTERNAL_SYMMETRIC_ENCRYPTION',
            ]).annotate({
              description:
                'Output only. The CryptoKeyVersionAlgorithm that this CryptoKeyVersion supports.',
              readOnly: true,
            }),
          ),
          attestation: Schema.optionalKey(
            KeyOperationAttestationSchema.annotate({
              description:
                'Output only. Statement that was generated and signed by the HSM at key creation time. Use this statement to verify attributes of the key as stored on the HSM, independently of Google. Only provided for key versions with protection_level HSM.',
              readOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time at which this CryptoKeyVersion was created.',
              readOnly: true,
            }),
          ),
          destroyEventTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. The time this CryptoKeyVersion's key material was destroyed. Only present if state is DESTROYED.",
              readOnly: true,
            }),
          ),
          destroyTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. The time this CryptoKeyVersion's key material is scheduled for destruction. Only present if state is DESTROY_SCHEDULED.",
              readOnly: true,
            }),
          ),
          externalDestructionFailureReason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The root cause of the most recent external destruction failure. Only present if state is EXTERNAL_DESTRUCTION_FAILED.',
              readOnly: true,
            }),
          ),
          externalProtectionLevelOptions: Schema.optionalKey(
            ExternalProtectionLevelOptionsSchema.annotate({
              description:
                'ExternalProtectionLevelOptions stores a group of additional fields for configuring a CryptoKeyVersion that are specific to the EXTERNAL protection level and EXTERNAL_VPC protection levels.',
            }),
          ),
          generateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. The time this CryptoKeyVersion's key material was generated.",
              readOnly: true,
            }),
          ),
          generationFailureReason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The root cause of the most recent generation failure. Only present if state is GENERATION_FAILED.',
              readOnly: true,
            }),
          ),
          importFailureReason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The root cause of the most recent import failure. Only present if state is IMPORT_FAILED.',
              readOnly: true,
            }),
          ),
          importJob: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The name of the ImportJob used in the most recent import of this CryptoKeyVersion. Only present if the underlying key material was imported.',
              readOnly: true,
            }),
          ),
          importTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. The time at which this CryptoKeyVersion's key material was most recently imported.",
              readOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The resource name for this CryptoKeyVersion in the format `projects/*/locations/*/keyRings/*/cryptoKeys/*/cryptoKeyVersions/*`.',
              readOnly: true,
            }),
          ),
          protectionLevel: Schema.optionalKey(
            Schema.Literals([
              'PROTECTION_LEVEL_UNSPECIFIED',
              'SOFTWARE',
              'HSM',
              'EXTERNAL',
              'EXTERNAL_VPC',
            ]).annotate({
              description:
                'Output only. The ProtectionLevel describing how crypto operations are performed with this CryptoKeyVersion.',
              readOnly: true,
            }),
          ),
          reimportEligible: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Whether or not this key version is eligible for reimport, by being specified as a target in ImportCryptoKeyVersionRequest.crypto_key_version.',
              readOnly: true,
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'CRYPTO_KEY_VERSION_STATE_UNSPECIFIED',
              'PENDING_GENERATION',
              'ENABLED',
              'DISABLED',
              'DESTROYED',
              'DESTROY_SCHEDULED',
              'PENDING_IMPORT',
              'IMPORT_FAILED',
              'GENERATION_FAILED',
              'PENDING_EXTERNAL_DESTRUCTION',
              'EXTERNAL_DESTRUCTION_FAILED',
            ]).annotate({ description: 'The current state of the CryptoKeyVersion.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CryptoKeyVersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentCryptoKeyVersionsImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          algorithm: Schema.optionalKey(
            Schema.Literals([
              'CRYPTO_KEY_VERSION_ALGORITHM_UNSPECIFIED',
              'GOOGLE_SYMMETRIC_ENCRYPTION',
              'RSA_SIGN_PSS_2048_SHA256',
              'RSA_SIGN_PSS_3072_SHA256',
              'RSA_SIGN_PSS_4096_SHA256',
              'RSA_SIGN_PSS_4096_SHA512',
              'RSA_SIGN_PKCS1_2048_SHA256',
              'RSA_SIGN_PKCS1_3072_SHA256',
              'RSA_SIGN_PKCS1_4096_SHA256',
              'RSA_SIGN_PKCS1_4096_SHA512',
              'RSA_SIGN_RAW_PKCS1_2048',
              'RSA_SIGN_RAW_PKCS1_3072',
              'RSA_SIGN_RAW_PKCS1_4096',
              'RSA_DECRYPT_OAEP_2048_SHA256',
              'RSA_DECRYPT_OAEP_3072_SHA256',
              'RSA_DECRYPT_OAEP_4096_SHA256',
              'RSA_DECRYPT_OAEP_4096_SHA512',
              'RSA_DECRYPT_OAEP_2048_SHA1',
              'RSA_DECRYPT_OAEP_3072_SHA1',
              'RSA_DECRYPT_OAEP_4096_SHA1',
              'EC_SIGN_P256_SHA256',
              'EC_SIGN_P384_SHA384',
              'EC_SIGN_SECP256K1_SHA256',
              'HMAC_SHA256',
              'HMAC_SHA1',
              'HMAC_SHA384',
              'HMAC_SHA512',
              'HMAC_SHA224',
              'EXTERNAL_SYMMETRIC_ENCRYPTION',
            ]).annotate({
              description:
                'Required. The algorithm of the key being imported. This does not need to match the version_template of the CryptoKey this version imports into.',
            }),
          ),
          cryptoKeyVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The optional name of an existing CryptoKeyVersion to target for an import operation. If this field is not present, a new CryptoKeyVersion containing the supplied key material is created. If this field is present, the supplied key material is imported into the existing CryptoKeyVersion. To import into an existing CryptoKeyVersion, the CryptoKeyVersion must be a child of ImportCryptoKeyVersionRequest.parent, have been previously created via ImportCryptoKeyVersion, and be in DESTROYED or IMPORT_FAILED state. The key material and algorithm must match the previous CryptoKeyVersion exactly if the CryptoKeyVersion has ever contained key material.',
            }),
          ),
          importJob: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The name of the ImportJob that was used to wrap this key material.',
            }),
          ),
          rsaAesWrappedKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. This field has the same meaning as wrapped_key. Prefer to use that field in new work. Either that field or this field (but not both) must be specified.',
            }),
          ),
          wrappedKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The wrapped key material to import. Before wrapping, key material must be formatted. If importing symmetric key material, the expected key material format is plain bytes. If importing asymmetric key material, the expected key material format is PKCS#8-encoded DER (the PrivateKeyInfo structure from RFC 5208). When wrapping with import methods (RSA_OAEP_3072_SHA1_AES_256 or RSA_OAEP_4096_SHA1_AES_256 or RSA_OAEP_3072_SHA256_AES_256 or RSA_OAEP_4096_SHA256_AES_256), this field must contain the concatenation of: 1. An ephemeral AES-256 wrapping key wrapped with the public_key using RSAES-OAEP with SHA-1/SHA-256, MGF1 with SHA-1/SHA-256, and an empty label. 2. The formatted key to be imported, wrapped with the ephemeral AES-256 key using AES-KWP (RFC 5649). This format is the same as the format produced by PKCS#11 mechanism CKM_RSA_AES_KEY_WRAP. When wrapping with import methods (RSA_OAEP_3072_SHA256 or RSA_OAEP_4096_SHA256), this field must contain the formatted key to be imported, wrapped with the public_key using RSAES-OAEP with SHA-256, MGF1 with SHA-256, and an empty label.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CryptoKeyVersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentCryptoKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          versionView: Schema.optionalKey(
            Schema.Literals(['CRYPTO_KEY_VERSION_VIEW_UNSPECIFIED', 'FULL']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCryptoKeysResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentCryptoKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          cryptoKeyId: Schema.optionalKey(Schema.String),
          skipInitialVersionCreation: Schema.optionalKey(Schema.Boolean),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time at which this CryptoKey was created.',
              readOnly: true,
            }),
          ),
          cryptoKeyBackend: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Immutable. The resource name of the backend environment where the key material for all CryptoKeyVersions associated with this CryptoKey reside and where all related cryptographic operations are performed. Only applicable if CryptoKeyVersions have a ProtectionLevel of EXTERNAL_VPC, with the resource name in the format `projects/*/locations/*/ekmConnections/*`. Note, this list is non-exhaustive and may apply to additional ProtectionLevels in the future.',
            }),
          ),
          destroyScheduledDuration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Immutable. The period of time that versions of this key spend in the DESTROY_SCHEDULED state before transitioning to DESTROYED. If not specified at creation time, the default duration is 24 hours.',
            }),
          ),
          importOnly: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Immutable. Whether this key may contain imported versions only.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Labels with user-defined metadata. For more information, see [Labeling Keys](https://cloud.google.com/kms/docs/labeling-keys).',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The resource name for this CryptoKey in the format `projects/*/locations/*/keyRings/*/cryptoKeys/*`.',
              readOnly: true,
            }),
          ),
          nextRotationTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'At next_rotation_time, the Key Management Service will automatically: 1. Create a new version of this CryptoKey. 2. Mark the new version as primary. Key rotations performed manually via CreateCryptoKeyVersion and UpdateCryptoKeyPrimaryVersion do not affect next_rotation_time. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.',
            }),
          ),
          primary: Schema.optionalKey(
            CryptoKeyVersionSchema.annotate({
              description:
                'Output only. A copy of the "primary" CryptoKeyVersion that will be used by Encrypt when this CryptoKey is given in EncryptRequest.name. The CryptoKey\'s primary version can be updated via UpdateCryptoKeyPrimaryVersion. Keys with purpose ENCRYPT_DECRYPT may have a primary. For other keys, this field will be omitted.',
              readOnly: true,
            }),
          ),
          purpose: Schema.optionalKey(
            Schema.Literals([
              'CRYPTO_KEY_PURPOSE_UNSPECIFIED',
              'ENCRYPT_DECRYPT',
              'ASYMMETRIC_SIGN',
              'ASYMMETRIC_DECRYPT',
              'MAC',
            ]).annotate({ description: 'Immutable. The immutable purpose of this CryptoKey.' }),
          ),
          rotationPeriod: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'next_rotation_time will be advanced by this period when the service automatically rotates a key. Must be at least 24 hours and at most 876,000 hours. If rotation_period is set, next_rotation_time must also be set. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.',
            }),
          ),
          versionTemplate: Schema.optionalKey(
            CryptoKeyVersionTemplateSchema.annotate({
              description:
                'A template describing settings for new CryptoKeyVersion instances. The properties of new CryptoKeyVersion instances created by either CreateCryptoKeyVersion or auto-rotation are controlled by this template.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CryptoKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentEkmConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListEkmConnectionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentEkmConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          ekmConnectionId: Schema.optionalKey(Schema.String),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time at which the EkmConnection was created.',
              readOnly: true,
            }),
          ),
          cryptoSpacePath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. Identifies the EKM Crypto Space that this EkmConnection maps to. Note: This field is required if KeyManagementMode is CLOUD_KMS.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional. Etag of the currently stored EkmConnection.',
            }),
          ),
          keyManagementMode: Schema.optionalKey(
            Schema.Literals(['KEY_MANAGEMENT_MODE_UNSPECIFIED', 'MANUAL', 'CLOUD_KMS']).annotate({
              description:
                'Optional. Describes who can perform control plane operations on the EKM. If unset, this defaults to MANUAL.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The resource name for the EkmConnection in the format `projects/*/locations/*/ekmConnections/*`.',
              readOnly: true,
            }),
          ),
          serviceResolvers: Schema.optionalKey(
            Schema.Array(ServiceResolverSchema).annotate({
              description:
                'A list of ServiceResolvers where the EKM can be reached. There should be one ServiceResolver per EKM replica. Currently, only a single ServiceResolver is supported.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EkmConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentImportJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListImportJobsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentImportJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          importJobId: Schema.optionalKey(Schema.String),
          attestation: Schema.optionalKey(
            KeyOperationAttestationSchema.annotate({
              description:
                'Output only. Statement that was generated and signed by the key creator (for example, an HSM) at key creation time. Use this statement to verify attributes of the key as stored on the HSM, independently of Google. Only present if the chosen ImportMethod is one with a protection level of HSM.',
              readOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time at which this ImportJob was created.',
              readOnly: true,
            }),
          ),
          expireEventTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The time this ImportJob expired. Only present if state is EXPIRED.',
              readOnly: true,
            }),
          ),
          expireTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The time at which this ImportJob is scheduled for expiration and can no longer be used to import key material.',
              readOnly: true,
            }),
          ),
          generateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: "Output only. The time this ImportJob's key material was generated.",
              readOnly: true,
            }),
          ),
          importMethod: Schema.optionalKey(
            Schema.Literals([
              'IMPORT_METHOD_UNSPECIFIED',
              'RSA_OAEP_3072_SHA1_AES_256',
              'RSA_OAEP_4096_SHA1_AES_256',
              'RSA_OAEP_3072_SHA256_AES_256',
              'RSA_OAEP_4096_SHA256_AES_256',
              'RSA_OAEP_3072_SHA256',
              'RSA_OAEP_4096_SHA256',
            ]).annotate({
              description:
                'Required. Immutable. The wrapping method to be used for incoming key material.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The resource name for this ImportJob in the format `projects/*/locations/*/keyRings/*/importJobs/*`.',
              readOnly: true,
            }),
          ),
          protectionLevel: Schema.optionalKey(
            Schema.Literals([
              'PROTECTION_LEVEL_UNSPECIFIED',
              'SOFTWARE',
              'HSM',
              'EXTERNAL',
              'EXTERNAL_VPC',
            ]).annotate({
              description:
                'Required. Immutable. The protection level of the ImportJob. This must match the protection_level of the version_template on the CryptoKey you attempt to import into.',
            }),
          ),
          publicKey: Schema.optionalKey(
            WrappingPublicKeySchema.annotate({
              description:
                'Output only. The public key with which to wrap key material prior to import. Only returned if state is ACTIVE.',
              readOnly: true,
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'IMPORT_JOB_STATE_UNSPECIFIED',
              'PENDING_GENERATION',
              'ACTIVE',
              'EXPIRED',
            ]).annotate({
              description:
                'Output only. The current state of the ImportJob, indicating if it can be used.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportJobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentKeyRings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListKeyRingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentKeyRings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          keyRingId: Schema.optionalKey(Schema.String),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time at which this KeyRing was created.',
              readOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The resource name for the KeyRing in the format `projects/*/locations/*/keyRings/*`.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeyRingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResourceGetIamPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resource: Schema.String,
          'options.requestedPolicyVersion': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceSetIamPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resource: Schema.String,
          policy: Schema.optionalKey(
            PolicySchema.annotate({
              description:
                'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
            }),
          ),
          updateMask: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceTestIamPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resource: Schema.String,
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TestIamPermissionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
