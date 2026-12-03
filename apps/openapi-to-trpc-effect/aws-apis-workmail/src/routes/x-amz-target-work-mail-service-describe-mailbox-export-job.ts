import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeMailboxExportJobRequestSchema,
  DescribeMailboxExportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDescribeMailboxExportJobRouter = t.router({
  postXAmzTargetWorkMailServiceDescribeMailboxExportJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeMailboxExportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeMailboxExportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
