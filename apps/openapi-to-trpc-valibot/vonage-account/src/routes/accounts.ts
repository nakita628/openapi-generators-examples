import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SecretInfoSchema, SecretMgmtLinksSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccountsApiKeySecrets: t.procedure
    .input(v.object({ api_key: v.string() }))
    .output(
      v.partial(
        v.object({
          _embedded: v.pipe(
            v.partial(
              v.object({
                secrets: v.pipe(v.array(SecretInfoSchema), v.description('Array of API secrets')),
              }),
            ),
            v.description('The single `secrets` key returns an array of API secrets'),
          ),
          _links: SecretMgmtLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsApiKeySecrets: t.procedure
    .input(
      v.object({
        api_key: v.string(),
        secret: v.pipe(
          v.string(),
          v.description(
            'The new secret must follow these rules:\n\n* minimum 8 characters\n* maximum 25 characters\n* minimum 1 lower case character\n* minimum 1 upper case character\n* minimum 1 digit\n',
          ),
          v.metadata({ examples: ['example-4PI-secret'] }),
        ),
      }),
    )
    .output(SecretInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsApiKeySecretsSecretId: t.procedure
    .input(v.object({ api_key: v.string(), secret_id: v.string() }))
    .output(SecretInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsApiKeySecretsSecretId: t.procedure
    .input(v.object({ api_key: v.string(), secret_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
