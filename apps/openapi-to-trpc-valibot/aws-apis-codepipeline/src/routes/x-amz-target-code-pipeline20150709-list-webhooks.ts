import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListWebhooksOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709ListWebhooksRouter = t.router({
  postXAmzTargetCodePipeline20150709ListWebhooks: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListWebhooksOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
