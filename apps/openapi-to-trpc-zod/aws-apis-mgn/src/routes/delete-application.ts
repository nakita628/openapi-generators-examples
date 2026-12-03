import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteApplicationRouter = t.router({
  postDeleteApplication: t.procedure
    .input(
      z.object({
        applicationID: z
          .string()
          .regex(/^app-[0-9a-zA-Z]{17}$/)
          .length(21)
          .meta({ description: 'Application ID.' }),
      }),
    )
    .output(DeleteApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
