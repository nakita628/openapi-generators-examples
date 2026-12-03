import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1BusinessItemId: t.procedure
    .input(v.object({ id: v.string(), LaidPaper: v.optional(LaidPaperTypeSchema) }))
    .output(BusinessItemResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LayingBody: t.procedure.output(LayingBodyResourceCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Procedure: t.procedure.output(ProcedureResourceCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ProcedureId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ProcedureDetailsResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProposedNegativeStatutoryInstrument: t.procedure
    .input(
      v.partial(
        v.object({
          Name: v.string(),
          RecommendedForProcedureChange: v.boolean(),
          DepartmentId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          LayingBodyId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{8}$/)),
          Skip: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
          Take: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(ProposedNegativeStatutoryInstrumentResourceCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProposedNegativeStatutoryInstrumentId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ProposedNegativeStatutoryInstrumentResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItems: t.procedure
    .input(v.object({ id: v.string() }))
    .output(BusinessItemResourceCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatutoryInstrument: t.procedure
    .input(
      v.partial(
        v.object({
          Name: v.string(),
          StatutoryInstrumentType: StatutoryInstrumentTypeSchema,
          ScheduledDebate: v.boolean(),
          MotionToStop: v.boolean(),
          ConcernsRaisedByCommittee: v.boolean(),
          ParliamentaryProcessConcluded: ParliamentaryProcessSchema,
          DepartmentId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          LayingBodyId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{8}$/)),
          House: HouseSchema,
          Skip: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
          Take: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(StatutoryInstrumentResourceCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatutoryInstrumentId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(StatutoryInstrumentResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatutoryInstrumentIdBusinessItems: t.procedure
    .input(v.object({ id: v.string() }))
    .output(BusinessItemResourceCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
