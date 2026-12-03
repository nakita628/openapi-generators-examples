import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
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
    z.object({
      chamber: z.enum(['house', 'senate', 'joint']),
      committeeCode: z.string(),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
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
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      chamber: z.enum(['house', 'senate', 'joint']),
      committeeCode: z.string(),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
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
    z.object({
      chamber: z.enum(['house', 'senate', 'joint']),
      committeeCode: z.string(),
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
    z.object({
      chamber: z.enum(['house', 'senate', 'joint']),
      committeeCode: z.string(),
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
    z.object({
      chamber: z.enum(['house', 'senate', 'joint']),
      committeeCode: z.string(),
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
    z.object({
      chamber: z.string().default('house'),
      committeeCode: z.string(),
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
    z.object({
      chamber: z.string().default('senate'),
      committeeCode: z.string(),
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
    }),
  )
  .output(CommitteeSenateCommunicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
