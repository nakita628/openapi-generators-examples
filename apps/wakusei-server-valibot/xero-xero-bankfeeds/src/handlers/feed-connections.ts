import { os } from '@orpc/server'
import * as v from 'valibot'
import { FeedConnectionSchema, FeedConnectionsSchema } from '../components'

export const getFeedConnections = os
  .route({
    method: 'GET',
    path: '/FeedConnections',
    tags: ['BankFeeds'],
    summary: 'Searches for feed connections',
    description:
      'By passing in the appropriate options, you can search for available feed connections in the system.',
    successStatus: 202,
    successDescription: 'search results matching criteria returned with pagination and items array',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', examples: [1] }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', examples: [100] }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
    }),
  )
  .output(FeedConnectionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeedConnections = os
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
  .output(FeedConnectionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeedConnectionsId = os
  .route({
    method: 'GET',
    path: '/FeedConnections/{id}',
    tags: ['BankFeeds'],
    summary: 'Retrieve single feed connection based on a unique id provided',
    description:
      'By passing in a FeedConnection Id options, you can search for matching feed connections',
    successDescription: 'success returns a FeedConnection object matching the id in response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(FeedConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeedConnectionsDeleteRequests = os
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
  .output(FeedConnectionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
