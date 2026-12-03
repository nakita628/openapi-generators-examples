import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeregisterOnPremisesInstanceInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006DeregisterOnPremisesInstanceRouter = t.router({
  postXAmzTargetCodeDeploy20141006DeregisterOnPremisesInstance: t.procedure
    .input(Schema.toStandardSchemaV1(DeregisterOnPremisesInstanceInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
