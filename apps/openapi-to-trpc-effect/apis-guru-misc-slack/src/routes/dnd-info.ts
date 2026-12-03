import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const dndInfoRouter = t.router({
  getDndInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            dnd_enabled: Schema.Boolean,
            next_dnd_end_ts: Schema.Number.check(Schema.isInt()),
            next_dnd_start_ts: Schema.Number.check(Schema.isInt()),
            ok: DefsOkTrueSchema,
            snooze_enabled: Schema.optionalKey(Schema.Boolean),
            snooze_endtime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            snooze_remaining: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'dnd_enabled',
                  'next_dnd_end_ts',
                  'next_dnd_start_ts',
                  'ok',
                  'snooze_enabled',
                  'snooze_endtime',
                  'snooze_remaining',
                ].includes(key),
              ),
            ),
          )
          .annotate({ description: 'Schema for successful response from dnd.info method' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
