import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAnomalyDetectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListAnomalyDetectorsRouter = t.router({
  postListAnomalyDetectors: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListAnomalyDetectorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
