import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteEnvironmentAccountConnectionInputSchema,
  DeleteEnvironmentAccountConnectionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720DeleteEnvironmentAccountConnectionRouter = t.router({
  postXAmzTargetAwsProton20200720DeleteEnvironmentAccountConnection: t.procedure
    .input(DeleteEnvironmentAccountConnectionInputSchema)
    .output(DeleteEnvironmentAccountConnectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
