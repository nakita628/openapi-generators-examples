import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IndustrySchema } from '../components'

const t = initTRPC.create()

export const IndustriesRouter = t.router({
  getIndustries: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(IndustrySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
