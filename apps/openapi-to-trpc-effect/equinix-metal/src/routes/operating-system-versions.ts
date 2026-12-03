import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OperatingSystemListSchema } from '../components'

const t = initTRPC.create()

export const operatingSystemVersionsRouter = t.router({
  getOperatingSystemVersions: t.procedure
    .output(Schema.toStandardSchemaV1(OperatingSystemListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
