import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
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
    z.object({
      importId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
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
    z.object({
      importId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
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
    z.object({
      importId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      includeErrorMessage: z
        .stringbool()
        .meta({ examples: [null] })
        .exactOptional(),
      includeRowData: z
        .stringbool()
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(CollectionResponsePublicImportErrorForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
