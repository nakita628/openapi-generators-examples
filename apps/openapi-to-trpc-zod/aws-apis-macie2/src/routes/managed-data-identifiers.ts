import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListManagedDataIdentifiersResponseSchema } from '../components'

const t = initTRPC.create()

export const managedDataIdentifiersRouter = t.router({
  postManagedDataIdentifiersList: t.procedure
    .input(z.object({ nextToken: z.string().exactOptional() }))
    .output(ListManagedDataIdentifiersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
