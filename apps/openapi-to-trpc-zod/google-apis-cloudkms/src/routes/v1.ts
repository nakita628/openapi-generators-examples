import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        location: z.string(),
        lengthBytes: z
          .int32()
          .meta({
            description:
              'The length in bytes of the amount of randomness to retrieve. Minimum 8 bytes, maximum 1024 bytes.',
          })
          .exactOptional(),
        protectionLevel: z
          .enum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'])
          .meta({
            description:
              'The ProtectionLevel to use when generating the random data. Currently, only HSM protection level is supported.',
          })
          .exactOptional(),
      }),
    )
    .output(GenerateRandomBytesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(ImportJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        updateMask: z.string().exactOptional(),
        algorithm: z
          .enum([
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
          ])
          .meta({
            description:
              'Output only. The CryptoKeyVersionAlgorithm that this CryptoKeyVersion supports.',
            readOnly: true,
          })
          .exactOptional(),
        attestation: KeyOperationAttestationSchema.meta({
          description:
            'Output only. Statement that was generated and signed by the HSM at key creation time. Use this statement to verify attributes of the key as stored on the HSM, independently of Google. Only provided for key versions with protection_level HSM.',
          readOnly: true,
        }).exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time at which this CryptoKeyVersion was created.',
            readOnly: true,
          })
          .exactOptional(),
        destroyEventTime: z
          .string()
          .meta({
            description:
              "Output only. The time this CryptoKeyVersion's key material was destroyed. Only present if state is DESTROYED.",
            readOnly: true,
          })
          .exactOptional(),
        destroyTime: z
          .string()
          .meta({
            description:
              "Output only. The time this CryptoKeyVersion's key material is scheduled for destruction. Only present if state is DESTROY_SCHEDULED.",
            readOnly: true,
          })
          .exactOptional(),
        externalDestructionFailureReason: z
          .string()
          .meta({
            description:
              'Output only. The root cause of the most recent external destruction failure. Only present if state is EXTERNAL_DESTRUCTION_FAILED.',
            readOnly: true,
          })
          .exactOptional(),
        externalProtectionLevelOptions: ExternalProtectionLevelOptionsSchema.meta({
          description:
            'ExternalProtectionLevelOptions stores a group of additional fields for configuring a CryptoKeyVersion that are specific to the EXTERNAL protection level and EXTERNAL_VPC protection levels.',
        }).exactOptional(),
        generateTime: z
          .string()
          .meta({
            description:
              "Output only. The time this CryptoKeyVersion's key material was generated.",
            readOnly: true,
          })
          .exactOptional(),
        generationFailureReason: z
          .string()
          .meta({
            description:
              'Output only. The root cause of the most recent generation failure. Only present if state is GENERATION_FAILED.',
            readOnly: true,
          })
          .exactOptional(),
        importFailureReason: z
          .string()
          .meta({
            description:
              'Output only. The root cause of the most recent import failure. Only present if state is IMPORT_FAILED.',
            readOnly: true,
          })
          .exactOptional(),
        importJob: z
          .string()
          .meta({
            description:
              'Output only. The name of the ImportJob used in the most recent import of this CryptoKeyVersion. Only present if the underlying key material was imported.',
            readOnly: true,
          })
          .exactOptional(),
        importTime: z
          .string()
          .meta({
            description:
              "Output only. The time at which this CryptoKeyVersion's key material was most recently imported.",
            readOnly: true,
          })
          .exactOptional(),
        protectionLevel: z
          .enum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'])
          .meta({
            description:
              'Output only. The ProtectionLevel describing how crypto operations are performed with this CryptoKeyVersion.',
            readOnly: true,
          })
          .exactOptional(),
        reimportEligible: z
          .boolean()
          .meta({
            description:
              'Output only. Whether or not this key version is eligible for reimport, by being specified as a target in ImportCryptoKeyVersionRequest.crypto_key_version.',
            readOnly: true,
          })
          .exactOptional(),
        state: z
          .enum([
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
          ])
          .meta({ description: 'The current state of the CryptoKeyVersion.' })
          .exactOptional(),
      }),
    )
    .output(CryptoKeyVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NamePublicKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(PublicKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameAsymmetricDecrypt: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        ciphertext: z
          .string()
          .meta({
            description:
              "Required. The data encrypted with the named CryptoKeyVersion's public key using OAEP.",
          })
          .exactOptional(),
        ciphertextCrc32c: z
          .string()
          .meta({
            description:
              'Optional. An optional CRC32C checksum of the AsymmetricDecryptRequest.ciphertext. If specified, KeyManagementService will verify the integrity of the received AsymmetricDecryptRequest.ciphertext using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(AsymmetricDecryptRequest.ciphertext) is equal to AsymmetricDecryptRequest.ciphertext_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
          })
          .exactOptional(),
      }),
    )
    .output(AsymmetricDecryptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameAsymmetricSign: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        data: z
          .string()
          .meta({
            description:
              "Optional. The data to sign. It can't be supplied if AsymmetricSignRequest.digest is supplied.",
          })
          .exactOptional(),
        dataCrc32c: z
          .string()
          .meta({
            description:
              'Optional. An optional CRC32C checksum of the AsymmetricSignRequest.data. If specified, KeyManagementService will verify the integrity of the received AsymmetricSignRequest.data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(AsymmetricSignRequest.data) is equal to AsymmetricSignRequest.data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
          })
          .exactOptional(),
        digest: DigestSchema.meta({
          description:
            "Optional. The digest of the data to sign. The digest must be produced with the same digest algorithm as specified by the key version's algorithm. This field may not be supplied if AsymmetricSignRequest.data is supplied.",
        }).exactOptional(),
        digestCrc32c: z
          .string()
          .meta({
            description:
              'Optional. An optional CRC32C checksum of the AsymmetricSignRequest.digest. If specified, KeyManagementService will verify the integrity of the received AsymmetricSignRequest.digest using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(AsymmetricSignRequest.digest) is equal to AsymmetricSignRequest.digest_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
          })
          .exactOptional(),
      }),
    )
    .output(AsymmetricSignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameDecrypt: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        additionalAuthenticatedData: z
          .string()
          .meta({
            description:
              'Optional. Optional data that must match the data originally supplied in EncryptRequest.additional_authenticated_data.',
          })
          .exactOptional(),
        additionalAuthenticatedDataCrc32c: z
          .string()
          .meta({
            description:
              'Optional. An optional CRC32C checksum of the DecryptRequest.additional_authenticated_data. If specified, KeyManagementService will verify the integrity of the received DecryptRequest.additional_authenticated_data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(DecryptRequest.additional_authenticated_data) is equal to DecryptRequest.additional_authenticated_data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
          })
          .exactOptional(),
        ciphertext: z
          .string()
          .meta({
            description:
              'Required. The encrypted data originally returned in EncryptResponse.ciphertext.',
          })
          .exactOptional(),
        ciphertextCrc32c: z
          .string()
          .meta({
            description:
              'Optional. An optional CRC32C checksum of the DecryptRequest.ciphertext. If specified, KeyManagementService will verify the integrity of the received DecryptRequest.ciphertext using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(DecryptRequest.ciphertext) is equal to DecryptRequest.ciphertext_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
          })
          .exactOptional(),
      }),
    )
    .output(DecryptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameDestroy: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(CryptoKeyVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameEncrypt: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        additionalAuthenticatedData: z
          .string()
          .meta({
            description:
              "Optional. Optional data that, if specified, must also be provided during decryption through DecryptRequest.additional_authenticated_data. The maximum size depends on the key version's protection_level. For SOFTWARE, EXTERNAL, and EXTERNAL_VPC keys the AAD must be no larger than 64KiB. For HSM keys, the combined length of the plaintext and additional_authenticated_data fields must be no larger than 8KiB.",
          })
          .exactOptional(),
        additionalAuthenticatedDataCrc32c: z
          .string()
          .meta({
            description:
              'Optional. An optional CRC32C checksum of the EncryptRequest.additional_authenticated_data. If specified, KeyManagementService will verify the integrity of the received EncryptRequest.additional_authenticated_data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(EncryptRequest.additional_authenticated_data) is equal to EncryptRequest.additional_authenticated_data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
          })
          .exactOptional(),
        plaintext: z
          .string()
          .meta({
            description:
              "Required. The data to encrypt. Must be no larger than 64KiB. The maximum size depends on the key version's protection_level. For SOFTWARE, EXTERNAL, and EXTERNAL_VPC keys, the plaintext must be no larger than 64KiB. For HSM keys, the combined length of the plaintext and additional_authenticated_data fields must be no larger than 8KiB.",
          })
          .exactOptional(),
        plaintextCrc32c: z
          .string()
          .meta({
            description:
              'Optional. An optional CRC32C checksum of the EncryptRequest.plaintext. If specified, KeyManagementService will verify the integrity of the received EncryptRequest.plaintext using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(EncryptRequest.plaintext) is equal to EncryptRequest.plaintext_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
          })
          .exactOptional(),
      }),
    )
    .output(EncryptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameMacSign: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        data: z
          .string()
          .meta({
            description:
              'Required. The data to sign. The MAC tag is computed over this data field based on the specific algorithm.',
          })
          .exactOptional(),
        dataCrc32c: z
          .string()
          .meta({
            description:
              'Optional. An optional CRC32C checksum of the MacSignRequest.data. If specified, KeyManagementService will verify the integrity of the received MacSignRequest.data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(MacSignRequest.data) is equal to MacSignRequest.data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
          })
          .exactOptional(),
      }),
    )
    .output(MacSignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameMacVerify: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        data: z
          .string()
          .meta({
            description:
              'Required. The data used previously as a MacSignRequest.data to generate the MAC tag.',
          })
          .exactOptional(),
        dataCrc32c: z
          .string()
          .meta({
            description:
              'Optional. An optional CRC32C checksum of the MacVerifyRequest.data. If specified, KeyManagementService will verify the integrity of the received MacVerifyRequest.data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(MacVerifyRequest.data) is equal to MacVerifyRequest.data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
          })
          .exactOptional(),
        mac: z.string().meta({ description: 'Required. The signature to verify.' }).exactOptional(),
        macCrc32c: z
          .string()
          .meta({
            description:
              'Optional. An optional CRC32C checksum of the MacVerifyRequest.mac. If specified, KeyManagementService will verify the integrity of the received MacVerifyRequest.mac using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(MacVerifyRequest.tag) is equal to MacVerifyRequest.mac_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
          })
          .exactOptional(),
      }),
    )
    .output(MacVerifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameRestore: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(CryptoKeyVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameUpdatePrimaryVersion: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        cryptoKeyVersionId: z
          .string()
          .meta({
            description: 'Required. The id of the child CryptoKeyVersion to use as primary.',
          })
          .exactOptional(),
      }),
    )
    .output(CryptoKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameVerifyConnectivity: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(VerifyConnectivityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentCryptoKeyVersions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        view: z.enum(['CRYPTO_KEY_VERSION_VIEW_UNSPECIFIED', 'FULL']).exactOptional(),
      }),
    )
    .output(ListCryptoKeyVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentCryptoKeyVersions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        algorithm: z
          .enum([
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
          ])
          .meta({
            description:
              'Output only. The CryptoKeyVersionAlgorithm that this CryptoKeyVersion supports.',
            readOnly: true,
          })
          .exactOptional(),
        attestation: KeyOperationAttestationSchema.meta({
          description:
            'Output only. Statement that was generated and signed by the HSM at key creation time. Use this statement to verify attributes of the key as stored on the HSM, independently of Google. Only provided for key versions with protection_level HSM.',
          readOnly: true,
        }).exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time at which this CryptoKeyVersion was created.',
            readOnly: true,
          })
          .exactOptional(),
        destroyEventTime: z
          .string()
          .meta({
            description:
              "Output only. The time this CryptoKeyVersion's key material was destroyed. Only present if state is DESTROYED.",
            readOnly: true,
          })
          .exactOptional(),
        destroyTime: z
          .string()
          .meta({
            description:
              "Output only. The time this CryptoKeyVersion's key material is scheduled for destruction. Only present if state is DESTROY_SCHEDULED.",
            readOnly: true,
          })
          .exactOptional(),
        externalDestructionFailureReason: z
          .string()
          .meta({
            description:
              'Output only. The root cause of the most recent external destruction failure. Only present if state is EXTERNAL_DESTRUCTION_FAILED.',
            readOnly: true,
          })
          .exactOptional(),
        externalProtectionLevelOptions: ExternalProtectionLevelOptionsSchema.meta({
          description:
            'ExternalProtectionLevelOptions stores a group of additional fields for configuring a CryptoKeyVersion that are specific to the EXTERNAL protection level and EXTERNAL_VPC protection levels.',
        }).exactOptional(),
        generateTime: z
          .string()
          .meta({
            description:
              "Output only. The time this CryptoKeyVersion's key material was generated.",
            readOnly: true,
          })
          .exactOptional(),
        generationFailureReason: z
          .string()
          .meta({
            description:
              'Output only. The root cause of the most recent generation failure. Only present if state is GENERATION_FAILED.',
            readOnly: true,
          })
          .exactOptional(),
        importFailureReason: z
          .string()
          .meta({
            description:
              'Output only. The root cause of the most recent import failure. Only present if state is IMPORT_FAILED.',
            readOnly: true,
          })
          .exactOptional(),
        importJob: z
          .string()
          .meta({
            description:
              'Output only. The name of the ImportJob used in the most recent import of this CryptoKeyVersion. Only present if the underlying key material was imported.',
            readOnly: true,
          })
          .exactOptional(),
        importTime: z
          .string()
          .meta({
            description:
              "Output only. The time at which this CryptoKeyVersion's key material was most recently imported.",
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The resource name for this CryptoKeyVersion in the format `projects/*/locations/*/keyRings/*/cryptoKeys/*/cryptoKeyVersions/*`.',
            readOnly: true,
          })
          .exactOptional(),
        protectionLevel: z
          .enum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'])
          .meta({
            description:
              'Output only. The ProtectionLevel describing how crypto operations are performed with this CryptoKeyVersion.',
            readOnly: true,
          })
          .exactOptional(),
        reimportEligible: z
          .boolean()
          .meta({
            description:
              'Output only. Whether or not this key version is eligible for reimport, by being specified as a target in ImportCryptoKeyVersionRequest.crypto_key_version.',
            readOnly: true,
          })
          .exactOptional(),
        state: z
          .enum([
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
          ])
          .meta({ description: 'The current state of the CryptoKeyVersion.' })
          .exactOptional(),
      }),
    )
    .output(CryptoKeyVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentCryptoKeyVersionsImport: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        algorithm: z
          .enum([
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
          ])
          .meta({
            description:
              'Required. The algorithm of the key being imported. This does not need to match the version_template of the CryptoKey this version imports into.',
          })
          .exactOptional(),
        cryptoKeyVersion: z
          .string()
          .meta({
            description:
              'Optional. The optional name of an existing CryptoKeyVersion to target for an import operation. If this field is not present, a new CryptoKeyVersion containing the supplied key material is created. If this field is present, the supplied key material is imported into the existing CryptoKeyVersion. To import into an existing CryptoKeyVersion, the CryptoKeyVersion must be a child of ImportCryptoKeyVersionRequest.parent, have been previously created via ImportCryptoKeyVersion, and be in DESTROYED or IMPORT_FAILED state. The key material and algorithm must match the previous CryptoKeyVersion exactly if the CryptoKeyVersion has ever contained key material.',
          })
          .exactOptional(),
        importJob: z
          .string()
          .meta({
            description:
              'Required. The name of the ImportJob that was used to wrap this key material.',
          })
          .exactOptional(),
        rsaAesWrappedKey: z
          .string()
          .meta({
            description:
              'Optional. This field has the same meaning as wrapped_key. Prefer to use that field in new work. Either that field or this field (but not both) must be specified.',
          })
          .exactOptional(),
        wrappedKey: z
          .string()
          .meta({
            description:
              'Optional. The wrapped key material to import. Before wrapping, key material must be formatted. If importing symmetric key material, the expected key material format is plain bytes. If importing asymmetric key material, the expected key material format is PKCS#8-encoded DER (the PrivateKeyInfo structure from RFC 5208). When wrapping with import methods (RSA_OAEP_3072_SHA1_AES_256 or RSA_OAEP_4096_SHA1_AES_256 or RSA_OAEP_3072_SHA256_AES_256 or RSA_OAEP_4096_SHA256_AES_256), this field must contain the concatenation of: 1. An ephemeral AES-256 wrapping key wrapped with the public_key using RSAES-OAEP with SHA-1/SHA-256, MGF1 with SHA-1/SHA-256, and an empty label. 2. The formatted key to be imported, wrapped with the ephemeral AES-256 key using AES-KWP (RFC 5649). This format is the same as the format produced by PKCS#11 mechanism CKM_RSA_AES_KEY_WRAP. When wrapping with import methods (RSA_OAEP_3072_SHA256 or RSA_OAEP_4096_SHA256), this field must contain the formatted key to be imported, wrapped with the public_key using RSAES-OAEP with SHA-256, MGF1 with SHA-256, and an empty label.',
          })
          .exactOptional(),
      }),
    )
    .output(CryptoKeyVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentCryptoKeys: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        versionView: z.enum(['CRYPTO_KEY_VERSION_VIEW_UNSPECIFIED', 'FULL']).exactOptional(),
      }),
    )
    .output(ListCryptoKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentCryptoKeys: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        cryptoKeyId: z.string().exactOptional(),
        skipInitialVersionCreation: z.boolean().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time at which this CryptoKey was created.',
            readOnly: true,
          })
          .exactOptional(),
        cryptoKeyBackend: z
          .string()
          .meta({
            description:
              'Immutable. The resource name of the backend environment where the key material for all CryptoKeyVersions associated with this CryptoKey reside and where all related cryptographic operations are performed. Only applicable if CryptoKeyVersions have a ProtectionLevel of EXTERNAL_VPC, with the resource name in the format `projects/*/locations/*/ekmConnections/*`. Note, this list is non-exhaustive and may apply to additional ProtectionLevels in the future.',
          })
          .exactOptional(),
        destroyScheduledDuration: z
          .string()
          .meta({
            description:
              'Immutable. The period of time that versions of this key spend in the DESTROY_SCHEDULED state before transitioning to DESTROYED. If not specified at creation time, the default duration is 24 hours.',
          })
          .exactOptional(),
        importOnly: z
          .boolean()
          .meta({ description: 'Immutable. Whether this key may contain imported versions only.' })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Labels with user-defined metadata. For more information, see [Labeling Keys](https://cloud.google.com/kms/docs/labeling-keys).',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The resource name for this CryptoKey in the format `projects/*/locations/*/keyRings/*/cryptoKeys/*`.',
            readOnly: true,
          })
          .exactOptional(),
        nextRotationTime: z
          .string()
          .meta({
            description:
              'At next_rotation_time, the Key Management Service will automatically: 1. Create a new version of this CryptoKey. 2. Mark the new version as primary. Key rotations performed manually via CreateCryptoKeyVersion and UpdateCryptoKeyPrimaryVersion do not affect next_rotation_time. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.',
          })
          .exactOptional(),
        primary: CryptoKeyVersionSchema.meta({
          description:
            'Output only. A copy of the "primary" CryptoKeyVersion that will be used by Encrypt when this CryptoKey is given in EncryptRequest.name. The CryptoKey\'s primary version can be updated via UpdateCryptoKeyPrimaryVersion. Keys with purpose ENCRYPT_DECRYPT may have a primary. For other keys, this field will be omitted.',
          readOnly: true,
        }).exactOptional(),
        purpose: z
          .enum([
            'CRYPTO_KEY_PURPOSE_UNSPECIFIED',
            'ENCRYPT_DECRYPT',
            'ASYMMETRIC_SIGN',
            'ASYMMETRIC_DECRYPT',
            'MAC',
          ])
          .meta({ description: 'Immutable. The immutable purpose of this CryptoKey.' })
          .exactOptional(),
        rotationPeriod: z
          .string()
          .meta({
            description:
              'next_rotation_time will be advanced by this period when the service automatically rotates a key. Must be at least 24 hours and at most 876,000 hours. If rotation_period is set, next_rotation_time must also be set. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.',
          })
          .exactOptional(),
        versionTemplate: CryptoKeyVersionTemplateSchema.meta({
          description:
            'A template describing settings for new CryptoKeyVersion instances. The properties of new CryptoKeyVersion instances created by either CreateCryptoKeyVersion or auto-rotation are controlled by this template.',
        }).exactOptional(),
      }),
    )
    .output(CryptoKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentEkmConnections: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListEkmConnectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentEkmConnections: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        ekmConnectionId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time at which the EkmConnection was created.',
            readOnly: true,
          })
          .exactOptional(),
        cryptoSpacePath: z
          .string()
          .meta({
            description:
              'Optional. Identifies the EKM Crypto Space that this EkmConnection maps to. Note: This field is required if KeyManagementMode is CLOUD_KMS.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'Optional. Etag of the currently stored EkmConnection.' })
          .exactOptional(),
        keyManagementMode: z
          .enum(['KEY_MANAGEMENT_MODE_UNSPECIFIED', 'MANUAL', 'CLOUD_KMS'])
          .meta({
            description:
              'Optional. Describes who can perform control plane operations on the EKM. If unset, this defaults to MANUAL.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The resource name for the EkmConnection in the format `projects/*/locations/*/ekmConnections/*`.',
            readOnly: true,
          })
          .exactOptional(),
        serviceResolvers: z
          .array(ServiceResolverSchema)
          .meta({
            description:
              'A list of ServiceResolvers where the EKM can be reached. There should be one ServiceResolver per EKM replica. Currently, only a single ServiceResolver is supported.',
          })
          .exactOptional(),
      }),
    )
    .output(EkmConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentImportJobs: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListImportJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentImportJobs: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        importJobId: z.string().exactOptional(),
        attestation: KeyOperationAttestationSchema.meta({
          description:
            'Output only. Statement that was generated and signed by the key creator (for example, an HSM) at key creation time. Use this statement to verify attributes of the key as stored on the HSM, independently of Google. Only present if the chosen ImportMethod is one with a protection level of HSM.',
          readOnly: true,
        }).exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time at which this ImportJob was created.',
            readOnly: true,
          })
          .exactOptional(),
        expireEventTime: z
          .string()
          .meta({
            description:
              'Output only. The time this ImportJob expired. Only present if state is EXPIRED.',
            readOnly: true,
          })
          .exactOptional(),
        expireTime: z
          .string()
          .meta({
            description:
              'Output only. The time at which this ImportJob is scheduled for expiration and can no longer be used to import key material.',
            readOnly: true,
          })
          .exactOptional(),
        generateTime: z
          .string()
          .meta({
            description: "Output only. The time this ImportJob's key material was generated.",
            readOnly: true,
          })
          .exactOptional(),
        importMethod: z
          .enum([
            'IMPORT_METHOD_UNSPECIFIED',
            'RSA_OAEP_3072_SHA1_AES_256',
            'RSA_OAEP_4096_SHA1_AES_256',
            'RSA_OAEP_3072_SHA256_AES_256',
            'RSA_OAEP_4096_SHA256_AES_256',
            'RSA_OAEP_3072_SHA256',
            'RSA_OAEP_4096_SHA256',
          ])
          .meta({
            description:
              'Required. Immutable. The wrapping method to be used for incoming key material.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The resource name for this ImportJob in the format `projects/*/locations/*/keyRings/*/importJobs/*`.',
            readOnly: true,
          })
          .exactOptional(),
        protectionLevel: z
          .enum(['PROTECTION_LEVEL_UNSPECIFIED', 'SOFTWARE', 'HSM', 'EXTERNAL', 'EXTERNAL_VPC'])
          .meta({
            description:
              'Required. Immutable. The protection level of the ImportJob. This must match the protection_level of the version_template on the CryptoKey you attempt to import into.',
          })
          .exactOptional(),
        publicKey: WrappingPublicKeySchema.meta({
          description:
            'Output only. The public key with which to wrap key material prior to import. Only returned if state is ACTIVE.',
          readOnly: true,
        }).exactOptional(),
        state: z
          .enum(['IMPORT_JOB_STATE_UNSPECIFIED', 'PENDING_GENERATION', 'ACTIVE', 'EXPIRED'])
          .meta({
            description:
              'Output only. The current state of the ImportJob, indicating if it can be used.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(ImportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentKeyRings: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListKeyRingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentKeyRings: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        keyRingId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time at which this KeyRing was created.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The resource name for the KeyRing in the format `projects/*/locations/*/keyRings/*`.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(KeyRingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResourceGetIamPolicy: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        'options.requestedPolicyVersion': z.int().exactOptional(),
      }),
    )
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceSetIamPolicy: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        policy: PolicySchema.meta({
          description:
            'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        }).exactOptional(),
        updateMask: z
          .string()
          .meta({
            description:
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
          })
          .exactOptional(),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceTestIamPermissions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
          })
          .exactOptional(),
      }),
    )
    .output(TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
