import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const DeleteVcenterClientRouter = t.router({
  postDeleteVcenterClient: t.procedure
    .input(
      z.object({
        vcenterClientID: z
          .string()
          .regex(/^vcc-[0-9a-zA-Z]{17}$/)
          .length(21)
          .meta({ description: 'ID of resource to be deleted.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
