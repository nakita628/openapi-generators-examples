import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(250),
        )
        .meta({ description: 'The maximum number of results to return in this operation.' })
        .exactOptional(),
      nextToken: z.string().max(4096).exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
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
    z.object({
      Name: z
        .string()
        .regex(/[a-zA-Z0-9-_]+/)
        .max(128)
        .meta({ description: 'The name of the new resource.' }),
      ExpressionType: z
        .enum(['RuleName', 'MqttTopic'])
        .meta({ description: 'The type of value in <code>Expression</code>.' }),
      Expression: z
        .string()
        .max(2048)
        .meta({ description: 'The rule name or topic rule to send messages to.' }),
      Description: z
        .string()
        .max(2048)
        .meta({ description: 'The description of the new resource.' })
        .exactOptional(),
      RoleArn: z
        .string()
        .min(20)
        .max(2048)
        .meta({ description: 'The ARN of the IAM Role that authorizes the destination.' }),
      Tags: z
        .array(TagSchema)
        .min(0)
        .max(200)
        .meta({
          description:
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        })
        .exactOptional(),
      ClientRequestToken: z
        .string()
        .regex(/^[a-zA-Z0-9-_]+$/)
        .min(1)
        .max(64)
        .meta({
          description:
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
        })
        .exactOptional(),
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
    z.object({
      Name: z
        .string()
        .regex(/[a-zA-Z0-9-_]+/)
        .max(128),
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
    z.object({
      Name: z
        .string()
        .regex(/[a-zA-Z0-9-_]+/)
        .max(128),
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
    z.object({
      Name: z
        .string()
        .regex(/[a-zA-Z0-9-_]+/)
        .max(128),
      ExpressionType: z
        .enum(['RuleName', 'MqttTopic'])
        .meta({ description: 'The type of value in <code>Expression</code>.' })
        .exactOptional(),
      Expression: z
        .string()
        .max(2048)
        .meta({ description: 'The new rule name or topic rule to send messages to.' })
        .exactOptional(),
      Description: z
        .string()
        .max(2048)
        .meta({ description: 'The description of the new resource.' })
        .exactOptional(),
      RoleArn: z
        .string()
        .min(20)
        .max(2048)
        .meta({ description: 'The ARN of the IAM Role that authorizes the destination.' })
        .exactOptional(),
    }),
  )
  .output(UpdateDestinationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
