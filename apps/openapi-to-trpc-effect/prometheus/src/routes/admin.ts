import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CleanTombstonesOutputBodySchema,
  DeleteSeriesOutputBodySchema,
  SnapshotOutputBodySchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  putAdminTsdbDeleteSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'match[]': Schema.Array(Schema.String),
          start: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'RFC3339 timestamp.' }),
              Schema.Number.annotate({ description: 'Unix timestamp in seconds.' }),
            ]).annotate({
              description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.',
            }),
          ),
          end: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'RFC3339 timestamp.' }),
              Schema.Number.annotate({ description: 'Unix timestamp in seconds.' }),
            ]).annotate({
              description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteSeriesOutputBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminTsdbDeleteSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'match[]': Schema.Array(Schema.String),
          start: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'RFC3339 timestamp.' }),
              Schema.Number.annotate({ description: 'Unix timestamp in seconds.' }),
            ]).annotate({
              description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.',
            }),
          ),
          end: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'RFC3339 timestamp.' }),
              Schema.Number.annotate({ description: 'Unix timestamp in seconds.' }),
            ]).annotate({
              description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteSeriesOutputBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminTsdbCleanTombstones: t.procedure
    .output(Schema.toStandardSchemaV1(CleanTombstonesOutputBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminTsdbCleanTombstones: t.procedure
    .output(Schema.toStandardSchemaV1(CleanTombstonesOutputBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminTsdbSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ skip_head: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(SnapshotOutputBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminTsdbSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ skip_head: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(SnapshotOutputBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
