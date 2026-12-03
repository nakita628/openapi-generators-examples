import { os } from '@orpc/server'
import { type } from 'arktype'
import { BrowseParamsObjectSchema } from '../components'

export const getBrowseObjects = os
  .route({
    method: 'GET',
    path: '/browseObjects',
    tags: ['search'],
    summary: 'Get all records from an index',
    description:
      "You can use the browse method to get records from an index—for example, to export your index as a backup. To export all records, use an empty query.\n\nUse browse instead of search when exporting records from your index, when ranking, or analytics, isn't important. The Analytics API doesn't collect data when using browse.\n\nDon't use this method for building a search UI. Use search instead.\n",
    successStatus: 204,
    successDescription: 'No content.',
  })
  .input(type({ indexName: type('string'), browseParams: BrowseParamsObjectSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
