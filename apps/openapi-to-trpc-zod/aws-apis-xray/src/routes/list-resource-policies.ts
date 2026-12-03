import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListResourcePoliciesResultSchema } from '../components'

const t = initTRPC.create()

export const ListResourcePoliciesRouter = t.router({
  postListResourcePolicies: t.procedure
    .input(z.object({ NextToken: z.string().exactOptional() }))
    .output(ListResourcePoliciesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
