import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeChapCredentialsInputSchema,
  DescribeChapCredentialsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeChapCredentialsRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeChapCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeChapCredentialsInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeChapCredentialsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
