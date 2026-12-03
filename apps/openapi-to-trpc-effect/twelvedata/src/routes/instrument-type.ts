import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetInstrumentType200ResponseSchema } from '../components'

const t = initTRPC.create()

export const instrumentTypeRouter = t.router({
  getInstrumentType: t.procedure
    .output(Schema.toStandardSchemaV1(GetInstrumentType200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
