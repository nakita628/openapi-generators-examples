import { os } from '@orpc/server'
import * as z from 'zod'
import { DeletedObjectSchema, RedirectURLSchema } from '../components'

export const getRedirectUrls = os
  .route({
    method: 'GET',
    path: '/redirect_urls',
    tags: ['Redirect URLs'],
    summary: 'List all redirect URLs',
    description: 'Lists all whitelisted redirect_urls for the instance',
    successDescription: 'List of Redirect URLs',
  })
  .input(
    z.object({
      paginated: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(10)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(z.array(RedirectURLSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRedirectUrls = os
  .route({
    method: 'POST',
    path: '/redirect_urls',
    tags: ['Redirect URLs'],
    summary: 'Create a redirect URL',
    description: 'Create a redirect URL',
    successDescription: 'Success',
  })
  .input(
    z.object({
      url: z
        .string()
        .meta({
          description:
            'The full URL value prefixed with `https://` or a custom scheme e.g. `"https://my-app.com/oauth-callback"` or `"my-app://oauth-callback"`',
        }),
    }),
  )
  .output(RedirectURLSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRedirectUrlsId = os
  .route({
    method: 'GET',
    path: '/redirect_urls/{id}',
    tags: ['Redirect URLs'],
    summary: 'Retrieve a redirect URL',
    description: 'Retrieve the details of the redirect URL with the given ID',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(RedirectURLSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRedirectUrlsId = os
  .route({
    method: 'DELETE',
    path: '/redirect_urls/{id}',
    tags: ['Redirect URLs'],
    summary: 'Delete a redirect URL',
    description: 'Remove the selected redirect URL from the whitelist of the instance',
    successDescription: 'Deleted Object',
  })
  .input(z.object({ id: z.string() }))
  .output(DeletedObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
