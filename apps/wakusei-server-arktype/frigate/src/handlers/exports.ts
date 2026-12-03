import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'export_case_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'cameras?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'start_date?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'end_date?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    }),
  )
  .output(type(ExportModelSchema).array())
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
  .input(type({ export_id: type('string') }))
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
