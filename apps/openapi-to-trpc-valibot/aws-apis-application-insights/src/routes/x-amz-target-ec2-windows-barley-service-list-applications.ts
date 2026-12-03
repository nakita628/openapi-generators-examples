import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListApplicationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceListApplicationsRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceListApplications: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListApplicationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
