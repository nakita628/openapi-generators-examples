import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const kmsKeyRouter = t.router({
  postKmsKeyIdDisableKeyRotation: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKmsKeyId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdEnable: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKmsKeyIdListKeyRotations: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdEnableKeyRotation: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'rotation-period': v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(90), v.maxValue(2560)), 365),
          v.description('The number of days between each automatic key rotation.'),
        ),
      }),
    )
    .output(EnableKmsKeyRotationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdRotate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdDecrypt: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdDisable: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdEncrypt: t.procedure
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'delay-days': v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(7), v.maxValue(30)), 30),
          v.description('Number of days to wait until deletion is final.'),
        ),
      }),
    )
    .output(ScheduleKmsKeyDeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdReEncrypt: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdReplicate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdCancelDeletion: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdGenerateDataKey: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
