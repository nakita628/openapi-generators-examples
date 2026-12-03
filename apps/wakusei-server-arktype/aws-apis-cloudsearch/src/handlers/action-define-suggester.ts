import { os } from '@orpc/server'
import { type } from 'arktype'
import { DocumentSuggesterOptionsSchema, StandardNameSchema } from '../components'

export const getActionDefineSuggester = os
  .route({
    method: 'GET',
    path: '/#Action=DefineSuggester',
    description:
      'Configures a suggester for a domain. A suggester enables you to display possible matches before users finish typing their queries. When you configure a suggester, you must specify the name of the text field you want to search for possible matches and a unique name for the suggester. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-suggestions.html" target="_blank">Getting Search Suggestions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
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
      Suggester: type({
        SuggesterName: StandardNameSchema,
        DocumentSuggesterOptions: DocumentSuggesterOptionsSchema,
      }).describe(
        'Configuration information for a search suggester. Each suggester has a unique name and specifies the text field you want to use for suggestions. The following options can be configured for a suggester: <code>FuzzyMatching</code>, <code>SortExpression</code>. ',
      ),
      Action: type("'DefineSuggester'"),
      Version: type("'2013-01-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDefineSuggester = os
  .route({
    method: 'POST',
    path: '/#Action=DefineSuggester',
    description:
      'Configures a suggester for a domain. A suggester enables you to display possible matches before users finish typing their queries. When you configure a suggester, you must specify the name of the text field you want to search for possible matches and a unique name for the suggester. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-suggestions.html" target="_blank">Getting Search Suggestions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DefineSuggester'"), Version: type("'2013-01-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
