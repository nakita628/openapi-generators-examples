import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'position?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string'),
      'customerId?': type('string'),
      'includeValues?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      'name?': type('string').describe('The name of the ApiKey.'),
      'description?': type('string').describe('The description of the ApiKey.'),
      'enabled?': type('boolean').describe('Specifies whether the ApiKey can be used by callers.'),
      'generateDistinctId?': type('boolean').describe(
        'Specifies whether (<code>true</code>) or not (<code>false</code>) the key identifier is distinct from the created API key value. This parameter is deprecated and should not be used.',
      ),
      'value?': type('string').describe('Specifies a value of the API key.'),
      'stageKeys?': type(StageKeySchema)
        .array()
        .describe('DEPRECATED FOR USAGE PLANS - Specifies stages associated with the API key.'),
      'customerId?': type('string').describe(
        'An AWS Marketplace customer identifier , when integrating with the AWS SaaS Marketplace.',
      ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      ),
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
  .input(
    type({
      api_Key: type('string'),
      'includeValue?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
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
  .input(type({ api_Key: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApikeysApiKey = os
  .route({
    method: 'PATCH',
    path: '/apikeys/{api_Key}',
    description: 'Changes information about an ApiKey resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      api_Key: type('string'),
      'patchOperations?': type(PatchOperationSchema)
        .array()
        .describe(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
    }),
  )
  .output(ApiKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
