import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchUpdatePhoneNumberResponseSchema,
  UpdatePhoneNumberRequestItemSchema,
} from '../components'

const t = initTRPC.create()

export const phoneNumbersOperationBatchUpdateRouter = t.router({
  postPhoneNumbersOperationBatchUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          operation: Schema.Literal('batch-update'),
          UpdatePhoneNumberRequestItems: Schema.Array(UpdatePhoneNumberRequestItemSchema).annotate({
            description:
              'The request containing the phone number IDs and product types or calling names to update.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchUpdatePhoneNumberResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
