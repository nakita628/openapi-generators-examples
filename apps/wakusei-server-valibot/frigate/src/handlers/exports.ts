import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      export_case_id: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
      ),
      cameras: v.optional(
        v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
          'all',
        ),
      ),
      start_date: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
      ),
      end_date: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
      ),
    }),
  )
  .output(v.array(ExportModelSchema))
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
  .input(v.object({ export_id: v.string() }))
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
