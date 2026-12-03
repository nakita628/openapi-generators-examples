import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { CommitteeMeetingDetailSchema, CommitteeMeetingSchema } from '../components'

const t = initTRPC.create()

export const committeeMeetingRouter = t.router({
  getCommitteeMeeting: t.procedure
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
    .output(Schema.toStandardSchemaV1(CommitteeMeetingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeMeetingCongress: t.procedure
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
    .output(Schema.toStandardSchemaV1(CommitteeMeetingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeMeetingCongressChamber: t.procedure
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
    .output(Schema.toStandardSchemaV1(CommitteeMeetingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeMeetingCongressChamberEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          congress: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(119),
          ),
          chamber: Schema.Literals(['house', 'senate', 'joint']),
          eventId: Schema.String,
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommitteeMeetingDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
