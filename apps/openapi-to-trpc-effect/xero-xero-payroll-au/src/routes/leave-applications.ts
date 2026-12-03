import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LeaveApplicationSchema, LeaveApplicationsSchema } from '../components'

const t = initTRPC.create()

export const LeaveApplicationsRouter = t.router({
  getLeaveApplications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeaveApplicationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLeaveApplications: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(LeaveApplicationSchema)))
    .output(Schema.toStandardSchemaV1(LeaveApplicationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaveApplicationsV2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeaveApplicationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaveApplicationsLeaveApplicationID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LeaveApplicationID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeaveApplicationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLeaveApplicationsLeaveApplicationID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LeaveApplicationID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          body: Schema.Array(LeaveApplicationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeaveApplicationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLeaveApplicationsLeaveApplicationIDApprove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LeaveApplicationID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeaveApplicationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLeaveApplicationsLeaveApplicationIDReject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LeaveApplicationID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeaveApplicationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
