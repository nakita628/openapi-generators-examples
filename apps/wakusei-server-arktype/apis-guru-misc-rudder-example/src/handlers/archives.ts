import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'rules?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
      ),
      'directives?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
      ),
      'techniques?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
      ),
      'groups?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
      ),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all (default)' | 'none' | 'directives' | 'techniques' | 'groups'").array(),
        ),
      ),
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
    type({
      action: type("'import'").describe('The id of the action'),
      data: type({ 'archiveImported?': 'boolean' }).describe(
        'Details about archive import process',
      ),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
