import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { APIKeyInfoSchema, ZoneInfoSchema, ZoneStatsSchema } from '../components'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfoApi: t.procedure
    .input(z.object({ api_key: z.string().exactOptional() }))
    .output(APIKeyInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInfoStat: t.procedure
    .input(
      z.object({ page: z.string().exactOptional(), limit: z.int().default(50).exactOptional() }),
    )
    .output(z.array(ZoneStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInfoStatZone: t.procedure
    .input(
      z.object({
        zone: z.string(),
        page: z.string().exactOptional(),
        limit: z.int().default(50).exactOptional(),
      }),
    )
    .output(ZoneStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInfoTld: t.procedure.output(z.array(ZoneInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInfoTldZone: t.procedure
    .input(
      z.object({
        zone: z.string(),
        page: z.string().exactOptional(),
        limit: z.int().default(50).exactOptional(),
      }),
    )
    .output(ZoneInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
