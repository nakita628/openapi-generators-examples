import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ApiAppCreateRequestSchema,
  ApiAppGetResponseSchema,
  ApiAppListResponseSchema,
  SubOAuthSchema,
  SubOptionsSchema,
  SubWhiteLabelingOptionsSchema,
} from '../components'

export const postApiApp = os
  .route({
    method: 'POST',
    path: '/api_app',
    tags: ['Api App'],
    summary: 'Create API App',
    description: 'Creates a new API App.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(ApiAppCreateRequestSchema)
  .output(ApiAppGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAppClientId = os
  .route({
    method: 'GET',
    path: '/api_app/{client_id}',
    tags: ['Api App'],
    summary: 'Get API App',
    description: 'Returns an object with information about an API App.',
    successDescription: 'successful operation',
  })
  .input(type({ client_id: type('string') }))
  .output(ApiAppGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAppClientId = os
  .route({
    method: 'PUT',
    path: '/api_app/{client_id}',
    tags: ['Api App'],
    summary: 'Update API App',
    description:
      'Updates an existing API App. Can only be invoked for apps you own. Only the fields you provide will be updated. If you wish to clear an existing optional field, provide an empty string.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      client_id: type('string'),
      'callback_url?': type('string').describe(
        'The URL at which the API App should receive event callbacks.',
      ),
      'custom_logo_file?': type('File').describe(
        'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
      ),
      'domains?': type('string[]')
        .and(type('unknown[] <= 10'))
        .describe('The domain names the ApiApp will be associated with.'),
      'name?': type('string').describe('The name you want to assign to the ApiApp.'),
      'oauth?': SubOAuthSchema,
      'options?': SubOptionsSchema,
      'white_labeling_options?': SubWhiteLabelingOptionsSchema,
    }),
  )
  .output(ApiAppGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAppClientId = os
  .route({
    method: 'DELETE',
    path: '/api_app/{client_id}',
    tags: ['Api App'],
    summary: 'Delete API App',
    description: 'Deletes an API App. Can only be invoked for apps you own.',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ client_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAppList = os
  .route({
    method: 'GET',
    path: '/api_app/list',
    tags: ['Api App'],
    summary: 'List API Apps',
    description:
      'Returns a list of API Apps that are accessible by you. If you are on a team with an Admin or Developer role, this list will include apps owned by teammates.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ApiAppListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
