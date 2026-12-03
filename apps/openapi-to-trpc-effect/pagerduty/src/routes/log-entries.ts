import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  AcknowledgeLogEntrySchema,
  AnnotateLogEntrySchema,
  AssignLogEntrySchema,
  DelegateLogEntrySchema,
  EscalateLogEntrySchema,
  ExhaustEscalationPathLogEntrySchema,
  NotifyLogEntrySchema,
  PaginationSchema,
  ReachAckLimitLogEntrySchema,
  ReachTriggerLimitLogEntrySchema,
  RepeatEscalationPathLogEntrySchema,
  ResolveLogEntrySchema,
  SnoozeLogEntrySchema,
  TriggerLogEntrySchema,
  UnacknowledgeLogEntrySchema,
  UrgencyChangeLogEntrySchema,
} from '../components'

const t = initTRPC.create()

export const logEntriesRouter = t.router({
  getLogEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          time_zone: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          is_overview: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          'include[]': Schema.optionalKey(
            Schema.Literals(['incidents', 'services', 'channels', 'teams']),
          ),
          'team_ids[]': Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = PaginationSchema
          const M1 = Schema.Struct({
            log_entries: Schema.Array(
              Schema.Union([
                AcknowledgeLogEntrySchema,
                AnnotateLogEntrySchema,
                AssignLogEntrySchema,
                DelegateLogEntrySchema,
                EscalateLogEntrySchema,
                ExhaustEscalationPathLogEntrySchema,
                NotifyLogEntrySchema,
                ReachAckLimitLogEntrySchema,
                ReachTriggerLimitLogEntrySchema,
                RepeatEscalationPathLogEntrySchema,
                ResolveLogEntrySchema,
                SnoozeLogEntrySchema,
                TriggerLogEntrySchema,
                UnacknowledgeLogEntrySchema,
                UrgencyChangeLogEntrySchema,
              ]),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogEntriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time_zone: Schema.optionalKey(Schema.String),
          id: Schema.String,
          'include[]': Schema.optionalKey(
            Schema.Literals(['incidents', 'services', 'channels', 'teams']),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          log_entry: Schema.Union([
            AcknowledgeLogEntrySchema,
            AnnotateLogEntrySchema,
            AssignLogEntrySchema,
            DelegateLogEntrySchema,
            EscalateLogEntrySchema,
            ExhaustEscalationPathLogEntrySchema,
            NotifyLogEntrySchema,
            ReachAckLimitLogEntrySchema,
            ReachTriggerLimitLogEntrySchema,
            RepeatEscalationPathLogEntrySchema,
            ResolveLogEntrySchema,
            SnoozeLogEntrySchema,
            TriggerLogEntrySchema,
            UnacknowledgeLogEntrySchema,
            UrgencyChangeLogEntrySchema,
          ]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLogEntriesIdChannel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          channel: Schema.Struct({
            details: Schema.String.annotate({ description: 'New channel details' }),
            type: Schema.Literals(['web_trigger', 'mobile']).annotate({
              description: 'Channel type. Cannot be changed and must match the present value.',
            }),
          }).annotate({ description: 'The parameters to update.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
