import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CommonStringOrStringArraySchema,
  CoreGetScriptLanguagesLanguageContextSchema,
} from '../components'

const t = initTRPC.create()

export const scriptLanguageRouter = t.router({
  getScriptLanguage: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
