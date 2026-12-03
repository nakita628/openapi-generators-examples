import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          period: v.picklist(['day', 'week', 'month', 'year', 'all']),
          started_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          user_id: v.string(),
        }),
      ),
    )
    .output(GetBitsLeaderboardResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBitsCheermotes: t.procedure
    .input(v.partial(v.object({ broadcaster_id: v.string() })))
    .output(GetCheermotesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBitsCustomPowerUps: t.procedure
    .input(v.object({ broadcaster_id: v.string(), id: v.optional(v.array(v.string())) }))
    .output(GetCustomPowerUpResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBitsExtensions: t.procedure
    .input(v.partial(v.object({ should_include_all: v.boolean() })))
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
