import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CommitteeBillsSchema,
  CommitteeDetailSchema,
  CommitteeHouseCommunicationSchema,
  CommitteeNominationsSchema,
  CommitteeReportsSchema,
  CommitteeSenateCommunicationSchema,
  CommitteesSchema,
} from '../components'

const t = initTRPC.create()

export const committeeRouter = t.router({
  getCommittee: t.procedure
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
    .output(Schema.toStandardSchemaV1(CommitteesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chamber: Schema.Literals(['house', 'senate', 'joint']),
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
    .output(Schema.toStandardSchemaV1(CommitteesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCongress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          congress: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(119),
          ),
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
    .output(Schema.toStandardSchemaV1(CommitteesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCongressChamber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          congress: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(119),
          ),
          chamber: Schema.Literals(['house', 'senate', 'joint']),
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
    .output(Schema.toStandardSchemaV1(CommitteesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamberCommitteeCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chamber: Schema.Literals(['house', 'senate', 'joint']),
          committeeCode: Schema.String,
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommitteeDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCongressChamberCommitteeCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          congress: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(119),
          ),
          chamber: Schema.Literals(['house', 'senate', 'joint']),
          committeeCode: Schema.String,
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommitteeDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamberCommitteeCodeBills: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chamber: Schema.Literals(['house', 'senate', 'joint']),
          committeeCode: Schema.String,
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
    .output(Schema.toStandardSchemaV1(CommitteeBillsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamberCommitteeCodeReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chamber: Schema.Literals(['house', 'senate', 'joint']),
          committeeCode: Schema.String,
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
    .output(Schema.toStandardSchemaV1(CommitteeReportsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamberCommitteeCodeNominations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chamber: Schema.Literals(['house', 'senate', 'joint']),
          committeeCode: Schema.String,
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommitteeNominationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamberCommitteeCodeHouseCommunication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chamber: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('house'))),
          committeeCode: Schema.String,
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommitteeHouseCommunicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamberCommitteeCodeSenateCommunication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chamber: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('senate'))),
          committeeCode: Schema.String,
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommitteeSenateCommunicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
