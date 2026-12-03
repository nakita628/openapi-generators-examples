import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ThreeDSecureSchema } from '../components'

const t = initTRPC.create()

export const _3dsecureRouter = t.router({
  get3dsecure: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
      }),
    )
    .output(z.array(ThreeDSecureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3dsecure: t.procedure
    .input(ThreeDSecureSchema)
    .output(ThreeDSecureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3dsecureId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(ThreeDSecureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
