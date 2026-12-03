import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EndpointGetAudiencesIDSchema,
  EndpointGetAudiencesSchema,
  EndpointPostAudiencesIDMembershipsSchema,
} from '../components'

export const getAudiences = os
  .route({
    method: 'GET',
    path: '/audiences',
    tags: ['audiences'],
    description:
      "Fetch all Daniapp audience segments that comprise the current access token's bubble.",
    successDescription: 'Valid Response',
  })
  .input(
    type({
      'offset?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      ),
      'limit?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      ),
    }),
  )
  .output(EndpointGetAudiencesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAudiencesID = os
  .route({
    method: 'GET',
    path: '/audiences/{ID}',
    tags: ['audiences'],
    description:
      "Fetch an array of Daniapp audience segments that comprise the current access token's bubble.",
    successDescription: 'Valid Response',
  })
  .input(
    type({
      ID: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to(
                  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
                ),
            ).array(),
          ).and(type('unknown[] <= 100')),
        ),
      ),
    }),
  )
  .output(EndpointGetAudiencesIDSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAudiencesIDMemberships = os
  .route({
    method: 'POST',
    path: '/audiences/{ID}/memberships',
    tags: ['audiences'],
    description:
      "Create a membership record for the OAuth'ed end-user based on the current audience segment/bubble combination.",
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
  .output(EndpointPostAudiencesIDMembershipsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
