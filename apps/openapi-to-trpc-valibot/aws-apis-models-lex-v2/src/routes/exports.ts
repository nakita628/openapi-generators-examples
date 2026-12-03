import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const exportsRouter = t.router({
  putExports: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExports: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          botId: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
            v.description('The unique identifier that Amazon Lex assigned to the bot.'),
          ),
          botVersion: v.pipe(
            v.pipe(v.string(), v.regex(/^(DRAFT|[0-9]+)$/), v.minCodePoints(1), v.maxCodePoints(5)),
            v.description('The version of the bot to list exports for. '),
          ),
          sortBy: v.pipe(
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
          filters: v.pipe(
            v.pipe(v.array(ExportFilterSchema), v.length(1)),
            v.description(
              'Provides the specification of a filter used to limit the exports in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
            ),
          ),
          localeId: v.pipe(
            v.string(),
            v.description(
              "Specifies the resources that should be exported. If you don't specify a resource type in the <code>filters</code> parameter, both bot locales and custom vocabularies are exported.",
            ),
          ),
        }),
      ),
    )
    .output(ListExportsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportsExportId: t.procedure
    .input(v.object({ exportId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)) }))
    .output(DescribeExportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExportsExportId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExportsExportId: t.procedure
    .input(v.object({ exportId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)) }))
    .output(DeleteExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
