import { os } from '@orpc/server'
import * as z from 'zod'

export const getStatsUsage = os
  .route({ method: 'GET', path: '/stats/usage', tags: ['stats'], successDescription: 'Success' })
  .input(
    z.object({
      inbox_id: z.string().exactOptional(),
      start_date: z.string().default('2023-01-31T13:36:39'),
      end_date: z.string().default('2023-03-02T13:36:39'),
      excel_output: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsInboxId = os
  .route({
    method: 'GET',
    path: '/stats/{inbox_id}',
    tags: ['stats'],
    summary: 'Get inbox statistics',
    description:
      'Compute and return statistics on the given inbox, optionally restricted to a date range and a field.\n\nStats will return per field:\n- accuracy\n- precision\n- f1 score\n- recall\n\n**Note** Depending on the date range and fields, computation might be intensive\n\n**Permission required:** view_statistics',
    successDescription: 'Success',
  })
  .input(
    z.object({
      inbox_id: z.string(),
      field_name: z.string().exactOptional(),
      start_date: z.iso.datetime({ offset: true }).exactOptional(),
      end_date: z.iso.datetime({ offset: true }).exactOptional(),
      version_name: z
        .string()
        .regex(/^[A-z0-9_-]+$/)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsInboxIdAutomationBlockers = os
  .route({
    method: 'GET',
    path: '/stats/{inbox_id}/automation_blockers',
    tags: ['stats'],
    summary: 'Get summary or details of automation blockers',
    description: '**Permission required:** view_statistics',
  })
  .input(
    z.object({
      inbox_id: z.string(),
      start_date: z.iso
        .datetime({ offset: true })
        .default('2023-02-02T13:36:39.252495')
        .exactOptional(),
      end_date: z.iso
        .datetime({ offset: true })
        .default('2023-03-02T13:36:39.252527')
        .exactOptional(),
      version_name: z
        .string()
        .regex(/^[A-z0-9_-]+$/)
        .default('predicted')
        .exactOptional(),
      include_detail: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStatsInboxIdBlueDots = os
  .route({
    method: 'POST',
    path: '/stats/{inbox_id}/blue_dots',
    tags: ['stats'],
    summary: 'Get the Blue Dots statistics for the inbox',
    description:
      'Compute and return the blue dots statistics, optionally restricted to date range, fields and versions\n\n**Permission required:** submit',
    successDescription: 'Success',
  })
  .input(z.object({ inbox_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsInboxIdEvaluatedVersions = os
  .route({
    method: 'GET',
    path: '/stats/{inbox_id}/evaluated_versions',
    tags: ['stats'],
    summary: 'Get the documents with evaluated versions',
    description:
      'If filter_on_version_date is True, the document\nversions are filtered by timestamp, otherwise, documents are filtered by receive_time.\n\n**Permission required:** view_statistics',
    successDescription: 'Success',
  })
  .input(
    z.object({
      inbox_id: z.string(),
      start_date: z.iso
        .datetime({ offset: true })
        .default('2023-02-02T13:36:39.251355')
        .exactOptional(),
      end_date: z.iso
        .datetime({ offset: true })
        .default('2023-03-02T13:36:39.251385')
        .exactOptional(),
      filter_versions: z.stringbool().default(false).exactOptional(),
      last_one_only: z.stringbool().default(true).exactOptional(),
      version_name: z
        .string()
        .regex(/^[A-z0-9_-]+$/)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsInboxIdProcessing = os
  .route({
    method: 'GET',
    path: '/stats/{inbox_id}/processing',
    tags: ['stats'],
    summary: 'Get processing runtime stats',
    description:
      '**This endpoint is in _preview_ and its interface may change.**\n\nCompute statistics over the documents in the inbox. These stats include:\n- mean\n- min\n- max\n- standard deviation\n- 50th percentile\n- 95th percentile\n- 99th percentile\n\nDocuments are grouped by their page count: this is currently the *only* supported group by attribute.\n\nDocuments can be further filter by any given start or end date: the filter will apply to the start\nprocessing date, and *not* to the done date.\n\n**Permission required:** view_statistics',
  })
  .input(
    z.object({
      inbox_id: z.string(),
      start_date: z.iso
        .datetime({ offset: true })
        .default('2023-02-02T13:36:39.251761')
        .exactOptional(),
      end_date: z.iso
        .datetime({ offset: true })
        .default('2023-03-02T13:36:39.251794')
        .exactOptional(),
      group_by: z.string().default('pages').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsInboxIdVolume = os
  .route({
    method: 'GET',
    path: '/stats/{inbox_id}/volume',
    tags: ['stats'],
    summary: '**Permission required:** view_statistics',
  })
  .input(
    z.object({
      inbox_id: z.string(),
      start_date: z.iso
        .datetime({ offset: true })
        .default('2023-02-02T13:36:39.252098')
        .exactOptional(),
      end_date: z.iso
        .datetime({ offset: true })
        .default('2023-03-02T13:36:39.252127')
        .exactOptional(),
      status: z.string().default('to_review').exactOptional(),
      user: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsScopeAccuracy = os
  .route({
    method: 'GET',
    path: '/stats/{scope}/accuracy',
    tags: ['stats'],
    summary: 'Get the Accuracy counts on documents, sections and fields in the given inbox',
    description: '**Permission required:** view_statistics',
    successDescription: 'Success',
  })
  .input(
    z.object({
      scope: z.string(),
      start_date: z.iso
        .datetime({ offset: true })
        .default('2023-02-02T13:36:39.250494')
        .exactOptional(),
      end_date: z.iso
        .datetime({ offset: true })
        .default('2023-03-02T13:36:39.250527')
        .exactOptional(),
      stp_files_only: z.stringbool().default(false).exactOptional(),
      stp_fields_only: z.stringbool().default(false).exactOptional(),
      version_name: z
        .string()
        .regex(/^[A-z0-9_-]+$/)
        .exactOptional(),
      filter_by: z
        .string()
        .regex(/^[A-z0-9_-]+$/)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsScopeStp = os
  .route({
    method: 'GET',
    path: '/stats/{scope}/stp',
    tags: ['stats'],
    summary: 'Get the STP counts on documents, sections and fields in the given inbox',
    description: '**Permission required:** view_statistics',
    successDescription: 'Success',
  })
  .input(
    z.object({
      scope: z.string(),
      start_date: z.iso
        .datetime({ offset: true })
        .default('2023-02-02T13:36:39.250021')
        .exactOptional(),
      end_date: z.iso
        .datetime({ offset: true })
        .default('2023-03-02T13:36:39.250091')
        .exactOptional(),
      version_name: z
        .string()
        .regex(/^[A-z0-9_-]+$/)
        .default('predicted')
        .exactOptional(),
      filter_by: z
        .string()
        .regex(/^[A-z0-9_-]+$/)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
