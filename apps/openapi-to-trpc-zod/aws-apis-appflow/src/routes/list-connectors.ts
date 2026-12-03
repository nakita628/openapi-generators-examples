import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListConnectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const listConnectorsRouter = t.router({
  postListConnectors: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListConnectorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
