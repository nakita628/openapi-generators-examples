import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      replicationConfigurationTemplateIDs: z
        .array(ReplicationConfigurationTemplateIDSchema)
        .min(0)
        .max(200)
        .meta({
          description: 'Request to describe Replication Configuration template by template IDs.',
        })
        .exactOptional(),
    }),
  )
  .output(DescribeReplicationConfigurationTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
