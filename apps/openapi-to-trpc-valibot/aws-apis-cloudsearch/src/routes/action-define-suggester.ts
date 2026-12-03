import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DocumentSuggesterOptionsSchema, StandardNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDefineSuggesterRouter = t.router({
  getActionDefineSuggester: t.procedure
    .input(
      v.object({
        DomainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ),
        Suggester: v.pipe(
          v.object({
            SuggesterName: StandardNameSchema,
            DocumentSuggesterOptions: DocumentSuggesterOptionsSchema,
          }),
          v.description(
            'Configuration information for a search suggester. Each suggester has a unique name and specifies the text field you want to use for suggestions. The following options can be configured for a suggester: <code>FuzzyMatching</code>, <code>SortExpression</code>. ',
          ),
        ),
        Action: v.literal('DefineSuggester'),
        Version: v.literal('2013-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDefineSuggester: t.procedure
    .input(v.object({ Action: v.literal('DefineSuggester'), Version: v.literal('2013-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
