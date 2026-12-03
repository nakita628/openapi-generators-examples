import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AnalysisOptionsSchema,
  AnalysisSchemeLanguageSchema,
  StandardNameSchema,
} from '../components'

const t = initTRPC.create()

export const ActionDefineAnalysisSchemeRouter = t.router({
  getActionDefineAnalysisScheme: t.procedure
    .input(
      v.object({
        DomainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ),
        AnalysisScheme: v.pipe(
          v.object({
            AnalysisSchemeName: StandardNameSchema,
            AnalysisSchemeLanguage: AnalysisSchemeLanguageSchema,
            AnalysisOptions: v.optional(AnalysisOptionsSchema),
          }),
          v.description(
            'Configuration information for an analysis scheme. Each analysis scheme has a unique name and specifies the language of the text to be processed. The following options can be configured for an analysis scheme: <code>Synonyms</code>, <code>Stopwords</code>, <code>StemmingDictionary</code>, <code>JapaneseTokenizationDictionary</code> and <code>AlgorithmicStemming</code>.',
          ),
        ),
        Action: v.literal('DefineAnalysisScheme'),
        Version: v.literal('2013-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDefineAnalysisScheme: t.procedure
    .input(
      v.object({ Action: v.literal('DefineAnalysisScheme'), Version: v.literal('2013-01-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
