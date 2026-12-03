import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ApiResponseSchema,
  DecryptedSecretSchema,
  SecretSchema,
  SecretWithMetadataSchema,
} from '../components'

const t = initTRPC.create()

export const secretsRouter = t.router({
  getSecrets: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ secrets: Schema.Array(SecretWithMetadataSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecrets: t.procedure
    .input(Schema.toStandardSchemaV1(SecretSchema))
    .output(Schema.toStandardSchemaV1(SecretWithMetadataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecretsFindByLabels: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ secrets: Schema.Array(SecretWithMetadataSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecretsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SecretWithMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSecretsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, body: SecretSchema })))
    .output(Schema.toStandardSchemaV1(SecretWithMetadataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecretsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecretsIdDecrypt: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DecryptedSecretSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
