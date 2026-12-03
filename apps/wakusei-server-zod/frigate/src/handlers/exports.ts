import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BatchExportBodySchema,
  BatchExportResponseSchema,
  ExportBulkDeleteBodySchema,
  ExportBulkReassignBodySchema,
  ExportModelSchema,
  GenericResponseSchema,
} from '../components'

export const getExports = os
  .route({
    method: 'GET',
    path: '/exports',
    tags: ['Export'],
    summary: 'Get exports',
    description:
      '**Access:** Any authenticated user.\n\nGets all exports from the database for cameras the user has access to.\n    Returns a list of exports ordered by date (most recent first).',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      export_case_id: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      cameras: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('all')
        .exactOptional(),
      start_date: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      end_date: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ExportModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportsBatch = os
  .route({
    method: 'POST',
    path: '/exports/batch',
    tags: ['Export'],
    summary: 'Start recording export batch',
    description:
      '**Access:** Any authenticated user.\n\nStarts recording exports for a batch of items, each with its own camera and time range, and assigns them to a single export case. Attaching to an existing case is temporarily admin-only until case-level ACLs exist.',
    successDescription: 'Successful Response',
  })
  .input(BatchExportBodySchema)
  .output(BatchExportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportsExportId = os
  .route({
    method: 'GET',
    path: '/exports/{export_id}',
    tags: ['Export'],
    summary: 'Get a single export',
    description:
      '**Access:** Authenticated user with access to the referenced camera.\n\nGets a specific export by ID. The user must have access to the camera\n    associated with the export.',
    successDescription: 'Successful Response',
  })
  .input(z.object({ export_id: z.string() }))
  .output(ExportModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportsDelete = os
  .route({
    method: 'POST',
    path: '/exports/delete',
    tags: ['Export'],
    summary: 'Bulk delete exports',
    description:
      '**Access:** Admin role required.\n\nDeletes one or more exports by ID. All IDs must exist and none can be in-progress.',
    successDescription: 'Successful Response',
  })
  .input(ExportBulkDeleteBodySchema)
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportsReassign = os
  .route({
    method: 'POST',
    path: '/exports/reassign',
    tags: ['Export'],
    summary: 'Bulk reassign exports to a case',
    description:
      '**Access:** Admin role required.\n\nAssigns or unassigns one or more exports to/from a case. All IDs must exist.',
    successDescription: 'Successful Response',
  })
  .input(ExportBulkReassignBodySchema)
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
