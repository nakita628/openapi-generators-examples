import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AnalysisOptionsSchema,
  AnalysisSchemeLanguageSchema,
  BooleanSchema,
  DateArrayOptionsSchema,
  DateOptionsSchema,
  DocumentSuggesterOptionsSchema,
  DomainNameSchema,
  DoubleArrayOptionsSchema,
  DoubleOptionsSchema,
  DynamicFieldNameSchema,
  ExpressionValueSchema,
  IndexFieldTypeSchema,
  IntArrayOptionsSchema,
  IntOptionsSchema,
  LatLonOptionsSchema,
  LiteralArrayOptionsSchema,
  LiteralOptionsSchema,
  PartitionInstanceTypeSchema,
  StandardNameSchema,
  TLSSecurityPolicySchema,
  TextArrayOptionsSchema,
  TextOptionsSchema,
  UIntValueSchema,
} from './components'

export const contract = {
  getActionBuildSuggesters: oc
    .route({
      method: 'GET',
      path: '/#Action=BuildSuggesters',
      description:
        'Indexes the search suggestions. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-suggestions.html#configuring-suggesters">Configuring Suggesters</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        Action: z.literal('BuildSuggesters'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionBuildSuggesters: oc
    .route({
      method: 'POST',
      path: '/#Action=BuildSuggesters',
      description:
        'Indexes the search suggestions. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-suggestions.html#configuring-suggesters">Configuring Suggesters</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('BuildSuggesters'), Version: z.literal('2013-01-01') })),
  getActionCreateDomain: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDomain',
      description:
        'Creates a new search domain. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/creating-domains.html" target="_blank">Creating a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        Action: z.literal('CreateDomain'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionCreateDomain: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDomain',
      description:
        'Creates a new search domain. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/creating-domains.html" target="_blank">Creating a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('CreateDomain'), Version: z.literal('2013-01-01') })),
  getActionDefineAnalysisScheme: oc
    .route({
      method: 'GET',
      path: '/#Action=DefineAnalysisScheme',
      description:
        'Configures an analysis scheme that can be applied to a <code>text</code> or <code>text-array</code> field to define language-specific text processing options. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-analysis-schemes.html" target="_blank">Configuring Analysis Schemes</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        AnalysisScheme: z
          .object({
            AnalysisSchemeName: StandardNameSchema,
            AnalysisSchemeLanguage: AnalysisSchemeLanguageSchema,
            AnalysisOptions: AnalysisOptionsSchema.exactOptional(),
          })
          .meta({
            description:
              'Configuration information for an analysis scheme. Each analysis scheme has a unique name and specifies the language of the text to be processed. The following options can be configured for an analysis scheme: <code>Synonyms</code>, <code>Stopwords</code>, <code>StemmingDictionary</code>, <code>JapaneseTokenizationDictionary</code> and <code>AlgorithmicStemming</code>.',
          }),
        Action: z.literal('DefineAnalysisScheme'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionDefineAnalysisScheme: oc
    .route({
      method: 'POST',
      path: '/#Action=DefineAnalysisScheme',
      description:
        'Configures an analysis scheme that can be applied to a <code>text</code> or <code>text-array</code> field to define language-specific text processing options. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-analysis-schemes.html" target="_blank">Configuring Analysis Schemes</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DefineAnalysisScheme'), Version: z.literal('2013-01-01') }),
    ),
  getActionDefineExpression: oc
    .route({
      method: 'GET',
      path: '/#Action=DefineExpression',
      description:
        'Configures an <code><a>Expression</a></code> for the search domain. Used to create new expressions and modify existing ones. If the expression exists, the new configuration replaces the old one. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-expressions.html" target="_blank">Configuring Expressions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        Expression: z
          .object({ ExpressionName: StandardNameSchema, ExpressionValue: ExpressionValueSchema })
          .meta({
            description:
              'A named expression that can be evaluated at search time. Can be used to sort the search results, define other expressions, or return computed information in the search results. ',
          }),
        Action: z.literal('DefineExpression'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionDefineExpression: oc
    .route({
      method: 'POST',
      path: '/#Action=DefineExpression',
      description:
        'Configures an <code><a>Expression</a></code> for the search domain. Used to create new expressions and modify existing ones. If the expression exists, the new configuration replaces the old one. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-expressions.html" target="_blank">Configuring Expressions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DefineExpression'), Version: z.literal('2013-01-01') })),
  getActionDefineIndexField: oc
    .route({
      method: 'GET',
      path: '/#Action=DefineIndexField',
      description:
        'Configures an <code><a>IndexField</a></code> for the search domain. Used to create new fields and modify existing ones. You must specify the name of the domain you are configuring and an index field configuration. The index field configuration specifies a unique name, the index field type, and the options you want to configure for the field. The options you can specify depend on the <code><a>IndexFieldType</a></code>. If the field exists, the new configuration replaces the old one. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-index-fields.html" target="_blank">Configuring Index Fields</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        IndexField: z
          .object({
            IndexFieldName: z.intersection(
              DynamicFieldNameSchema,
              z
                .any()
                .meta({
                  description:
                    "<p>A string that represents the name of an index field. CloudSearch supports regular index fields as well as dynamic fields. A dynamic field's name defines a pattern that begins or ends with a wildcard. Any document fields that don't map to a regular index field but do match a dynamic field's pattern are configured with the dynamic field's indexing options. </p> <p>Regular field names begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore). Dynamic field names must begin or end with a wildcard (*). The wildcard can also be the only character in a dynamic field name. Multiple wildcards, and wildcards embedded within a string are not supported. </p> <p>The name <code>score</code> is reserved and cannot be used as a field name. To reference a document's ID, you can use the name <code>_id</code>. </p>",
                }),
            ),
            IndexFieldType: IndexFieldTypeSchema,
            IntOptions: IntOptionsSchema.exactOptional(),
            DoubleOptions: DoubleOptionsSchema.exactOptional(),
            LiteralOptions: LiteralOptionsSchema.exactOptional(),
            TextOptions: TextOptionsSchema.exactOptional(),
            DateOptions: DateOptionsSchema.exactOptional(),
            LatLonOptions: LatLonOptionsSchema.exactOptional(),
            IntArrayOptions: IntArrayOptionsSchema.exactOptional(),
            DoubleArrayOptions: DoubleArrayOptionsSchema.exactOptional(),
            LiteralArrayOptions: LiteralArrayOptionsSchema.exactOptional(),
            TextArrayOptions: TextArrayOptionsSchema.exactOptional(),
            DateArrayOptions: DateArrayOptionsSchema.exactOptional(),
          })
          .meta({
            description:
              'Configuration information for a field in the index, including its name, type, and options. The supported options depend on the <code><a>IndexFieldType</a></code>.',
          }),
        Action: z.literal('DefineIndexField'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionDefineIndexField: oc
    .route({
      method: 'POST',
      path: '/#Action=DefineIndexField',
      description:
        'Configures an <code><a>IndexField</a></code> for the search domain. Used to create new fields and modify existing ones. You must specify the name of the domain you are configuring and an index field configuration. The index field configuration specifies a unique name, the index field type, and the options you want to configure for the field. The options you can specify depend on the <code><a>IndexFieldType</a></code>. If the field exists, the new configuration replaces the old one. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-index-fields.html" target="_blank">Configuring Index Fields</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DefineIndexField'), Version: z.literal('2013-01-01') })),
  getActionDefineSuggester: oc
    .route({
      method: 'GET',
      path: '/#Action=DefineSuggester',
      description:
        'Configures a suggester for a domain. A suggester enables you to display possible matches before users finish typing their queries. When you configure a suggester, you must specify the name of the text field you want to search for possible matches and a unique name for the suggester. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-suggestions.html" target="_blank">Getting Search Suggestions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        Suggester: z
          .object({
            SuggesterName: StandardNameSchema,
            DocumentSuggesterOptions: DocumentSuggesterOptionsSchema,
          })
          .meta({
            description:
              'Configuration information for a search suggester. Each suggester has a unique name and specifies the text field you want to use for suggestions. The following options can be configured for a suggester: <code>FuzzyMatching</code>, <code>SortExpression</code>. ',
          }),
        Action: z.literal('DefineSuggester'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionDefineSuggester: oc
    .route({
      method: 'POST',
      path: '/#Action=DefineSuggester',
      description:
        'Configures a suggester for a domain. A suggester enables you to display possible matches before users finish typing their queries. When you configure a suggester, you must specify the name of the text field you want to search for possible matches and a unique name for the suggester. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-suggestions.html" target="_blank">Getting Search Suggestions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DefineSuggester'), Version: z.literal('2013-01-01') })),
  getActionDeleteAnalysisScheme: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteAnalysisScheme',
      description:
        'Deletes an analysis scheme. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-analysis-schemes.html" target="_blank">Configuring Analysis Schemes</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        AnalysisSchemeName: z
          .string()
          .regex(/[a-z][a-z0-9_]*/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Names must begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore).',
          }),
        Action: z.literal('DeleteAnalysisScheme'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionDeleteAnalysisScheme: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteAnalysisScheme',
      description:
        'Deletes an analysis scheme. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-analysis-schemes.html" target="_blank">Configuring Analysis Schemes</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DeleteAnalysisScheme'), Version: z.literal('2013-01-01') }),
    ),
  getActionDeleteDomain: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDomain',
      description:
        'Permanently deletes a search domain and all of its data. Once a domain has been deleted, it cannot be recovered. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/deleting-domains.html" target="_blank">Deleting a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        Action: z.literal('DeleteDomain'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionDeleteDomain: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteDomain',
      description:
        'Permanently deletes a search domain and all of its data. Once a domain has been deleted, it cannot be recovered. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/deleting-domains.html" target="_blank">Deleting a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DeleteDomain'), Version: z.literal('2013-01-01') })),
  getActionDeleteExpression: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteExpression',
      description:
        'Removes an <code><a>Expression</a></code> from the search domain. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-expressions.html" target="_blank">Configuring Expressions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        ExpressionName: z
          .string()
          .regex(/[a-z][a-z0-9_]*/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Names must begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore).',
          }),
        Action: z.literal('DeleteExpression'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionDeleteExpression: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteExpression',
      description:
        'Removes an <code><a>Expression</a></code> from the search domain. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-expressions.html" target="_blank">Configuring Expressions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DeleteExpression'), Version: z.literal('2013-01-01') })),
  getActionDeleteIndexField: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteIndexField',
      description:
        'Removes an <code><a>IndexField</a></code> from the search domain. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-index-fields.html" target="_blank">Configuring Index Fields</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        IndexFieldName: z
          .string()
          .regex(/([a-z][a-z0-9_]*\*?|\*[a-z0-9_]*)/)
          .min(1)
          .max(64),
        Action: z.literal('DeleteIndexField'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionDeleteIndexField: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteIndexField',
      description:
        'Removes an <code><a>IndexField</a></code> from the search domain. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-index-fields.html" target="_blank">Configuring Index Fields</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DeleteIndexField'), Version: z.literal('2013-01-01') })),
  getActionDeleteSuggester: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteSuggester',
      description:
        'Deletes a suggester. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-suggestions.html" target="_blank">Getting Search Suggestions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        SuggesterName: z
          .string()
          .regex(/[a-z][a-z0-9_]*/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Names must begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore).',
          }),
        Action: z.literal('DeleteSuggester'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionDeleteSuggester: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteSuggester',
      description:
        'Deletes a suggester. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-suggestions.html" target="_blank">Getting Search Suggestions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DeleteSuggester'), Version: z.literal('2013-01-01') })),
  getActionDescribeAnalysisSchemes: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeAnalysisSchemes',
      description:
        'Gets the analysis schemes configured for a domain. An analysis scheme defines language-specific text processing options for a <code>text</code> field. Can be limited to specific analysis schemes by name. By default, shows all analysis schemes and includes any pending changes to the configuration. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-analysis-schemes.html" target="_blank">Configuring Analysis Schemes</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        AnalysisSchemeNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StandardNameSchema),
          )
          .exactOptional(),
        Deployed: z.stringbool().exactOptional(),
        Action: z.literal('DescribeAnalysisSchemes'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionDescribeAnalysisSchemes: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeAnalysisSchemes',
      description:
        'Gets the analysis schemes configured for a domain. An analysis scheme defines language-specific text processing options for a <code>text</code> field. Can be limited to specific analysis schemes by name. By default, shows all analysis schemes and includes any pending changes to the configuration. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-analysis-schemes.html" target="_blank">Configuring Analysis Schemes</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DescribeAnalysisSchemes'), Version: z.literal('2013-01-01') }),
    ),
  getActionDescribeAvailabilityOptions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeAvailabilityOptions',
      description:
        'Gets the availability options configured for a domain. By default, shows the configuration with any pending changes. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-availability-options.html" target="_blank">Configuring Availability Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        Deployed: z.stringbool().exactOptional(),
        Action: z.literal('DescribeAvailabilityOptions'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionDescribeAvailabilityOptions: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeAvailabilityOptions',
      description:
        'Gets the availability options configured for a domain. By default, shows the configuration with any pending changes. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-availability-options.html" target="_blank">Configuring Availability Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('DescribeAvailabilityOptions'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  getActionDescribeDomainEndpointOptions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDomainEndpointOptions',
      description:
        'Returns the domain\'s endpoint options, specifically whether all requests to the domain must arrive over HTTPS. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-domain-endpoint-options.html" target="_blank">Configuring Domain Endpoint Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        Deployed: z.stringbool().exactOptional(),
        Action: z.literal('DescribeDomainEndpointOptions'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionDescribeDomainEndpointOptions: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDomainEndpointOptions',
      description:
        'Returns the domain\'s endpoint options, specifically whether all requests to the domain must arrive over HTTPS. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-domain-endpoint-options.html" target="_blank">Configuring Domain Endpoint Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('DescribeDomainEndpointOptions'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  getActionDescribeDomains: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDomains',
      description:
        'Gets information about the search domains owned by this account. Can be limited to specific domains. Shows all domains by default. To get the number of searchable documents in a domain, use the console or submit a <code>matchall</code> request to your domain\'s search endpoint: <code>q=matchall&amp;amp;q.parser=structured&amp;amp;size=0</code>. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-domain-info.html" target="_blank">Getting Information about a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(DomainNameSchema),
          )
          .meta({ description: 'A list of domain names.' })
          .exactOptional(),
        Action: z.literal('DescribeDomains'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionDescribeDomains: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDomains',
      description:
        'Gets information about the search domains owned by this account. Can be limited to specific domains. Shows all domains by default. To get the number of searchable documents in a domain, use the console or submit a <code>matchall</code> request to your domain\'s search endpoint: <code>q=matchall&amp;amp;q.parser=structured&amp;amp;size=0</code>. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-domain-info.html" target="_blank">Getting Information about a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DescribeDomains'), Version: z.literal('2013-01-01') })),
  getActionDescribeExpressions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeExpressions',
      description:
        'Gets the expressions configured for the search domain. Can be limited to specific expressions by name. By default, shows all expressions and includes any pending changes to the configuration. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-expressions.html" target="_blank">Configuring Expressions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        ExpressionNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StandardNameSchema),
          )
          .exactOptional(),
        Deployed: z.stringbool().exactOptional(),
        Action: z.literal('DescribeExpressions'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionDescribeExpressions: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeExpressions',
      description:
        'Gets the expressions configured for the search domain. Can be limited to specific expressions by name. By default, shows all expressions and includes any pending changes to the configuration. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-expressions.html" target="_blank">Configuring Expressions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DescribeExpressions'), Version: z.literal('2013-01-01') }),
    ),
  getActionDescribeIndexFields: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeIndexFields',
      description:
        'Gets information about the index fields configured for the search domain. Can be limited to specific fields by name. By default, shows all fields and includes any pending changes to the configuration. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-domain-info.html" target="_blank">Getting Domain Information</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        FieldNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(DynamicFieldNameSchema),
          )
          .exactOptional(),
        Deployed: z.stringbool().exactOptional(),
        Action: z.literal('DescribeIndexFields'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionDescribeIndexFields: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeIndexFields',
      description:
        'Gets information about the index fields configured for the search domain. Can be limited to specific fields by name. By default, shows all fields and includes any pending changes to the configuration. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-domain-info.html" target="_blank">Getting Domain Information</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DescribeIndexFields'), Version: z.literal('2013-01-01') }),
    ),
  getActionDescribeScalingParameters: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeScalingParameters',
      description:
        'Gets the scaling parameters configured for a domain. A domain\'s scaling parameters specify the desired search instance type and replication count. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-scaling-options.html" target="_blank">Configuring Scaling Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        Action: z.literal('DescribeScalingParameters'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionDescribeScalingParameters: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeScalingParameters',
      description:
        'Gets the scaling parameters configured for a domain. A domain\'s scaling parameters specify the desired search instance type and replication count. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-scaling-options.html" target="_blank">Configuring Scaling Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('DescribeScalingParameters'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  getActionDescribeServiceAccessPolicies: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeServiceAccessPolicies',
      description:
        'Gets information about the access policies that control access to the domain\'s document and search endpoints. By default, shows the configuration with any pending changes. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-access.html" target="_blank">Configuring Access for a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        Deployed: z.stringbool().exactOptional(),
        Action: z.literal('DescribeServiceAccessPolicies'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionDescribeServiceAccessPolicies: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeServiceAccessPolicies',
      description:
        'Gets information about the access policies that control access to the domain\'s document and search endpoints. By default, shows the configuration with any pending changes. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-access.html" target="_blank">Configuring Access for a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('DescribeServiceAccessPolicies'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  getActionDescribeSuggesters: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeSuggesters',
      description:
        'Gets the suggesters configured for a domain. A suggester enables you to display possible matches before users finish typing their queries. Can be limited to specific suggesters by name. By default, shows all suggesters and includes any pending changes to the configuration. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-suggestions.html" target="_blank">Getting Search Suggestions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        SuggesterNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StandardNameSchema),
          )
          .exactOptional(),
        Deployed: z.stringbool().exactOptional(),
        Action: z.literal('DescribeSuggesters'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionDescribeSuggesters: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeSuggesters',
      description:
        'Gets the suggesters configured for a domain. A suggester enables you to display possible matches before users finish typing their queries. Can be limited to specific suggesters by name. By default, shows all suggesters and includes any pending changes to the configuration. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-suggestions.html" target="_blank">Getting Search Suggestions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DescribeSuggesters'), Version: z.literal('2013-01-01') })),
  getActionIndexDocuments: oc
    .route({
      method: 'GET',
      path: '/#Action=IndexDocuments',
      description:
        'Tells the search domain to start indexing its documents using the latest indexing options. This operation must be invoked to activate options whose <a>OptionStatus</a> is <code>RequiresIndexDocuments</code>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        Action: z.literal('IndexDocuments'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionIndexDocuments: oc
    .route({
      method: 'POST',
      path: '/#Action=IndexDocuments',
      description:
        'Tells the search domain to start indexing its documents using the latest indexing options. This operation must be invoked to activate options whose <a>OptionStatus</a> is <code>RequiresIndexDocuments</code>.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('IndexDocuments'), Version: z.literal('2013-01-01') })),
  getActionListDomainNames: oc
    .route({
      method: 'GET',
      path: '/#Action=ListDomainNames',
      description: 'Lists all search domains owned by an account.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('ListDomainNames'), Version: z.literal('2013-01-01') })),
  postActionListDomainNames: oc
    .route({
      method: 'POST',
      path: '/#Action=ListDomainNames',
      description: 'Lists all search domains owned by an account.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('ListDomainNames'), Version: z.literal('2013-01-01') })),
  getActionUpdateAvailabilityOptions: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateAvailabilityOptions',
      description:
        'Configures the availability options for a domain. Enabling the Multi-AZ option expands an Amazon CloudSearch domain to an additional Availability Zone in the same Region to increase fault tolerance in the event of a service disruption. Changes to the Multi-AZ option can take about half an hour to become active. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-availability-options.html" target="_blank">Configuring Availability Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        MultiAZ: z.stringbool(),
        Action: z.literal('UpdateAvailabilityOptions'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionUpdateAvailabilityOptions: oc
    .route({
      method: 'POST',
      path: '/#Action=UpdateAvailabilityOptions',
      description:
        'Configures the availability options for a domain. Enabling the Multi-AZ option expands an Amazon CloudSearch domain to an additional Availability Zone in the same Region to increase fault tolerance in the event of a service disruption. Changes to the Multi-AZ option can take about half an hour to become active. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-availability-options.html" target="_blank">Configuring Availability Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('UpdateAvailabilityOptions'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  getActionUpdateDomainEndpointOptions: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateDomainEndpointOptions',
      description:
        'Updates the domain\'s endpoint options, specifically whether all requests to the domain must arrive over HTTPS. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-domain-endpoint-options.html" target="_blank">Configuring Domain Endpoint Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        DomainEndpointOptions: z
          .object({
            EnforceHTTPS: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Whether the domain is HTTPS only enabled.' }),
              )
              .exactOptional(),
            TLSSecurityPolicy: z
              .intersection(
                TLSSecurityPolicySchema,
                z.any().meta({ description: 'The minimum required TLS version' }),
              )
              .exactOptional(),
          })
          .meta({ description: "The domain's endpoint options." }),
        Action: z.literal('UpdateDomainEndpointOptions'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionUpdateDomainEndpointOptions: oc
    .route({
      method: 'POST',
      path: '/#Action=UpdateDomainEndpointOptions',
      description:
        'Updates the domain\'s endpoint options, specifically whether all requests to the domain must arrive over HTTPS. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-domain-endpoint-options.html" target="_blank">Configuring Domain Endpoint Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('UpdateDomainEndpointOptions'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  getActionUpdateScalingParameters: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateScalingParameters',
      description:
        'Configures scaling parameters for a domain. A domain\'s scaling parameters specify the desired search instance type and replication count. Amazon CloudSearch will still automatically scale your domain based on the volume of data and traffic, but not below the desired instance type and replication count. If the Multi-AZ option is enabled, these values control the resources used per Availability Zone. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-scaling-options.html" target="_blank">Configuring Scaling Options</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        ScalingParameters: z
          .object({
            DesiredInstanceType: z
              .intersection(
                PartitionInstanceTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The instance type that you want to preconfigure for your domain. For example, <code>search.m1.small</code>.',
                  }),
              )
              .exactOptional(),
            DesiredReplicationCount: z
              .intersection(
                UIntValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of replicas you want to preconfigure for each index partition.',
                  }),
              )
              .exactOptional(),
            DesiredPartitionCount: z
              .intersection(
                UIntValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of partitions you want to preconfigure for your domain. Only valid when you select <code>m2.2xlarge</code> as the desired instance type.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The desired instance type and desired number of replicas of each index partition.',
          }),
        Action: z.literal('UpdateScalingParameters'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionUpdateScalingParameters: oc
    .route({
      method: 'POST',
      path: '/#Action=UpdateScalingParameters',
      description:
        'Configures scaling parameters for a domain. A domain\'s scaling parameters specify the desired search instance type and replication count. Amazon CloudSearch will still automatically scale your domain based on the volume of data and traffic, but not below the desired instance type and replication count. If the Multi-AZ option is enabled, these values control the resources used per Availability Zone. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-scaling-options.html" target="_blank">Configuring Scaling Options</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('UpdateScalingParameters'), Version: z.literal('2013-01-01') }),
    ),
  getActionUpdateServiceAccessPolicies: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateServiceAccessPolicies',
      description:
        'Configures the access rules that control access to the domain\'s document and search endpoints. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-access.html" target="_blank"> Configuring Access for an Amazon CloudSearch Domain</a>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        AccessPolicies: z
          .string()
          .meta({
            description:
              'Access rules for a domain\'s document or search service endpoints. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-access.html" target="_blank">Configuring Access for a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>. The maximum size of a policy document is 100 KB.',
          }),
        Action: z.literal('UpdateServiceAccessPolicies'),
        Version: z.literal('2013-01-01'),
      }),
    ),
  postActionUpdateServiceAccessPolicies: oc
    .route({
      method: 'POST',
      path: '/#Action=UpdateServiceAccessPolicies',
      description:
        'Configures the access rules that control access to the domain\'s document and search endpoints. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-access.html" target="_blank"> Configuring Access for an Amazon CloudSearch Domain</a>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('UpdateServiceAccessPolicies'),
        Version: z.literal('2013-01-01'),
      }),
    ),
}
