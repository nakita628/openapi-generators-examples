import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      all: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      deviceId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      groupId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      refresh: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(AttributeSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      attribute: v.optional(v.string()),
      description: v.optional(v.string()),
      expression: v.optional(v.string()),
      type: v.optional(v.pipe(v.string(), v.description('String|Number|Boolean'))),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
