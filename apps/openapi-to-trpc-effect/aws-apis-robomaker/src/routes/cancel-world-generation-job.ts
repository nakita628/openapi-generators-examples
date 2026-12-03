import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CancelWorldGenerationJobResponseSchema } from '../components'

const t = initTRPC.create()

export const cancelWorldGenerationJobRouter = t.router({
  postCancelWorldGenerationJob: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job: Schema.String.check(
            Schema.isPattern(/arn:.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1224, {
              expected: 'a string of at most 1224 characters',
            }),
          ).annotate({
            description: 'The Amazon Resource Name (arn) of the world generator job to cancel.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CancelWorldGenerationJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
