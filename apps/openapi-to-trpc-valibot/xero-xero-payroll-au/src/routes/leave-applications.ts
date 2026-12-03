import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LeaveApplicationSchema, LeaveApplicationsSchema } from '../components'

const t = initTRPC.create()

export const LeaveApplicationsRouter = t.router({
  getLeaveApplications: t.procedure
    .input(
      v.partial(
        v.object({ where: v.string(), order: v.string(), page: v.pipe(v.number(), v.integer()) }),
      ),
    )
    .output(LeaveApplicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLeaveApplications: t.procedure
    .input(v.array(LeaveApplicationSchema))
    .output(LeaveApplicationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaveApplicationsV2: t.procedure
    .input(
      v.partial(
        v.object({ where: v.string(), order: v.string(), page: v.pipe(v.number(), v.integer()) }),
      ),
    )
    .output(LeaveApplicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaveApplicationsLeaveApplicationID: t.procedure
    .input(
      v.object({
        LeaveApplicationID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    )
    .output(LeaveApplicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLeaveApplicationsLeaveApplicationID: t.procedure
    .input(
      v.object({
        LeaveApplicationID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        body: v.array(LeaveApplicationSchema),
      }),
    )
    .output(LeaveApplicationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLeaveApplicationsLeaveApplicationIDApprove: t.procedure
    .input(
      v.object({
        LeaveApplicationID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    )
    .output(LeaveApplicationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLeaveApplicationsLeaveApplicationIDReject: t.procedure
    .input(
      v.object({
        LeaveApplicationID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    )
    .output(LeaveApplicationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
