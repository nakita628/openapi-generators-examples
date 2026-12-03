import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(DebugReplayStartBodySchema)
    .output(DebugReplayStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDebugReplayStartFromExport: t.procedure
    .input(DebugReplayStartFromExportBodySchema)
    .output(DebugReplayStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDebugReplayStatus: t.procedure.output(DebugReplayStatusResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDebugReplayStop: t.procedure.output(DebugReplayStopResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
