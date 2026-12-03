import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SetStatusInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineSetStatusRouter = t.router({
  postXAmzTargetDataPipelineSetStatus: t.procedure
    .input(Schema.toStandardSchemaV1(SetStatusInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
