import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApplicationApprovedEventSchema, ApplicationDeniedEventSchema } from '../components'

const t = initTRPC.create()

export const potentiallyUndefinedFormDataRouter = t.router({
  postPotentiallyUndefinedFormData: t.procedure
    .input(
      v.union([
        v.intersect([
          ApplicationApprovedEventSchema,
          v.object({ event_type: v.literal('application_approved') }),
        ]),
        v.intersect([
          ApplicationDeniedEventSchema,
          v.object({ event_type: v.literal('application_denied') }),
        ]),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
