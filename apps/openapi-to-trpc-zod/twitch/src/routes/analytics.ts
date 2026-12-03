import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetExtensionAnalyticsResponseSchema, GetGameAnalyticsResponseSchema } from '../components'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  getAnalyticsExtensions: t.procedure
    .input(
      z.object({
        extension_id: z.string().exactOptional(),
        type: z.literal('overview_v2').exactOptional(),
        started_at: z.iso.datetime({ offset: true }).exactOptional(),
        ended_at: z.iso.datetime({ offset: true }).exactOptional(),
        first: z.int32().exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .output(GetExtensionAnalyticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsGames: t.procedure
    .input(
      z.object({
        game_id: z.string().exactOptional(),
        type: z.literal('overview_v2').exactOptional(),
        started_at: z.iso.datetime({ offset: true }).exactOptional(),
        ended_at: z.iso.datetime({ offset: true }).exactOptional(),
        first: z.int32().exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .output(GetGameAnalyticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
