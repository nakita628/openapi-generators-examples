import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  IdSchema,
  LabelSchema,
  NameSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
} from '../components'

const t = initTRPC.create()

export const labelsRouter = t.router({
  getLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          length: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          ordering: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['-changed'] }),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(PaginationCountSchema),
          length: Schema.optionalKey(PaginationLengthSchema),
          page: Schema.optionalKey(PaginationPageSchema),
          page_total: Schema.optionalKey(PaginationPageTotalSchema),
          results: Schema.optionalKey(
            Schema.Array(LabelSchema).annotate({ description: 'label objects.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLabels: t.procedure
    .input(Schema.toStandardSchemaV1(LabelSchema))
    .output(Schema.toStandardSchemaV1(LabelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })))
    .output(Schema.toStandardSchemaV1(LabelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLabelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: IdSchema, name: Schema.optionalKey(NameSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLabelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: IdSchema, name: Schema.optionalKey(NameSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
