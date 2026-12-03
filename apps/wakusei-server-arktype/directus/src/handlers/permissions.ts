import { os } from '@orpc/server'
import { type } from 'arktype'
import { MetadataSchema, PermissionsSchema } from '../components'

export const getPermissions = os
  .route({
    method: 'GET',
    path: '/permissions',
    tags: ['Permissions'],
    summary: 'List Permissions',
    description: 'List all permissions.',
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
      'offset?': type('string')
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
  .output(type({ 'data?': type(PermissionsSchema).array(), 'meta?': MetadataSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPermissions = os
  .route({
    method: 'POST',
    path: '/permissions',
    tags: ['Permissions'],
    summary: 'Create a Permission',
    description: 'Create a new permission.',
    successDescription: 'Successful request',
  })
  .input(
    type({
      'collection?': type('string').describe('What collection this permission applies to.'),
      'comment?': type("'none' | 'create' | 'update' | 'full'").describe(
        'If the user can post comments.',
      ),
      'create?': type("'none' | 'full'").describe('If the user can create items.'),
      'delete?': type("'none' | 'mine' | 'role' | 'full'").describe(
        'If the user can update items.',
      ),
      'explain?': type("'none' | 'create' | 'update' | 'always'").describe(
        'If the user is required to leave a comment explaining what was changed.',
      ),
      'read?': type("'none' | 'mine' | 'role' | 'full'").describe('If the user can read items.'),
      'role?': type('number.integer').describe(
        'Unique identifier of the role this permission applies to.',
      ),
      'read_field_blacklist?': type('string[]').describe(
        'Explicitly denies read access for specific fields.',
      ),
      'status?': type('string').describe('What status this permission applies to.'),
      'status_blacklist?': type('string[]').describe(
        'Explicitly denies specific statuses to be used.',
      ),
      'update?': type("'none' | 'mine' | 'role' | 'full'").describe(
        'If the user can update items.',
      ),
      'write_field_blacklist?': type('string[]').describe(
        'Explicitly denies write access for specific fields.',
      ),
    }),
  )
  .output(type({ 'data?': PermissionsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePermissions = os
  .route({
    method: 'DELETE',
    path: '/permissions',
    tags: ['Permissions'],
    summary: 'Delete Multiple Permissions',
    description: 'Delete multiple existing permissions.',
    successDescription: 'Successful request',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPermissions = os
  .route({
    method: 'PATCH',
    path: '/permissions',
    tags: ['Permissions'],
    summary: 'Update Multiple Permissions',
    description: 'Update multiple permissions at the same time.',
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
        'collection?': type('string').describe('What collection this permission applies to.'),
        'comment?': type("'none' | 'create' | 'update' | 'full'").describe(
          'If the user can post comments.',
        ),
        'create?': type("'none' | 'full'").describe('If the user can create items.'),
        'delete?': type("'none' | 'mine' | 'role' | 'full'").describe(
          'If the user can update items.',
        ),
        'explain?': type("'none' | 'create' | 'update' | 'always'").describe(
          'If the user is required to leave a comment explaining what was changed.',
        ),
        'read?': type("'none' | 'mine' | 'role' | 'full'").describe('If the user can read items.'),
        'role?': type('number.integer').describe(
          'Unique identifier of the role this permission applies to.',
        ),
        'read_field_blacklist?': type('string[]').describe(
          'Explicitly denies read access for specific fields.',
        ),
        'status?': type('string').describe('What status this permission applies to.'),
        'status_blacklist?': type('string[]').describe(
          'Explicitly denies specific statuses to be used.',
        ),
        'update?': type("'none' | 'mine' | 'role' | 'full'").describe(
          'If the user can update items.',
        ),
        'write_field_blacklist?': type('string[]').describe(
          'Explicitly denies write access for specific fields.',
        ),
      }),
    }),
  )
  .output(type({ 'data?': type(PermissionsSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPermissionsMe = os
  .route({
    method: 'GET',
    path: '/permissions/me',
    tags: ['Permissions'],
    summary: 'List My Permissions',
    description: 'List the permissions that apply to the current user.',
    successDescription: 'Successful request',
  })
  .output(type({ 'data?': type(PermissionsSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPermissionsId = os
  .route({
    method: 'GET',
    path: '/permissions/{id}',
    tags: ['Permissions'],
    summary: 'Retrieve a Permission',
    description: 'Retrieve a single permissions object by unique identifier.',
    successDescription: 'Successful request',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .output(type({ 'data?': PermissionsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePermissionsId = os
  .route({
    method: 'DELETE',
    path: '/permissions/{id}',
    tags: ['Permissions'],
    summary: 'Delete a Permission',
    description: 'Delete an existing permission',
    successDescription: 'Successful request',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPermissionsId = os
  .route({
    method: 'PATCH',
    path: '/permissions/{id}',
    tags: ['Permissions'],
    summary: 'Update a Permission',
    description: 'Update an existing permission',
    successDescription: 'Successful request',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
      'collection?': type({}).describe('What collection this permission applies to.'),
      'comment?': type("'none' | 'create' | 'update'").describe(
        'If the user can post comments. `full`.',
      ),
      'create?': type("'none' | 'full'").describe('If the user can create items.'),
      'delete?': type("'none' | 'mine' | 'role' | 'full'").describe(
        'If the user can update items.',
      ),
      'explain?': type("'none' | 'create' | 'update' | 'always'").describe(
        'If the user is required to leave a comment explaining what was changed.',
      ),
      'read?': type("'none' | 'mine' | 'role' | 'full'").describe('If the user can read items.'),
      'read_field_blacklist?': type({}).describe(
        'Explicitly denies read access for specific fields.',
      ),
      'role?': type({}).describe('Unique identifier of the role this permission applies to.'),
      'status?': type({}).describe('What status this permission applies to.'),
      'status_blacklist?': type({}).describe('Explicitly denies specific statuses to be used.'),
      'update?': type("'none' | 'mine' | 'role' | 'full'").describe(
        'If the user can update items.',
      ),
      'write_field_blacklist?': type({}).describe(
        'Explicitly denies write access for specific fields.',
      ),
    }),
  )
  .output(type({ 'data?': PermissionsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
