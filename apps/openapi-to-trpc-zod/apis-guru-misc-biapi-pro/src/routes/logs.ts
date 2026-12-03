import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConnectionLogSchema } from '../components'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogs: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        period: z.string().exactOptional(),
        id_user: z.int().exactOptional(),
        id_connection: z.int().exactOptional(),
        id_connector: z.int().exactOptional(),
        connector_uuid: z.string().exactOptional(),
        error: z.string().exactOptional(),
        id_source: z.int().exactOptional(),
        id_max: z.int().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        connectionlogs: z.array(ConnectionLogSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
