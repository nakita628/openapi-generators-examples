import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const internalRouter = t.router({
  getInternalFolderPaths: t.procedure
    .output(
      v.pipe(
        v.record(v.string(), v.array(v.array(v.string()))),
        v.description('Map of folder type name to list of path entries'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternalLogs: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInternalLogsRaw: t.procedure
    .output(
      v.partial(
        v.object({
          entries: v.array(
            v.partial(
              v.object({
                m: v.pipe(v.string(), v.description('Message')),
                t: v.pipe(v.number(), v.description('Timestamp')),
              }),
            ),
          ),
          size: v.partial(
            v.object({
              cols: v.pipe(v.number(), v.integer()),
              rows: v.pipe(v.number(), v.integer()),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInternalLogsSubscribe: t.procedure
    .input(
      v.object({
        clientId: v.pipe(v.string(), v.description('WebSocket client ID')),
        enabled: v.pipe(
          v.boolean(),
          v.description('Enable or disable log streaming for this client'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
