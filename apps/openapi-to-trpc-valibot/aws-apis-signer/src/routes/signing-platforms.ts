import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetSigningPlatformResponseSchema, ListSigningPlatformsResponseSchema } from '../components'

const t = initTRPC.create()

export const signingPlatformsRouter = t.router({
  getSigningPlatformsPlatformId: t.procedure
    .input(v.object({ platformId: v.string() }))
    .output(GetSigningPlatformResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSigningPlatforms: t.procedure
    .input(
      v.partial(
        v.object({
          category: v.string(),
          partner: v.string(),
          target: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
          nextToken: v.string(),
        }),
      ),
    )
    .output(ListSigningPlatformsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
