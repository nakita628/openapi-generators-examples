import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CancelWorldExportJobResponseSchema } from '../components'

const t = initTRPC.create()

export const cancelWorldExportJobRouter = t.router({
  postCancelWorldExportJob: t.procedure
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
            description: 'The Amazon Resource Name (arn) of the world export job to cancel.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CancelWorldExportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
