import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(DisableKmsKeyRotationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKmsKeyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(GetKmsKeyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdEnable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKmsKeyIdListKeyRotations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(ListKmsKeyRotationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdEnableKeyRotation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          'rotation-period': Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(90),
            Schema.isLessThanOrEqualTo(2560),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(365)))
            .annotate({ description: 'The number of days between each automatic key rotation.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnableKmsKeyRotationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdRotate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(RotateKmsKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdDecrypt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          'encryption-context': Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The exact Base64-encoded Additional Authenticated Data (AAD) used during encryption to verify data integrity.',
            }),
          ),
          ciphertext: Schema.String.annotate({
            description: 'The Base64-encoded ciphertext payload to be decrypted.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DecryptResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdDisable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdEncrypt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          'encryption-context': Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Base64-encoded bytes to be used as the Additional Authenticated Data (AAD) for encryption integrity.',
            }),
          ),
          plaintext: Schema.String.annotate({
            description: 'The Base64-encoded plaintext data you wish to encrypt.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EncryptResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKmsKey: t.procedure.output(Schema.toStandardSchemaV1(ListKmsKeysResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postKmsKey: t.procedure
    .input(Schema.toStandardSchemaV1(CreateKmsKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateKmsKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdScheduleDeletion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          'delay-days': Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(7),
            Schema.isLessThanOrEqualTo(30),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({ description: 'Number of days to wait until deletion is final.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScheduleKmsKeyDeletionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdReEncrypt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          source: Schema.Struct({
            key: Schema.String.check(Schema.isUUID()).annotate({
              description: 'The ID of the source key currently protecting the data payload.',
            }),
            'encryption-context': Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Optional Base64-encoded encryption context originally appended to the AAD to confirm package validation rules.',
              }),
            ),
            ciphertext: Schema.String.annotate({
              description:
                'The Base64-encoded encrypted payload package ready to undergo source-side key decryption.',
            }),
          }),
          destination: Schema.Struct({
            key: Schema.String.check(Schema.isUUID()).annotate({
              description:
                'The ID of the target key chosen to encapsulate the newly shifted data translation.',
            }),
            'encryption-context': Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Optional new Base64-encoded encryption context to apply under the target destination envelope.',
              }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReEncryptResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdReplicate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          zone: Schema.String.annotate({
            description: 'The targeted cloud zone where the KMS key should be replicated.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdCancelDeletion: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKmsKeyIdGenerateDataKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          'key-spec': Schema.optionalKey(Schema.Literal('AES-256')),
          'bytes-count': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          'encryption-context': Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Base64-encoded Additional Authenticated Data binding key generation parameters securely to operational scope.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenerateDataKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
