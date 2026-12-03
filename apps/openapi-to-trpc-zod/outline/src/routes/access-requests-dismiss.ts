import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccessRequestSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const accessRequestsDismissRouter = t.router({
  postAccessRequestsDismiss: t.procedure
    .input(
      z.object({ id: z.uuid().meta({ description: 'Unique identifier for the access request.' }) }),
    )
    .output(
      z.object({
        data: AccessRequestSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
