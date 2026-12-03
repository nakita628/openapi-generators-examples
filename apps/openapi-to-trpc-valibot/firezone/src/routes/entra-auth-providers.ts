import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EntraAuthProviderListResponseSchema, EntraAuthProviderResponseSchema } from '../components'

const t = initTRPC.create()

export const entraAuthProvidersRouter = t.router({
  getEntraAuthProviders: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
          name: v.string(),
        }),
      ),
    )
    .output(EntraAuthProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntraAuthProvidersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(EntraAuthProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
