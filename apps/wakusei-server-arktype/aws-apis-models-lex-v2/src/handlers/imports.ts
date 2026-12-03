import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BotImportSpecificationSchema,
  BotLocaleImportSpecificationSchema,
  CustomVocabularyImportSpecificationSchema,
  DeleteImportResponseSchema,
  DescribeImportResponseSchema,
  ImportFilterSchema,
  ImportSortAttributeSchema,
  ListImportsResponseSchema,
  SortOrderSchema,
  StartImportResponseSchema,
} from '../components'

export const getImportsImportId = os
  .route({
    method: 'GET',
    path: '/imports/{importId}/',
    description: 'Gets information about a specific import.',
    successDescription: 'Success',
  })
  .input(
    type({
      importId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
    }),
  )
  .output(DescribeImportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteImportsImportId = os
  .route({
    method: 'DELETE',
    path: '/imports/{importId}/',
    description: 'Removes a previous import and the associated file stored in an S3 bucket.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      importId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
    }),
  )
  .output(DeleteImportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postImports = os
  .route({
    method: 'POST',
    path: '/imports/',
    description:
      'Lists the imports for a bot, bot locale, or custom vocabulary. Imports are kept in the list for 7 days.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'botId?': type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
        .describe('The unique identifier that Amazon Lex assigned to the bot.'),
      'botVersion?': type('string')
        .and(/^DRAFT$/)
        .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters'))
        .describe('The version of the bot to list imports for.'),
      'sortBy?': type({
        'attribute?': type(ImportSortAttributeSchema).and(
          type('unknown').describe('The export field to use for sorting.'),
        ),
        'order?': type(SortOrderSchema).and(
          type('unknown').describe('The order to sort the list.'),
        ),
      }).describe('Provides information for sorting a list of imports.'),
      'filters?': type(type(ImportFilterSchema).array())
        .and(type('unknown[] == 1'))
        .describe(
          'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
        ),
      'localeId?': type('string').describe(
        "Specifies the locale that should be present in the list. If you don't specify a resource type in the <code>filters</code> parameter, the list contains both bot locales and custom vocabularies.",
      ),
    }),
  )
  .output(ListImportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putImports = os
  .route({
    method: 'PUT',
    path: '/imports/',
    description:
      'Starts importing a bot, bot locale, or custom vocabulary from a zip archive that you uploaded to an S3 bucket.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      importId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
        .describe(
          'The unique identifier for the import. It is included in the response from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_CreateUploadUrl.html">CreateUploadUrl</a> operation.',
        ),
      resourceSpecification: type({
        'botImportSpecification?': type(BotImportSpecificationSchema).and(
          type('unknown').describe('Parameters for importing a bot.'),
        ),
        'botLocaleImportSpecification?': type(BotLocaleImportSpecificationSchema).and(
          type('unknown').describe('Parameters for importing a bot locale.'),
        ),
        'customVocabularyImportSpecification?': CustomVocabularyImportSpecificationSchema,
      }).describe(
        'Provides information about the bot or bot locale that you want to import. You can specify the <code>botImportSpecification</code> or the <code>botLocaleImportSpecification</code>, but not both.',
      ),
      mergeStrategy: type("'Overwrite' | 'FailOnConflict' | 'Append'").describe(
        'The strategy to use when there is a name conflict between the imported resource and an existing resource. When the merge strategy is <code>FailOnConflict</code> existing resources are not overwritten and the import fails.',
      ),
      'filePassword?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The password used to encrypt the zip archive that contains the resource definition. You should always encrypt the zip archive to protect it during transit between your site and Amazon Lex.',
        ),
    }),
  )
  .output(StartImportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
