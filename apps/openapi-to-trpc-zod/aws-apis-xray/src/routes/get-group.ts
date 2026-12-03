import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetGroupResultSchema } from '../components'

const t = initTRPC.create()

export const GetGroupRouter = t.router({
  postGetGroup: t.procedure
    .input(
      z.object({
        GroupName: z
          .string()
          .min(1)
          .max(32)
          .meta({ description: 'The case-sensitive name of the group.' })
          .exactOptional(),
        GroupARN: z
          .string()
          .min(1)
          .max(400)
          .meta({ description: 'The ARN of the group that was generated on creation.' })
          .exactOptional(),
      }),
    )
    .output(GetGroupResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
