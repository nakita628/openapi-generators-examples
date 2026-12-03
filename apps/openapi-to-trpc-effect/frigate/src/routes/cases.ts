import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ExportCaseCreateBodySchema,
  ExportCaseModelSchema,
  GenericResponseSchema,
} from '../components'

const t = initTRPC.create()

export const casesRouter = t.router({
  getCases: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ExportCaseModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCases: t.procedure
    .input(Schema.toStandardSchemaV1(ExportCaseCreateBodySchema))
    .output(Schema.toStandardSchemaV1(ExportCaseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCasesCaseId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ case_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ExportCaseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCasesCaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          case_id: Schema.String,
          delete_exports: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCasesCaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          case_id: Schema.String,
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({ description: 'Updated friendly name of the export case' }),
          ),
          description: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Updated description of the export case',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCasesCaseIdDownload: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ case_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
