import { os } from '@orpc/server'
import * as z from 'zod'
import { ListTagsForResourceResponseSchema, StringSchema } from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{resource-arn}',
    description: 'Retrieves a list of resource tags for a resource arn.',
    successDescription: 'Success',
  })
  .input(z.object({ 'resource-arn': z.string() }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{resource-arn}',
    description:
      "Adds tags to a Greengrass resource. Valid resources are 'Group', 'ConnectorDefinition', 'CoreDefinition', 'DeviceDefinition', 'FunctionDefinition', 'LoggerDefinition', 'SubscriptionDefinition', 'ResourceDefinition', and 'BulkDeployment'.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      'resource-arn': z.string(),
      tags: z
        .record(z.string(), StringSchema)
        .meta({ description: 'The key-value pair for the resource tag.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{resource-arn}#tagKeys',
    description: 'Remove resource tags from a Greengrass Resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      'resource-arn': z.string(),
      tagKeys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
