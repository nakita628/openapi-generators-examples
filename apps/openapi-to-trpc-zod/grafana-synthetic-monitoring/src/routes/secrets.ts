import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ApiResponseSchema,
  DecryptedSecretSchema,
  SecretSchema,
  SecretWithMetadataSchema,
} from '../components'

const t = initTRPC.create()

export const secretsRouter = t.router({
  getSecrets: t.procedure
    .output(z.object({ secrets: z.array(SecretWithMetadataSchema) }))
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
    .output(z.object({ secrets: z.array(SecretWithMetadataSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecretsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SecretWithMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSecretsId: t.procedure
    .input(z.object({ id: z.string(), body: SecretSchema }))
    .output(SecretWithMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecretsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecretsIdDecrypt: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DecryptedSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
