import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      botId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
          v.description('The unique identifier that Amazon Lex assigned to the bot.'),
        ),
      ),
      botVersion: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^(DRAFT|[0-9]+)$/), v.minCodePoints(1), v.maxCodePoints(5)),
          v.description('The version of the bot to list exports for. '),
        ),
      ),
      sortBy: v.optional(
        v.pipe(
          v.partial(
            v.object({
              attribute: v.intersect([
                ExportSortAttributeSchema,
                v.pipe(v.any(), v.description('The export field to use for sorting.')),
              ]),
              order: v.intersect([
                SortOrderSchema,
                v.pipe(v.any(), v.description('The order to sort the list.')),
              ]),
            }),
          ),
          v.description('Provides information about sorting a list of exports.'),
        ),
      ),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(ExportFilterSchema), v.length(1)),
          v.description(
            'Provides the specification of a filter used to limit the exports in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
          ),
        ),
      ),
      localeId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Specifies the resources that should be exported. If you don't specify a resource type in the <code>filters</code> parameter, both bot locales and custom vocabularies are exported.",
          ),
        ),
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
    v.object({
      resourceSpecification: v.pipe(
        v.partial(
          v.object({
            botExportSpecification: v.intersect([
              BotExportSpecificationSchema,
              v.pipe(v.any(), v.description('Parameters for exporting a bot.')),
            ]),
            botLocaleExportSpecification: v.intersect([
              BotLocaleExportSpecificationSchema,
              v.pipe(v.any(), v.description('Parameters for exporting a bot locale.')),
            ]),
            customVocabularyExportSpecification: v.intersect([
              CustomVocabularyExportSpecificationSchema,
              v.pipe(
                v.any(),
                v.description('The parameters required to export a custom vocabulary.'),
              ),
            ]),
          }),
        ),
        v.description(
          'Provides information about the bot or bot locale that you want to export. You can specify the <code>botExportSpecification</code> or the <code>botLocaleExportSpecification</code>, but not both.',
        ),
      ),
      fileFormat: v.pipe(
        v.picklist(['LexJson', 'TSV']),
        v.description('The file format of the bot or bot locale definition files.'),
      ),
      filePassword: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description(
            'An password to use to encrypt the exported archive. Using a password is optional, but you should encrypt the archive to protect the data in transit between Amazon Lex and your local computer.',
          ),
        ),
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
  .input(v.object({ exportId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)) }))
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
    v.object({
      exportId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
      filePassword: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('The new password to use to encrypt the export zip archive.'),
        ),
      ),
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
  .input(v.object({ exportId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)) }))
  .output(DeleteExportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
