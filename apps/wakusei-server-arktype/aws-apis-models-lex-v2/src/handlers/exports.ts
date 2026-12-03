import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BotExportSpecificationSchema,
  BotLocaleExportSpecificationSchema,
  CreateExportResponseSchema,
  CustomVocabularyExportSpecificationSchema,
  DeleteExportResponseSchema,
  DescribeExportResponseSchema,
  ExportFilterSchema,
  ExportSortAttributeSchema,
  ListExportsResponseSchema,
  SortOrderSchema,
  UpdateExportResponseSchema,
} from '../components'

export const postExports = os
  .route({
    method: 'POST',
    path: '/exports/',
    description:
      'Lists the exports for a bot, bot locale, or custom vocabulary. Exports are kept in the list for 7 days.',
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
        .and(/^(DRAFT|[0-9]+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))
        .describe('The version of the bot to list exports for. '),
      'sortBy?': type({
        'attribute?': type(ExportSortAttributeSchema).and(
          type('unknown').describe('The export field to use for sorting.'),
        ),
        'order?': type(SortOrderSchema).and(
          type('unknown').describe('The order to sort the list.'),
        ),
      }).describe('Provides information about sorting a list of exports.'),
      'filters?': type(type(ExportFilterSchema).array())
        .and(type('unknown[] == 1'))
        .describe(
          'Provides the specification of a filter used to limit the exports in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
        ),
      'localeId?': type('string').describe(
        "Specifies the resources that should be exported. If you don't specify a resource type in the <code>filters</code> parameter, both bot locales and custom vocabularies are exported.",
      ),
    }),
  )
  .output(ListExportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExports = os
  .route({
    method: 'PUT',
    path: '/exports/',
    description:
      '<p>Creates a zip archive containing the contents of a bot or a bot locale. The archive contains a directory structure that contains JSON files that define the bot.</p> <p>You can create an archive that contains the complete definition of a bot, or you can specify that the archive contain only the definition of a single bot locale.</p> <p>For more information about exporting bots, and about the structure of the export archive, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/importing-exporting.html"> Importing and exporting bots </a> </p>',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      resourceSpecification: type({
        'botExportSpecification?': type(BotExportSpecificationSchema).and(
          type('unknown').describe('Parameters for exporting a bot.'),
        ),
        'botLocaleExportSpecification?': type(BotLocaleExportSpecificationSchema).and(
          type('unknown').describe('Parameters for exporting a bot locale.'),
        ),
        'customVocabularyExportSpecification?': type(CustomVocabularyExportSpecificationSchema).and(
          type('unknown').describe('The parameters required to export a custom vocabulary.'),
        ),
      }).describe(
        'Provides information about the bot or bot locale that you want to export. You can specify the <code>botExportSpecification</code> or the <code>botLocaleExportSpecification</code>, but not both.',
      ),
      fileFormat: type("'LexJson' | 'TSV'").describe(
        'The file format of the bot or bot locale definition files.',
      ),
      'filePassword?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'An password to use to encrypt the exported archive. Using a password is optional, but you should encrypt the archive to protect the data in transit between Amazon Lex and your local computer.',
        ),
    }),
  )
  .output(CreateExportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportsExportId = os
  .route({
    method: 'GET',
    path: '/exports/{exportId}/',
    description: 'Gets information about a specific export.',
    successDescription: 'Success',
  })
  .input(
    type({
      exportId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
    }),
  )
  .output(DescribeExportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExportsExportId = os
  .route({
    method: 'PUT',
    path: '/exports/{exportId}/',
    description:
      '<p>Updates the password used to protect an export zip archive.</p> <p>The password is not required. If you don\'t supply a password, Amazon Lex generates a zip file that is not protected by a password. This is the archive that is available at the pre-signed S3 URL provided by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DescribeExport.html">DescribeExport</a> operation.</p>',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      exportId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      'filePassword?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The new password to use to encrypt the export zip archive.'),
    }),
  )
  .output(UpdateExportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExportsExportId = os
  .route({
    method: 'DELETE',
    path: '/exports/{exportId}/',
    description: 'Removes a previous export and the associated files stored in an S3 bucket.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      exportId: type('string')
        .and(/^[0-9a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
    }),
  )
  .output(DeleteExportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
