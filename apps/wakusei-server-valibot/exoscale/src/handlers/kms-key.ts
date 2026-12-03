import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateKmsKeyRequestSchema,
  CreateKmsKeyResponseSchema,
  DecryptResponseSchema,
  DisableKmsKeyRotationResponseSchema,
  EnableKmsKeyRotationResponseSchema,
  EncryptResponseSchema,
  GenerateDataKeyResponseSchema,
  GetKmsKeyResponseSchema,
  ListKmsKeyRotationsResponseSchema,
  ListKmsKeysResponseSchema,
  ReEncryptResponseSchema,
  RotateKmsKeyResponseSchema,
  ScheduleKmsKeyDeletionResponseSchema,
  SuccessResponseSchema,
} from '../components'

export const postKmsKeyIdDisableKeyRotation = os
  .route({
    method: 'POST',
    path: '/kms-key/{id}/disable-key-rotation',
    tags: ['kms-key'],
    summary: 'Disable Key Rotation',
    description: 'Disable the periodic rotation of a KMS Key.',
    successDescription: 'Key rotation disabled',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(DisableKmsKeyRotationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKmsKeyId = os
  .route({
    method: 'GET',
    path: '/kms-key/{id}',
    tags: ['kms-key'],
    summary: 'Get KMS Key',
    description: 'Retrieve KMS Key details.',
    successDescription: 'KMS Key Details',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(GetKmsKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKmsKeyIdEnable = os
  .route({
    method: 'POST',
    path: '/kms-key/{id}/enable',
    tags: ['kms-key'],
    summary: 'Enable KMS Key',
    description:
      'Enables a KMS Key by setting its state to "enabled". It restores the ability to fully use the KMS key for cryptographic operations and key lifecycle operations.',
    successDescription: 'Key enabled',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKmsKeyIdListKeyRotations = os
  .route({
    method: 'GET',
    path: '/kms-key/{id}/list-key-rotations',
    tags: ['kms-key'],
    summary: 'List KMS Key Rotations',
    description: 'List all the key material versions of a KMS Key.',
    successDescription: 'The list of all historical rotations for the requested KMS key.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ListKmsKeyRotationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKmsKeyIdEnableKeyRotation = os
  .route({
    method: 'POST',
    path: '/kms-key/{id}/enable-key-rotation',
    tags: ['kms-key'],
    summary: 'Enable Key Rotation',
    description: 'Enable the periodic rotation of a KMS Key.',
    successDescription: 'Periodic key rotation enabled',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'rotation-period': v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(90), v.maxValue(2560)), 365),
          v.description('The number of days between each automatic key rotation.'),
        ),
      ),
    }),
  )
  .output(EnableKmsKeyRotationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKmsKeyIdRotate = os
  .route({
    method: 'POST',
    path: '/kms-key/{id}/rotate',
    tags: ['kms-key'],
    summary: 'Rotate Key',
    description: 'Performs an immediate rotation of the key material for a symmetric key.',
    successDescription: 'Key rotated',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(RotateKmsKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKmsKeyIdDecrypt = os
  .route({
    method: 'POST',
    path: '/kms-key/{id}/decrypt',
    tags: ['crypto'],
    summary: 'Decrypt',
    description: 'Decrypts a ciphertext.',
    successDescription: 'Base64 encoded plaintext.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'encryption-context': v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The exact Base64-encoded Additional Authenticated Data (AAD) used during encryption to verify data integrity.',
          ),
        ),
      ),
      ciphertext: v.pipe(
        v.string(),
        v.description('The Base64-encoded ciphertext payload to be decrypted.'),
      ),
    }),
  )
  .output(DecryptResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKmsKeyIdDisable = os
  .route({
    method: 'POST',
    path: '/kms-key/{id}/disable',
    tags: ['kms-key'],
    summary: 'Disable KMS Key',
    description:
      'Disables a KMS Key by setting its state to "disabled". This prevents the use of the KMS key for cryptographic and key lifecycle operations.',
    successDescription: 'Key disabled',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKmsKeyIdEncrypt = os
  .route({
    method: 'POST',
    path: '/kms-key/{id}/encrypt',
    tags: ['crypto'],
    summary: 'Encrypt',
    description: 'Encrypts a plaintext.',
    successDescription: 'Base64 encoded ciphertext',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'encryption-context': v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Base64-encoded bytes to be used as the Additional Authenticated Data (AAD) for encryption integrity.',
          ),
        ),
      ),
      plaintext: v.pipe(
        v.string(),
        v.description('The Base64-encoded plaintext data you wish to encrypt.'),
      ),
    }),
  )
  .output(EncryptResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKmsKey = os
  .route({
    method: 'GET',
    path: '/kms-key',
    tags: ['kms-key'],
    summary: 'List KMS Keys',
    description: 'Lists all KMS Keys in your organization in a given zone.',
    successDescription: 'A list of all KMS keys in the target zone',
  })
  .output(ListKmsKeysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKmsKey = os
  .route({
    method: 'POST',
    path: '/kms-key',
    tags: ['kms-key'],
    summary: 'Create KMS Key',
    description:
      'Create a customer-managed unique KMS Key in your organization. A KMS Key is a logical representation of a cryptographic key material. It also includes metadata such as a UUID, a name and its state.',
    successDescription: 'Created new KMS key',
  })
  .input(CreateKmsKeyRequestSchema)
  .output(CreateKmsKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKmsKeyIdScheduleDeletion = os
  .route({
    method: 'POST',
    path: '/kms-key/{id}/schedule-deletion',
    tags: ['kms-key'],
    summary: 'Schedule KMS Key Deletion',
    description:
      'Schedules a KMS key for deletion after a delay. You can specify a delay of 7-30 days.',
    successDescription: 'Key deletion scheduled',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'delay-days': v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(7), v.maxValue(30)), 30),
          v.description('Number of days to wait until deletion is final.'),
        ),
      ),
    }),
  )
  .output(ScheduleKmsKeyDeletionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKmsKeyIdReEncrypt = os
  .route({
    method: 'POST',
    path: '/kms-key/{id}/re-encrypt',
    tags: ['crypto'],
    summary: 'Re-encrypt',
    description:
      'Decrypts an existing ciphertext using its original key material and re-encrypts the underlying plaintext using a specified KMS key or the latest key material of the same KMS Key.',
    successDescription: 'Base64 encoded ciphertext',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      source: v.object({
        key: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The ID of the source key currently protecting the data payload.'),
        ),
        'encryption-context': v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional Base64-encoded encryption context originally appended to the AAD to confirm package validation rules.',
            ),
          ),
        ),
        ciphertext: v.pipe(
          v.string(),
          v.description(
            'The Base64-encoded encrypted payload package ready to undergo source-side key decryption.',
          ),
        ),
      }),
      destination: v.object({
        key: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'The ID of the target key chosen to encapsulate the newly shifted data translation.',
          ),
        ),
        'encryption-context': v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional new Base64-encoded encryption context to apply under the target destination envelope.',
            ),
          ),
        ),
      }),
    }),
  )
  .output(ReEncryptResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKmsKeyIdReplicate = os
  .route({
    method: 'POST',
    path: '/kms-key/{id}/replicate',
    tags: ['kms-key'],
    summary: 'Replicate KMS Key',
    description: 'Replicate a KMS key to a target zone.',
    successDescription: 'Key replication target registered',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      zone: v.pipe(
        v.string(),
        v.description('The targeted cloud zone where the KMS key should be replicated.'),
      ),
    }),
  )
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKmsKeyIdCancelDeletion = os
  .route({
    method: 'POST',
    path: '/kms-key/{id}/cancel-deletion',
    tags: ['kms-key'],
    summary: 'Cancel KMS Key Deletion',
    description: 'Cancels the scheduled deletion of a KMS Key.',
    successDescription: 'Key deletion cancelled',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKmsKeyIdGenerateDataKey = os
  .route({
    method: 'POST',
    path: '/kms-key/{id}/generate-data-key',
    tags: ['crypto'],
    summary: 'Generate Data Encryption Key',
    description: 'Generate a Data Encryption Key from a given KMS Key.',
    successDescription:
      'Data Encryption Key in the clear and in its base64 encoded encrypted format.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'key-spec': v.optional(v.literal('AES-256')),
      'bytes-count': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024))),
      'encryption-context': v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Base64-encoded Additional Authenticated Data binding key generation parameters securely to operational scope.',
          ),
        ),
      ),
    }),
  )
  .output(GenerateDataKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
