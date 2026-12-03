import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ source_language: type("'en'") }))
  .output(RegionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
