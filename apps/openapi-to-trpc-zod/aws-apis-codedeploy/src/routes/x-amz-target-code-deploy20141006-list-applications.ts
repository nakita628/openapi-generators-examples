import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListApplicationsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006ListApplicationsRouter = t.router({
  postXAmzTargetCodeDeploy20141006ListApplications: t.procedure
    .input(z.object({ nextToken: z.string().exactOptional() }))
    .output(ListApplicationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
