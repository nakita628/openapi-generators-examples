import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ApiResponseSchema,
  DecryptedSecretSchema,
  SecretSchema,
  SecretWithMetadataSchema,
} from '../components'

const t = initTRPC.create()

export const secretsRouter = t.router({
  getSecrets: t.procedure
    .output(v.object({ secrets: v.array(SecretWithMetadataSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecrets: t.procedure
    .input(SecretSchema)
    .output(SecretWithMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecretsFindByLabels: t.procedure
    .output(v.object({ secrets: v.array(SecretWithMetadataSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecretsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SecretWithMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSecretsId: t.procedure
    .input(v.object({ id: v.string(), body: SecretSchema }))
    .output(SecretWithMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecretsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecretsIdDecrypt: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DecryptedSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
