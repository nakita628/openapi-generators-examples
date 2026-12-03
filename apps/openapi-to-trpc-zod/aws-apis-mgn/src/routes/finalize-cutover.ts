import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SourceServerSchema } from '../components'

const t = initTRPC.create()

export const FinalizeCutoverRouter = t.router({
  postFinalizeCutover: t.procedure
    .input(
      z.object({
        sourceServerID: z
          .string()
          .regex(/^s-[0-9a-zA-Z]{17}$/)
          .length(19)
          .meta({ description: 'Request to finalize Cutover by Source Server ID.' }),
      }),
    )
    .output(SourceServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
