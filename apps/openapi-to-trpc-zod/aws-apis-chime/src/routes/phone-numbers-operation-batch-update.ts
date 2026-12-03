import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BatchUpdatePhoneNumberResponseSchema,
  UpdatePhoneNumberRequestItemSchema,
} from '../components'

const t = initTRPC.create()

export const phoneNumbersOperationBatchUpdateRouter = t.router({
  postPhoneNumbersOperationBatchUpdate: t.procedure
    .input(
      z.object({
        operation: z.literal('batch-update'),
        UpdatePhoneNumberRequestItems: z
          .array(UpdatePhoneNumberRequestItemSchema)
          .meta({
            description:
              'The request containing the phone number IDs and product types or calling names to update.',
          }),
      }),
    )
    .output(BatchUpdatePhoneNumberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
