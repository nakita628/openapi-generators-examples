import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArnSchema, ListGatewaysResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListGatewaysRouter = t.router({
  postXAmzTargetAlexaForBusinessListGateways: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          GatewayGroupArn: v.intersect([
            ArnSchema,
            v.pipe(v.any(), v.description('The gateway group ARN for which to list gateways.')),
          ]),
        }),
      ),
    )
    .output(ListGatewaysResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
