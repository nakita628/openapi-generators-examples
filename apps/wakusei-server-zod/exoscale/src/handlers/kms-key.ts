import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ id: z.uuid() }))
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
  .input(z.object({ id: z.uuid() }))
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
  .input(z.object({ id: z.uuid() }))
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
  .input(z.object({ id: z.uuid() }))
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
    z.object({
      id: z.uuid(),
      'rotation-period': z
        .int()
        .min(90)
        .max(2560)
        .default(365)
        .meta({ description: 'The number of days between each automatic key rotation.' })
        .exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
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
    z.object({
      id: z.uuid(),
      'encryption-context': z
        .string()
        .nullable()
        .meta({
          description:
            'The exact Base64-encoded Additional Authenticated Data (AAD) used during encryption to verify data integrity.',
        })
        .exactOptional(),
      ciphertext: z
        .string()
        .meta({ description: 'The Base64-encoded ciphertext payload to be decrypted.' }),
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
  .input(z.object({ id: z.uuid() }))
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
    z.object({
      id: z.uuid(),
      'encryption-context': z
        .string()
        .nullable()
        .meta({
          description:
            'Base64-encoded bytes to be used as the Additional Authenticated Data (AAD) for encryption integrity.',
        })
        .exactOptional(),
      plaintext: z
        .string()
        .meta({ description: 'The Base64-encoded plaintext data you wish to encrypt.' }),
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
    z.object({
      id: z.uuid(),
      'delay-days': z
        .int()
        .min(7)
        .max(30)
        .default(30)
        .meta({ description: 'Number of days to wait until deletion is final.' })
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      source: z.object({
        key: z
          .uuid()
          .meta({ description: 'The ID of the source key currently protecting the data payload.' }),
        'encryption-context': z
          .string()
          .nullable()
          .meta({
            description:
              'Optional Base64-encoded encryption context originally appended to the AAD to confirm package validation rules.',
          })
          .exactOptional(),
        ciphertext: z
          .string()
          .meta({
            description:
              'The Base64-encoded encrypted payload package ready to undergo source-side key decryption.',
          }),
      }),
      destination: z.object({
        key: z
          .uuid()
          .meta({
            description:
              'The ID of the target key chosen to encapsulate the newly shifted data translation.',
          }),
        'encryption-context': z
          .string()
          .nullable()
          .meta({
            description:
              'Optional new Base64-encoded encryption context to apply under the target destination envelope.',
          })
          .exactOptional(),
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
    z.object({
      id: z.uuid(),
      zone: z
        .string()
        .meta({ description: 'The targeted cloud zone where the KMS key should be replicated.' }),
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
  .input(z.object({ id: z.uuid() }))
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
    z.object({
      id: z.uuid(),
      'key-spec': z.literal('AES-256').exactOptional(),
      'bytes-count': z.int().min(1).max(1024).exactOptional(),
      'encryption-context': z
        .string()
        .nullable()
        .meta({
          description:
            'Base64-encoded Additional Authenticated Data binding key generation parameters securely to operational scope.',
        })
        .exactOptional(),
    }),
  )
  .output(GenerateDataKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
