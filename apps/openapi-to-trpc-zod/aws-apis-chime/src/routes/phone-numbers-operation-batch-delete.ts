import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BatchDeletePhoneNumberResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const phoneNumbersOperationBatchDeleteRouter = t.router({
  postPhoneNumbersOperationBatchDelete: t.procedure
    .input(
      z.object({
        operation: z.literal('batch-delete'),
        PhoneNumberIds: z
          .array(StringSchema)
          .min(1)
          .meta({ description: 'List of phone number IDs.' }),
      }),
    )
    .output(BatchDeletePhoneNumberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
