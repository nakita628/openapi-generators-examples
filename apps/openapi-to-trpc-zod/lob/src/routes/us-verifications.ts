import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UsVerificationSchema, UsVerificationsWritableSchema } from '../components'

const t = initTRPC.create()

export const usVerificationsRouter = t.router({
  postUsVerifications: t.procedure
    .input(
      z.object({
        case: z.enum(['upper', 'proper']).default('upper').exactOptional(),
        body: UsVerificationsWritableSchema,
      }),
    )
    .output(UsVerificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
