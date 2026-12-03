import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListPipelinesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineListPipelinesRouter = t.router({
  postXAmzTargetDataPipelineListPipelines: t.procedure
    .input(z.object({ marker: z.string().exactOptional() }))
    .output(ListPipelinesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
