import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListRootsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListRootsRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128ListRoots: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListRootsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
