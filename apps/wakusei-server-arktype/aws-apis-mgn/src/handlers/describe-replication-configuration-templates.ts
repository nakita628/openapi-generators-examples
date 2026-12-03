import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'replicationConfigurationTemplateIDs?': type(
        type(ReplicationConfigurationTemplateIDSchema).array(),
      )
        .and(type('0 <= unknown[] <= 200'))
        .describe('Request to describe Replication Configuration template by template IDs.'),
    }),
  )
  .output(DescribeReplicationConfigurationTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
