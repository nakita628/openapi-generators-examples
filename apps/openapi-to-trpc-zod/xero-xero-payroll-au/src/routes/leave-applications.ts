import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LeaveApplicationSchema, LeaveApplicationsSchema } from '../components'

const t = initTRPC.create()

export const LeaveApplicationsRouter = t.router({
  getLeaveApplications: t.procedure
    .input(
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z.int().exactOptional(),
      }),
    )
    .output(LeaveApplicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLeaveApplications: t.procedure
    .input(z.array(LeaveApplicationSchema))
    .output(LeaveApplicationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaveApplicationsV2: t.procedure
    .input(
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z.int().exactOptional(),
      }),
    )
    .output(LeaveApplicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaveApplicationsLeaveApplicationID: t.procedure
    .input(
      z.object({
        LeaveApplicationID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    )
    .output(LeaveApplicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLeaveApplicationsLeaveApplicationID: t.procedure
    .input(
      z.object({
        LeaveApplicationID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        body: z.array(LeaveApplicationSchema),
      }),
    )
    .output(LeaveApplicationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLeaveApplicationsLeaveApplicationIDApprove: t.procedure
    .input(
      z.object({
        LeaveApplicationID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    )
    .output(LeaveApplicationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLeaveApplicationsLeaveApplicationIDReject: t.procedure
    .input(
      z.object({
        LeaveApplicationID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    )
    .output(LeaveApplicationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
