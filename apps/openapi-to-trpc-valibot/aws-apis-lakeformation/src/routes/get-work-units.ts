import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetWorkUnitsResponseSchema } from '../components'

const t = initTRPC.create()

export const GetWorkUnitsRouter = t.router({
  postGetWorkUnits: t.procedure
    .input(
      v.object({
        PageSize: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        QueryId: v.pipe(
          v.pipe(v.string(), v.codePoints(36)),
          v.description('The ID of the plan query operation.'),
        ),
      }),
    )
    .output(GetWorkUnitsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
