import { os } from '@orpc/server'
import * as v from 'valibot'

export const getNamesAuditCandidates = os
  .route({
    method: 'GET',
    path: '/names/audit_candidates/',
    tags: ['audit'],
    description:
      "\nSearch for candidates or committees by name. If you're looking for information on a\nparticular person or group, using a name to find the `candidate_id` or `committee_id` on\nthis endpoint can be a helpful first step.\n",
  })
  .input(
    v.object({
      api_key: v.optional(v.string(), 'DEMO_KEY'),
      q: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNamesAuditCommittees = os
  .route({
    method: 'GET',
    path: '/names/audit_committees/',
    tags: ['audit'],
    description:
      "\nSearch for candidates or committees by name. If you're looking for information on a\nparticular person or group, using a name to find the `candidate_id` or `committee_id` on\nthis endpoint can be a helpful first step.\n",
  })
  .input(
    v.object({
      api_key: v.optional(v.string(), 'DEMO_KEY'),
      q: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNamesCandidates = os
  .route({
    method: 'GET',
    path: '/names/candidates/',
    tags: ['search'],
    description:
      "\nSearch for candidates or committees by name. If you're looking for information on a\nparticular person or group, using a name to find the `candidate_id` or `committee_id` on\nthis endpoint can be a helpful first step.\n",
  })
  .input(
    v.object({
      api_key: v.optional(v.string(), 'DEMO_KEY'),
      q: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNamesCommittees = os
  .route({
    method: 'GET',
    path: '/names/committees/',
    tags: ['search'],
    description:
      "\nSearch for candidates or committees by name. If you're looking for information on a\nparticular person or group, using a name to find the `candidate_id` or `committee_id` on\nthis endpoint can be a helpful first step.\n",
  })
  .input(
    v.object({
      api_key: v.optional(v.string(), 'DEMO_KEY'),
      q: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
