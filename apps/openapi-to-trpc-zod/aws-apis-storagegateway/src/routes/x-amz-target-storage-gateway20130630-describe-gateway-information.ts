import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeGatewayInformationInputSchema,
  DescribeGatewayInformationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeGatewayInformationRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeGatewayInformation: t.procedure
    .input(DescribeGatewayInformationInputSchema)
    .output(DescribeGatewayInformationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
