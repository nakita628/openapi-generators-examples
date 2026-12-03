import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListRootsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListRootsRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128ListRoots: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListRootsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
