import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AgentStatusTypeSchema,
  CreateAgentStatusResponseSchema,
  DescribeAgentStatusResponseSchema,
  ListAgentStatusResponseSchema,
  TagValueSchema,
} from '../components'

export const getAgentStatusInstanceId = os
  .route({
    method: 'GET',
    path: '/agent-status/{InstanceId}',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Lists agent statuses.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      InstanceId: z.string().min(1).max(100),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      AgentStatusTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AgentStatusTypeSchema).max(3),
        )
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListAgentStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAgentStatusInstanceId = os
  .route({
    method: 'PUT',
    path: '/agent-status/{InstanceId}',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Creates an agent status for the specified Amazon Connect instance.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgentStatusInstanceIdAgentStatusId = os
  .route({
    method: 'GET',
    path: '/agent-status/{InstanceId}/{AgentStatusId}',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Describes an agent status.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ InstanceId: z.string().min(1).max(100), AgentStatusId: z.string() }))
  .output(DescribeAgentStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgentStatusInstanceIdAgentStatusId = os
  .route({
    method: 'POST',
    path: '/agent-status/{InstanceId}/{AgentStatusId}',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates agent status.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
