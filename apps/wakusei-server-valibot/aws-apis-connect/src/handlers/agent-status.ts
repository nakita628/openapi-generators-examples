import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      AgentStatusTypes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AgentStatusTypeSchema),
          v.maxLength(3),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      Name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
        v.description('The name of the status.'),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
          v.description('The description of the status.'),
        ),
      ),
      State: v.pipe(v.picklist(['ENABLED', 'DISABLED']), v.description('The state of the status.')),
      DisplayOrder: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
          v.description('The display order of the status.'),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ),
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
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      AgentStatusId: v.string(),
    }),
  )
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      AgentStatusId: v.string(),
      Name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description('The name of the agent status.'),
        ),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)),
          v.description('The description of the agent status.'),
        ),
      ),
      State: v.optional(
        v.pipe(
          v.picklist(['ENABLED', 'DISABLED']),
          v.description('The state of the agent status.'),
        ),
      ),
      DisplayOrder: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
          v.description('The display order of the agent status.'),
        ),
      ),
      ResetOrderNumber: v.optional(
        v.pipe(
          v.boolean(),
          v.description('A number indicating the reset order of the agent status.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
