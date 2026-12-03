import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BusinessItemResourceCollectionSchema,
  BusinessItemResourceSchema,
  HouseSchema,
  LaidPaperTypeSchema,
  LayingBodyResourceCollectionSchema,
  ParliamentaryProcessSchema,
  ProcedureDetailsResourceSchema,
  ProcedureResourceCollectionSchema,
  ProposedNegativeStatutoryInstrumentResourceCollectionSchema,
  ProposedNegativeStatutoryInstrumentResourceSchema,
  StatutoryInstrumentResourceCollectionSchema,
  StatutoryInstrumentResourceSchema,
  StatutoryInstrumentTypeSchema,
} from '../components'

export const getApiV1BusinessItemId = os
  .route({
    method: 'GET',
    path: '/api/v1/BusinessItem/{id}',
    tags: ['BusinessItem'],
    summary: 'Returns business item by ID.',
    successDescription: 'The requested business item',
  })
  .input(v.object({ id: v.string(), LaidPaper: v.optional(LaidPaperTypeSchema) }))
  .output(BusinessItemResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LayingBody = os
  .route({
    method: 'GET',
    path: '/api/v1/LayingBody',
    tags: ['LayingBody'],
    summary: 'Returns all laying bodies.',
    successDescription: 'Success',
  })
  .output(LayingBodyResourceCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Procedure = os
  .route({
    method: 'GET',
    path: '/api/v1/Procedure',
    tags: ['Procedure'],
    summary: 'Returns all procedures.',
    successDescription: 'Success',
  })
  .output(ProcedureResourceCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ProcedureId = os
  .route({
    method: 'GET',
    path: '/api/v1/Procedure/{id}',
    tags: ['Procedure'],
    summary: 'Returns procedure by ID.',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ProcedureDetailsResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ProposedNegativeStatutoryInstrument = os
  .route({
    method: 'GET',
    path: '/api/v1/ProposedNegativeStatutoryInstrument',
    tags: ['ProposedNegativeStatutoryInstrument'],
    summary: 'Returns a list of proposed negative statutory instruments.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Name: v.optional(v.string()),
      RecommendedForProcedureChange: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      DepartmentId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      ),
      LayingBodyId: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{8}$/))),
      Skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(2147483647),
        ),
      ),
      Take: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(ProposedNegativeStatutoryInstrumentResourceCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ProposedNegativeStatutoryInstrumentId = os
  .route({
    method: 'GET',
    path: '/api/v1/ProposedNegativeStatutoryInstrument/{id}',
    tags: ['ProposedNegativeStatutoryInstrument'],
    summary: 'Returns proposed negative statutory instrument by ID.',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ProposedNegativeStatutoryInstrumentResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItems = os
  .route({
    method: 'GET',
    path: '/api/v1/ProposedNegativeStatutoryInstrument/{id}/BusinessItems',
    tags: ['ProposedNegativeStatutoryInstrument'],
    summary: 'Returns business items belonging to a proposed negative statutory instrument.',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(BusinessItemResourceCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1StatutoryInstrument = os
  .route({
    method: 'GET',
    path: '/api/v1/StatutoryInstrument',
    tags: ['StatutoryInstrument'],
    summary: 'Returns a list of statutory instruments.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Name: v.optional(v.string()),
      StatutoryInstrumentType: v.optional(StatutoryInstrumentTypeSchema),
      ScheduledDebate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      MotionToStop: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ConcernsRaisedByCommittee: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ParliamentaryProcessConcluded: v.optional(ParliamentaryProcessSchema),
      DepartmentId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      ),
      LayingBodyId: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{8}$/))),
      House: v.optional(HouseSchema),
      Skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(2147483647),
        ),
      ),
      Take: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(StatutoryInstrumentResourceCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1StatutoryInstrumentId = os
  .route({
    method: 'GET',
    path: '/api/v1/StatutoryInstrument/{id}',
    tags: ['StatutoryInstrument'],
    summary: 'Returns a statutory instrument by ID.',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(StatutoryInstrumentResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1StatutoryInstrumentIdBusinessItems = os
  .route({
    method: 'GET',
    path: '/api/v1/StatutoryInstrument/{id}/BusinessItems',
    tags: ['StatutoryInstrument'],
    summary: 'Returns business items belonging to statutory instrument with ID.',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(BusinessItemResourceCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
