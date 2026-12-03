import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const triggersRouter = t.router({
  getTriggersStatusCameraName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ camera_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
