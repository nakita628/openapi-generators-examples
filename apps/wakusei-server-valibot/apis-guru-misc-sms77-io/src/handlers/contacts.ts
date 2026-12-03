import { os } from '@orpc/server'
import * as v from 'valibot'

export const getContacts = os
  .route({ method: 'GET', path: '/contacts', tags: ['contacts'], successDescription: 'OK (CSV)' })
  .input(
    v.object({
      action: v.literal('read'),
      json: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(v.pipe(v.string(), v.metadata({ examples: ['"1";"Tommy Tester";"0049179876543210"'] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContacts = os
  .route({ method: 'POST', path: '/contacts', tags: ['contacts'] })
  .input(
    v.object({
      action: v.picklist(['del', 'write']),
      json: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      id: v.optional(v.string()),
      nick: v.optional(v.string()),
      empfaenger: v.optional(v.string()),
      email: v.optional(v.string()),
    }),
  )
  .output(v.pipe(v.string(), v.metadata({ examples: [152] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
