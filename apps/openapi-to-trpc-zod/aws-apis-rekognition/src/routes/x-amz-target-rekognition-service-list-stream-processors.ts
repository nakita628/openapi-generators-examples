import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListStreamProcessorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceListStreamProcessorsRouter = t.router({
  postXAmzTargetRekognitionServiceListStreamProcessors: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListStreamProcessorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
