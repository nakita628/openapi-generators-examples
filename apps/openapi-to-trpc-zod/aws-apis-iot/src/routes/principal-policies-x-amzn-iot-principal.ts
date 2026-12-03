import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListPrincipalPoliciesResponseSchema } from '../components'

const t = initTRPC.create()

export const principalPoliciesXAmznIotPrincipalRouter = t.router({
  getPrincipalPoliciesXAmznIotPrincipal: t.procedure
    .input(
      z.object({
        marker: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .max(1024)
          .exactOptional(),
        pageSize: z.int().min(1).max(250).exactOptional(),
        isAscendingOrder: z.boolean().exactOptional(),
      }),
    )
    .output(ListPrincipalPoliciesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
