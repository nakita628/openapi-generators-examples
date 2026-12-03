import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { APIKeyInfoSchema, ZoneInfoSchema, ZoneStatsSchema } from '../components'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfoApi: t.procedure
    .input(v.partial(v.object({ api_key: v.string() })))
    .output(APIKeyInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInfoStat: t.procedure
    .input(
      v.object({
        page: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer()), 50),
      }),
    )
    .output(v.array(ZoneStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInfoStatZone: t.procedure
    .input(
      v.object({
        zone: v.string(),
        page: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer()), 50),
      }),
    )
    .output(ZoneStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInfoTld: t.procedure.output(v.array(ZoneInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInfoTldZone: t.procedure
    .input(
      v.object({
        zone: v.string(),
        page: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer()), 50),
      }),
    )
    .output(ZoneInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
