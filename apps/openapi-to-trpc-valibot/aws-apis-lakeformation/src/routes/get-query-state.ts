import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetQueryStateResponseSchema } from '../components'

const t = initTRPC.create()

export const GetQueryStateRouter = t.router({
  postGetQueryState: t.procedure
    .input(
      v.object({
        QueryId: v.pipe(
          v.pipe(v.string(), v.codePoints(36)),
          v.description('The ID of the plan query operation.'),
        ),
      }),
    )
    .output(GetQueryStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
