import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterOnPremisesInstanceInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006RegisterOnPremisesInstanceRouter = t.router({
  postXAmzTargetCodeDeploy20141006RegisterOnPremisesInstance: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterOnPremisesInstanceInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
