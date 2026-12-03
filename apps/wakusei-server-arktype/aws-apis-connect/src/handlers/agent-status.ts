import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'AgentStatusTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AgentStatusTypeSchema).array()).and(type('unknown[] <= 3')),
      ),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      Name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
        .describe('The name of the status.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
        .describe('The description of the status.'),
      State: type("'ENABLED' | 'DISABLED'").describe('The state of the status.'),
      'DisplayOrder?': type('number.integer >= 1 & number.integer <= 50').describe(
        'The display order of the status.',
      ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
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
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      AgentStatusId: type('string'),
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
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      AgentStatusId: type('string'),
      'Name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
        .describe('The name of the agent status.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
        .describe('The description of the agent status.'),
      'State?': type("'ENABLED' | 'DISABLED'").describe('The state of the agent status.'),
      'DisplayOrder?': type('number.integer >= 1 & number.integer <= 50').describe(
        'The display order of the agent status.',
      ),
      'ResetOrderNumber?': type('boolean').describe(
        'A number indicating the reset order of the agent status.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
