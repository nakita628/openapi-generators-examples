import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConfigLogSchema } from '../components'

const t = initTRPC.create()

export const configRouter = t.router({
  getConfig: t.procedure.input(z.object({ search: z.string().exactOptional() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfigLogs: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        type: z.string().exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        configlogs: z.array(ConfigLogSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
