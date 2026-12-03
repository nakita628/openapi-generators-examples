import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConnectionSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnections: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        'filter[connection_name][contains]': z.string().exactOptional(),
        'filter[outbound_voice_profile_id]': z
          .string()
          .meta({ examples: ['1293384261075731499'] })
          .exactOptional(),
        sort: z
          .enum(['created_at', 'connection_name', 'active'])
          .default('created_at')
          .meta({ examples: ['connection_name'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ConnectionSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: ConnectionSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
