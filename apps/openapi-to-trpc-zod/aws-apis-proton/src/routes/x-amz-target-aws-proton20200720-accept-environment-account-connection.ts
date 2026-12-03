import { initTRPC, TRPCError } from '@trpc/server'
import {
  AcceptEnvironmentAccountConnectionInputSchema,
  AcceptEnvironmentAccountConnectionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720AcceptEnvironmentAccountConnectionRouter = t.router({
  postXAmzTargetAwsProton20200720AcceptEnvironmentAccountConnection: t.procedure
    .input(AcceptEnvironmentAccountConnectionInputSchema)
    .output(AcceptEnvironmentAccountConnectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
