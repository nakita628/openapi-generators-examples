import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SchemasTrainingResponseSchema } from '../components'

const t = initTRPC.create()

export const trainingsRouter = t.router({
  getTrainings: t.procedure
    .output(
      z.object({
        next: z
          .string()
          .nullable()
          .meta({ description: 'URL to the next page of results' })
          .exactOptional(),
        previous: z
          .string()
          .nullable()
          .meta({ description: 'URL to the previous page of results' })
          .exactOptional(),
        results: z.array(SchemasTrainingResponseSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrainingsTrainingId: t.procedure
    .input(z.object({ training_id: z.string() }))
    .output(SchemasTrainingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrainingsTrainingIdCancel: t.procedure
    .input(z.object({ training_id: z.string() }))
    .output(SchemasTrainingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
