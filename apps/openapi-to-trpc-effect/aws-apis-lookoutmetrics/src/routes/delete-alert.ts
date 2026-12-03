import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAlertResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteAlertRouter = t.router({
  postDeleteAlert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AlertArn: Schema.String.check(
            Schema.isPattern(/arn:([a-z\d-]+):.*:.*:.*:.+/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ARN of the alert to delete.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteAlertResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
