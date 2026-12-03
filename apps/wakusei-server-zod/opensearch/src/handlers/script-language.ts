import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonStringOrStringArraySchema,
  CoreGetScriptLanguagesLanguageContextSchema,
} from '../components'

export const getScriptLanguage = os
  .route({
    method: 'GET',
    path: '/_script_language',
    description: 'Returns available script types, languages and contexts.',
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      language_contexts: z.array(CoreGetScriptLanguagesLanguageContextSchema),
      types_allowed: z.array(z.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
