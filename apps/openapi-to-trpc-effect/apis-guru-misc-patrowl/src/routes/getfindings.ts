import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FindingsSchema } from '../components'

const t = initTRPC.create()

export const getfindingsRouter = t.router({
  getGetfindingsScanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ scanId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(FindingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
