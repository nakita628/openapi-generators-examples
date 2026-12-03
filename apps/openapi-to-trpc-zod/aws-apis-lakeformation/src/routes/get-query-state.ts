import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetQueryStateResponseSchema } from '../components'

const t = initTRPC.create()

export const GetQueryStateRouter = t.router({
  postGetQueryState: t.procedure
    .input(
      z.object({
        QueryId: z.string().length(36).meta({ description: 'The ID of the plan query operation.' }),
      }),
    )
    .output(GetQueryStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
