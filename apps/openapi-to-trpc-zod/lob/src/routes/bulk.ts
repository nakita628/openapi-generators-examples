import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        case: z.enum(['upper', 'proper']).default('upper').exactOptional(),
        addresses: z.array(MultipleComponentsSchema).min(1).max(20),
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
