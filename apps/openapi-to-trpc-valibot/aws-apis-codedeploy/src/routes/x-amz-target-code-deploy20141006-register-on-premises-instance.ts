import { initTRPC, TRPCError } from '@trpc/server'
import { RegisterOnPremisesInstanceInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006RegisterOnPremisesInstanceRouter = t.router({
  postXAmzTargetCodeDeploy20141006RegisterOnPremisesInstance: t.procedure
    .input(RegisterOnPremisesInstanceInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
