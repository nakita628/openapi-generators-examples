import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  postV1LocationGenerateRandomBytes: oc
    .route({
      method: 'POST',
      path: '/v1/{location}:generateRandomBytes',
      tags: ['projects'],
      description:
        'Generate random bytes using the Cloud KMS randomness source in the provided location.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        location: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        lengthBytes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The length in bytes of the amount of randomness to retrieve. Minimum 8 bytes, maximum 1024 bytes.',
            ),
          ),
        ),
        protectionLevel: v.optional(
          v.pipe(
            v.picklist([
              'PROTECTION_LEVEL_UNSPECIFIED',
              'SOFTWARE',
              'HSM',
              'EXTERNAL',
              'EXTERNAL_VPC',
            ]),
            v.description(
              'The ProtectionLevel to use when generating the random data. Currently, only HSM protection level is supported.',
            ),
          ),
        ),
      }),
    )
    .output(GenerateRandomBytesResponseSchema),
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Returns metadata for a given ImportJob.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(ImportJobSchema),
  patchV1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1/{name}',
      tags: ['projects'],
      description:
        "Update a CryptoKeyVersion's metadata. state may be changed between ENABLED and DISABLED using this method. See DestroyCryptoKeyVersion and RestoreCryptoKeyVersion to move between other states.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        algorithm: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Output only. The CryptoKeyVersionAlgorithm that this CryptoKeyVersion supports.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        attestation: v.optional(KeyOperationAttestationSchema),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time at which this CryptoKeyVersion was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        destroyEventTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The time this CryptoKeyVersion's key material was destroyed. Only present if state is DESTROYED.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        destroyTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The time this CryptoKeyVersion's key material is scheduled for destruction. Only present if state is DESTROY_SCHEDULED.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        externalDestructionFailureReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The root cause of the most recent external destruction failure. Only present if state is EXTERNAL_DESTRUCTION_FAILED.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        externalProtectionLevelOptions: v.optional(ExternalProtectionLevelOptionsSchema),
        generateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The time this CryptoKeyVersion's key material was generated.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        generationFailureReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The root cause of the most recent generation failure. Only present if state is GENERATION_FAILED.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        importFailureReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The root cause of the most recent import failure. Only present if state is IMPORT_FAILED.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        importJob: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The name of the ImportJob used in the most recent import of this CryptoKeyVersion. Only present if the underlying key material was imported.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        importTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The time at which this CryptoKeyVersion's key material was most recently imported.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        protectionLevel: v.optional(
          v.pipe(
            v.picklist([
              'PROTECTION_LEVEL_UNSPECIFIED',
              'SOFTWARE',
              'HSM',
              'EXTERNAL',
              'EXTERNAL_VPC',
            ]),
            v.description(
              'Output only. The ProtectionLevel describing how crypto operations are performed with this CryptoKeyVersion.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        reimportEligible: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Whether or not this key version is eligible for reimport, by being specified as a target in ImportCryptoKeyVersionRequest.crypto_key_version.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('The current state of the CryptoKeyVersion.'),
          ),
        ),
      }),
    )
    .output(CryptoKeyVersionSchema),
  getV1NameLocations: oc
    .route({
      method: 'GET',
      path: '/v1/{name}/locations',
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListLocationsResponseSchema),
  getV1NamePublicKey: oc
    .route({
      method: 'GET',
      path: '/v1/{name}/publicKey',
      tags: ['projects'],
      description:
        'Returns the public key for the given CryptoKeyVersion. The CryptoKey.purpose must be ASYMMETRIC_SIGN or ASYMMETRIC_DECRYPT.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(PublicKeySchema),
  postV1NameAsymmetricDecrypt: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:asymmetricDecrypt',
      tags: ['projects'],
      description:
        'Decrypts data that was encrypted with a public key retrieved from GetPublicKey corresponding to a CryptoKeyVersion with CryptoKey.purpose ASYMMETRIC_DECRYPT.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        ciphertext: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The data encrypted with the named CryptoKeyVersion's public key using OAEP.",
            ),
          ),
        ),
        ciphertextCrc32c: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. An optional CRC32C checksum of the AsymmetricDecryptRequest.ciphertext. If specified, KeyManagementService will verify the integrity of the received AsymmetricDecryptRequest.ciphertext using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(AsymmetricDecryptRequest.ciphertext) is equal to AsymmetricDecryptRequest.ciphertext_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
            ),
          ),
        ),
      }),
    )
    .output(AsymmetricDecryptResponseSchema),
  postV1NameAsymmetricSign: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:asymmetricSign',
      tags: ['projects'],
      description:
        'Signs data using a CryptoKeyVersion with CryptoKey.purpose ASYMMETRIC_SIGN, producing a signature that can be verified with the public key retrieved from GetPublicKey.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        data: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. The data to sign. It can't be supplied if AsymmetricSignRequest.digest is supplied.",
            ),
          ),
        ),
        dataCrc32c: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. An optional CRC32C checksum of the AsymmetricSignRequest.data. If specified, KeyManagementService will verify the integrity of the received AsymmetricSignRequest.data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(AsymmetricSignRequest.data) is equal to AsymmetricSignRequest.data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
            ),
          ),
        ),
        digest: v.optional(DigestSchema),
        digestCrc32c: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. An optional CRC32C checksum of the AsymmetricSignRequest.digest. If specified, KeyManagementService will verify the integrity of the received AsymmetricSignRequest.digest using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(AsymmetricSignRequest.digest) is equal to AsymmetricSignRequest.digest_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
            ),
          ),
        ),
      }),
    )
    .output(AsymmetricSignResponseSchema),
  postV1NameDecrypt: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:decrypt',
      tags: ['projects'],
      description:
        'Decrypts data that was protected by Encrypt. The CryptoKey.purpose must be ENCRYPT_DECRYPT.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        additionalAuthenticatedData: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Optional data that must match the data originally supplied in EncryptRequest.additional_authenticated_data.',
            ),
          ),
        ),
        additionalAuthenticatedDataCrc32c: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. An optional CRC32C checksum of the DecryptRequest.additional_authenticated_data. If specified, KeyManagementService will verify the integrity of the received DecryptRequest.additional_authenticated_data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(DecryptRequest.additional_authenticated_data) is equal to DecryptRequest.additional_authenticated_data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
            ),
          ),
        ),
        ciphertext: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The encrypted data originally returned in EncryptResponse.ciphertext.',
            ),
          ),
        ),
        ciphertextCrc32c: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. An optional CRC32C checksum of the DecryptRequest.ciphertext. If specified, KeyManagementService will verify the integrity of the received DecryptRequest.ciphertext using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(DecryptRequest.ciphertext) is equal to DecryptRequest.ciphertext_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
            ),
          ),
        ),
      }),
    )
    .output(DecryptResponseSchema),
  postV1NameDestroy: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:destroy',
      tags: ['projects'],
      description:
        'Schedule a CryptoKeyVersion for destruction. Upon calling this method, CryptoKeyVersion.state will be set to DESTROY_SCHEDULED, and destroy_time will be set to the time destroy_scheduled_duration in the future. At that time, the state will automatically change to DESTROYED, and the key material will be irrevocably destroyed. Before the destroy_time is reached, RestoreCryptoKeyVersion may be called to reverse the process.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(CryptoKeyVersionSchema),
  postV1NameEncrypt: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:encrypt',
      tags: ['projects'],
      description:
        'Encrypts data, so that it can only be recovered by a call to Decrypt. The CryptoKey.purpose must be ENCRYPT_DECRYPT.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        additionalAuthenticatedData: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. Optional data that, if specified, must also be provided during decryption through DecryptRequest.additional_authenticated_data. The maximum size depends on the key version's protection_level. For SOFTWARE, EXTERNAL, and EXTERNAL_VPC keys the AAD must be no larger than 64KiB. For HSM keys, the combined length of the plaintext and additional_authenticated_data fields must be no larger than 8KiB.",
            ),
          ),
        ),
        additionalAuthenticatedDataCrc32c: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. An optional CRC32C checksum of the EncryptRequest.additional_authenticated_data. If specified, KeyManagementService will verify the integrity of the received EncryptRequest.additional_authenticated_data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(EncryptRequest.additional_authenticated_data) is equal to EncryptRequest.additional_authenticated_data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
            ),
          ),
        ),
        plaintext: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The data to encrypt. Must be no larger than 64KiB. The maximum size depends on the key version's protection_level. For SOFTWARE, EXTERNAL, and EXTERNAL_VPC keys, the plaintext must be no larger than 64KiB. For HSM keys, the combined length of the plaintext and additional_authenticated_data fields must be no larger than 8KiB.",
            ),
          ),
        ),
        plaintextCrc32c: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. An optional CRC32C checksum of the EncryptRequest.plaintext. If specified, KeyManagementService will verify the integrity of the received EncryptRequest.plaintext using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(EncryptRequest.plaintext) is equal to EncryptRequest.plaintext_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
            ),
          ),
        ),
      }),
    )
    .output(EncryptResponseSchema),
  postV1NameMacSign: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:macSign',
      tags: ['projects'],
      description:
        'Signs data using a CryptoKeyVersion with CryptoKey.purpose MAC, producing a tag that can be verified by another source with the same key.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        data: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The data to sign. The MAC tag is computed over this data field based on the specific algorithm.',
            ),
          ),
        ),
        dataCrc32c: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. An optional CRC32C checksum of the MacSignRequest.data. If specified, KeyManagementService will verify the integrity of the received MacSignRequest.data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(MacSignRequest.data) is equal to MacSignRequest.data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
            ),
          ),
        ),
      }),
    )
    .output(MacSignResponseSchema),
  postV1NameMacVerify: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:macVerify',
      tags: ['projects'],
      description:
        'Verifies MAC tag using a CryptoKeyVersion with CryptoKey.purpose MAC, and returns a response that indicates whether or not the verification was successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        data: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The data used previously as a MacSignRequest.data to generate the MAC tag.',
            ),
          ),
        ),
        dataCrc32c: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. An optional CRC32C checksum of the MacVerifyRequest.data. If specified, KeyManagementService will verify the integrity of the received MacVerifyRequest.data using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(MacVerifyRequest.data) is equal to MacVerifyRequest.data_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
            ),
          ),
        ),
        mac: v.optional(v.pipe(v.string(), v.description('Required. The signature to verify.'))),
        macCrc32c: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. An optional CRC32C checksum of the MacVerifyRequest.mac. If specified, KeyManagementService will verify the integrity of the received MacVerifyRequest.mac using this checksum. KeyManagementService will report an error if the checksum verification fails. If you receive a checksum error, your client should verify that CRC32C(MacVerifyRequest.tag) is equal to MacVerifyRequest.mac_crc32c, and if so, perform a limited number of retries. A persistent mismatch may indicate an issue in your computation of the CRC32C checksum. Note: This field is defined as int64 for reasons of compatibility across different languages. However, it is a non-negative integer, which will never exceed 2^32-1, and can be safely downconverted to uint32 in languages that support this type.',
            ),
          ),
        ),
      }),
    )
    .output(MacVerifyResponseSchema),
  postV1NameRestore: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:restore',
      tags: ['projects'],
      description:
        'Restore a CryptoKeyVersion in the DESTROY_SCHEDULED state. Upon restoration of the CryptoKeyVersion, state will be set to DISABLED, and destroy_time will be cleared.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(CryptoKeyVersionSchema),
  postV1NameUpdatePrimaryVersion: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:updatePrimaryVersion',
      tags: ['projects'],
      description:
        'Update the version of a CryptoKey that will be used in Encrypt. Returns an error if called on a key whose purpose is not ENCRYPT_DECRYPT.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        cryptoKeyVersionId: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The id of the child CryptoKeyVersion to use as primary.'),
          ),
        ),
      }),
    )
    .output(CryptoKeySchema),
  getV1NameVerifyConnectivity: oc
    .route({
      method: 'GET',
      path: '/v1/{name}:verifyConnectivity',
      tags: ['projects'],
      description:
        'Verifies that Cloud KMS can successfully connect to the external key manager specified by an EkmConnection. If there is an error connecting to the EKM, this method returns a FAILED_PRECONDITION status containing structured information as described at https://cloud.google.com/kms/docs/reference/ekm_errors.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(VerifyConnectivityResponseSchema),
  getV1ParentCryptoKeyVersions: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/cryptoKeyVersions',
      tags: ['projects'],
      description: 'Lists CryptoKeyVersions.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        view: v.optional(v.picklist(['CRYPTO_KEY_VERSION_VIEW_UNSPECIFIED', 'FULL'])),
      }),
    )
    .output(ListCryptoKeyVersionsResponseSchema),
  postV1ParentCryptoKeyVersions: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/cryptoKeyVersions',
      tags: ['projects'],
      description:
        'Create a new CryptoKeyVersion in a CryptoKey. The server will assign the next sequential id. If unset, state will be set to ENABLED.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        algorithm: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Output only. The CryptoKeyVersionAlgorithm that this CryptoKeyVersion supports.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        attestation: v.optional(KeyOperationAttestationSchema),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time at which this CryptoKeyVersion was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        destroyEventTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The time this CryptoKeyVersion's key material was destroyed. Only present if state is DESTROYED.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        destroyTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The time this CryptoKeyVersion's key material is scheduled for destruction. Only present if state is DESTROY_SCHEDULED.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        externalDestructionFailureReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The root cause of the most recent external destruction failure. Only present if state is EXTERNAL_DESTRUCTION_FAILED.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        externalProtectionLevelOptions: v.optional(ExternalProtectionLevelOptionsSchema),
        generateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The time this CryptoKeyVersion's key material was generated.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        generationFailureReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The root cause of the most recent generation failure. Only present if state is GENERATION_FAILED.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        importFailureReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The root cause of the most recent import failure. Only present if state is IMPORT_FAILED.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        importJob: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The name of the ImportJob used in the most recent import of this CryptoKeyVersion. Only present if the underlying key material was imported.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        importTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The time at which this CryptoKeyVersion's key material was most recently imported.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The resource name for this CryptoKeyVersion in the format `projects/*/locations/*/keyRings/*/cryptoKeys/*/cryptoKeyVersions/*`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        protectionLevel: v.optional(
          v.pipe(
            v.picklist([
              'PROTECTION_LEVEL_UNSPECIFIED',
              'SOFTWARE',
              'HSM',
              'EXTERNAL',
              'EXTERNAL_VPC',
            ]),
            v.description(
              'Output only. The ProtectionLevel describing how crypto operations are performed with this CryptoKeyVersion.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        reimportEligible: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Whether or not this key version is eligible for reimport, by being specified as a target in ImportCryptoKeyVersionRequest.crypto_key_version.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('The current state of the CryptoKeyVersion.'),
          ),
        ),
      }),
    )
    .output(CryptoKeyVersionSchema),
  postV1ParentCryptoKeyVersionsImport: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/cryptoKeyVersions:import',
      tags: ['projects'],
      description:
        'Import wrapped key material into a CryptoKeyVersion. All requests must specify a CryptoKey. If a CryptoKeyVersion is additionally specified in the request, key material will be reimported into that version. Otherwise, a new version will be created, and will be assigned the next sequential id within the CryptoKey.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        algorithm: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Required. The algorithm of the key being imported. This does not need to match the version_template of the CryptoKey this version imports into.',
            ),
          ),
        ),
        cryptoKeyVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The optional name of an existing CryptoKeyVersion to target for an import operation. If this field is not present, a new CryptoKeyVersion containing the supplied key material is created. If this field is present, the supplied key material is imported into the existing CryptoKeyVersion. To import into an existing CryptoKeyVersion, the CryptoKeyVersion must be a child of ImportCryptoKeyVersionRequest.parent, have been previously created via ImportCryptoKeyVersion, and be in DESTROYED or IMPORT_FAILED state. The key material and algorithm must match the previous CryptoKeyVersion exactly if the CryptoKeyVersion has ever contained key material.',
            ),
          ),
        ),
        importJob: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The name of the ImportJob that was used to wrap this key material.',
            ),
          ),
        ),
        rsaAesWrappedKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. This field has the same meaning as wrapped_key. Prefer to use that field in new work. Either that field or this field (but not both) must be specified.',
            ),
          ),
        ),
        wrappedKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The wrapped key material to import. Before wrapping, key material must be formatted. If importing symmetric key material, the expected key material format is plain bytes. If importing asymmetric key material, the expected key material format is PKCS#8-encoded DER (the PrivateKeyInfo structure from RFC 5208). When wrapping with import methods (RSA_OAEP_3072_SHA1_AES_256 or RSA_OAEP_4096_SHA1_AES_256 or RSA_OAEP_3072_SHA256_AES_256 or RSA_OAEP_4096_SHA256_AES_256), this field must contain the concatenation of: 1. An ephemeral AES-256 wrapping key wrapped with the public_key using RSAES-OAEP with SHA-1/SHA-256, MGF1 with SHA-1/SHA-256, and an empty label. 2. The formatted key to be imported, wrapped with the ephemeral AES-256 key using AES-KWP (RFC 5649). This format is the same as the format produced by PKCS#11 mechanism CKM_RSA_AES_KEY_WRAP. When wrapping with import methods (RSA_OAEP_3072_SHA256 or RSA_OAEP_4096_SHA256), this field must contain the formatted key to be imported, wrapped with the public_key using RSAES-OAEP with SHA-256, MGF1 with SHA-256, and an empty label.',
            ),
          ),
        ),
      }),
    )
    .output(CryptoKeyVersionSchema),
  getV1ParentCryptoKeys: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/cryptoKeys',
      tags: ['projects'],
      description: 'Lists CryptoKeys.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        versionView: v.optional(v.picklist(['CRYPTO_KEY_VERSION_VIEW_UNSPECIFIED', 'FULL'])),
      }),
    )
    .output(ListCryptoKeysResponseSchema),
  postV1ParentCryptoKeys: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/cryptoKeys',
      tags: ['projects'],
      description:
        'Create a new CryptoKey within a KeyRing. CryptoKey.purpose and CryptoKey.version_template.algorithm are required.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        cryptoKeyId: v.optional(v.string()),
        skipInitialVersionCreation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time at which this CryptoKey was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        cryptoKeyBackend: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. The resource name of the backend environment where the key material for all CryptoKeyVersions associated with this CryptoKey reside and where all related cryptographic operations are performed. Only applicable if CryptoKeyVersions have a ProtectionLevel of EXTERNAL_VPC, with the resource name in the format `projects/*/locations/*/ekmConnections/*`. Note, this list is non-exhaustive and may apply to additional ProtectionLevels in the future.',
            ),
          ),
        ),
        destroyScheduledDuration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. The period of time that versions of this key spend in the DESTROY_SCHEDULED state before transitioning to DESTROYED. If not specified at creation time, the default duration is 24 hours.',
            ),
          ),
        ),
        importOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Immutable. Whether this key may contain imported versions only.'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Labels with user-defined metadata. For more information, see [Labeling Keys](https://cloud.google.com/kms/docs/labeling-keys).',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The resource name for this CryptoKey in the format `projects/*/locations/*/keyRings/*/cryptoKeys/*`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        nextRotationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'At next_rotation_time, the Key Management Service will automatically: 1. Create a new version of this CryptoKey. 2. Mark the new version as primary. Key rotations performed manually via CreateCryptoKeyVersion and UpdateCryptoKeyPrimaryVersion do not affect next_rotation_time. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.',
            ),
          ),
        ),
        primary: v.optional(CryptoKeyVersionSchema),
        purpose: v.optional(
          v.pipe(
            v.picklist([
              'CRYPTO_KEY_PURPOSE_UNSPECIFIED',
              'ENCRYPT_DECRYPT',
              'ASYMMETRIC_SIGN',
              'ASYMMETRIC_DECRYPT',
              'MAC',
            ]),
            v.description('Immutable. The immutable purpose of this CryptoKey.'),
          ),
        ),
        rotationPeriod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'next_rotation_time will be advanced by this period when the service automatically rotates a key. Must be at least 24 hours and at most 876,000 hours. If rotation_period is set, next_rotation_time must also be set. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.',
            ),
          ),
        ),
        versionTemplate: v.optional(CryptoKeyVersionTemplateSchema),
      }),
    )
    .output(CryptoKeySchema),
  getV1ParentEkmConnections: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/ekmConnections',
      tags: ['projects'],
      description: 'Lists EkmConnections.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListEkmConnectionsResponseSchema),
  postV1ParentEkmConnections: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/ekmConnections',
      tags: ['projects'],
      description: 'Creates a new EkmConnection in a given Project and Location.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        ekmConnectionId: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time at which the EkmConnection was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        cryptoSpacePath: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Identifies the EKM Crypto Space that this EkmConnection maps to. Note: This field is required if KeyManagementMode is CLOUD_KMS.',
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. Etag of the currently stored EkmConnection.'),
          ),
        ),
        keyManagementMode: v.optional(
          v.pipe(
            v.picklist(['KEY_MANAGEMENT_MODE_UNSPECIFIED', 'MANUAL', 'CLOUD_KMS']),
            v.description(
              'Optional. Describes who can perform control plane operations on the EKM. If unset, this defaults to MANUAL.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The resource name for the EkmConnection in the format `projects/*/locations/*/ekmConnections/*`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        serviceResolvers: v.optional(
          v.pipe(
            v.array(ServiceResolverSchema),
            v.description(
              'A list of ServiceResolvers where the EKM can be reached. There should be one ServiceResolver per EKM replica. Currently, only a single ServiceResolver is supported.',
            ),
          ),
        ),
      }),
    )
    .output(EkmConnectionSchema),
  getV1ParentImportJobs: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/importJobs',
      tags: ['projects'],
      description: 'Lists ImportJobs.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListImportJobsResponseSchema),
  postV1ParentImportJobs: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/importJobs',
      tags: ['projects'],
      description: 'Create a new ImportJob within a KeyRing. ImportJob.import_method is required.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        importJobId: v.optional(v.string()),
        attestation: v.optional(KeyOperationAttestationSchema),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time at which this ImportJob was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        expireEventTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time this ImportJob expired. Only present if state is EXPIRED.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        expireTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time at which this ImportJob is scheduled for expiration and can no longer be used to import key material.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        generateTime: v.optional(
          v.pipe(
            v.string(),
            v.description("Output only. The time this ImportJob's key material was generated."),
            v.metadata({ readOnly: true }),
          ),
        ),
        importMethod: v.optional(
          v.pipe(
            v.picklist([
              'IMPORT_METHOD_UNSPECIFIED',
              'RSA_OAEP_3072_SHA1_AES_256',
              'RSA_OAEP_4096_SHA1_AES_256',
              'RSA_OAEP_3072_SHA256_AES_256',
              'RSA_OAEP_4096_SHA256_AES_256',
              'RSA_OAEP_3072_SHA256',
              'RSA_OAEP_4096_SHA256',
            ]),
            v.description(
              'Required. Immutable. The wrapping method to be used for incoming key material.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The resource name for this ImportJob in the format `projects/*/locations/*/keyRings/*/importJobs/*`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        protectionLevel: v.optional(
          v.pipe(
            v.picklist([
              'PROTECTION_LEVEL_UNSPECIFIED',
              'SOFTWARE',
              'HSM',
              'EXTERNAL',
              'EXTERNAL_VPC',
            ]),
            v.description(
              'Required. Immutable. The protection level of the ImportJob. This must match the protection_level of the version_template on the CryptoKey you attempt to import into.',
            ),
          ),
        ),
        publicKey: v.optional(WrappingPublicKeySchema),
        state: v.optional(
          v.pipe(
            v.picklist(['IMPORT_JOB_STATE_UNSPECIFIED', 'PENDING_GENERATION', 'ACTIVE', 'EXPIRED']),
            v.description(
              'Output only. The current state of the ImportJob, indicating if it can be used.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(ImportJobSchema),
  getV1ParentKeyRings: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/keyRings',
      tags: ['projects'],
      description: 'Lists KeyRings.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListKeyRingsResponseSchema),
  postV1ParentKeyRings: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/keyRings',
      tags: ['projects'],
      description: 'Create a new KeyRing in a given Project and Location.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        keyRingId: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time at which this KeyRing was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The resource name for the KeyRing in the format `projects/*/locations/*/keyRings/*`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(KeyRingSchema),
  getV1ResourceGetIamPolicy: oc
    .route({
      method: 'GET',
      path: '/v1/{resource}:getIamPolicy',
      tags: ['projects'],
      description:
        'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resource: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        'options.requestedPolicyVersion': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(PolicySchema),
  postV1ResourceSetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v1/{resource}:setIamPolicy',
      tags: ['projects'],
      description:
        'Sets the access control policy on the specified resource. Replaces any existing policy. Can return `NOT_FOUND`, `INVALID_ARGUMENT`, and `PERMISSION_DENIED` errors.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resource: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        policy: v.optional(PolicySchema),
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
            ),
          ),
        ),
      }),
    )
    .output(PolicySchema),
  postV1ResourceTestIamPermissions: oc
    .route({
      method: 'POST',
      path: '/v1/{resource}:testIamPermissions',
      tags: ['projects'],
      description:
        'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a `NOT_FOUND` error. Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resource: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
            ),
          ),
        ),
      }),
    )
    .output(TestIamPermissionsResponseSchema),
}
