import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CancelWorldExportJobResponseSchema } from '../components'

const t = initTRPC.create()

export const cancelWorldExportJobRouter = t.router({
  postCancelWorldExportJob: t.procedure
    .input(
      z.object({
        job: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({
            description: 'The Amazon Resource Name (arn) of the world export job to cancel.',
          }),
      }),
    )
    .output(CancelWorldExportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
