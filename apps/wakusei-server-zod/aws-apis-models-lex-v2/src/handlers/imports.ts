import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      importId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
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
    z.object({
      importId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10),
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
        .regex(/^DRAFT$/)
        .length(5)
        .meta({ description: 'The version of the bot to list imports for.' })
        .exactOptional(),
      sortBy: z
        .object({
          attribute: z
            .intersection(
              ImportSortAttributeSchema,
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
        .meta({ description: 'Provides information for sorting a list of imports.' })
        .exactOptional(),
      filters: z
        .array(ImportFilterSchema)
        .length(1)
        .meta({
          description:
            'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
        })
        .exactOptional(),
      localeId: z
        .string()
        .meta({
          description:
            "Specifies the locale that should be present in the list. If you don't specify a resource type in the <code>filters</code> parameter, the list contains both bot locales and custom vocabularies.",
        })
        .exactOptional(),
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
    z.object({
      importId: z
        .string()
        .regex(/^[0-9a-zA-Z]+$/)
        .length(10)
        .meta({
          description:
            'The unique identifier for the import. It is included in the response from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_CreateUploadUrl.html">CreateUploadUrl</a> operation.',
        }),
      resourceSpecification: z
        .object({
          botImportSpecification: z
            .intersection(
              BotImportSpecificationSchema,
              z.any().meta({ description: 'Parameters for importing a bot.' }),
            )
            .exactOptional(),
          botLocaleImportSpecification: z
            .intersection(
              BotLocaleImportSpecificationSchema,
              z.any().meta({ description: 'Parameters for importing a bot locale.' }),
            )
            .exactOptional(),
          customVocabularyImportSpecification:
            CustomVocabularyImportSpecificationSchema.exactOptional(),
        })
        .meta({
          description:
            'Provides information about the bot or bot locale that you want to import. You can specify the <code>botImportSpecification</code> or the <code>botLocaleImportSpecification</code>, but not both.',
        }),
      mergeStrategy: z
        .enum(['Overwrite', 'FailOnConflict', 'Append'])
        .meta({
          description:
            'The strategy to use when there is a name conflict between the imported resource and an existing resource. When the merge strategy is <code>FailOnConflict</code> existing resources are not overwritten and the import fails.',
        }),
      filePassword: z
        .string()
        .min(1)
        .max(1024)
        .meta({
          description:
            'The password used to encrypt the zip archive that contains the resource definition. You should always encrypt the zip archive to protect it during transit between your site and Amazon Lex.',
        })
        .exactOptional(),
    }),
  )
  .output(StartImportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
