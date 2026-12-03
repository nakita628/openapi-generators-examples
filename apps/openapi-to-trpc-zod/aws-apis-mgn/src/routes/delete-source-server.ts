import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteSourceServerResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteSourceServerRouter = t.router({
  postDeleteSourceServer: t.procedure
    .input(
      z.object({
        sourceServerID: z
          .string()
          .regex(/^s-[0-9a-zA-Z]{17}$/)
          .length(19)
          .meta({ description: 'Request to delete Source Server from service by Server ID.' }),
      }),
    )
    .output(DeleteSourceServerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
