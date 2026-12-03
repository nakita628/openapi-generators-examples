import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            ),
          ]),
          v.description('Filter by transformation IDs'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.union([
            v.nullable(v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155))),
            OperatorsSchema,
          ]),
          v.description('Filter by transformation name'),
        ),
      ),
      order_by: v.optional(
        v.pipe(
          v.union([
            v.literal('created_at'),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('created_at')),
              v.length(2),
            ),
          ]),
          v.description('Sort key(s)'),
        ),
      ),
      dir: v.optional(
        v.pipe(
          v.union([
            v.picklist(['asc', 'desc']),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['asc', 'desc'])),
              v.length(2),
            ),
          ]),
          v.description('Sort direction(s)'),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(255),
          ),
          v.description('Result set size'),
        ),
      ),
      next: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The ID to provide in the query to get the next set of results'),
        ),
      ),
      prev: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The ID to provide in the query to get the previous set of results'),
        ),
      ),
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
    v.strictObject({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
        v.description('A unique, human-friendly name for the transformation'),
      ),
      code: v.pipe(v.string(), v.description('JavaScript code to be executed as string')),
      env: v.optional(
        v.pipe(
          v.pipe(
            v.partial(v.looseObject({})),
            v.check((input) =>
              Object.values(input).every((value) => v.safeParse(v.string(), value).success),
            ),
          ),
          v.description('Key-value environment variables to be passed to the transformation'),
        ),
      ),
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
    v.strictObject({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
        v.description('A unique, human-friendly name for the transformation'),
      ),
      code: v.pipe(v.string(), v.description('JavaScript code to be executed as string')),
      env: v.optional(
        v.pipe(
          v.pipe(
            v.partial(v.looseObject({})),
            v.check((input) =>
              Object.values(input).every((value) => v.safeParse(v.string(), value).success),
            ),
          ),
          v.description('Key-value environment variables to be passed to the transformation'),
        ),
      ),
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
  .input(v.object({ id: v.pipe(v.string(), v.description('Transformation ID')) }))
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
    v.object({
      id: v.pipe(v.string(), v.description('Transformation ID')),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
          v.description('A unique, human-friendly name for the transformation'),
        ),
      ),
      code: v.optional(v.pipe(v.string(), v.description('JavaScript code to be executed'))),
      env: v.optional(
        v.pipe(
          v.pipe(
            v.partial(v.looseObject({})),
            v.check((input) =>
              Object.values(input).every((value) => v.safeParse(v.string(), value).success),
            ),
          ),
          v.description('Key-value environment variables to be passed to the transformation'),
        ),
      ),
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
  .input(v.object({ id: v.pipe(v.string(), v.description('Transformation ID')) }))
  .output(v.strictObject({ id: v.pipe(v.string(), v.description('ID of the Transformation')) }))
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
    v.partial(
      v.strictObject({
        env: v.pipe(
          v.pipe(
            v.partial(v.looseObject({})),
            v.check((input) =>
              Object.values(input).every((value) => v.safeParse(v.string(), value).success),
            ),
          ),
          v.description('Key-value environment variables to be passed to the transformation'),
        ),
        webhook_id: v.pipe(
          v.string(),
          v.description('ID of the connection to use for the execution `context`'),
        ),
        code: v.pipe(v.string(), v.description('JavaScript code to be executed')),
        transformation_id: v.pipe(v.string(), v.description('Transformation ID')),
        request: v.pipe(
          v.strictObject({
            headers: v.pipe(
              v.pipe(
                v.partial(v.looseObject({})),
                v.check((input) =>
                  Object.values(input).every((value) => v.safeParse(v.string(), value).success),
                ),
              ),
              v.description('Headers of the request'),
            ),
            body: v.optional(
              v.pipe(
                v.union([v.partial(v.strictObject({})), v.string()]),
                v.description('Body of the request'),
              ),
            ),
            path: v.optional(v.pipe(v.nullable(v.string()), v.description('Path of the request'))),
            query: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('String representation of the query params of the request'),
              ),
            ),
            parsed_query: v.optional(
              v.pipe(
                v.partial(v.strictObject({})),
                v.description('JSON representation of the query params'),
              ),
            ),
          }),
          v.description('Request input to use for the transformation execution'),
        ),
        event_id: v.string(),
      }),
    ),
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
    v.object({
      id: v.pipe(v.string(), v.description('Transformation ID')),
      log_level: v.optional(
        v.pipe(
          v.union([
            v.nullable(v.picklist(['debug', 'info', 'warn', 'error', 'fatal'])),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.nullable(v.picklist(['debug', 'info', 'warn', 'error', 'fatal']))),
            ),
          ]),
          v.description('Log level of the execution'),
        ),
      ),
      webhook_id: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            ),
          ]),
          v.description('ID of the connection the execution was run for'),
        ),
      ),
      issue_id: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            ),
          ]),
          v.description('ID of the associated issue'),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            OperatorsSchema,
          ]),
          v.description("ISO date of the transformation's execution"),
        ),
      ),
      order_by: v.optional(
        v.pipe(
          v.union([
            v.literal('created_at'),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('created_at')),
              v.length(2),
            ),
          ]),
          v.description('Sort key(s)'),
        ),
      ),
      dir: v.optional(
        v.pipe(
          v.union([
            v.picklist(['asc', 'desc']),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['asc', 'desc'])),
              v.length(2),
            ),
          ]),
          v.description('Sort direction(s)'),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(255),
          ),
          v.description('Result set size'),
        ),
      ),
      next: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The ID to provide in the query to get the next set of results'),
        ),
      ),
      prev: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The ID to provide in the query to get the previous set of results'),
        ),
      ),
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
    v.object({
      id: v.pipe(v.string(), v.description('Transformation ID')),
      execution_id: v.pipe(v.string(), v.description('Execution ID')),
    }),
  )
  .output(TransformationExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
