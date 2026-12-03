import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v2LoggingLevelTargetTypeTargetNameRouter = t.router({
  deleteV2LoggingLevelTargetTypeTargetName: t.procedure
    .input(
      z.object({
        targetType: z.enum(['DEFAULT', 'THING_GROUP', 'CLIENT_ID', 'SOURCE_IP', 'PRINCIPAL_ID']),
        targetName: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
