import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      language_contexts: v.array(GlobalGetScriptLanguagesLanguageContextSchema),
      types_allowed: v.array(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
