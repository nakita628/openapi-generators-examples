import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const kmsKeyRouter = t.router({
  postKmsKeyIdDisableKeyRotation: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(DisableKmsKeyRotationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKmsKeyId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(GetKmsKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdEnable: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKmsKeyIdListKeyRotations: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ListKmsKeyRotationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdEnableKeyRotation: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdRotate: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(RotateKmsKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdDecrypt: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdDisable: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdEncrypt: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKmsKey: t.procedure.output(ListKmsKeysResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postKmsKey: t.procedure
    .input(CreateKmsKeyRequestSchema)
    .output(CreateKmsKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdScheduleDeletion: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdReEncrypt: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        source: z.object({
          key: z
            .uuid()
            .meta({
              description: 'The ID of the source key currently protecting the data payload.',
            }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdReplicate: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        zone: z
          .string()
          .meta({ description: 'The targeted cloud zone where the KMS key should be replicated.' }),
      }),
    )
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdCancelDeletion: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdGenerateDataKey: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
