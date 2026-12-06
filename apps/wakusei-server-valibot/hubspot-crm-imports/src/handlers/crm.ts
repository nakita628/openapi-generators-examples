import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ActionResponseSchema,
  CollectionResponsePublicImportErrorForwardPagingSchema,
  CollectionResponsePublicImportResponseForwardPagingSchema,
  PublicImportResponseSchema,
} from '../components'

export const getCrmImports202609 = os
  .route({
    method: 'GET',
    path: '/crm/imports/2026-09',
    tags: ['Basic'],
    summary: 'List Imports',
    description:
      'Retrieve a list of imports in your HubSpot account. This endpoint allows you to view the imports that have been processed, providing details about each import. It supports pagination to navigate through large sets of import data.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(CollectionResponsePublicImportResponseForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmImports202609 = os
  .route({
    method: 'POST',
    path: '/crm/imports/2026-09',
    tags: ['Advanced'],
    summary: 'Create Import',
    description:
      'Create a new import in your HubSpot account by uploading files and specifying import settings. This endpoint allows you to initiate the import process by providing the necessary files and configuration details.',
    successDescription: 'successful operation',
  })
  .output(PublicImportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmImports202609ImportId = os
  .route({
    method: 'GET',
    path: '/crm/imports/2026-09/{importId}',
    tags: ['Basic'],
    summary: 'Get the information on any import',
    description: 'A complete summary of an import record, including any updates.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      importId: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(PublicImportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmImports202609ImportIdCancel = os
  .route({
    method: 'POST',
    path: '/crm/imports/2026-09/{importId}/cancel',
    tags: ['Advanced'],
    summary: 'Cancel an active import',
    description: 'This allows a developer to cancel an active import.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      importId: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(ActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmImports202609ImportIdErrors = os
  .route({
    method: 'GET',
    path: '/crm/imports/2026-09/{importId}/errors',
    tags: ['Basic'],
    summary: 'Retrieve errors for a specific import',
    description:
      'Retrieves detailed error records for a specific import operation, enabling you to identify and troubleshoot records that failed during processing.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      importId: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      includeErrorMessage: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeRowData: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(CollectionResponsePublicImportErrorForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
