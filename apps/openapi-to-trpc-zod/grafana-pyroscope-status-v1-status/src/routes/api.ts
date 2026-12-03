import { initTRPC, TRPCError } from '@trpc/server'
import { GoogleApiHttpBodySchema, StatusV1GetBuildInfoResponseSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1StatusBuildinfo: t.procedure.output(StatusV1GetBuildInfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1StatusConfig: t.procedure.output(GoogleApiHttpBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1StatusConfigDefault: t.procedure.output(GoogleApiHttpBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1StatusConfigDiff: t.procedure.output(GoogleApiHttpBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
