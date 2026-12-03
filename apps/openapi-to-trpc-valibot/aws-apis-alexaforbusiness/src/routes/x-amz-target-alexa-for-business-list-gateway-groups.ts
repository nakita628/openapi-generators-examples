import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListGatewayGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListGatewayGroupsRouter = t.router({
  postXAmzTargetAlexaForBusinessListGatewayGroups: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListGatewayGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
