import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetWorkUnitsResponseSchema } from '../components'

const t = initTRPC.create()

export const GetWorkUnitsRouter = t.router({
  postGetWorkUnits: t.procedure
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        QueryId: z.string().length(36).meta({ description: 'The ID of the plan query operation.' }),
      }),
    )
    .output(GetWorkUnitsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
