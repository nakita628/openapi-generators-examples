import { os } from '@orpc/server'
import { type } from 'arktype'
import { StatementSchema, StatementsSchema } from '../components'

export const getStatements = os
  .route({
    method: 'GET',
    path: '/Statements',
    tags: ['BankFeeds'],
    summary: 'Retrieve all statements',
    description: 'By passing in parameters, you can search for matching statements',
    successDescription: 'success returns Statements array of objects response',
  })
  .input(
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(StatementsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStatements = os
  .route({
    method: 'POST',
    path: '/Statements',
    tags: ['BankFeeds'],
    summary: 'Creates one or more new statements',
    successStatus: 202,
    successDescription: 'Success returns Statements array of objects in response',
  })
  .input(StatementsSchema)
  .output(StatementsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatementsStatementId = os
  .route({
    method: 'GET',
    path: '/Statements/{statementId}',
    tags: ['BankFeeds'],
    summary: 'Retrieve single statement based on unique id provided',
    description: 'By passing in a statement id, you can search for matching statements',
    successDescription: 'search results matching id for single statement',
  })
  .input(type({ statementId: type('string.uuid') }))
  .output(StatementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
