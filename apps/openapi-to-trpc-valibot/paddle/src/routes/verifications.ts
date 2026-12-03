import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  MetaSchema,
  PaginatedMetaSchema,
  VerificationIdSchema,
  VerificationSchema,
  VerificationTypeSchema,
} from '../components'

const t = initTRPC.create()

export const verificationsRouter = t.router({
  getVerifications: t.procedure
    .input(
      v.object({
        id: v.optional(v.array(v.string())),
        after: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200)), 50),
        verification_type: v.optional(VerificationTypeSchema),
        order_by: v.optional(v.string(), 'id[DESC]'),
      }),
    )
    .output(v.object({ data: v.array(VerificationSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVerificationsVerificationId: t.procedure
    .input(v.object({ verification_id: VerificationIdSchema }))
    .output(v.object({ data: VerificationSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
