import { initTRPC, TRPCError } from '@trpc/server'
import { GetApplicationInputSchema, GetApplicationOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006GetApplicationRouter = t.router({
  postXAmzTargetCodeDeploy20141006GetApplication: t.procedure
    .input(GetApplicationInputSchema)
    .output(GetApplicationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
