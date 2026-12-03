import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ActionsSchema,
  AmendmentsSchema,
  BillDetailSchema,
  BillSchema,
  BillSummariesSchema,
  CoSponsorSchema,
  CommitteeSchema,
  RelatedBillsSchema,
  SubjectsSchema,
  TextSchema,
  TitlesSchema,
} from '../components'

const t = initTRPC.create()

export const billRouter = t.router({
  getBill: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          fromDateTime: Schema.optionalKey(Schema.String),
          toDateTime: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          congress: Schema.Number.check(Schema.isInt32()),
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          fromDateTime: Schema.optionalKey(Schema.String),
          toDateTime: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          congress: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(119),
          ),
          billType: Schema.Literals([
            'hr',
            's',
            'hjres',
            'sjres',
            'hconres',
            'sconres',
            'hres',
            'sres',
          ]),
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          fromDateTime: Schema.optionalKey(Schema.String),
          toDateTime: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          congress: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(119),
          ),
          billType: Schema.Literals([
            'hr',
            's',
            'hjres',
            'sjres',
            'hconres',
            'sconres',
            'hres',
            'sres',
          ]),
          billNumber: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          fromDateTime: Schema.optionalKey(Schema.String),
          toDateTime: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          congress: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(119),
          ),
          billType: Schema.Literals([
            'hr',
            's',
            'hjres',
            'sjres',
            'hconres',
            'sconres',
            'hres',
            'sres',
          ]),
          billNumber: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          fromDateTime: Schema.optionalKey(Schema.String),
          toDateTime: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberAmendments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          congress: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(119),
          ),
          billType: Schema.Literals([
            'hr',
            's',
            'hjres',
            'sjres',
            'hconres',
            'sconres',
            'hres',
            'sres',
          ]),
          billNumber: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          fromDateTime: Schema.optionalKey(Schema.String),
          toDateTime: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AmendmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberCommittees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          congress: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(119),
          ),
          billType: Schema.Literals([
            'hr',
            's',
            'hjres',
            'sjres',
            'hconres',
            'sconres',
            'hres',
            'sres',
          ]),
          billNumber: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommitteeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberCosponsors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          congress: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(119),
          ),
          billType: Schema.Literals([
            'hr',
            's',
            'hjres',
            'sjres',
            'hconres',
            'sconres',
            'hres',
            'sres',
          ]),
          billNumber: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          fromDateTime: Schema.optionalKey(Schema.String),
          toDateTime: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoSponsorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberRelatedbills: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          congress: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(119),
          ),
          billType: Schema.Literals([
            'hr',
            's',
            'hjres',
            'sjres',
            'hconres',
            'sconres',
            'hres',
            'sres',
          ]),
          billNumber: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RelatedBillsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberSubjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          congress: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(119),
          ),
          billType: Schema.Literals([
            'hr',
            's',
            'hjres',
            'sjres',
            'hconres',
            'sconres',
            'hres',
            'sres',
          ]),
          billNumber: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          fromDateTime: Schema.optionalKey(Schema.String),
          toDateTime: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubjectsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberSummaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          congress: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(119),
          ),
          billType: Schema.Literals([
            'hr',
            's',
            'hjres',
            'sjres',
            'hconres',
            'sconres',
            'hres',
            'sres',
          ]),
          billNumber: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillSummariesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          congress: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(119),
          ),
          billType: Schema.Literals([
            'hr',
            's',
            'hjres',
            'sjres',
            'hconres',
            'sconres',
            'hres',
            'sres',
          ]),
          billNumber: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TextSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberTitles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          congress: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(119),
          ),
          billType: Schema.Literals([
            'hr',
            's',
            'hjres',
            'sjres',
            'hconres',
            'sconres',
            'hres',
            'sres',
          ]),
          billNumber: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          fromDateTime: Schema.optionalKey(Schema.String),
          toDateTime: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TitlesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
