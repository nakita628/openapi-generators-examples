import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeReplicationConfigurationTemplatesResponseSchema,
  ReplicationConfigurationTemplateIDSchema,
} from '../components'

const t = initTRPC.create()

export const DescribeReplicationConfigurationTemplatesRouter = t.router({
  postDescribeReplicationConfigurationTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          replicationConfigurationTemplateIDs: v.pipe(
            v.pipe(
              v.array(ReplicationConfigurationTemplateIDSchema),
              v.minLength(0),
              v.maxLength(200),
            ),
            v.description(
              'Request to describe Replication Configuration template by template IDs.',
            ),
          ),
        }),
      ),
    )
    .output(DescribeReplicationConfigurationTemplatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
