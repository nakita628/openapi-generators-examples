import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(As2PartnerEntitySchema).array())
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(As2PartnerEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
