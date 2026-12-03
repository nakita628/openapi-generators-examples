import { os } from '@orpc/server'
import { type } from 'arktype'
import { HouseVoteMembersSchema, HouseVoteNumberSchema, HouseVoteSchema } from '../components'

export const getHouseVote = os
  .route({
    method: 'GET',
    path: '/house-vote',
    tags: ['house-vote'],
    summary:
      'Returns House of Representatives roll call vote data from the API. This endpoint is currently in beta.',
    description:
      'Returns House of Representatives roll call vote data from the API. This endpoint is currently in beta.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      'format?': type("'xml' | 'json'"),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(HouseVoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHouseVoteCongress = os
  .route({
    method: 'GET',
    path: '/house-vote/{congress}',
    tags: ['house-vote'],
    summary:
      'Returns House of Representatives roll call vote data from the API filtered by the specified Congress. This endpoint is currently in beta.',
    description:
      'Returns House of Representatives roll call vote data from the API filtered by the specified Congress. This endpoint is currently in beta.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      'format?': type("'xml' | 'json'"),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(HouseVoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHouseVoteCongressSession = os
  .route({
    method: 'GET',
    path: '/house-vote/{congress}/{session}',
    tags: ['house-vote'],
    summary:
      'Returns House of Representatives roll call vote data from the API filtered by the specified Congress and session. This endpoint is currently in beta.',
    description:
      'Returns House of Representatives roll call vote data from the API filtered by the specified Congress and session. This endpoint is currently in beta.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      session: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2'),
      'format?': type("'xml' | 'json'"),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(HouseVoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHouseVoteCongressSessionVoteNumber = os
  .route({
    method: 'GET',
    path: '/house-vote/{congress}/{session}/{voteNumber}',
    tags: ['house-vote'],
    summary:
      'Returns detailed information for a specified House of Representatives roll call vote. This endpoint is currently in beta.',
    description:
      'Returns detailed information for a specified House of Representatives roll call vote. This endpoint is currently in beta.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      session: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2'),
      voteNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'xml' | 'json'"),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(HouseVoteNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHouseVoteCongressSessionVoteNumberMembers = os
  .route({
    method: 'GET',
    path: '/house-vote/{congress}/{session}/{voteNumber}/members',
    tags: ['house-vote'],
    summary:
      'Returns detailed information for how members voted on a specified House of Representatives roll call vote. This endpoint is currently in beta.',
    description:
      'Returns detailed information for how members voted on a specified House of Representatives roll call vote. This endpoint is currently in beta.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      session: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2'),
      voteNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'xml' | 'json'"),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(HouseVoteMembersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
