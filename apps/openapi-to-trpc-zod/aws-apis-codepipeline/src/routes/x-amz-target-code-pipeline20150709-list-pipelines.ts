import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListPipelinesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709ListPipelinesRouter = t.router({
  postXAmzTargetCodePipeline20150709ListPipelines: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListPipelinesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
