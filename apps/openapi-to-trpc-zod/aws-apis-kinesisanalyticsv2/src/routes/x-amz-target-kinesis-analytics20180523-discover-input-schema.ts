import { initTRPC, TRPCError } from '@trpc/server'
import { DiscoverInputSchemaRequestSchema, DiscoverInputSchemaResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523DiscoverInputSchemaRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523DiscoverInputSchema: t.procedure
    .input(DiscoverInputSchemaRequestSchema)
    .output(DiscoverInputSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
