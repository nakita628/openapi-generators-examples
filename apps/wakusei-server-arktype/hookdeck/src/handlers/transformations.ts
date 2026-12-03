import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  OperatorsSchema,
  TransformationExecutionPaginatedResultSchema,
  TransformationExecutionSchema,
  TransformationExecutorOutputSchema,
  TransformationPaginatedResultSchema,
  TransformationSchema,
} from '../components'

export const getTransformations = os
  .route({
    method: 'GET',
    path: '/transformations',
    tags: ['Transformations'],
    summary: 'Get transformations',
    successDescription: 'List of transformations',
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
        .describe('Filter by transformation IDs'),
      'name?': type(
        type(
          type('string')
            .and(/^[A-z0-9-_]+$/)
            .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters')),
        ).or('null'),
      )
        .or(OperatorsSchema)
        .describe('Filter by transformation name'),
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
  .output(TransformationPaginatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransformations = os
  .route({
    method: 'POST',
    path: '/transformations',
    tags: ['Transformations'],
    summary: 'Create a transformation',
    successDescription: 'A single transformation',
  })
  .input(
    type({
      name: type('string')
        .and(/^[A-z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
        .describe('A unique, human-friendly name for the transformation'),
      code: type('string').describe('JavaScript code to be executed as string'),
      'env?': type({})
        .narrow((data) => Object.values(data).every((value) => type('string').allows(value)))
        .describe('Key-value environment variables to be passed to the transformation'),
      '+': 'reject',
    }),
  )
  .output(TransformationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTransformations = os
  .route({
    method: 'PUT',
    path: '/transformations',
    tags: ['Transformations'],
    summary: 'Update or create a transformation',
    successDescription: 'A single transformation',
  })
  .input(
    type({
      name: type('string')
        .and(/^[A-z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
        .describe('A unique, human-friendly name for the transformation'),
      code: type('string').describe('JavaScript code to be executed as string'),
      'env?': type({})
        .narrow((data) => Object.values(data).every((value) => type('string').allows(value)))
        .describe('Key-value environment variables to be passed to the transformation'),
      '+': 'reject',
    }),
  )
  .output(TransformationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransformationsId = os
  .route({
    method: 'GET',
    path: '/transformations/{id}',
    tags: ['Transformations'],
    summary: 'Get a transformation',
    successDescription: 'A single transformation',
  })
  .input(type({ id: type('string').describe('Transformation ID') }))
  .output(TransformationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTransformationsId = os
  .route({
    method: 'PUT',
    path: '/transformations/{id}',
    tags: ['Transformations'],
    summary: 'Update a transformation',
    successDescription: 'A single transformation',
  })
  .input(
    type({
      id: type('string').describe('Transformation ID'),
      'name?': type('string')
        .and(/^[A-z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
        .describe('A unique, human-friendly name for the transformation'),
      'code?': type('string').describe('JavaScript code to be executed'),
      'env?': type({})
        .narrow((data) => Object.values(data).every((value) => type('string').allows(value)))
        .describe('Key-value environment variables to be passed to the transformation'),
    }),
  )
  .output(TransformationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTransformationsId = os
  .route({
    method: 'DELETE',
    path: '/transformations/{id}',
    tags: ['Transformations'],
    summary: 'Delete a transformation',
    successDescription: 'An object with deleted transformation id',
  })
  .input(type({ id: type('string').describe('Transformation ID') }))
  .output(type({ id: type('string').describe('ID of the Transformation'), '+': 'reject' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTransformationsRun = os
  .route({
    method: 'PUT',
    path: '/transformations/run',
    tags: ['Transformations'],
    summary: 'Test a transformation code',
    successDescription: 'Transformation run output',
  })
  .input(
    type({
      'env?': type({})
        .narrow((data) => Object.values(data).every((value) => type('string').allows(value)))
        .describe('Key-value environment variables to be passed to the transformation'),
      'webhook_id?': type('string').describe(
        'ID of the connection to use for the execution `context`',
      ),
      'code?': type('string').describe('JavaScript code to be executed'),
      'transformation_id?': type('string').describe('Transformation ID'),
      'request?': type({
        headers: type({})
          .narrow((data) => Object.values(data).every((value) => type('string').allows(value)))
          .describe('Headers of the request'),
        'body?': type(type({ '+': 'reject' }))
          .or('string')
          .describe('Body of the request'),
        'path?': type('string | null').describe('Path of the request'),
        'query?': type('string | null').describe(
          'String representation of the query params of the request',
        ),
        'parsed_query?': type({ '+': 'reject' }).describe(
          'JSON representation of the query params',
        ),
        '+': 'reject',
      }).describe('Request input to use for the transformation execution'),
      'event_id?': 'string',
      '+': 'reject',
    }),
  )
  .output(TransformationExecutorOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransformationsIdExecutions = os
  .route({
    method: 'GET',
    path: '/transformations/{id}/executions',
    tags: ['Transformations'],
    summary: 'Get transformation executions',
    successDescription: 'List of transformation executions',
  })
  .input(
    type({
      id: type('string').describe('Transformation ID'),
      'log_level?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'debug' | 'info' | 'warn' | 'error' | 'fatal' | null"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'debug' | 'info' | 'warn' | 'error' | 'fatal' | null").array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Log level of the execution'),
      'webhook_id?': type('unknown')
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
        .describe('ID of the connection the execution was run for'),
      'issue_id?': type('unknown')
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
        .describe('ID of the associated issue'),
      'created_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or(OperatorsSchema)
        .describe("ISO date of the transformation's execution"),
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
  .output(TransformationExecutionPaginatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransformationsIdExecutionsExecutionId = os
  .route({
    method: 'GET',
    path: '/transformations/{id}/executions/{execution_id}',
    tags: ['Transformations'],
    summary: 'Get a transformation execution',
    successDescription: 'A single transformation execution',
  })
  .input(
    type({
      id: type('string').describe('Transformation ID'),
      execution_id: type('string').describe('Execution ID'),
    }),
  )
  .output(TransformationExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
