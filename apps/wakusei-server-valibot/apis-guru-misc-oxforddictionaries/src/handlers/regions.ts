import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ source_language: v.literal('en') }))
  .output(RegionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
