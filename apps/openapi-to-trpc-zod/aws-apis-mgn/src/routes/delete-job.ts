import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteJobResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteJobRouter = t.router({
  postDeleteJob: t.procedure
    .input(
      z.object({
        jobID: z
          .string()
          .regex(/^mgnjob-[0-9a-zA-Z]{17}$/)
          .length(24)
          .meta({ description: 'Request to delete Job from service by Job ID.' }),
      }),
    )
    .output(DeleteJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
