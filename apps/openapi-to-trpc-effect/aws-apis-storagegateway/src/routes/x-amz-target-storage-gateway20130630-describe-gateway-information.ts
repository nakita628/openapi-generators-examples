import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeGatewayInformationInputSchema,
  DescribeGatewayInformationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeGatewayInformationRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeGatewayInformation: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeGatewayInformationInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeGatewayInformationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
