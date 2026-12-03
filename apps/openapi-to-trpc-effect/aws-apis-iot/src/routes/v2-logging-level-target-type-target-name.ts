import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const v2LoggingLevelTargetTypeTargetNameRouter = t.router({
  deleteV2LoggingLevelTargetTypeTargetName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          targetType: Schema.Literals([
            'DEFAULT',
            'THING_GROUP',
            'CLIENT_ID',
            'SOURCE_IP',
            'PRINCIPAL_ID',
          ]),
          targetName: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
