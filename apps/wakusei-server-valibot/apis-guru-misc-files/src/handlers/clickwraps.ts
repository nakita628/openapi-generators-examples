import { os } from '@orpc/server'
import * as v from 'valibot'
import { ClickwrapEntitySchema } from '../components'

export const getClickwraps = os
  .route({
    method: 'GET',
    path: '/clickwraps',
    tags: ['clickwraps'],
    summary: 'List Clickwraps',
    description: 'List Clickwraps',
    successDescription: 'A list of Clickwraps objects.',
  })
  .input(
    v.object({
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(ClickwrapEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClickwraps = os
  .route({
    method: 'POST',
    path: '/clickwraps',
    tags: ['clickwraps'],
    summary: 'Create Clickwrap',
    description: 'Create Clickwrap',
    successStatus: 201,
    successDescription: 'The Clickwraps object.',
  })
  .output(ClickwrapEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClickwrapsId = os
  .route({
    method: 'GET',
    path: '/clickwraps/{id}',
    tags: ['clickwraps'],
    summary: 'Show Clickwrap',
    description: 'Show Clickwrap',
    successDescription: 'The Clickwraps object.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ClickwrapEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClickwrapsId = os
  .route({
    method: 'DELETE',
    path: '/clickwraps/{id}',
    tags: ['clickwraps'],
    summary: 'Delete Clickwrap',
    description: 'Delete Clickwrap',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchClickwrapsId = os
  .route({
    method: 'PATCH',
    path: '/clickwraps/{id}',
    tags: ['clickwraps'],
    summary: 'Update Clickwrap',
    description: 'Update Clickwrap',
    successDescription: 'The Clickwraps object.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ClickwrapEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
