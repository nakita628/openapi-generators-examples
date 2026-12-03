import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionStartActivityStreamRouter = t.router({
  getActionStartActivityStream: t.procedure
    .input(
      z.object({
        ResourceArn: z.string(),
        Mode: z.enum(['sync', 'async']),
        KmsKeyId: z.string(),
        ApplyImmediately: z.boolean().exactOptional(),
        EngineNativeAuditFieldsIncluded: z.boolean().exactOptional(),
        Action: z.literal('StartActivityStream'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartActivityStream: t.procedure
    .input(z.object({ Action: z.literal('StartActivityStream'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
