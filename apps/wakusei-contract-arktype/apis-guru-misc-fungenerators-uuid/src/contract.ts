import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getUuid: oc
    .route({
      method: 'GET',
      path: '/uuid',
      tags: ['UUID Generation'],
      description: 'Generate a random UUID (v4).',
      successDescription: '200  response',
    })
    .input(
      type({
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  postUuid: oc
    .route({
      method: 'POST',
      path: '/uuid',
      tags: ['UUID Parsing'],
      description: 'Parse a UUID string and return its version and check whether it is valid.',
      successDescription: '200  response',
    })
    .input(type({ uuidstr: type('string') })),
  getUuidVersionVersion: oc
    .route({
      method: 'GET',
      path: '/uuid/version/{version}',
      tags: ['UUID Generation'],
      description: 'Generate a random UUID (v4).',
      successDescription: '200  response',
    })
    .input(
      type({
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'type?': type('string'),
        'text?': type('string'),
      }),
    ),
}
