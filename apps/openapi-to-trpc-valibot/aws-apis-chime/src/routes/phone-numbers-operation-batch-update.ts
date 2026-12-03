import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BatchUpdatePhoneNumberResponseSchema,
  UpdatePhoneNumberRequestItemSchema,
} from '../components'

const t = initTRPC.create()

export const phoneNumbersOperationBatchUpdateRouter = t.router({
  postPhoneNumbersOperationBatchUpdate: t.procedure
    .input(
      v.object({
        operation: v.literal('batch-update'),
        UpdatePhoneNumberRequestItems: v.pipe(
          v.array(UpdatePhoneNumberRequestItemSchema),
          v.description(
            'The request containing the phone number IDs and product types or calling names to update.',
          ),
        ),
      }),
    )
    .output(BatchUpdatePhoneNumberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
