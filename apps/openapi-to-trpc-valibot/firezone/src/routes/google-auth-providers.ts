import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GoogleAuthProviderListResponseSchema,
  GoogleAuthProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const googleAuthProvidersRouter = t.router({
  getGoogleAuthProviders: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
          name: v.string(),
        }),
      ),
    )
    .output(GoogleAuthProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGoogleAuthProvidersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GoogleAuthProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
