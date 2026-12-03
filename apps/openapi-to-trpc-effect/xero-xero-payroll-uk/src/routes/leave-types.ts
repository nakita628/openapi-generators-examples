import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LeaveTypeObjectSchema, LeaveTypeSchema, LeaveTypesSchema } from '../components'

const t = initTRPC.create()

export const LeaveTypesRouter = t.router({
  getLeaveTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ActiveOnly: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeaveTypesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLeaveTypes: t.procedure
    .input(Schema.toStandardSchemaV1(LeaveTypeSchema))
    .output(Schema.toStandardSchemaV1(LeaveTypeObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaveTypesLeaveTypeID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ LeaveTypeID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeaveTypeObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
