import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        id: z.array(z.string()).exactOptional(),
        after: z.string().exactOptional(),
        per_page: z.int().max(200).default(50).exactOptional(),
        verification_type: VerificationTypeSchema.exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(VerificationSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVerificationsVerificationId: t.procedure
    .input(z.object({ verification_id: VerificationIdSchema }))
    .output(z.object({ data: VerificationSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
