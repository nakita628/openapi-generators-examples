import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ExportCaseCreateBodySchema,
  ExportCaseModelSchema,
  GenericResponseSchema,
} from '../components'

export const getCases = os
  .route({
    method: 'GET',
    path: '/cases',
    tags: ['Export'],
    summary: 'Get export cases',
    description: '**Access:** Any authenticated user.\n\nGets all export cases from the database.',
    successDescription: 'Successful Response',
  })
  .output(z.array(ExportCaseModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCases = os
  .route({
    method: 'POST',
    path: '/cases',
    tags: ['Export'],
    summary: 'Create export case',
    description: '**Access:** Admin role required.\n\nCreates a new export case.',
    successDescription: 'Successful Response',
  })
  .input(ExportCaseCreateBodySchema)
  .output(ExportCaseModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCasesCaseId = os
  .route({
    method: 'GET',
    path: '/cases/{case_id}',
    tags: ['Export'],
    summary: 'Get a single export case',
    description: '**Access:** Any authenticated user.\n\nGets a specific export case by ID.',
    successDescription: 'Successful Response',
  })
  .input(z.object({ case_id: z.string() }))
  .output(ExportCaseModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCasesCaseId = os
  .route({
    method: 'DELETE',
    path: '/cases/{case_id}',
    tags: ['Export'],
    summary: 'Delete export case',
    description:
      '**Access:** Admin role required.\n\nDeletes an export case.\n    Exports that reference this case will have their export_case set to null.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      case_id: z.string(),
      delete_exports: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCasesCaseId = os
  .route({
    method: 'PATCH',
    path: '/cases/{case_id}',
    tags: ['Export'],
    summary: 'Update export case',
    description: '**Access:** Admin role required.\n\nUpdates an existing export case.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      case_id: z.string(),
      name: z
        .union([z.string().max(100), z.null()])
        .meta({ description: 'Updated friendly name of the export case' })
        .exactOptional(),
      description: z
        .union([z.string(), z.null()])
        .meta({ description: 'Updated description of the export case' })
        .exactOptional(),
    }),
  )
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCasesCaseIdDownload = os
  .route({
    method: 'GET',
    path: '/cases/{case_id}/download',
    tags: ['Export'],
    summary: 'Download export case as zip',
    description:
      "**Access:** Any authenticated user.\n\nStreams a zip archive containing every completed export's mp4 for the given case.",
    successDescription: 'Successful Response',
  })
  .input(z.object({ case_id: z.string() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
