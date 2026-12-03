import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ client_id: z.string() }))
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
    z.object({
      client_id: z.string(),
      callback_url: z
        .string()
        .meta({ description: 'The URL at which the API App should receive event callbacks.' })
        .exactOptional(),
      custom_logo_file: z
        .file()
        .meta({
          description:
            'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
        })
        .exactOptional(),
      domains: z
        .array(z.string())
        .max(10)
        .meta({ description: 'The domain names the ApiApp will be associated with.' })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name you want to assign to the ApiApp.' })
        .exactOptional(),
      oauth: SubOAuthSchema.exactOptional(),
      options: SubOptionsSchema.exactOptional(),
      white_labeling_options: SubWhiteLabelingOptionsSchema.exactOptional(),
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
  .input(z.object({ client_id: z.string() }))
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(ApiAppListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
