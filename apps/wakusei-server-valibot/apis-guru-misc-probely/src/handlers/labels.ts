import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  IdSchema,
  LabelSchema,
  NameSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
} from '../components'

export const getLabels = os
  .route({
    method: 'GET',
    path: '/labels/',
    tags: ['Labels'],
    summary: 'List labels',
    successDescription: 'Label list',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      length: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      ordering: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-changed'] }))),
      search: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: PaginationCountSchema,
        length: PaginationLengthSchema,
        page: PaginationPageSchema,
        page_total: PaginationPageTotalSchema,
        results: v.pipe(v.array(LabelSchema), v.description('label objects.')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLabels = os
  .route({
    method: 'POST',
    path: '/labels/',
    tags: ['Labels'],
    summary: 'Create label',
    successStatus: 201,
    successDescription: 'Label object',
  })
  .input(LabelSchema)
  .output(LabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLabelsId = os
  .route({
    method: 'GET',
    path: '/labels/{id}/',
    tags: ['Labels'],
    summary: 'Retrieve framework',
    successDescription: 'Label object',
  })
  .input(v.object({ id: IdSchema }))
  .output(LabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLabelsId = os
  .route({
    method: 'PUT',
    path: '/labels/{id}/',
    tags: ['Labels'],
    summary: 'Update label',
    successDescription: 'Label object',
  })
  .input(v.object({ id: IdSchema, name: v.optional(NameSchema) }))
  .output(LabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLabelsId = os
  .route({
    method: 'DELETE',
    path: '/labels/{id}/',
    tags: ['Labels'],
    summary: 'Delete label',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchLabelsId = os
  .route({
    method: 'PATCH',
    path: '/labels/{id}/',
    tags: ['Labels'],
    summary: 'Partial update',
    successDescription: 'Label object',
  })
  .input(v.object({ id: IdSchema, name: v.optional(NameSchema) }))
  .output(LabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
