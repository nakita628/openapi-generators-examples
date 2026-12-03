import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListPolicyPrincipalsResponseSchema } from '../components'

const t = initTRPC.create()

export const policyPrincipalsXAmznIotPolicyRouter = t.router({
  getPolicyPrincipalsXAmznIotPolicy: t.procedure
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
    .output(ListPolicyPrincipalsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
