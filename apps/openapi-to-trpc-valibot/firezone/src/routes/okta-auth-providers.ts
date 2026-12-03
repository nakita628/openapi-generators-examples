import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OktaAuthProviderListResponseSchema, OktaAuthProviderResponseSchema } from '../components'

const t = initTRPC.create()

export const oktaAuthProvidersRouter = t.router({
  getOktaAuthProviders: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
          name: v.string(),
        }),
      ),
    )
    .output(OktaAuthProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOktaAuthProvidersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(OktaAuthProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
