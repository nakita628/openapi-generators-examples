import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UsVerificationSchema, UsVerificationsWritableSchema } from '../components'

const t = initTRPC.create()

export const usVerificationsRouter = t.router({
  postUsVerifications: t.procedure
    .input(
      v.object({
        case: v.optional(v.picklist(['upper', 'proper']), 'upper'),
        body: UsVerificationsWritableSchema,
      }),
    )
    .output(UsVerificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
