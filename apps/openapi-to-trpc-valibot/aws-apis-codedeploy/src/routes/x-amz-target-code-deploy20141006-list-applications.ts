import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListApplicationsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006ListApplicationsRouter = t.router({
  postXAmzTargetCodeDeploy20141006ListApplications: t.procedure
    .input(v.partial(v.object({ nextToken: v.string() })))
    .output(ListApplicationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
