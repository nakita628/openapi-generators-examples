import { os } from '@orpc/server'
import * as z from 'zod'

export const getArchivesExport = os
  .route({
    method: 'GET',
    path: '/archives/export',
    tags: ['Archives'],
    summary: 'Get a ZIP archive of the requested items and their dependencies',
    description:
      'Get a ZIP archive or rules, directives, techniques and groups with optionally their dependencies',
    successDescription: 'A zip archive with the queried content.',
  })
  .input(
    z.object({
      rules: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          ),
        )
        .exactOptional(),
      directives: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          ),
        )
        .exactOptional(),
      techniques: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          ),
        )
        .exactOptional(),
      groups: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          ),
        )
        .exactOptional(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all (default)', 'none', 'directives', 'techniques', 'groups'])),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postArchivesImport = os
  .route({
    method: 'POST',
    path: '/archives/import',
    tags: ['Archives'],
    summary: 'Import a ZIP archive of policies into Rudder',
    description:
      'Import a ZIP archive of techniques, directives, groups and rules in a saved in a normalized format into Rudder',
    successDescription: 'Archive imported',
  })
  .output(
    z.object({
      action: z.literal('import').meta({ description: 'The id of the action' }),
      data: z
        .object({ archiveImported: z.boolean().exactOptional() })
        .meta({ description: 'Details about archive import process' }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
