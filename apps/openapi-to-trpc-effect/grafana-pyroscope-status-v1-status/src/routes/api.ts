import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GoogleApiHttpBodySchema, StatusV1GetBuildInfoResponseSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1StatusBuildinfo: t.procedure
    .output(Schema.toStandardSchemaV1(StatusV1GetBuildInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatusConfig: t.procedure
    .output(Schema.toStandardSchemaV1(GoogleApiHttpBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatusConfigDefault: t.procedure
    .output(Schema.toStandardSchemaV1(GoogleApiHttpBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatusConfigDiff: t.procedure
    .output(Schema.toStandardSchemaV1(GoogleApiHttpBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
