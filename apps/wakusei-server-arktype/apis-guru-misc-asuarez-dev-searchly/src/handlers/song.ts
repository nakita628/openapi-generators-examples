import { os } from '@orpc/server'
import { type } from 'arktype'
import { APIResponseSongSchema } from '../components'

export const getSongSearch = os
  .route({
    method: 'GET',
    path: '/song/search',
    tags: ['song'],
    summary: 'API endpoint to search songs from the database given a query',
    description:
      'Endpoint for an end-user client to search songs from the database given a String query.\n\nIf you want to run the /song/search operation, you can do so via an HTTP GET command to the following URL:\n\n```\nhttps://searchly.asuarez.dev/api/v1/song/search\n```\n',
    successDescription:
      'Standard SearchLy API v1 JSON response. You should check the `error` attribute to determine if there was an error.',
  })
  .input(type({ query: type('string') }))
  .output(APIResponseSongSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
