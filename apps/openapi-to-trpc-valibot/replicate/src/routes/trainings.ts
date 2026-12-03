import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SchemasTrainingResponseSchema } from '../components'

const t = initTRPC.create()

export const trainingsRouter = t.router({
  getTrainings: t.procedure
    .output(
      v.partial(
        v.object({
          next: v.pipe(v.nullable(v.string()), v.description('URL to the next page of results')),
          previous: v.pipe(
            v.nullable(v.string()),
            v.description('URL to the previous page of results'),
          ),
          results: v.array(SchemasTrainingResponseSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrainingsTrainingId: t.procedure
    .input(v.object({ training_id: v.string() }))
    .output(SchemasTrainingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrainingsTrainingIdCancel: t.procedure
    .input(v.object({ training_id: v.string() }))
    .output(SchemasTrainingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
