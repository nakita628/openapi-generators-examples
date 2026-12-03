import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListWebhooksOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709ListWebhooksRouter = t.router({
  postXAmzTargetCodePipeline20150709ListWebhooks: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListWebhooksOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
