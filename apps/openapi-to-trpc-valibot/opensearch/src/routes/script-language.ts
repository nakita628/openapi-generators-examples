import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommonStringOrStringArraySchema,
  CoreGetScriptLanguagesLanguageContextSchema,
} from '../components'

const t = initTRPC.create()

export const scriptLanguageRouter = t.router({
  getScriptLanguage: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.object({
        language_contexts: v.array(CoreGetScriptLanguagesLanguageContextSchema),
        types_allowed: v.array(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
