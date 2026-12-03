import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const uploadsRouter = t.router({
  getUploadsPresign: t.procedure
    .output(
      v.strictObject({
        fields: v.strictObject({
          key: v.string(),
          policy: v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-date': v.string(),
          'x-amz-signature': v.string(),
        }),
        headers: v.object({}),
        method: v.optional(v.literal('post')),
        url: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
