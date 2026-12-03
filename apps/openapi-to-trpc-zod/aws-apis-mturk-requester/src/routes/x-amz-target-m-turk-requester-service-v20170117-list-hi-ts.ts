import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListHITsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListHITsRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ListHITs: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListHITsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
