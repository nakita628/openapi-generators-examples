import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TypesAcknowledgedResponseBaseSchema, TypesDurationSchema } from '../components'

const t = initTRPC.create()

export const encryptionRouter = t.router({
  postEncryptionReset: t.procedure
    .input(
      z.object({
        accept_data_loss: z.boolean(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
