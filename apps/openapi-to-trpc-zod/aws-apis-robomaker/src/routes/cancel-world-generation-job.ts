import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CancelWorldGenerationJobResponseSchema } from '../components'

const t = initTRPC.create()

export const cancelWorldGenerationJobRouter = t.router({
  postCancelWorldGenerationJob: t.procedure
    .input(
      z.object({
        job: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({
            description: 'The Amazon Resource Name (arn) of the world generator job to cancel.',
          }),
      }),
    )
    .output(CancelWorldGenerationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
