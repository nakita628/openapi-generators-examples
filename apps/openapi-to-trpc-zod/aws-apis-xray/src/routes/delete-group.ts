import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteGroupResultSchema } from '../components'

const t = initTRPC.create()

export const DeleteGroupRouter = t.router({
  postDeleteGroup: t.procedure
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
    .output(DeleteGroupResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
