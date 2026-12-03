import { oc } from '@orpc/contract'
import * as z from 'zod'
import { APIResponseSimilaritySchema, APIResponseSongSchema } from './components'

export const contract = {
  postSimilarityByContent: oc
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
    .input(
      z.object({
        content: z
          .string()
          .meta({ description: 'Content for searching similarity.' })
          .exactOptional(),
      }),
    )
    .output(APIResponseSimilaritySchema),
  getSimilarityBySong: oc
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
      z.object({
        song_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(APIResponseSimilaritySchema),
  getSongSearch: oc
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
    .input(z.object({ query: z.string() }))
    .output(APIResponseSongSchema),
}
