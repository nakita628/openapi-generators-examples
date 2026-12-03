import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AgentStatusTypeSchema,
  CreateAgentStatusResponseSchema,
  DescribeAgentStatusResponseSchema,
  ListAgentStatusResponseSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const agentStatusRouter = t.router({
  getAgentStatusInstanceId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(1000).exactOptional(),
        AgentStatusTypes: z.array(AgentStatusTypeSchema).max(3).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListAgentStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAgentStatusInstanceId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        Name: z.string().min(1).max(127).meta({ description: 'The name of the status.' }),
        Description: z
          .string()
          .min(1)
          .max(250)
          .meta({ description: 'The description of the status.' })
          .exactOptional(),
        State: z.enum(['ENABLED', 'DISABLED']).meta({ description: 'The state of the status.' }),
        DisplayOrder: z
          .int()
          .min(1)
          .max(50)
          .meta({ description: 'The display order of the status.' })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateAgentStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentStatusInstanceIdAgentStatusId: t.procedure
    .input(z.object({ InstanceId: z.string().min(1).max(100), AgentStatusId: z.string() }))
    .output(DescribeAgentStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentStatusInstanceIdAgentStatusId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        AgentStatusId: z.string(),
        Name: z
          .string()
          .min(1)
          .max(127)
          .meta({ description: 'The name of the agent status.' })
          .exactOptional(),
        Description: z
          .string()
          .min(0)
          .max(250)
          .meta({ description: 'The description of the agent status.' })
          .exactOptional(),
        State: z
          .enum(['ENABLED', 'DISABLED'])
          .meta({ description: 'The state of the agent status.' })
          .exactOptional(),
        DisplayOrder: z
          .int()
          .min(1)
          .max(50)
          .meta({ description: 'The display order of the agent status.' })
          .exactOptional(),
        ResetOrderNumber: z
          .boolean()
          .meta({ description: 'A number indicating the reset order of the agent status.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
