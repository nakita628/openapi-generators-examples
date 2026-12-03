import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ id: z.string(), LaidPaper: LaidPaperTypeSchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      Name: z.string().exactOptional(),
      RecommendedForProcedureChange: z.stringbool().exactOptional(),
      DepartmentId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(2147483647),
        )
        .exactOptional(),
      LayingBodyId: z
        .string()
        .regex(/^[a-zA-Z0-9]{8}$/)
        .exactOptional(),
      Skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(2147483647),
        )
        .exactOptional(),
      Take: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(2147483647),
        )
        .exactOptional(),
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      Name: z.string().exactOptional(),
      StatutoryInstrumentType: StatutoryInstrumentTypeSchema.exactOptional(),
      ScheduledDebate: z.stringbool().exactOptional(),
      MotionToStop: z.stringbool().exactOptional(),
      ConcernsRaisedByCommittee: z.stringbool().exactOptional(),
      ParliamentaryProcessConcluded: ParliamentaryProcessSchema.exactOptional(),
      DepartmentId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(2147483647),
        )
        .exactOptional(),
      LayingBodyId: z
        .string()
        .regex(/^[a-zA-Z0-9]{8}$/)
        .exactOptional(),
      House: HouseSchema.exactOptional(),
      Skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(2147483647),
        )
        .exactOptional(),
      Take: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(2147483647),
        )
        .exactOptional(),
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
  .output(BusinessItemResourceCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
