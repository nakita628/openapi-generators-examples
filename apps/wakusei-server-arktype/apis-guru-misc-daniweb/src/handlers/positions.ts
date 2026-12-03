import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EndpointDeletePositionsIDSchema,
  EndpointPatchPositionsIDSchema,
  EndpointPostPositionsSchema,
} from '../components'

export const postPositions = os
  .route({
    method: 'POST',
    path: '/positions',
    tags: ['positions'],
    description: "Update the OAuth'ed end user's Curriculum Vitae by adding a position.",
    successDescription: 'Valid Response',
  })
  .output(EndpointPostPositionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePositionsID = os
  .route({
    method: 'DELETE',
    path: '/positions/{ID}',
    tags: ['positions'],
    description: "Remove an item from the OAuth'ed end user's Curriculum Vitae.",
    successDescription: 'Valid Response',
  })
  .input(
    type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    }),
  )
  .output(EndpointDeletePositionsIDSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPositionsID = os
  .route({
    method: 'PATCH',
    path: '/positions/{ID}',
    tags: ['positions'],
    description:
      "Update the OAuth'ed end user's Curriculum Vitae by modifying an existing position.",
    successDescription: 'Valid Response',
  })
  .input(
    type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    }),
  )
  .output(EndpointPatchPositionsIDSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
