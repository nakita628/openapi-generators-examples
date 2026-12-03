import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'paginated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(type(RedirectURLSchema).array())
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
    type({
      url: type('string').describe(
        'The full URL value prefixed with `https://` or a custom scheme e.g. `"https://my-app.com/oauth-callback"` or `"my-app://oauth-callback"`',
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
  .output(DeletedObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
