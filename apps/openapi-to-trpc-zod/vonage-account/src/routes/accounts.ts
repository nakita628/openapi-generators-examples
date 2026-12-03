import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SecretInfoSchema, SecretMgmtLinksSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccountsApiKeySecrets: t.procedure
    .input(z.object({ api_key: z.string() }))
    .output(
      z.object({
        _embedded: z
          .object({
            secrets: z
              .array(SecretInfoSchema)
              .meta({ description: 'Array of API secrets' })
              .exactOptional(),
          })
          .meta({ description: 'The single `secrets` key returns an array of API secrets' })
          .exactOptional(),
        _links: SecretMgmtLinksSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsApiKeySecrets: t.procedure
    .input(
      z.object({
        api_key: z.string(),
        secret: z
          .string()
          .meta({
            description:
              'The new secret must follow these rules:\n\n* minimum 8 characters\n* maximum 25 characters\n* minimum 1 lower case character\n* minimum 1 upper case character\n* minimum 1 digit\n',
            examples: ['example-4PI-secret'],
          }),
      }),
    )
    .output(SecretInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsApiKeySecretsSecretId: t.procedure
    .input(z.object({ api_key: z.string(), secret_id: z.string() }))
    .output(SecretInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsApiKeySecretsSecretId: t.procedure
    .input(z.object({ api_key: z.string(), secret_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
