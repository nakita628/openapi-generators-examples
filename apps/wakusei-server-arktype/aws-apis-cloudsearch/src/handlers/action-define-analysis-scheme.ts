import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AnalysisOptionsSchema,
  AnalysisSchemeLanguageSchema,
  StandardNameSchema,
} from '../components'

export const getActionDefineAnalysisScheme = os
  .route({
    method: 'GET',
    path: '/#Action=DefineAnalysisScheme',
    description:
      'Configures an analysis scheme that can be applied to a <code>text</code> or <code>text-array</code> field to define language-specific text processing options. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-analysis-schemes.html" target="_blank">Configuring Analysis Schemes</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      AnalysisScheme: type({
        AnalysisSchemeName: StandardNameSchema,
        AnalysisSchemeLanguage: AnalysisSchemeLanguageSchema,
        'AnalysisOptions?': AnalysisOptionsSchema,
      }).describe(
        'Configuration information for an analysis scheme. Each analysis scheme has a unique name and specifies the language of the text to be processed. The following options can be configured for an analysis scheme: <code>Synonyms</code>, <code>Stopwords</code>, <code>StemmingDictionary</code>, <code>JapaneseTokenizationDictionary</code> and <code>AlgorithmicStemming</code>.',
      ),
      Action: type("'DefineAnalysisScheme'"),
      Version: type("'2013-01-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDefineAnalysisScheme = os
  .route({
    method: 'POST',
    path: '/#Action=DefineAnalysisScheme',
    description:
      'Configures an analysis scheme that can be applied to a <code>text</code> or <code>text-array</code> field to define language-specific text processing options. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-analysis-schemes.html" target="_blank">Configuring Analysis Schemes</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DefineAnalysisScheme'"), Version: type("'2013-01-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
