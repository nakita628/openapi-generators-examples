import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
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
  .input(
    v.object({
      statementId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(StatementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
