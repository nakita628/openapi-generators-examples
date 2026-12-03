import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeAlertResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeAlertRouter = t.router({
  postDescribeAlert: t.procedure
    .input(
      v.object({
        AlertArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The ARN of the alert to describe.'),
        ),
      }),
    )
    .output(DescribeAlertResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
