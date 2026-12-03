import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BatchUpdatePhoneNumberResponseSchema,
  UpdatePhoneNumberRequestItemSchema,
} from '../components'

export const postPhoneNumbersOperationBatchUpdate = os
  .route({
    method: 'POST',
    path: '/phone-numbers#operation=batch-update',
    description:
      '<p>Updates phone number product types or calling names. You can update one attribute at a time for each <code>UpdatePhoneNumberRequestItem</code>. For example, you can update the product type or the calling name.</p> <p>For toll-free numbers, you cannot use the Amazon Chime Business Calling product type. For numbers outside the U.S., you must use the Amazon Chime SIP Media Application Dial-In product type.</p> <p>Updates to outbound calling names can take up to 72 hours to complete. Pending updates to outbound calling names must be complete before you can request another update.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
