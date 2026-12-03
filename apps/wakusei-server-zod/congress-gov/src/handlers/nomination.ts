import { os } from '@orpc/server'
import * as z from 'zod'
import {
  Nomination2Schema,
  NominationActionsSchema,
  NominationCommitteesSchema,
  NominationHearing2Schema,
  NominationNomineeSchema,
  NominationsSchema,
} from '../components'

export const getNomination = os
  .route({
    method: 'GET',
    path: '/nomination',
    tags: ['nomination'],
    summary: 'Returns a list of nominations sorted by date received from the President.',
    description: 'Returns a list of nominations sorted by date received from the President.',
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
  .output(NominationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNominationCongress = os
  .route({
    method: 'GET',
    path: '/nomination/{congress}',
    tags: ['nomination'],
    summary:
      'Returns a list of nominations filtered by the specified congress and sorted by date received from the President.',
    description:
      'Returns a list of nominations filtered by the specified congress and sorted by date received from the President.',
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
  .output(NominationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNominationCongressNominationNumber = os
  .route({
    method: 'GET',
    path: '/nomination/{congress}/{nominationNumber}',
    tags: ['nomination'],
    summary: 'Returns detailed information for a specified nomination.',
    description: 'Returns detailed information for a specified nomination.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      nominationNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
    }),
  )
  .output(Nomination2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNominationCongressNominationNumberOrdinal = os
  .route({
    method: 'GET',
    path: '/nomination/{congress}/{nominationNumber}/{ordinal}',
    tags: ['nomination'],
    summary: 'Returns the list of nominees for a position within the nomination.',
    description: 'Returns the list of nominees for a position within the nomination.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      nominationNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      ordinal: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    }),
  )
  .output(NominationNomineeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNominationCongressNominationNumberActions = os
  .route({
    method: 'GET',
    path: '/nomination/{congress}/{nominationNumber}/actions',
    tags: ['nomination'],
    summary: 'Returns the list of actions on a specified nomination.',
    description: 'Returns the list of actions on a specified nomination.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      nominationNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    }),
  )
  .output(NominationActionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNominationCongressNominationNumberCommittees = os
  .route({
    method: 'GET',
    path: '/nomination/{congress}/{nominationNumber}/committees',
    tags: ['nomination'],
    summary: 'Returns the list of committees associated with a specified nomination.',
    description: 'Returns the list of committees associated with a specified nomination.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      nominationNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    }),
  )
  .output(NominationCommitteesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNominationCongressNominationNumberHearings = os
  .route({
    method: 'GET',
    path: '/nomination/{congress}/{nominationNumber}/hearings',
    tags: ['nomination'],
    summary: 'Returns the list of printed hearings associated with a specified nomination.',
    description: 'Returns the list of printed associated with a specified nomination.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      nominationNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    }),
  )
  .output(NominationHearing2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
