import { os } from '@orpc/server'
import { type } from 'arktype'
import { APIResponseSimilaritySchema } from '../components'

export const postSimilarityByContent = os
  .route({
    method: 'POST',
    path: '/similarity/by_content',
    tags: ['similarity'],
    summary: 'API endpoint to search similarity using content',
    description:
      'Endpoint for an end-user client to search similarity by content.\n\nIf you want to run the /similarity/by_content operation, you can do so via an HTTP POST command to the following URL:\n\n```\nhttps://searchly.asuarez.dev/api/v1/similarity/by_content\n```\n',
    successDescription:
      'Standard SearchLy API v1 JSON response. You should check the `error` attribute to determine if there was an error.',
  })
  .input(type({ 'content?': type('string').describe('Content for searching similarity.') }))
  .output(APIResponseSimilaritySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSimilarityBySong = os
  .route({
    method: 'GET',
    path: '/similarity/by_song',
    tags: ['similarity'],
    summary: 'API endpoint to search similarity using a song identifier',
    description:
      'Endpoint for an end-user client to search similarity by song identifier.\n\nIf you want to run the /similarity/by_song operation, you can do so via an HTTP GET command to the following URL:\n\n```\nhttps://searchly.asuarez.dev/api/v1/similarity/by_song\n```\n',
    successDescription:
      'Standard SearchLy API v1 JSON response. You should check the `error` attribute to determine if there was an error.',
  })
  .input(
    type({
      song_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(APIResponseSimilaritySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
