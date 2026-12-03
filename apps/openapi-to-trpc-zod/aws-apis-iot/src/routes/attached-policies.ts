import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAttachedPoliciesResponseSchema } from '../components'

const t = initTRPC.create()

export const attachedPoliciesRouter = t.router({
  postAttachedPoliciesTarget: t.procedure
    .input(
      z.object({
        target: z.string(),
        recursive: z.boolean().exactOptional(),
        marker: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .max(1024)
          .exactOptional(),
        pageSize: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListAttachedPoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
