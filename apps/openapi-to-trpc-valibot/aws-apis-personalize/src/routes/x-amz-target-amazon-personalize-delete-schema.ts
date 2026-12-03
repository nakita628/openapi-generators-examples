import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteSchemaRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDeleteSchemaRouter = t.router({
  postXAmzTargetAmazonPersonalizeDeleteSchema: t.procedure
    .input(DeleteSchemaRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
