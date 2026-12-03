import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmptySchema, PostSecretsSchema, SecretSchema, SecretsSchema } from '../components'

const t = initTRPC.create()

export const secretsRouter = t.router({
  getSecrets: t.procedure
    .input(
      z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
    )
    .output(SecretsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecrets: t.procedure
    .input(PostSecretsSchema)
    .output(SecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsSecrets: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecretsSecretId: t.procedure
    .input(z.object({ secretId: z.string() }))
    .output(SecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsSecretsSecretId: t.procedure
    .input(z.object({ secretId: z.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecretsSecretId: t.procedure
    .input(
      z.object({
        secretId: z.string(),
        data: z.object({}).exactOptional(),
        description: z.string().max(4096).nullable().exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
      }),
    )
    .output(SecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
