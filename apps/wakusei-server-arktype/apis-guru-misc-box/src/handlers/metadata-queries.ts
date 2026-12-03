import { os } from '@orpc/server'
import { MetadataQueryResultsSchema, MetadataQuerySchema } from '../components'

export const postMetadataQueriesExecuteRead = os
  .route({
    method: 'POST',
    path: '/metadata_queries/execute_read',
    tags: ['Search'],
    summary: 'Query files/folders by metadata',
    description:
      'Create a search using SQL-like syntax to return items that match specific\nmetadata.\n\nBy default, this endpoint returns only the most basic info about the items for\nwhich the query matches. To get additional fields for each item, including any\nof the metadata, use the `fields` attribute in the query.',
    successDescription: 'Returns a list of files and folders that match this metadata query.',
  })
  .input(MetadataQuerySchema)
  .output(MetadataQueryResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
