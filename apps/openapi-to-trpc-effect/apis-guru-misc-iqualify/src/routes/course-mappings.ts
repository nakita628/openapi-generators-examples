import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const courseMappingsRouter = t.router({
  getCourseMappings: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCourseMappingsExternalcourseExternalCourseId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ externalCourseId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCourseMappingsOfferingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCourseMappingsOfferingIdExternalCourseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, externalCourseId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCourseMappingsOfferingIdExternalCourseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, externalCourseId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
