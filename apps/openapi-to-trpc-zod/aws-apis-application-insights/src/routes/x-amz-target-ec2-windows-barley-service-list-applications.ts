import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListApplicationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceListApplicationsRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceListApplications: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListApplicationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
