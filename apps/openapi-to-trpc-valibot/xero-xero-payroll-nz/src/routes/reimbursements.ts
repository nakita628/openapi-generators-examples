import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ReimbursementObjectSchema, ReimbursementSchema, ReimbursementsSchema } from '../components'

const t = initTRPC.create()

export const ReimbursementsRouter = t.router({
  getReimbursements: t.procedure
    .input(v.partial(v.object({ page: v.pipe(v.number(), v.integer()) })))
    .output(ReimbursementsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReimbursements: t.procedure
    .input(ReimbursementSchema)
    .output(ReimbursementObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReimbursementsReimbursementID: t.procedure
    .input(
      v.object({
        ReimbursementID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ReimbursementObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
