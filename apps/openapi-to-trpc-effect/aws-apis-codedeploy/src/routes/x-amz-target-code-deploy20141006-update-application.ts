import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateApplicationInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006UpdateApplicationRouter = t.router({
  postXAmzTargetCodeDeploy20141006UpdateApplication: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateApplicationInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
