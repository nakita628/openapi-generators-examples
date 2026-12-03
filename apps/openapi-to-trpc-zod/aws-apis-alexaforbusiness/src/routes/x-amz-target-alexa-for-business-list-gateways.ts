import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArnSchema, ListGatewaysResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListGatewaysRouter = t.router({
  postXAmzTargetAlexaForBusinessListGateways: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        GatewayGroupArn: z
          .intersection(
            ArnSchema,
            z.any().meta({ description: 'The gateway group ARN for which to list gateways.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListGatewaysResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
