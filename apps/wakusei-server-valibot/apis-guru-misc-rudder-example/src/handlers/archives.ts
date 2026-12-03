import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      rules: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.any()),
        ),
      ),
      directives: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.any()),
        ),
      ),
      techniques: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.any()),
        ),
      ),
      groups: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.any()),
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all (default)', 'none', 'directives', 'techniques', 'groups'])),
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
    v.object({
      action: v.pipe(v.literal('import'), v.description('The id of the action')),
      data: v.pipe(
        v.partial(v.object({ archiveImported: v.boolean() })),
        v.description('Details about archive import process'),
      ),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
