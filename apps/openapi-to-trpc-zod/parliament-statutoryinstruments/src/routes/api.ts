import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1BusinessItemId: t.procedure
    .input(z.object({ id: z.string(), LaidPaper: LaidPaperTypeSchema.exactOptional() }))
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
    .input(z.object({ id: z.string() }))
    .output(ProcedureDetailsResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProposedNegativeStatutoryInstrument: t.procedure
    .input(
      z.object({
        Name: z.string().exactOptional(),
        RecommendedForProcedureChange: z.boolean().exactOptional(),
        DepartmentId: z.int32().min(1).max(2147483647).exactOptional(),
        LayingBodyId: z
          .string()
          .regex(/^[a-zA-Z0-9]{8}$/)
          .exactOptional(),
        Skip: z.int32().min(0).max(2147483647).exactOptional(),
        Take: z.int32().min(0).max(2147483647).exactOptional(),
      }),
    )
    .output(ProposedNegativeStatutoryInstrumentResourceCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProposedNegativeStatutoryInstrumentId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ProposedNegativeStatutoryInstrumentResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItems: t.procedure
    .input(z.object({ id: z.string() }))
    .output(BusinessItemResourceCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatutoryInstrument: t.procedure
    .input(
      z.object({
        Name: z.string().exactOptional(),
        StatutoryInstrumentType: StatutoryInstrumentTypeSchema.exactOptional(),
        ScheduledDebate: z.boolean().exactOptional(),
        MotionToStop: z.boolean().exactOptional(),
        ConcernsRaisedByCommittee: z.boolean().exactOptional(),
        ParliamentaryProcessConcluded: ParliamentaryProcessSchema.exactOptional(),
        DepartmentId: z.int32().min(1).max(2147483647).exactOptional(),
        LayingBodyId: z
          .string()
          .regex(/^[a-zA-Z0-9]{8}$/)
          .exactOptional(),
        House: HouseSchema.exactOptional(),
        Skip: z.int32().min(0).max(2147483647).exactOptional(),
        Take: z.int32().min(0).max(2147483647).exactOptional(),
      }),
    )
    .output(StatutoryInstrumentResourceCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatutoryInstrumentId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(StatutoryInstrumentResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatutoryInstrumentIdBusinessItems: t.procedure
    .input(z.object({ id: z.string() }))
    .output(BusinessItemResourceCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
