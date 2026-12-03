import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListOrganizationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListOrganizationsRouter = t.router({
  postXAmzTargetWorkMailServiceListOrganizations: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListOrganizationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
