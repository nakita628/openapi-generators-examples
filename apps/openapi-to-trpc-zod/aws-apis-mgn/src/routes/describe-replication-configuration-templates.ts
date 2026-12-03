import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeReplicationConfigurationTemplatesResponseSchema,
  ReplicationConfigurationTemplateIDSchema,
} from '../components'

const t = initTRPC.create()

export const DescribeReplicationConfigurationTemplatesRouter = t.router({
  postDescribeReplicationConfigurationTemplates: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
