import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ASTResponseSchema,
  AnalyzeQueryResponseSchema,
  DialectSchema,
  FileSchema,
  FluxSuggestionSchema,
  FluxSuggestionsSchema,
  LanguageRequestSchema,
  QuerySchema,
} from '../components'

const t = initTRPC.create()

export const queryRouter = t.router({
  postQueryAst: t.procedure
    .input(LanguageRequestSchema)
    .output(ASTResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuerySuggestions: t.procedure.output(FluxSuggestionsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuerySuggestionsName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(FluxSuggestionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueryAnalyze: t.procedure
    .input(QuerySchema)
    .output(AnalyzeQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuery: t.procedure
    .input(
      v.object({
        org: v.optional(v.string()),
        orgID: v.optional(v.string()),
        extern: v.optional(FileSchema),
        query: v.pipe(v.string(), v.description('The query script to execute.')),
        type: v.optional(
          v.pipe(v.literal('flux'), v.description('The type of query. Must be "flux".')),
        ),
        params: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Key-value pairs passed as parameters during query execution.\n\nTo use parameters in your query, pass a _`query`_ with `params` references (in dot notation)--for example:\n\n```json\n  query: "from(bucket: params.mybucket)\\\n              |> range(start: params.rangeStart) |> limit(n:1)"\n```\n\nand pass _`params`_ with the key-value pairs--for example:\n\n```json\n  params: {\n    "mybucket": "environment",\n    "rangeStart": "-30d"\n  }\n```\n\nDuring query execution, InfluxDB passes _`params`_ to your script and substitutes the values.\n\n#### Limitations\n\n- If you use _`params`_, you can\'t use _`extern`_.\n',
            ),
          ),
        ),
        dialect: v.optional(DialectSchema),
        now: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Specifies the time that should be reported as `now` in the query.\nDefault is the server `now` time.\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
