import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, LaidPaper: Schema.optionalKey(LaidPaperTypeSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BusinessItemResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LayingBody: t.procedure
    .output(Schema.toStandardSchemaV1(LayingBodyResourceCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Procedure: t.procedure
    .output(Schema.toStandardSchemaV1(ProcedureResourceCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProcedureId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProcedureDetailsResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProposedNegativeStatutoryInstrument: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(Schema.String),
          RecommendedForProcedureChange: Schema.optionalKey(Schema.Boolean),
          DepartmentId: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          LayingBodyId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{8}$/)),
          ),
          Skip: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          Take: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProposedNegativeStatutoryInstrumentResourceCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProposedNegativeStatutoryInstrumentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProposedNegativeStatutoryInstrumentResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItems: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BusinessItemResourceCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatutoryInstrument: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(Schema.String),
          StatutoryInstrumentType: Schema.optionalKey(StatutoryInstrumentTypeSchema),
          ScheduledDebate: Schema.optionalKey(Schema.Boolean),
          MotionToStop: Schema.optionalKey(Schema.Boolean),
          ConcernsRaisedByCommittee: Schema.optionalKey(Schema.Boolean),
          ParliamentaryProcessConcluded: Schema.optionalKey(ParliamentaryProcessSchema),
          DepartmentId: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          LayingBodyId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{8}$/)),
          ),
          House: Schema.optionalKey(HouseSchema),
          Skip: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          Take: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StatutoryInstrumentResourceCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatutoryInstrumentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(StatutoryInstrumentResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatutoryInstrumentIdBusinessItems: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BusinessItemResourceCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
