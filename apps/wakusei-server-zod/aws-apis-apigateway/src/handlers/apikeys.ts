import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApiKeySchema,
  ApiKeysSchema,
  PatchOperationSchema,
  StageKeySchema,
  StringSchema,
} from '../components'

export const getApikeys = os
  .route({
    method: 'GET',
    path: '/apikeys',
    description: 'Gets information about the current ApiKeys resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      position: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
      customerId: z.string().exactOptional(),
      includeValues: z.stringbool().exactOptional(),
    }),
  )
  .output(ApiKeysSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApikeys = os
  .route({
    method: 'POST',
    path: '/apikeys',
    description: 'Create an ApiKey resource. ',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      name: z.string().meta({ description: 'The name of the ApiKey.' }).exactOptional(),
      description: z
        .string()
        .meta({ description: 'The description of the ApiKey.' })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({ description: 'Specifies whether the ApiKey can be used by callers.' })
        .exactOptional(),
      generateDistinctId: z
        .boolean()
        .meta({
          description:
            'Specifies whether (<code>true</code>) or not (<code>false</code>) the key identifier is distinct from the created API key value. This parameter is deprecated and should not be used.',
        })
        .exactOptional(),
      value: z.string().meta({ description: 'Specifies a value of the API key.' }).exactOptional(),
      stageKeys: z
        .array(StageKeySchema)
        .meta({
          description: 'DEPRECATED FOR USAGE PLANS - Specifies stages associated with the API key.',
        })
        .exactOptional(),
      customerId: z
        .string()
        .meta({
          description:
            'An AWS Marketplace customer identifier , when integrating with the AWS SaaS Marketplace.',
        })
        .exactOptional(),
      tags: z
        .record(z.string(), StringSchema)
        .meta({
          description:
            'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        })
        .exactOptional(),
    }),
  )
  .output(ApiKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApikeysApiKey = os
  .route({
    method: 'GET',
    path: '/apikeys/{api_Key}',
    description: 'Gets information about the current ApiKey resource.',
    successDescription: 'Success',
  })
  .input(z.object({ api_Key: z.string(), includeValue: z.stringbool().exactOptional() }))
  .output(ApiKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApikeysApiKey = os
  .route({
    method: 'DELETE',
    path: '/apikeys/{api_Key}',
    description: 'Deletes the ApiKey resource.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(z.object({ api_Key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApikeysApiKey = os
  .route({
    method: 'PATCH',
    path: '/apikeys/{api_Key}',
    description: 'Changes information about an ApiKey resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      api_Key: z.string(),
      patchOperations: z
        .array(PatchOperationSchema)
        .meta({
          description:
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        })
        .exactOptional(),
    }),
  )
  .output(ApiKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
