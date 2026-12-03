import { os } from '@orpc/server'
import { MetadataQueryResultsSchema, MetadataQuerySchema } from '../components'

export const postMetadataQueriesExecuteRead = os
  .route({
    method: 'POST',
    path: '/metadata_queries/execute_read',
    tags: ['Search'],
    summary: 'Query files/folders by metadata',
    description:
      'For new integrations, use the [v2026.0 Query API](https://developer.box.com/reference/v2026.0/query-resources).\nThis is the latest version of the Query API, with advanced capabilities including multi-template queries and\nQuery Insights, and is the API we will continue to enhance with new Query capabilities.\n\nCreate a search using SQL-like syntax to return items that match specific\nmetadata.\n\nBy default, this endpoint returns only the most basic info about the items for\nwhich the query matches. To get additional fields for each item, including any\nof the metadata, use the `fields` attribute in the query.',
    successDescription: 'Returns a list of files and folders that match this metadata query.',
  })
  .input(MetadataQuerySchema)
  .output(MetadataQueryResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
