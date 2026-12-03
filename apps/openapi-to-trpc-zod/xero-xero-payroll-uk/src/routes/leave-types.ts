import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LeaveTypeObjectSchema, LeaveTypeSchema, LeaveTypesSchema } from '../components'

const t = initTRPC.create()

export const LeaveTypesRouter = t.router({
  getLeaveTypes: t.procedure
    .input(z.object({ page: z.int().exactOptional(), ActiveOnly: z.boolean().exactOptional() }))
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
    .input(z.object({ LeaveTypeID: z.uuid() }))
    .output(LeaveTypeObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
