import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListResourcePoliciesResultSchema } from '../components'

const t = initTRPC.create()

export const ListResourcePoliciesRouter = t.router({
  postListResourcePolicies: t.procedure
    .input(v.partial(v.object({ NextToken: v.string() })))
    .output(ListResourcePoliciesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
