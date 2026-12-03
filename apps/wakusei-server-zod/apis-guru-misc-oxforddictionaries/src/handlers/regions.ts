import { os } from '@orpc/server'
import * as z from 'zod'
import { RegionsSchema } from '../components'

export const getRegionsSourceLanguage = os
  .route({
    method: 'GET',
    path: '/regions/{source_language}',
    tags: ['Utility'],
    summary: 'Lists available regions in a monolingual dataset',
    description:
      'Returns a list of the available [regions](documentation/glossary?term=regions) for a given monolingual language dataset.\n',
    successDescription: 'Successful response.',
  })
  .input(z.object({ source_language: z.literal('en') }))
  .output(RegionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
