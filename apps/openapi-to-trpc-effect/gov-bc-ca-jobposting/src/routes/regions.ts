import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegionSchema } from '../components'

const t = initTRPC.create()

export const regionsRouter = t.router({
  getRegions: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(RegionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
