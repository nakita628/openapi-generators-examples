import { os } from '@orpc/server'
import * as z from 'zod'
import { CommonStringOrStringArraySchema, CoreGetScriptContextContextSchema } from '../components'

export const getScriptContext = os
  .route({ method: 'GET', path: '/_script_context', description: 'Returns all script contexts.' })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.object({ contexts: z.array(CoreGetScriptContextContextSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
