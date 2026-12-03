import { os } from '@orpc/server'
import { type } from 'arktype'
import { MetadataSchema, RolesSchema } from '../components'

export const getRoles = os
  .route({
    method: 'GET',
    path: '/roles',
    tags: ['Roles'],
    summary: 'List Roles',
    description: 'List the roles.',
    successDescription: 'Successful request',
  })
  .input(
    type({
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'filter?': type({}),
      'search?': type('string'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'aggregate?': type({
        'count?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'countDistinct?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'sum?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'sumDistinct?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'avg?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'avgDistinct?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'min?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'max?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
      'groupBy?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'deep?': type({}),
      'alias?': type({}),
      'export?': type("'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'"),
      'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'meta?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'total_count' | 'filter_count'").array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    }),
  )
  .output(type({ 'data?': type(RolesSchema).array(), 'meta?': MetadataSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoles = os
  .route({
    method: 'POST',
    path: '/roles',
    tags: ['Roles'],
    summary: 'Create a Role',
    description: 'Create a new role.',
    successDescription: 'Successful request',
  })
  .input(
    type({
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'description?': type('string').describe('Description of the role.'),
      'enforce_tfa?': type('boolean').describe('Whether or not this role enforces the use of 2FA.'),
      'external_id?': type('string').describe('ID used with external services in SCIM.'),
      'ip_access?': type('string[]').describe(
        'Array of IP addresses that are allowed to connect to the API as a user of this role.',
      ),
      'module_listing?': type('string').describe(
        'Custom override for the admin app module bar navigation.',
      ),
      'name?': type('string').describe('Name of the role.'),
    }),
  )
  .output(type({ 'data?': RolesSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoles = os
  .route({
    method: 'DELETE',
    path: '/roles',
    tags: ['Roles'],
    summary: 'Delete Multiple Roles',
    description: 'Delete multiple existing roles.',
    successDescription: 'Successful request',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoles = os
  .route({
    method: 'PATCH',
    path: '/roles',
    tags: ['Roles'],
    summary: 'Update Multiple Roles',
    description: 'Update multiple roles at the same time.',
    successDescription: 'Successful request',
  })
  .input(
    type({
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'filter?': type({}),
      'search?': type('string'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'keys?': type('string[]'),
      'data?': type({
        'description?': type('string').describe('Description of the role.'),
        'enforce_tfa?': type('boolean').describe(
          'Whether or not this role enforces the use of 2FA.',
        ),
        'external_id?': type('string').describe('ID used with external services in SCIM.'),
        'ip_access?': type('string[]').describe(
          'Array of IP addresses that are allowed to connect to the API as a user of this role.',
        ),
        'module_listing?': type('string').describe(
          'Custom override for the admin app module bar navigation.',
        ),
        'name?': type('string').describe('Name of the role.'),
      }),
    }),
  )
  .output(type({ 'data?': type(RolesSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRolesId = os
  .route({
    method: 'GET',
    path: '/roles/{id}',
    tags: ['Roles'],
    summary: 'Retrieve a Role',
    description: 'Retrieve a single role by unique identifier.',
    successDescription: 'Successful request',
  })
  .input(
    type({
      id: type('string'),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type({ 'data?': RolesSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRolesId = os
  .route({
    method: 'DELETE',
    path: '/roles/{id}',
    tags: ['Roles'],
    summary: 'Delete a Role',
    description: 'Delete an existing role',
    successDescription: 'Successful request',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRolesId = os
  .route({
    method: 'PATCH',
    path: '/roles/{id}',
    tags: ['Roles'],
    summary: 'Update a Role',
    description: 'Update an existing role',
    successDescription: 'Successful request',
  })
  .input(
    type({
      id: type('string'),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'description?': type('string').describe('Description of the role.'),
      'enforce_tfa?': type('boolean').describe('Whether or not this role enforces the use of 2FA.'),
      'external_id?': type('string').describe('ID used with external services in SCIM.'),
      'ip_access?': type('string[]').describe(
        'Array of IP addresses that are allowed to connect to the API as a user of this role.',
      ),
      'module_listing?': type('string').describe(
        'Custom override for the admin app module bar navigation.',
      ),
      'name?': type('string').describe('Name of the role.'),
    }),
  )
  .output(type({ 'data?': RolesSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
