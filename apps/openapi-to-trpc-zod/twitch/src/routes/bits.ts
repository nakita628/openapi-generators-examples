import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetBitsLeaderboardResponseSchema,
  GetCheermotesResponseSchema,
  GetCustomPowerUpResponseSchema,
  GetExtensionBitsProductsResponseSchema,
  UpdateExtensionBitsProductBodySchema,
  UpdateExtensionBitsProductResponseSchema,
} from '../components'

const t = initTRPC.create()

export const bitsRouter = t.router({
  getBitsLeaderboard: t.procedure
    .input(
      z.object({
        count: z.int32().exactOptional(),
        period: z.enum(['day', 'week', 'month', 'year', 'all']).exactOptional(),
        started_at: z.iso.datetime({ offset: true }).exactOptional(),
        user_id: z.string().exactOptional(),
      }),
    )
    .output(GetBitsLeaderboardResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBitsCheermotes: t.procedure
    .input(z.object({ broadcaster_id: z.string().exactOptional() }))
    .output(GetCheermotesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBitsCustomPowerUps: t.procedure
    .input(z.object({ broadcaster_id: z.string(), id: z.array(z.string()).exactOptional() }))
    .output(GetCustomPowerUpResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBitsExtensions: t.procedure
    .input(z.object({ should_include_all: z.boolean().exactOptional() }))
    .output(GetExtensionBitsProductsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBitsExtensions: t.procedure
    .input(UpdateExtensionBitsProductBodySchema)
    .output(UpdateExtensionBitsProductResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
