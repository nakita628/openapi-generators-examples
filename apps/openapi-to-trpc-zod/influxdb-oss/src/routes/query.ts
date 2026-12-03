import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ name: z.string() }))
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
      z.object({
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        extern: FileSchema.exactOptional(),
        query: z.string().meta({ description: 'The query script to execute.' }),
        type: z
          .literal('flux')
          .meta({ description: 'The type of query. Must be "flux".' })
          .exactOptional(),
        params: z
          .any()
          .meta({
            description:
              'Key-value pairs passed as parameters during query execution.\n\nTo use parameters in your query, pass a _`query`_ with `params` references (in dot notation)--for example:\n\n```json\n  query: "from(bucket: params.mybucket)\\\n              |> range(start: params.rangeStart) |> limit(n:1)"\n```\n\nand pass _`params`_ with the key-value pairs--for example:\n\n```json\n  params: {\n    "mybucket": "environment",\n    "rangeStart": "-30d"\n  }\n```\n\nDuring query execution, InfluxDB passes _`params`_ to your script and substitutes the values.\n\n#### Limitations\n\n- If you use _`params`_, you can\'t use _`extern`_.\n',
          })
          .exactOptional(),
        dialect: DialectSchema.exactOptional(),
        now: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Specifies the time that should be reported as `now` in the query.\nDefault is the server `now` time.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
