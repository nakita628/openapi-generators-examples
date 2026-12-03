import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeNodeAssociationStatusRequestSchema,
  DescribeNodeAssociationStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101DescribeNodeAssociationStatusRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101DescribeNodeAssociationStatus: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeNodeAssociationStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeNodeAssociationStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
