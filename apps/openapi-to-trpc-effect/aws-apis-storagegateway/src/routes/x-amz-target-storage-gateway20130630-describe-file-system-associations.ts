import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeFileSystemAssociationsInputSchema,
  DescribeFileSystemAssociationsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeFileSystemAssociationsRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeFileSystemAssociations: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeFileSystemAssociationsInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeFileSystemAssociationsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
