import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApplicationApprovedEventSchema, ApplicationDeniedEventSchema } from '../components'

const t = initTRPC.create()

export const potentiallyUndefinedFormDataRouter = t.router({
  postPotentiallyUndefinedFormData: t.procedure
    .input(
      z.xor([
        z.intersection(
          ApplicationApprovedEventSchema,
          z.object({ event_type: z.literal('application_approved') }),
        ),
        z.intersection(
          ApplicationDeniedEventSchema,
          z.object({ event_type: z.literal('application_denied') }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
