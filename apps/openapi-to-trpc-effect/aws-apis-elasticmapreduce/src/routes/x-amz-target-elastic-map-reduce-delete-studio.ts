import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteStudioInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceDeleteStudioRouter = t.router({
  postXAmzTargetElasticMapReduceDeleteStudio: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteStudioInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
