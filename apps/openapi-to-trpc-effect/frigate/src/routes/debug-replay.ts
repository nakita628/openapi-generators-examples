import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DebugReplayStartBodySchema,
  DebugReplayStartFromExportBodySchema,
  DebugReplayStartResponseSchema,
  DebugReplayStatusResponseSchema,
  DebugReplayStopResponseSchema,
} from '../components'

const t = initTRPC.create()

export const debugReplayRouter = t.router({
  postDebugReplayStart: t.procedure
    .input(Schema.toStandardSchemaV1(DebugReplayStartBodySchema))
    .output(Schema.toStandardSchemaV1(DebugReplayStartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDebugReplayStartFromExport: t.procedure
    .input(Schema.toStandardSchemaV1(DebugReplayStartFromExportBodySchema))
    .output(Schema.toStandardSchemaV1(DebugReplayStartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDebugReplayStatus: t.procedure
    .output(Schema.toStandardSchemaV1(DebugReplayStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDebugReplayStop: t.procedure
    .output(Schema.toStandardSchemaV1(DebugReplayStopResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
