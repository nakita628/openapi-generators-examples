import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  OperatorsSchema,
  SourceAllowedHTTPMethodSchema,
  SourceCustomResponseSchema,
  SourcePaginatedResultSchema,
  SourceSchema,
  VerificationConfigSchema,
} from '../components'

export const getSources = os
  .route({
    method: 'GET',
    path: '/sources',
    tags: ['Sources'],
    summary: 'Get sources',
    successDescription: 'List of sources',
  })
  .input(
    type({
      'id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by source IDs'),
      'name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .and(/^[A-z0-9-_]+$/)
              .narrow(
                (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
              ),
            OperatorsSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .and(/^[A-z0-9-_]+$/)
                  .narrow(
                    (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
                  ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('The source name'),
      'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Include disabled resources in the response'),
      'disabled_at?': type(
        type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      )
        .or(OperatorsSchema)
        .describe('Date the source was disabled'),
      'order_by?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'created_at'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'created_at'[]").and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort key(s)'),
      'dir?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'asc' | 'desc'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort direction(s)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 255')
        .describe('Result set size'),
      'next?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the next set of results'),
      'prev?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the previous set of results'),
    }),
  )
  .output(SourcePaginatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSources = os
  .route({
    method: 'POST',
    path: '/sources',
    tags: ['Sources'],
    summary: 'Create a source',
    successDescription: 'A single source',
  })
  .input(
    type({
      name: type('string')
        .and(/^[A-z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
        .describe('A unique name for the source'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      )
        .or('null')
        .describe('Description for the source'),
      'allowed_http_methods?': SourceAllowedHTTPMethodSchema,
      'custom_response?': SourceCustomResponseSchema,
      'verification?': VerificationConfigSchema,
      '+': 'reject',
    }),
  )
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSources = os
  .route({
    method: 'PUT',
    path: '/sources',
    tags: ['Sources'],
    summary: 'Update or create a source',
    successDescription: 'A single source',
  })
  .input(
    type({
      name: type('string')
        .and(/^[A-z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
        .describe('A unique name for the source'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      )
        .or('null')
        .describe('Description for the source'),
      'allowed_http_methods?': SourceAllowedHTTPMethodSchema,
      'custom_response?': SourceCustomResponseSchema,
      'verification?': VerificationConfigSchema,
      '+': 'reject',
    }),
  )
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesId = os
  .route({
    method: 'GET',
    path: '/sources/{id}',
    tags: ['Sources'],
    summary: 'Get a source',
    successDescription: 'A single source',
  })
  .input(
    type({ id: type('string').describe('Source ID'), 'include?': type("'verification.configs'") }),
  )
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesId = os
  .route({
    method: 'PUT',
    path: '/sources/{id}',
    tags: ['Sources'],
    summary: 'Update a source',
    successDescription: 'A single source',
  })
  .input(
    type({
      id: type('string').describe('Source ID'),
      'name?': type('string')
        .and(/^[A-z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
        .describe('A unique name for the source'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      )
        .or('null')
        .describe('Description for the source'),
      'allowed_http_methods?': SourceAllowedHTTPMethodSchema,
      'custom_response?': SourceCustomResponseSchema,
      'verification?': VerificationConfigSchema,
    }),
  )
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesId = os
  .route({
    method: 'DELETE',
    path: '/sources/{id}',
    tags: ['Sources'],
    summary: 'Delete a source',
    successDescription: 'A single source',
  })
  .input(type({ id: type('string') }))
  .output(type({ id: type('string').describe('ID of the source'), '+': 'reject' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesIdDisable = os
  .route({
    method: 'PUT',
    path: '/sources/{id}/disable',
    tags: ['Sources'],
    summary: 'Disable a source',
    successDescription: 'A single source',
  })
  .input(type({ id: type('string').describe('Source ID') }))
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesIdArchive = os
  .route({
    method: 'PUT',
    path: '/sources/{id}/archive',
    tags: ['Sources'],
    summary: 'Disable a source',
    successDescription: 'A single source',
  })
  .input(type({ id: type('string').describe('Source ID') }))
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesIdEnable = os
  .route({
    method: 'PUT',
    path: '/sources/{id}/enable',
    tags: ['Sources'],
    summary: 'Enable a source',
    successDescription: 'A single source',
  })
  .input(type({ id: type('string').describe('Source ID') }))
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesIdUnarchive = os
  .route({
    method: 'PUT',
    path: '/sources/{id}/unarchive',
    tags: ['Sources'],
    summary: 'Enable a source',
    successDescription: 'A single source',
  })
  .input(type({ id: type('string').describe('Source ID') }))
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
