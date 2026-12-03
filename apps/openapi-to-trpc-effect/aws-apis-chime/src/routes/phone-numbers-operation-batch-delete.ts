import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchDeletePhoneNumberResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const phoneNumbersOperationBatchDeleteRouter = t.router({
  postPhoneNumbersOperationBatchDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          operation: Schema.Literal('batch-delete'),
          PhoneNumberIds: Schema.Array(StringSchema)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'List of phone number IDs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchDeletePhoneNumberResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
