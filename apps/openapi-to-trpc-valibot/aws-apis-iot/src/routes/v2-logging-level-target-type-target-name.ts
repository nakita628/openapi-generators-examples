import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const v2LoggingLevelTargetTypeTargetNameRouter = t.router({
  deleteV2LoggingLevelTargetTypeTargetName: t.procedure
    .input(
      v.object({
        targetType: v.picklist([
          'DEFAULT',
          'THING_GROUP',
          'CLIENT_ID',
          'SOURCE_IP',
          'PRINCIPAL_ID',
        ]),
        targetName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
