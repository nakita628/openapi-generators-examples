import { os } from '@orpc/server'
import { type } from 'arktype'
import { GlobalGetScriptLanguagesLanguageContextSchema } from '../components'

export const getScriptLanguage = os
  .route({
    method: 'GET',
    path: '/_script_language',
    tags: ['script'],
    summary: 'Get script languages',
    description:
      'Get a list of available script types, languages, and contexts.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .output(
    type({
      language_contexts: type(GlobalGetScriptLanguagesLanguageContextSchema).array(),
      types_allowed: 'string[]',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
