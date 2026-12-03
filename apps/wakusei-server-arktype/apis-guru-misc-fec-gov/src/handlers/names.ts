import { os } from '@orpc/server'
import { type } from 'arktype'

export const getNamesAuditCandidates = os
  .route({
    method: 'GET',
    path: '/names/audit_candidates/',
    tags: ['audit'],
    description:
      "\nSearch for candidates or committees by name. If you're looking for information on a\nparticular person or group, using a name to find the `candidate_id` or `committee_id` on\nthis endpoint can be a helpful first step.\n",
  })
  .input(
    type({
      api_key: type('string'),
      q: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      api_key: type('string'),
      q: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      api_key: type('string'),
      q: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      api_key: type('string'),
      q: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
