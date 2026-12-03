import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeOrderableReplicationInstancesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstancesRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxRecords: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeOrderableReplicationInstancesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
