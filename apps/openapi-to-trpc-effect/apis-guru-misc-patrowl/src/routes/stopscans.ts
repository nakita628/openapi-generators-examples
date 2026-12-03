import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApiResponseSchema } from '../components'

const t = initTRPC.create()

export const stopscansRouter = t.router({
  getStopscans: t.procedure.output(Schema.toStandardSchemaV1(ApiResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
