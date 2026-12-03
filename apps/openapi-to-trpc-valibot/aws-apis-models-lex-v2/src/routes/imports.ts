import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const importsRouter = t.router({
  getImportsImportId: t.procedure
    .input(v.object({ importId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)) }))
    .output(DescribeImportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImportsImportId: t.procedure
    .input(v.object({ importId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)) }))
    .output(DeleteImportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putImports: t.procedure
    .input(
      v.object({
        importId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
          v.description(
            'The unique identifier for the import. It is included in the response from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_CreateUploadUrl.html">CreateUploadUrl</a> operation.',
          ),
        ),
        resourceSpecification: v.pipe(
          v.partial(
            v.object({
              botImportSpecification: v.intersect([
                BotImportSpecificationSchema,
                v.pipe(v.any(), v.description('Parameters for importing a bot.')),
              ]),
              botLocaleImportSpecification: v.intersect([
                BotLocaleImportSpecificationSchema,
                v.pipe(v.any(), v.description('Parameters for importing a bot locale.')),
              ]),
              customVocabularyImportSpecification: CustomVocabularyImportSpecificationSchema,
            }),
          ),
          v.description(
            'Provides information about the bot or bot locale that you want to import. You can specify the <code>botImportSpecification</code> or the <code>botLocaleImportSpecification</code>, but not both.',
          ),
        ),
        mergeStrategy: v.pipe(
          v.picklist(['Overwrite', 'FailOnConflict', 'Append']),
          v.description(
            'The strategy to use when there is a name conflict between the imported resource and an existing resource. When the merge strategy is <code>FailOnConflict</code> existing resources are not overwritten and the import fails.',
          ),
        ),
        filePassword: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'The password used to encrypt the zip archive that contains the resource definition. You should always encrypt the zip archive to protect it during transit between your site and Amazon Lex.',
            ),
          ),
        ),
      }),
    )
    .output(StartImportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImports: t.procedure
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
            v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
            v.description('The version of the bot to list imports for.'),
          ),
          sortBy: v.pipe(
            v.partial(
              v.object({
                attribute: v.intersect([
                  ImportSortAttributeSchema,
                  v.pipe(v.any(), v.description('The export field to use for sorting.')),
                ]),
                order: v.intersect([
                  SortOrderSchema,
                  v.pipe(v.any(), v.description('The order to sort the list.')),
                ]),
              }),
            ),
            v.description('Provides information for sorting a list of imports.'),
          ),
          filters: v.pipe(
            v.pipe(v.array(ImportFilterSchema), v.length(1)),
            v.description(
              'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
            ),
          ),
          localeId: v.pipe(
            v.string(),
            v.description(
              "Specifies the locale that should be present in the list. If you don't specify a resource type in the <code>filters</code> parameter, the list contains both bot locales and custom vocabularies.",
            ),
          ),
        }),
      ),
    )
    .output(ListImportsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
