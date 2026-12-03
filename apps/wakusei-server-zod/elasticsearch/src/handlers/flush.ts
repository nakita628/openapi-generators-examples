import { os } from '@orpc/server'
import * as z from 'zod'
import { TypesExpandWildcardsSchema, TypesShardsOperationResponseBaseSchema } from '../components'

export const getFlush = os
  .route({
    method: 'GET',
    path: '/_flush',
    tags: ['indices'],
    summary: 'Flush data streams or indices',
    description:
      'Flushing a data stream or index is the process of making sure that any data that is currently only stored in the transaction log is also permanently stored in the Lucene index.\nWhen restarting, Elasticsearch replays any unflushed operations from the transaction log into the Lucene index to bring it back into the state that it was in before the restart.\nElasticsearch automatically triggers flushes as needed, using heuristics that trade off the size of the unflushed transaction log against the cost of performing each flush.\n\nAfter each operation has been flushed it is permanently stored in the Lucene index.\nThis may mean that there is no need to maintain an additional copy of it in the transaction log.\nThe transaction log is made up of multiple files, called generations, and Elasticsearch will delete any generation files when they are no longer needed, freeing up disk space.\n\nIt is also possible to trigger a flush on one or more indices using the flush API, although it is rare for users to need to call this API directly.\nIf you call the flush API after indexing some documents then a successful response indicates that Elasticsearch has flushed all the documents that were indexed before the flush API was called.\n\n## Required authorization\n\n* Index privileges: `maintenance`\n',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      force: z.stringbool().default(true).exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      wait_if_ongoing: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(TypesShardsOperationResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFlush = os
  .route({
    method: 'POST',
    path: '/_flush',
    tags: ['indices'],
    summary: 'Flush data streams or indices',
    description:
      'Flushing a data stream or index is the process of making sure that any data that is currently only stored in the transaction log is also permanently stored in the Lucene index.\nWhen restarting, Elasticsearch replays any unflushed operations from the transaction log into the Lucene index to bring it back into the state that it was in before the restart.\nElasticsearch automatically triggers flushes as needed, using heuristics that trade off the size of the unflushed transaction log against the cost of performing each flush.\n\nAfter each operation has been flushed it is permanently stored in the Lucene index.\nThis may mean that there is no need to maintain an additional copy of it in the transaction log.\nThe transaction log is made up of multiple files, called generations, and Elasticsearch will delete any generation files when they are no longer needed, freeing up disk space.\n\nIt is also possible to trigger a flush on one or more indices using the flush API, although it is rare for users to need to call this API directly.\nIf you call the flush API after indexing some documents then a successful response indicates that Elasticsearch has flushed all the documents that were indexed before the flush API was called.\n\n## Required authorization\n\n* Index privileges: `maintenance`\n',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      force: z.stringbool().default(true).exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      wait_if_ongoing: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(TypesShardsOperationResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
