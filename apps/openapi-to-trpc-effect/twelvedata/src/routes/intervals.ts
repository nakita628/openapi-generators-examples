import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetIntervals200ResponseSchema } from '../components'

const t = initTRPC.create()

export const intervalsRouter = t.router({
  getIntervals: t.procedure
    .output(Schema.toStandardSchemaV1(GetIntervals200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
