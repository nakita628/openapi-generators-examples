import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BelegSchema } from '../components'

const t = initTRPC.create()

export const belegeRouter = t.router({
  getBelegeBelegUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ belegUuid: Schema.String })))
    .output(Schema.toStandardSchemaV1(BelegSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
