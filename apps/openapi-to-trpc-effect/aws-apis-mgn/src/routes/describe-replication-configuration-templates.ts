import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeReplicationConfigurationTemplatesResponseSchema,
  ReplicationConfigurationTemplateIDSchema,
} from '../components'

const t = initTRPC.create()

export const DescribeReplicationConfigurationTemplatesRouter = t.router({
  postDescribeReplicationConfigurationTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          replicationConfigurationTemplateIDs: Schema.optionalKey(
            Schema.Array(ReplicationConfigurationTemplateIDSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(200))
              .annotate({
                description:
                  'Request to describe Replication Configuration template by template IDs.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeReplicationConfigurationTemplatesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
