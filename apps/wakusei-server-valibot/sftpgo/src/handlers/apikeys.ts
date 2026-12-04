import { os } from '@orpc/server'
import * as v from 'valibot'
import { APIKeySchema, APIKeyScopeSchema, ApiResponseSchema } from '../components'

export const getApikeys = os
  .route({
    method: 'GET',
    path: '/apikeys',
    tags: ['API keys'],
    summary: 'Get API keys',
    description:
      'Returns an array with one or more API keys. For security reasons hashed keys are omitted in the response',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
    }),
  )
  .output(v.array(APIKeySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApikeys = os
  .route({
    method: 'POST',
    path: '/apikeys',
    tags: ['API keys'],
    summary: 'Add API key',
    description: 'Adds a new API key',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(APIKeySchema)
  .output(
    v.partial(
      v.object({
        mesage: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'API key created. This is the only time the API key is visible, please save it.',
            ],
          }),
        ),
        key: v.pipe(v.string(), v.description('generated API key')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApikeysId = os
  .route({
    method: 'GET',
    path: '/apikeys/{id}',
    tags: ['API keys'],
    summary: 'Find API key by id',
    description:
      'Returns the API key with the given id, if it exists. For security reasons the hashed key is omitted in the response',
    successDescription: 'successful operation',
  })
  .input(v.object({ id: v.string() }))
  .output(APIKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApikeysId = os
  .route({
    method: 'PUT',
    path: '/apikeys/{id}',
    tags: ['API keys'],
    summary: 'Update API key',
    description:
      'Updates an existing API key. You cannot update the key itself, the creation date and the last use',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      id: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('User friendly key name'))),
      key: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'We store the hash of the key. This is just like a password. For security reasons this field is omitted when you search/get API keys',
          ),
        ),
      ),
      scope: v.optional(APIKeyScopeSchema),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('creation time as unix timestamp in milliseconds'),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('last update time as unix timestamp in milliseconds'),
        ),
      ),
      last_use_at: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'last use time as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
          ),
        ),
      ),
      expires_at: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('expiration time as unix timestamp in milliseconds'),
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.description('optional description'))),
      user: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'username associated with this API key. If empty and the scope is "user scope" the key can impersonate any user',
          ),
        ),
      ),
      admin: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'admin associated with this API key. If empty and the scope is "admin scope" the key can impersonate any admin',
          ),
        ),
      ),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApikeysId = os
  .route({
    method: 'DELETE',
    path: '/apikeys/{id}',
    tags: ['API keys'],
    summary: 'Delete API key',
    description: 'Deletes an existing API key',
    successDescription: 'successful operation',
  })
  .input(v.object({ id: v.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
