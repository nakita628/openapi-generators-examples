import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(250),
          ),
          v.description('The maximum number of results to return in this operation.'),
        ),
      ),
      nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
    v.object({
      Name: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
        v.description('The name of the new resource.'),
      ),
      ExpressionType: v.pipe(
        v.picklist(['RuleName', 'MqttTopic']),
        v.description('The type of value in <code>Expression</code>.'),
      ),
      Expression: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(2048)),
        v.description('The rule name or topic rule to send messages to.'),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description('The description of the new resource.'),
        ),
      ),
      RoleArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description('The ARN of the IAM Role that authorizes the destination.'),
      ),
      Tags: v.optional(
        v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
          v.description(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        ),
      ),
      ClientRequestToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
        ),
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
  .input(v.object({ Name: v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)) }))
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
  .input(v.object({ Name: v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)) }))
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
    v.object({
      Name: v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
      ExpressionType: v.optional(
        v.pipe(
          v.picklist(['RuleName', 'MqttTopic']),
          v.description('The type of value in <code>Expression</code>.'),
        ),
      ),
      Expression: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description('The new rule name or topic rule to send messages to.'),
        ),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description('The description of the new resource.'),
        ),
      ),
      RoleArn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the IAM Role that authorizes the destination.'),
        ),
      ),
    }),
  )
  .output(UpdateDestinationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
