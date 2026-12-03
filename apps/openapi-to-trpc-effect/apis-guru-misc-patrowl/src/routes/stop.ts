import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApiResponseSchema } from '../components'

const t = initTRPC.create()

export const stopRouter = t.router({
  getStopScanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ scanId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
