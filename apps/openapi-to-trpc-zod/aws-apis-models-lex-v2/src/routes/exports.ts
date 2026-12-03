import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        resourceSpecification: z
          .object({
            botExportSpecification: z
              .intersection(
                BotExportSpecificationSchema,
                z.any().meta({ description: 'Parameters for exporting a bot.' }),
              )
              .exactOptional(),
            botLocaleExportSpecification: z
              .intersection(
                BotLocaleExportSpecificationSchema,
                z.any().meta({ description: 'Parameters for exporting a bot locale.' }),
              )
              .exactOptional(),
            customVocabularyExportSpecification: z
              .intersection(
                CustomVocabularyExportSpecificationSchema,
                z
                  .any()
                  .meta({ description: 'The parameters required to export a custom vocabulary.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Provides information about the bot or bot locale that you want to export. You can specify the <code>botExportSpecification</code> or the <code>botLocaleExportSpecification</code>, but not both.',
          }),
        fileFormat: z
          .enum(['LexJson', 'TSV'])
          .meta({ description: 'The file format of the bot or bot locale definition files.' }),
        filePassword: z
          .string()
          .min(1)
          .max(1024)
          .meta({
            description:
              'An password to use to encrypt the exported archive. Using a password is optional, but you should encrypt the archive to protect the data in transit between Amazon Lex and your local computer.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExports: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10)
          .meta({ description: 'The unique identifier that Amazon Lex assigned to the bot.' })
          .exactOptional(),
        botVersion: z
          .string()
          .regex(/^(DRAFT|[0-9]+)$/)
          .min(1)
          .max(5)
          .meta({ description: 'The version of the bot to list exports for. ' })
          .exactOptional(),
        sortBy: z
          .object({
            attribute: z
              .intersection(
                ExportSortAttributeSchema,
                z.any().meta({ description: 'The export field to use for sorting.' }),
              )
              .exactOptional(),
            order: z
              .intersection(
                SortOrderSchema,
                z.any().meta({ description: 'The order to sort the list.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Provides information about sorting a list of exports.' })
          .exactOptional(),
        filters: z
          .array(ExportFilterSchema)
          .length(1)
          .meta({
            description:
              'Provides the specification of a filter used to limit the exports in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
          })
          .exactOptional(),
        localeId: z
          .string()
          .meta({
            description:
              "Specifies the resources that should be exported. If you don't specify a resource type in the <code>filters</code> parameter, both bot locales and custom vocabularies are exported.",
          })
          .exactOptional(),
      }),
    )
    .output(ListExportsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportsExportId: t.procedure
    .input(
      z.object({
        exportId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    )
    .output(DescribeExportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExportsExportId: t.procedure
    .input(
      z.object({
        exportId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
        filePassword: z
          .string()
          .min(1)
          .max(1024)
          .meta({ description: 'The new password to use to encrypt the export zip archive.' })
          .exactOptional(),
      }),
    )
    .output(UpdateExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExportsExportId: t.procedure
    .input(
      z.object({
        exportId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    )
    .output(DeleteExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
