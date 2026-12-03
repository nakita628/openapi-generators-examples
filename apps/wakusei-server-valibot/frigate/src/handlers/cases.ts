import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(ExportCaseModelSchema))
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
  .input(v.object({ case_id: v.string() }))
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
    v.object({
      case_id: v.string(),
      delete_exports: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      case_id: v.string(),
      name: v.optional(
        v.pipe(
          v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
          v.description('Updated friendly name of the export case'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Updated description of the export case'),
        ),
      ),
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
  .input(v.object({ case_id: v.string() }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
