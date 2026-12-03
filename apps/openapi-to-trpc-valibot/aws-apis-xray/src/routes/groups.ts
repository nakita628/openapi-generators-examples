import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetGroupsResultSchema } from '../components'

const t = initTRPC.create()

export const GroupsRouter = t.router({
  postGroups: t.procedure
    .input(v.partial(v.object({ NextToken: v.string() })))
    .output(GetGroupsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
