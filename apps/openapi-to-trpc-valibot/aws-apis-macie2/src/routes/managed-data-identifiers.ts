import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListManagedDataIdentifiersResponseSchema } from '../components'

const t = initTRPC.create()

export const managedDataIdentifiersRouter = t.router({
  postManagedDataIdentifiersList: t.procedure
    .input(v.partial(v.object({ nextToken: v.string() })))
    .output(ListManagedDataIdentifiersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
