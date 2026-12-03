import { os } from '@orpc/server'
import { type } from 'arktype'
import { CustomPageSchema } from '../components'

export const getCustompages = os
  .route({
    method: 'GET',
    path: '/custompages',
    tags: ['Custom Pages'],
    summary: 'Get custom pages',
    description: 'Returns a list of custom pages.',
    successDescription: 'The list of custom pages.',
  })
  .input(
    type({
      'perPage?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustompages = os
  .route({
    method: 'POST',
    path: '/custompages',
    tags: ['Custom Pages'],
    summary: 'Create custom page',
    description: 'Create a new custom page inside of this project.',
    successStatus: 201,
    successDescription: 'The custom page was successfully created.',
  })
  .input(CustomPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustompagesSlug = os
  .route({
    method: 'GET',
    path: '/custompages/{slug}',
    tags: ['Custom Pages'],
    summary: 'Get custom page',
    description: 'Returns the custom page with this slug.',
    successDescription: 'The custom page exists and has been returned.',
  })
  .input(type({ slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustompagesSlug = os
  .route({
    method: 'PUT',
    path: '/custompages/{slug}',
    tags: ['Custom Pages'],
    summary: 'Update custom page',
    description: 'Update a custom page with this slug.',
    successDescription: 'The custom page was successfully updated.',
  })
  .input(
    type({
      slug: type('string'),
      title: type('string').describe('Title of the custom page.'),
      'body?': type('string').describe('Body formatted in Markdown (displayed by default).'),
      'html?': type('string').describe(
        'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
      ),
      'htmlmode?': type('boolean').describe(
        '**true** if `html` should be displayed, **false** if `body` should be displayed.',
      ),
      'hidden?': type('boolean').describe('Visibility of the custom page.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustompagesSlug = os
  .route({
    method: 'DELETE',
    path: '/custompages/{slug}',
    tags: ['Custom Pages'],
    summary: 'Delete custom page',
    description: 'Delete the custom page with this slug.',
    successStatus: 204,
    successDescription: 'The custom page was successfully updated.',
  })
  .input(type({ slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
