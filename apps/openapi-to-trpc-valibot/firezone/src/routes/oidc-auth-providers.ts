import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OIDCAuthProviderListResponseSchema, OIDCAuthProviderResponseSchema } from '../components'

const t = initTRPC.create()

export const oidcAuthProvidersRouter = t.router({
  getOidcAuthProviders: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
          name: v.string(),
        }),
      ),
    )
    .output(OIDCAuthProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOidcAuthProvidersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(OIDCAuthProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
