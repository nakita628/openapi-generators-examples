import { os } from '@orpc/server'
import { type } from 'arktype'
import { NestedAddressSchema } from '../components'

export const getUsers = os
  .route({ method: 'GET', path: '/users/', tags: ['users'] })
  .input(
    type({
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'json' | 'xml'"),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({ method: 'POST', path: '/users/', tags: ['users'] })
  .input(
    type({
      'format?': type("'json' | 'xml'"),
      'address?': NestedAddressSchema,
      display_name: type('string'),
      email: type('string.email'),
      'first_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
      ),
      id: type('string.uuid'),
      'last_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
      ),
      'password?': type('string'),
      'phone?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      url: type('string.url'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersId = os
  .route({ method: 'GET', path: '/users/{id}/', tags: ['users'] })
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xml'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersId = os
  .route({ method: 'PUT', path: '/users/{id}/', tags: ['users'] })
  .input(
    type({
      id: type('string.uuid'),
      'format?': type("'json' | 'xml'"),
      'address?': NestedAddressSchema,
      display_name: type('string'),
      email: type('string.email'),
      'first_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
      ),
      'last_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
      ),
      'phone?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      url: type('string.url'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersId = os
  .route({ method: 'DELETE', path: '/users/{id}/', tags: ['users'] })
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xml'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersId = os
  .route({ method: 'PATCH', path: '/users/{id}/', tags: ['users'] })
  .input(
    type({
      id: type('string.uuid'),
      'format?': type("'json' | 'xml'"),
      'address?': NestedAddressSchema,
      'display_name?': type('string'),
      'email?': type('string.email'),
      'first_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
      ),
      'last_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
      ),
      'phone?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      'url?': type('string.url'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdActivate = os
  .route({ method: 'POST', path: '/users/{id}/activate/', tags: ['users'] })
  .input(
    type({
      id: type('string.uuid'),
      'format?': type("'json' | 'xml'"),
      'password?': type('string'),
      token: type('string.uuid'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdOnDuty = os
  .route({ method: 'GET', path: '/users/{id}/on_duty/', tags: ['users'] })
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xml'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersIdOnDuty = os
  .route({ method: 'PUT', path: '/users/{id}/on_duty/', tags: ['users'] })
  .input(
    type({
      id: type('string.uuid'),
      'format?': type("'json' | 'xml'"),
      account: type('string.url'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdOnDuty = os
  .route({ method: 'DELETE', path: '/users/{id}/on_duty/', tags: ['users'] })
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xml'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
