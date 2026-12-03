import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const internalRouter = t.router({
  getInternalFolderPaths: t.procedure
    .output(
      z
        .record(z.string(), z.array(z.array(z.string())))
        .meta({ description: 'Map of folder type name to list of path entries' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternalLogs: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInternalLogsRaw: t.procedure
    .output(
      z.object({
        entries: z
          .array(
            z.object({
              m: z.string().meta({ description: 'Message' }).exactOptional(),
              t: z.number().meta({ description: 'Timestamp' }).exactOptional(),
            }),
          )
          .exactOptional(),
        size: z
          .object({ cols: z.int().exactOptional(), rows: z.int().exactOptional() })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInternalLogsSubscribe: t.procedure
    .input(
      z.object({
        clientId: z.string().meta({ description: 'WebSocket client ID' }),
        enabled: z
          .boolean()
          .meta({ description: 'Enable or disable log streaming for this client' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
