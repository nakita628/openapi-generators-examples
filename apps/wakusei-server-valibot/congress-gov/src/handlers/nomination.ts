import { os } from '@orpc/server'
import * as v from 'valibot'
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
      nominationNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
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
      nominationNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      ordinal: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
      nominationNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
      nominationNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
      nominationNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    }),
  )
  .output(NominationHearing2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
