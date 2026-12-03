import { os } from '@orpc/server'
import * as v from 'valibot'
import { As2PartnerEntitySchema } from '../components'

export const getAs2Partners = os
  .route({
    method: 'GET',
    path: '/as2_partners',
    tags: ['as2_partners'],
    summary: 'List As2 Partners',
    description: 'List As2 Partners',
    successDescription: 'A list of As2Partners objects.',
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
  .output(v.array(As2PartnerEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAs2Partners = os
  .route({
    method: 'POST',
    path: '/as2_partners',
    tags: ['as2_partners'],
    summary: 'Create As2 Partner',
    description: 'Create As2 Partner',
    successStatus: 201,
    successDescription: 'The As2Partners object.',
  })
  .output(As2PartnerEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAs2PartnersId = os
  .route({
    method: 'GET',
    path: '/as2_partners/{id}',
    tags: ['as2_partners'],
    summary: 'Show As2 Partner',
    description: 'Show As2 Partner',
    successDescription: 'The As2Partners object.',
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
  .output(As2PartnerEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAs2PartnersId = os
  .route({
    method: 'DELETE',
    path: '/as2_partners/{id}',
    tags: ['as2_partners'],
    summary: 'Delete As2 Partner',
    description: 'Delete As2 Partner',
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

export const patchAs2PartnersId = os
  .route({
    method: 'PATCH',
    path: '/as2_partners/{id}',
    tags: ['as2_partners'],
    summary: 'Update As2 Partner',
    description: 'Update As2 Partner',
    successDescription: 'The As2Partners object.',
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
  .output(As2PartnerEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
