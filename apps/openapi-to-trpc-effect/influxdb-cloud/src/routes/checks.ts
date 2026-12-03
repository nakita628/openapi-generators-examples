import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CheckSchema,
  ChecksSchema,
  FluxResponseSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  PostCheckSchema,
} from '../components'

const t = initTRPC.create()

export const checksRouter = t.router({
  getChecks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          orgID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChecksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChecks: t.procedure
    .input(Schema.toStandardSchemaV1(PostCheckSchema))
    .output(Schema.toStandardSchemaV1(CheckSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecksCheckID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ checkID: Schema.String })))
    .output(Schema.toStandardSchemaV1(CheckSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecksCheckID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ checkID: Schema.String, body: CheckSchema })))
    .output(Schema.toStandardSchemaV1(CheckSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChecksCheckID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ checkID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChecksCheckID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          checkID: Schema.String,
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecksCheckIDLabels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ checkID: Schema.String })))
    .output(Schema.toStandardSchemaV1(LabelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChecksCheckIDLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          checkID: Schema.String,
          labelID: Schema.String.annotate({
            description: 'A label ID.\nSpecifies the label to attach.\n',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChecksCheckIDLabelsLabelID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ checkID: Schema.String, labelID: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecksCheckIDQuery: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ checkID: Schema.String })))
    .output(Schema.toStandardSchemaV1(FluxResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
