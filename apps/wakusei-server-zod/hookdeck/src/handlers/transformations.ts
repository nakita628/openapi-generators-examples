import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z
        .union([
          z.string().max(255),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255)),
          ),
        ])
        .meta({ description: 'Filter by transformation IDs' })
        .exactOptional(),
      name: z
        .union([
          z
            .string()
            .regex(/^[A-z0-9-_]+$/)
            .max(155)
            .nullable(),
          OperatorsSchema,
        ])
        .meta({ description: 'Filter by transformation name' })
        .exactOptional(),
      order_by: z
        .union([
          z.literal('created_at'),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('created_at')).length(2),
          ),
        ])
        .meta({ description: 'Sort key(s)' })
        .exactOptional(),
      dir: z
        .union([
          z.enum(['asc', 'desc']),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['asc', 'desc'])).length(2),
          ),
        ])
        .meta({ description: 'Sort direction(s)' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(255),
        )
        .meta({ description: 'Result set size' })
        .exactOptional(),
      next: z
        .string()
        .max(255)
        .meta({ description: 'The ID to provide in the query to get the next set of results' })
        .exactOptional(),
      prev: z
        .string()
        .max(255)
        .meta({ description: 'The ID to provide in the query to get the previous set of results' })
        .exactOptional(),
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
    z.strictObject({
      name: z
        .string()
        .regex(/^[A-z0-9-_]+$/)
        .max(155)
        .meta({ description: 'A unique, human-friendly name for the transformation' }),
      code: z.string().meta({ description: 'JavaScript code to be executed as string' }),
      env: z
        .looseObject({})
        .refine((val) => Object.values(val).every((value) => z.string().safeParse(value).success))
        .meta({ description: 'Key-value environment variables to be passed to the transformation' })
        .exactOptional(),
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
    z.strictObject({
      name: z
        .string()
        .regex(/^[A-z0-9-_]+$/)
        .max(155)
        .meta({ description: 'A unique, human-friendly name for the transformation' }),
      code: z.string().meta({ description: 'JavaScript code to be executed as string' }),
      env: z
        .looseObject({})
        .refine((val) => Object.values(val).every((value) => z.string().safeParse(value).success))
        .meta({ description: 'Key-value environment variables to be passed to the transformation' })
        .exactOptional(),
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
  .input(z.object({ id: z.string().meta({ description: 'Transformation ID' }) }))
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
    z.object({
      id: z.string().meta({ description: 'Transformation ID' }),
      name: z
        .string()
        .regex(/^[A-z0-9-_]+$/)
        .max(155)
        .meta({ description: 'A unique, human-friendly name for the transformation' })
        .exactOptional(),
      code: z.string().meta({ description: 'JavaScript code to be executed' }).exactOptional(),
      env: z
        .looseObject({})
        .refine((val) => Object.values(val).every((value) => z.string().safeParse(value).success))
        .meta({ description: 'Key-value environment variables to be passed to the transformation' })
        .exactOptional(),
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
  .input(z.object({ id: z.string().meta({ description: 'Transformation ID' }) }))
  .output(z.strictObject({ id: z.string().meta({ description: 'ID of the Transformation' }) }))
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
    z.strictObject({
      env: z
        .looseObject({})
        .refine((val) => Object.values(val).every((value) => z.string().safeParse(value).success))
        .meta({ description: 'Key-value environment variables to be passed to the transformation' })
        .exactOptional(),
      webhook_id: z
        .string()
        .meta({ description: 'ID of the connection to use for the execution `context`' })
        .exactOptional(),
      code: z.string().meta({ description: 'JavaScript code to be executed' }).exactOptional(),
      transformation_id: z.string().meta({ description: 'Transformation ID' }).exactOptional(),
      request: z
        .strictObject({
          headers: z
            .looseObject({})
            .refine((val) =>
              Object.values(val).every((value) => z.string().safeParse(value).success),
            )
            .meta({ description: 'Headers of the request' }),
          body: z
            .union([z.strictObject({}), z.string()])
            .meta({ description: 'Body of the request' })
            .exactOptional(),
          path: z.string().nullable().meta({ description: 'Path of the request' }).exactOptional(),
          query: z
            .string()
            .nullable()
            .meta({ description: 'String representation of the query params of the request' })
            .exactOptional(),
          parsed_query: z
            .strictObject({})
            .meta({ description: 'JSON representation of the query params' })
            .exactOptional(),
        })
        .meta({ description: 'Request input to use for the transformation execution' })
        .exactOptional(),
      event_id: z.string().exactOptional(),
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
    z.object({
      id: z.string().meta({ description: 'Transformation ID' }),
      log_level: z
        .union([
          z.enum(['debug', 'info', 'warn', 'error', 'fatal']).nullable(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['debug', 'info', 'warn', 'error', 'fatal']).nullable()),
          ),
        ])
        .meta({ description: 'Log level of the execution' })
        .exactOptional(),
      webhook_id: z
        .union([
          z.string().max(255),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255)),
          ),
        ])
        .meta({ description: 'ID of the connection the execution was run for' })
        .exactOptional(),
      issue_id: z
        .union([
          z.string().max(255),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255)),
          ),
        ])
        .meta({ description: 'ID of the associated issue' })
        .exactOptional(),
      created_at: z
        .union([z.iso.datetime({ offset: true }), OperatorsSchema])
        .meta({ description: "ISO date of the transformation's execution" })
        .exactOptional(),
      order_by: z
        .union([
          z.literal('created_at'),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('created_at')).length(2),
          ),
        ])
        .meta({ description: 'Sort key(s)' })
        .exactOptional(),
      dir: z
        .union([
          z.enum(['asc', 'desc']),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['asc', 'desc'])).length(2),
          ),
        ])
        .meta({ description: 'Sort direction(s)' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(255),
        )
        .meta({ description: 'Result set size' })
        .exactOptional(),
      next: z
        .string()
        .max(255)
        .meta({ description: 'The ID to provide in the query to get the next set of results' })
        .exactOptional(),
      prev: z
        .string()
        .max(255)
        .meta({ description: 'The ID to provide in the query to get the previous set of results' })
        .exactOptional(),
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
    z.object({
      id: z.string().meta({ description: 'Transformation ID' }),
      execution_id: z.string().meta({ description: 'Execution ID' }),
    }),
  )
  .output(TransformationExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
