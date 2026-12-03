import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateDestinationResponseSchema,
  DeleteDestinationResponseSchema,
  GetDestinationResponseSchema,
  ListDestinationsResponseSchema,
  TagSchema,
  UpdateDestinationResponseSchema,
} from '../components'

export const getDestinations = os
  .route({
    method: 'GET',
    path: '/destinations',
    description: 'Lists the destinations registered to your AWS account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 250')
        .describe('The maximum number of results to return in this operation.'),
      'nextToken?': type('string').narrow(
        (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
      ),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListDestinationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDestinations = os
  .route({
    method: 'POST',
    path: '/destinations',
    description: 'Creates a new destination that maps a device message to an AWS IoT rule.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      Name: type('string')
        .and(/[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the new resource.'),
      ExpressionType: type("'RuleName' | 'MqttTopic'").describe(
        'The type of value in <code>Expression</code>.',
      ),
      Expression: type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The rule name or topic rule to send messages to.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The description of the new resource.'),
      RoleArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the IAM Role that authorizes the destination.'),
      'Tags?': type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        ),
      'ClientRequestToken?': type('string')
        .and(/^[a-zA-Z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
        ),
    }),
  )
  .output(CreateDestinationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestinationsName = os
  .route({
    method: 'GET',
    path: '/destinations/{Name}',
    description: 'Gets information about a destination.',
    successDescription: 'Success',
  })
  .input(
    type({
      Name: type('string')
        .and(/[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(GetDestinationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDestinationsName = os
  .route({
    method: 'DELETE',
    path: '/destinations/{Name}',
    description: 'Deletes a destination.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      Name: type('string')
        .and(/[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(DeleteDestinationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDestinationsName = os
  .route({
    method: 'PATCH',
    path: '/destinations/{Name}',
    description: 'Updates properties of a destination.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      Name: type('string')
        .and(/[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'ExpressionType?': type("'RuleName' | 'MqttTopic'").describe(
        'The type of value in <code>Expression</code>.',
      ),
      'Expression?': type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The new rule name or topic rule to send messages to.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The description of the new resource.'),
      'RoleArn?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the IAM Role that authorizes the destination.'),
    }),
  )
  .output(UpdateDestinationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
