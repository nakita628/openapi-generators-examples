import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeEntitiesDetectionV2JobRequestSchema,
  DescribeEntitiesDetectionV2JobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030DescribeEntitiesDetectionV2JobRouter = t.router({
  postXAmzTargetComprehendMedical20181030DescribeEntitiesDetectionV2Job: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEntitiesDetectionV2JobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeEntitiesDetectionV2JobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
