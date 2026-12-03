import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTerminologiesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701ListTerminologiesRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701ListTerminologies: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListTerminologiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
