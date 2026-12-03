import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetSigningPlatformResponseSchema, ListSigningPlatformsResponseSchema } from '../components'

const t = initTRPC.create()

export const signingPlatformsRouter = t.router({
  getSigningPlatformsPlatformId: t.procedure
    .input(z.object({ platformId: z.string() }))
    .output(GetSigningPlatformResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSigningPlatforms: t.procedure
    .input(
      z.object({
        category: z.string().exactOptional(),
        partner: z.string().exactOptional(),
        target: z.string().exactOptional(),
        maxResults: z.int().min(1).max(25).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListSigningPlatformsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
