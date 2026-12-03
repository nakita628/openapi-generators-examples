import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GroupSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const groupsInfoRouter = t.router({
  postGroupsInfo: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the group.' }) }))
    .output(
      z.object({
        data: GroupSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
