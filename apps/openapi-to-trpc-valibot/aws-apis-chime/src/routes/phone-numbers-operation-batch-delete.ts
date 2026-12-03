import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BatchDeletePhoneNumberResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const phoneNumbersOperationBatchDeleteRouter = t.router({
  postPhoneNumbersOperationBatchDelete: t.procedure
    .input(
      v.object({
        operation: v.literal('batch-delete'),
        PhoneNumberIds: v.pipe(
          v.pipe(v.array(StringSchema), v.minLength(1)),
          v.description('List of phone number IDs.'),
        ),
      }),
    )
    .output(BatchDeletePhoneNumberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
