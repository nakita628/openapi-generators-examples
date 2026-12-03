import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeWorkingStorageInputSchema,
  DescribeWorkingStorageOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeWorkingStorageRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeWorkingStorage: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeWorkingStorageInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeWorkingStorageOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
