import { os } from '@orpc/server'
import { GetLanguagesResponseSchema } from '../components'

export const getLanguages = os
  .route({
    method: 'GET',
    path: '/languages',
    tags: ['Directory API'],
    summary: 'Fetch a list of supported languages for podcasts',
    description:
      'Get a list of languages that are supported in Listen Notes database. You can use the language string as query parameter in `GET /search`.\n',
  })
  .output(GetLanguagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
