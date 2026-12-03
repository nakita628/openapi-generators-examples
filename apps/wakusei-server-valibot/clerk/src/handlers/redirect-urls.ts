import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      paginated: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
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
    }),
  )
  .output(v.array(RedirectURLSchema))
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
    v.object({
      url: v.pipe(
        v.string(),
        v.description(
          'The full URL value prefixed with `https://` or a custom scheme e.g. `"https://my-app.com/oauth-callback"` or `"my-app://oauth-callback"`',
        ),
      ),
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .output(DeletedObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
