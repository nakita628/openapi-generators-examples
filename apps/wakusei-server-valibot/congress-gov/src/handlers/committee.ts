import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CommitteeBillsSchema,
  CommitteeDetailSchema,
  CommitteeHouseCommunicationSchema,
  CommitteeNominations2Schema,
  CommitteeReports2Schema,
  CommitteeSenateCommunicationSchema,
  CommitteesSchema,
} from '../components'

export const getCommittee = os
  .route({
    method: 'GET',
    path: '/committee',
    tags: ['committee'],
    summary: 'Returns a list of congressional committees.',
    description: 'Returns a list of congressional committees.',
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
  .output(CommitteesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteeChamber = os
  .route({
    method: 'GET',
    path: '/committee/{chamber}',
    tags: ['committee'],
    summary: 'Returns a list of congressional committees filtered by the specified chamber.',
    description: 'Returns a list of congressional committees filtered by the specified chamber.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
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
  .output(CommitteesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteeCongress = os
  .route({
    method: 'GET',
    path: '/committee/{congress}',
    tags: ['committee'],
    summary: 'Returns a list of congressional committees filtered by the specified congress.',
    description: 'Returns a list of congressional committees filtered by the specified congress.',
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
  .output(CommitteesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteeCongressChamber = os
  .route({
    method: 'GET',
    path: '/committee/{congress}/{chamber}',
    tags: ['committee'],
    summary:
      'Returns a list of congressional committees filtered by the specified congress and chamber.',
    description:
      'Returns a list of congressional committees filtered by the specified congress and chamber.',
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
  .output(CommitteesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteeChamberCommitteeCode = os
  .route({
    method: 'GET',
    path: '/committee/{chamber}/{committeeCode}',
    tags: ['committee'],
    summary: 'Returns detailed information for a specified congressional committee.',
    description: 'Returns detailed information for a specified congressional committee.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      chamber: v.picklist(['house', 'senate', 'joint']),
      committeeCode: v.string(),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
    }),
  )
  .output(CommitteeDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteeCongressChamberCommitteeCode = os
  .route({
    method: 'GET',
    path: '/committee/{congress}/{chamber}/{committeeCode}',
    tags: ['committee'],
    summary:
      'Returns detailed information for a specified congressional committee filtered by the specified Congress.',
    description:
      'Returns detailed information for a specified congressional committee filtered by the specified Congress.',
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
      committeeCode: v.string(),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
    }),
  )
  .output(CommitteeDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteeChamberCommitteeCodeBills = os
  .route({
    method: 'GET',
    path: '/committee/{chamber}/{committeeCode}/bills',
    tags: ['committee'],
    summary:
      'Returns the list of legislation associated with the specified congressional committee.',
    description:
      'Returns the list of legislation associated with the specified congressional committee.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      chamber: v.picklist(['house', 'senate', 'joint']),
      committeeCode: v.string(),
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
  .output(CommitteeBillsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteeChamberCommitteeCodeReports = os
  .route({
    method: 'GET',
    path: '/committee/{chamber}/{committeeCode}/reports',
    tags: ['committee'],
    summary:
      'Returns the list of committee reports associated with a specified congressional committee.',
    description:
      'Returns the list of committee reports associated with a specified congressional committee.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      chamber: v.picklist(['house', 'senate', 'joint']),
      committeeCode: v.string(),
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
  .output(CommitteeReports2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteeChamberCommitteeCodeNominations = os
  .route({
    method: 'GET',
    path: '/committee/{chamber}/{committeeCode}/nominations',
    tags: ['committee'],
    summary: 'Returns the list of nominations associated with a specified congressional committee.',
    description:
      'Returns the list of nominations associated with a specified congressional committee.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      chamber: v.picklist(['house', 'senate', 'joint']),
      committeeCode: v.string(),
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
    }),
  )
  .output(CommitteeNominations2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteeChamberCommitteeCodeHouseCommunication = os
  .route({
    method: 'GET',
    path: '/committee/{chamber}/{committeeCode}/house-communication',
    tags: ['committee'],
    summary:
      'Returns the list of House communications associated with a specified congressional committee.',
    description:
      'Returns the list of House communications associated with a specified congressional committee.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      chamber: v.optional(v.string(), 'house'),
      committeeCode: v.string(),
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
    }),
  )
  .output(CommitteeHouseCommunicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteeChamberCommitteeCodeSenateCommunication = os
  .route({
    method: 'GET',
    path: '/committee/{chamber}/{committeeCode}/senate-communication',
    tags: ['committee'],
    summary:
      'Returns the list of Senate communications associated with a specified congressional committee.',
    description:
      'Returns the list of Senate communications associated with a specified congressional committee.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      chamber: v.optional(v.string(), 'senate'),
      committeeCode: v.string(),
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
    }),
  )
  .output(CommitteeSenateCommunicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
