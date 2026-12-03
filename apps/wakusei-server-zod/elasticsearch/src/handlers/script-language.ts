import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      language_contexts: z.array(GlobalGetScriptLanguagesLanguageContextSchema),
      types_allowed: z.array(z.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
