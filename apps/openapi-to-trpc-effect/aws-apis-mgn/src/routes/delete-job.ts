import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteJobResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteJobRouter = t.router({
  postDeleteJob: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobID: Schema.String.check(
            Schema.isPattern(/^mgnjob-[0-9a-zA-Z]{17}$/),
            Schema.makeFilter((input) => [...input].length === 24, {
              expected: 'a string of 24 characters',
            }),
          ).annotate({ description: 'Request to delete Job from service by Job ID.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
