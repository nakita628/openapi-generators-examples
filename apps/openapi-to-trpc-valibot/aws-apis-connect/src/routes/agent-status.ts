import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        AgentStatusTypes: v.optional(v.pipe(v.array(AgentStatusTypeSchema), v.maxLength(3))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListAgentStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAgentStatusInstanceId: t.procedure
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
        State: v.pipe(
          v.picklist(['ENABLED', 'DISABLED']),
          v.description('The state of the status.'),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentStatusInstanceIdAgentStatusId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        AgentStatusId: v.string(),
      }),
    )
    .output(DescribeAgentStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentStatusInstanceIdAgentStatusId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
