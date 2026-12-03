import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListOrganizationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListOrganizationsRouter = t.router({
  postXAmzTargetWorkMailServiceListOrganizations: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListOrganizationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
