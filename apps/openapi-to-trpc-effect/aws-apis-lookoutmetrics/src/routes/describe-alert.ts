import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeAlertResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeAlertRouter = t.router({
  postDescribeAlert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AlertArn: Schema.String.check(
            Schema.isPattern(/arn:([a-z\d-]+):.*:.*:.*:.+/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ARN of the alert to describe.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeAlertResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
