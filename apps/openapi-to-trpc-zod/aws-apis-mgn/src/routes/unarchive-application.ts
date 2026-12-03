import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApplicationSchema } from '../components'

const t = initTRPC.create()

export const UnarchiveApplicationRouter = t.router({
  postUnarchiveApplication: t.procedure
    .input(
      z.object({
        applicationID: z
          .string()
          .regex(/^app-[0-9a-zA-Z]{17}$/)
          .length(21)
          .meta({ description: 'Application ID.' }),
      }),
    )
    .output(ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
