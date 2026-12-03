import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      position: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      name: v.optional(v.string()),
      customerId: v.optional(v.string()),
      includeValues: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('The name of the ApiKey.')),
        description: v.pipe(v.string(), v.description('The description of the ApiKey.')),
        enabled: v.pipe(
          v.boolean(),
          v.description('Specifies whether the ApiKey can be used by callers.'),
        ),
        generateDistinctId: v.pipe(
          v.boolean(),
          v.description(
            'Specifies whether (<code>true</code>) or not (<code>false</code>) the key identifier is distinct from the created API key value. This parameter is deprecated and should not be used.',
          ),
        ),
        value: v.pipe(v.string(), v.description('Specifies a value of the API key.')),
        stageKeys: v.pipe(
          v.array(StageKeySchema),
          v.description(
            'DEPRECATED FOR USAGE PLANS - Specifies stages associated with the API key.',
          ),
        ),
        customerId: v.pipe(
          v.string(),
          v.description(
            'An AWS Marketplace customer identifier , when integrating with the AWS SaaS Marketplace.',
          ),
        ),
        tags: v.pipe(
          v.record(v.string(), StringSchema),
          v.description(
            'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          ),
        ),
      }),
    ),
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
    v.object({
      api_Key: v.string(),
      includeValue: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
  .input(v.object({ api_Key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApikeysApiKey = os
  .route({
    method: 'PATCH',
    path: '/apikeys/{api_Key}',
    description: 'Changes information about an ApiKey resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      api_Key: v.string(),
      patchOperations: v.optional(
        v.pipe(
          v.array(PatchOperationSchema),
          v.description(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
        ),
      ),
    }),
  )
  .output(ApiKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
