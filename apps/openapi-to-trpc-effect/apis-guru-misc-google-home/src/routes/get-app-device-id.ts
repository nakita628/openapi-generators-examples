import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AppDeviceIDRequestSchema, Example11Schema } from '../components'

const t = initTRPC.create()

export const getAppDeviceIdRouter = t.router({
  postGetAppDeviceId: t.procedure
    .input(Schema.toStandardSchemaV1(AppDeviceIDRequestSchema))
    .output(Schema.toStandardSchemaV1(Example11Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
