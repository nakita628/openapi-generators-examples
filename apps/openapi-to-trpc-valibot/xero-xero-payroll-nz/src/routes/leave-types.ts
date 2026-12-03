import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LeaveTypeObjectSchema, LeaveTypeSchema, LeaveTypesSchema } from '../components'

const t = initTRPC.create()

export const LeaveTypesRouter = t.router({
  getLeaveTypes: t.procedure
    .input(v.partial(v.object({ page: v.pipe(v.number(), v.integer()), ActiveOnly: v.boolean() })))
    .output(LeaveTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLeaveTypes: t.procedure
    .input(LeaveTypeSchema)
    .output(LeaveTypeObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaveTypesLeaveTypeID: t.procedure
    .input(
      v.object({
        LeaveTypeID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(LeaveTypeObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
