import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeAlertResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeAlertRouter = t.router({
  postDescribeAlert: t.procedure
    .input(
      z.object({
        AlertArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The ARN of the alert to describe.' }),
      }),
    )
    .output(DescribeAlertResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
