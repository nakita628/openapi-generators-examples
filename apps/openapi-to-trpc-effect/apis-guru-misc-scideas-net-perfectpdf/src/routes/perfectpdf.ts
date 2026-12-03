import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PerfectpdfApiBodySchema } from '../components'

const t = initTRPC.create()

export const perfectpdfRouter = t.router({
  postPerfectpdfApi: t.procedure
    .input(Schema.toStandardSchemaV1(PerfectpdfApiBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
