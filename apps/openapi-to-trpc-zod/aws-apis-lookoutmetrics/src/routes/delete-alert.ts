import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteAlertResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteAlertRouter = t.router({
  postDeleteAlert: t.procedure
    .input(
      z.object({
        AlertArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The ARN of the alert to delete.' }),
      }),
    )
    .output(DeleteAlertResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
