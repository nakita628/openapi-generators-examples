import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateEnvironmentAccountConnectionInputSchema,
  UpdateEnvironmentAccountConnectionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateEnvironmentAccountConnectionRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateEnvironmentAccountConnection: t.procedure
    .input(UpdateEnvironmentAccountConnectionInputSchema)
    .output(UpdateEnvironmentAccountConnectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
