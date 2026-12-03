import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRegionsResponseSchema } from '../components'

const t = initTRPC.create()

export const regionsRouter = t.router({
  getRegions: t.procedure.output(Schema.toStandardSchemaV1(GetRegionsResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
