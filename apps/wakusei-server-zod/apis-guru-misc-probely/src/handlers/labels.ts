import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      length: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      ordering: z
        .string()
        .meta({ examples: ['-changed'] })
        .exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      count: PaginationCountSchema.exactOptional(),
      length: PaginationLengthSchema.exactOptional(),
      page: PaginationPageSchema.exactOptional(),
      page_total: PaginationPageTotalSchema.exactOptional(),
      results: z.array(LabelSchema).meta({ description: 'label objects.' }).exactOptional(),
    }),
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
  .input(z.object({ id: IdSchema }))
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
  .input(z.object({ id: IdSchema, name: NameSchema.exactOptional() }))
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
  .input(z.object({ id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchLabelsId = os
  .route({
    method: 'PATCH',
    path: '/labels/{id}/',
    tags: ['Labels'],
    summary: 'Partial update',
    successDescription: 'Label object',
  })
  .input(z.object({ id: IdSchema, name: NameSchema.exactOptional() }))
  .output(LabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
