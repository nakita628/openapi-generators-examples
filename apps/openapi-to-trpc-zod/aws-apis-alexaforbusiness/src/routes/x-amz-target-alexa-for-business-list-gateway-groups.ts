import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListGatewayGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListGatewayGroupsRouter = t.router({
  postXAmzTargetAlexaForBusinessListGatewayGroups: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListGatewayGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
