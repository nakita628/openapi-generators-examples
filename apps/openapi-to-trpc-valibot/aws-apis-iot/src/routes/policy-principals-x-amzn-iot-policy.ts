import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListPolicyPrincipalsResponseSchema } from '../components'

const t = initTRPC.create()

export const policyPrincipalsXAmznIotPolicyRouter = t.router({
  getPolicyPrincipalsXAmznIotPolicy: t.procedure
    .input(
      v.partial(
        v.object({
          marker: v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
          pageSize: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          isAscendingOrder: v.boolean(),
        }),
      ),
    )
    .output(ListPolicyPrincipalsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
