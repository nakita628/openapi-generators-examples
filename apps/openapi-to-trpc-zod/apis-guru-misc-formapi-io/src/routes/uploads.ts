import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const uploadsRouter = t.router({
  getUploadsPresign: t.procedure
    .output(
      z.strictObject({
        fields: z.strictObject({
          key: z.string(),
          policy: z.string(),
          'x-amz-algorithm': z.string(),
          'x-amz-credential': z.string(),
          'x-amz-date': z.string(),
          'x-amz-signature': z.string(),
        }),
        headers: z.object({}),
        method: z.literal('post').exactOptional(),
        url: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
