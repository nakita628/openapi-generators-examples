import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EndpointGetIndustriesSchema } from '../components'

const t = initTRPC.create()

export const industriesRouter = t.router({
  getIndustries: t.procedure
    .output(Schema.toStandardSchemaV1(EndpointGetIndustriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
