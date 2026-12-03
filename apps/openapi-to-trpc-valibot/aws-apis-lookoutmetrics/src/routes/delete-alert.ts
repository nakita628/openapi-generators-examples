import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteAlertResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteAlertRouter = t.router({
  postDeleteAlert: t.procedure
    .input(
      v.object({
        AlertArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The ARN of the alert to delete.'),
        ),
      }),
    )
    .output(DeleteAlertResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
