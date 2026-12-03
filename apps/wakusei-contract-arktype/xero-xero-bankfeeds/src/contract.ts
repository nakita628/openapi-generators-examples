import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  FeedConnectionSchema,
  FeedConnectionsSchema,
  StatementSchema,
  StatementsSchema,
} from './components'

export const contract = {
  getFeedConnections: oc
    .route({
      method: 'GET',
      path: '/FeedConnections',
      tags: ['BankFeeds'],
      summary: 'Searches for feed connections',
      description:
        'By passing in the appropriate options, you can search for available feed connections in the system.',
      successStatus: 202,
      successDescription:
        'search results matching criteria returned with pagination and items array',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(FeedConnectionsSchema),
  postFeedConnections: oc
    .route({
      method: 'POST',
      path: '/FeedConnections',
      tags: ['BankFeeds'],
      summary: 'Create one or more new feed connection',
      description:
        'By passing in the FeedConnections array object in the body, you can create one or more new feed connections',
      successStatus: 202,
      successDescription: 'success new feed connection(s)response',
    })
    .input(FeedConnectionsSchema)
    .output(FeedConnectionsSchema),
  getFeedConnectionsId: oc
    .route({
      method: 'GET',
      path: '/FeedConnections/{id}',
      tags: ['BankFeeds'],
      summary: 'Retrieve single feed connection based on a unique id provided',
      description:
        'By passing in a FeedConnection Id options, you can search for matching feed connections',
      successDescription: 'success returns a FeedConnection object matching the id in response',
    })
    .input(type({ id: type('string.uuid') }))
    .output(FeedConnectionSchema),
  postFeedConnectionsDeleteRequests: oc
    .route({
      method: 'POST',
      path: '/FeedConnections/DeleteRequests',
      tags: ['BankFeeds'],
      summary: 'Delete an existing feed connection',
      description:
        'By passing in FeedConnections array object in the body, you can delete a feed connection.',
      successStatus: 202,
      successDescription: 'Success response for deleted feed connection',
    })
    .input(FeedConnectionsSchema)
    .output(FeedConnectionsSchema),
  getStatements: oc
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
    .output(StatementsSchema),
  postStatements: oc
    .route({
      method: 'POST',
      path: '/Statements',
      tags: ['BankFeeds'],
      summary: 'Creates one or more new statements',
      successStatus: 202,
      successDescription: 'Success returns Statements array of objects in response',
    })
    .input(StatementsSchema)
    .output(StatementsSchema),
  getStatementsStatementId: oc
    .route({
      method: 'GET',
      path: '/Statements/{statementId}',
      tags: ['BankFeeds'],
      summary: 'Retrieve single statement based on unique id provided',
      description: 'By passing in a statement id, you can search for matching statements',
      successDescription: 'search results matching id for single statement',
    })
    .input(type({ statementId: type('string.uuid') }))
    .output(StatementSchema),
}
