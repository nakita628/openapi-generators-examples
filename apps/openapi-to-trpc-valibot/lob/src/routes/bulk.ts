import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IntlVerificationsPayloadSchema,
  IntlVerificationsSchema,
  MultipleComponentsSchema,
  UsVerificationsSchema,
} from '../components'

const t = initTRPC.create()

export const bulkRouter = t.router({
  postBulkUsVerifications: t.procedure
    .input(
      v.object({
        case: v.optional(v.picklist(['upper', 'proper']), 'upper'),
        addresses: v.pipe(v.array(MultipleComponentsSchema), v.minLength(1), v.maxLength(20)),
      }),
    )
    .output(UsVerificationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkIntlVerifications: t.procedure
    .input(IntlVerificationsPayloadSchema)
    .output(IntlVerificationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
