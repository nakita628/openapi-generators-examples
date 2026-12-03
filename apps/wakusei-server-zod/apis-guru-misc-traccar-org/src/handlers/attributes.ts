import { os } from '@orpc/server'
import * as z from 'zod'
import { AttributeSchema } from '../components'

export const getAttributesComputed = os
  .route({
    method: 'GET',
    path: '/attributes/computed',
    tags: ['Attributes'],
    summary: 'Fetch a list of Attributes',
    description: 'Without params, it returns a list of Attributes the user has access to',
  })
  .input(
    z.object({
      all: z.stringbool().exactOptional(),
      userId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      deviceId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      groupId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      refresh: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(AttributeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAttributesComputed = os
  .route({
    method: 'POST',
    path: '/attributes/computed',
    tags: ['Attributes'],
    summary: 'Create an Attribute',
  })
  .input(AttributeSchema)
  .output(AttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAttributesComputedId = os
  .route({
    method: 'PUT',
    path: '/attributes/computed/{id}',
    tags: ['Attributes'],
    summary: 'Update an Attribute',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      attribute: z.string().exactOptional(),
      description: z.string().exactOptional(),
      expression: z.string().exactOptional(),
      type: z.string().meta({ description: 'String|Number|Boolean' }).exactOptional(),
    }),
  )
  .output(AttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAttributesComputedId = os
  .route({
    method: 'DELETE',
    path: '/attributes/computed/{id}',
    tags: ['Attributes'],
    summary: 'Delete an Attribute',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
