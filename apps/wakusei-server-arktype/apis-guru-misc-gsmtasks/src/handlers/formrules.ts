import { os } from '@orpc/server'
import { type } from 'arktype'

export const getFormrules = os
  .route({ method: 'GET', path: '/formrules/', tags: ['formrules'] })
  .input(
    type({
      'account?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'json' | 'xlsx'"),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFormrules = os
  .route({ method: 'POST', path: '/formrules/', tags: ['formrules'], successStatus: 201 })
  .input(
    type({
      'format?': type("'json' | 'xlsx'"),
      account: type('string.url'),
      edit_url: type('string.url').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      id: type('string.uuid'),
      'is_active?': type('boolean'),
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      'pdf_url?': type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      ).or('null'),
      rules: type({ '[string]': 'unknown' }),
      url: type('string.url'),
      'view_url?': type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      ).or('null'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormrulesId = os
  .route({ method: 'GET', path: '/formrules/{id}/', tags: ['formrules'] })
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFormrulesId = os
  .route({ method: 'PUT', path: '/formrules/{id}/', tags: ['formrules'] })
  .input(
    type({
      id: type('string.uuid'),
      'format?': type("'json' | 'xlsx'"),
      account: type('string.url'),
      edit_url: type('string.url').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'is_active?': type('boolean'),
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      'pdf_url?': type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      ).or('null'),
      rules: type({ '[string]': 'unknown' }),
      url: type('string.url'),
      'view_url?': type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      ).or('null'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFormrulesId = os
  .route({
    method: 'DELETE',
    path: '/formrules/{id}/',
    tags: ['formrules'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFormrulesId = os
  .route({ method: 'PATCH', path: '/formrules/{id}/', tags: ['formrules'] })
  .input(
    type({
      id: type('string.uuid'),
      'format?': type("'json' | 'xlsx'"),
      'account?': type('string.url'),
      'edit_url?': type('string.url').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'is_active?': type('boolean'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      'pdf_url?': type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      ).or('null'),
      'rules?': type({ '[string]': 'unknown' }),
      'url?': type('string.url'),
      'view_url?': type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      ).or('null'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
