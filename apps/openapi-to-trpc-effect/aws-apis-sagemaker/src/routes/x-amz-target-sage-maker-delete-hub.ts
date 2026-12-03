import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteHubRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteHubRouter = t.router({
  postXAmzTargetSageMakerDeleteHub: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteHubRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
