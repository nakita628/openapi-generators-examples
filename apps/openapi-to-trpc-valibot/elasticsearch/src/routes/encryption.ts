import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TypesAcknowledgedResponseBaseSchema, TypesDurationSchema } from '../components'

const t = initTRPC.create()

export const encryptionRouter = t.router({
  postEncryptionReset: t.procedure
    .input(
      v.object({
        accept_data_loss: v.boolean(),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
