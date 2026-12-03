import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OsDevicesSchema } from '../components'

const t = initTRPC.create()

export const devicesRouter = t.router({
  getDevices: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ os: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(OsDevicesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
