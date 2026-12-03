import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DescribeReplicationConfigurationTemplatesResponseSchema,
  ReplicationConfigurationTemplateIDSchema,
} from '../components'

export const postDescribeReplicationConfigurationTemplates = os
  .route({
    method: 'POST',
    path: '/DescribeReplicationConfigurationTemplates',
    description: 'Lists all ReplicationConfigurationTemplates, filtered by Source Server IDs.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      replicationConfigurationTemplateIDs: v.optional(
        v.pipe(
          v.pipe(
            v.array(ReplicationConfigurationTemplateIDSchema),
            v.minLength(0),
            v.maxLength(200),
          ),
          v.description('Request to describe Replication Configuration template by template IDs.'),
        ),
      ),
    }),
  )
  .output(DescribeReplicationConfigurationTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
