import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OperatingSystemListSchema } from '../components'

const t = initTRPC.create()

export const operatingSystemsRouter = t.router({
  getOperatingSystems: t.procedure
    .output(Schema.toStandardSchemaV1(OperatingSystemListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
