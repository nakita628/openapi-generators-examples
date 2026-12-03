import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetSystemInfoResponseSchema } from '../components'

const t = initTRPC.create()

export const systemInfoRouter = t.router({
  getSystemInfo: t.procedure
    .output(Schema.toStandardSchemaV1(GetSystemInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
