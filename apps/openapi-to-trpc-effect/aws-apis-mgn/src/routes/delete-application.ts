import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteApplicationRouter = t.router({
  postDeleteApplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationID: Schema.String.check(
            Schema.isPattern(/^app-[0-9a-zA-Z]{17}$/),
            Schema.makeFilter((input) => [...input].length === 21, {
              expected: 'a string of 21 characters',
            }),
          ).annotate({ description: 'Application ID.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
