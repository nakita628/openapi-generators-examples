import { os } from '@orpc/server'
import * as z from 'zod'
import { CommitteeMeetingDetailSchema, CommitteeMeetingSchema } from '../components'

export const getCommitteeMeeting = os
  .route({
    method: 'GET',
    path: '/committee-meeting',
    tags: ['committee-meeting'],
    summary: 'Returns a list of committee meetings.',
    description: 'Returns a list of committee meetings.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      fromDateTime: z.string().exactOptional(),
      toDateTime: z.string().exactOptional(),
    }),
  )
  .output(CommitteeMeetingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteeMeetingCongress = os
  .route({
    method: 'GET',
    path: '/committee-meeting/{congress}',
    tags: ['committee-meeting'],
    summary: 'Returns a list of committee meetings filtered by the specified congress.',
    description: 'Returns a list of committee meetings filtered by the specified congress.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      fromDateTime: z.string().exactOptional(),
      toDateTime: z.string().exactOptional(),
    }),
  )
  .output(CommitteeMeetingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteeMeetingCongressChamber = os
  .route({
    method: 'GET',
    path: '/committee-meeting/{congress}/{chamber}',
    tags: ['committee-meeting'],
    summary: 'Returns a list of committee meetings filtered by the specified congress and chamber.',
    description:
      'Returns a list of committee meetings filtered by the specified congress and chamber.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      chamber: z.enum(['house', 'senate', 'joint']),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      fromDateTime: z.string().exactOptional(),
      toDateTime: z.string().exactOptional(),
    }),
  )
  .output(CommitteeMeetingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteeMeetingCongressChamberEventId = os
  .route({
    method: 'GET',
    path: '/committee-meeting/{congress}/{chamber}/{eventId}',
    tags: ['committee-meeting'],
    summary: 'Returns detailed information for a specified committee meeting.',
    description: 'Returns detailed information for a specified committee meeting.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      chamber: z.enum(['house', 'senate', 'joint']),
      eventId: z.string(),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
    }),
  )
  .output(CommitteeMeetingDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
