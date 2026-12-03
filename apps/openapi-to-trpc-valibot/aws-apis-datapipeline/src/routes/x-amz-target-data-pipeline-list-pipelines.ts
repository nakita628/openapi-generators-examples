import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListPipelinesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineListPipelinesRouter = t.router({
  postXAmzTargetDataPipelineListPipelines: t.procedure
    .input(v.partial(v.object({ marker: v.string() })))
    .output(ListPipelinesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
