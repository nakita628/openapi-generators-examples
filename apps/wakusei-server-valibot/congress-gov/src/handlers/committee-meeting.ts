import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      fromDateTime: v.optional(v.string()),
      toDateTime: v.optional(v.string()),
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
    v.object({
      congress: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(119),
      ),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      fromDateTime: v.optional(v.string()),
      toDateTime: v.optional(v.string()),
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
    v.object({
      congress: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(119),
      ),
      chamber: v.picklist(['house', 'senate', 'joint']),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      fromDateTime: v.optional(v.string()),
      toDateTime: v.optional(v.string()),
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
    v.object({
      congress: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(119),
      ),
      chamber: v.picklist(['house', 'senate', 'joint']),
      eventId: v.string(),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
    }),
  )
  .output(CommitteeMeetingDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
