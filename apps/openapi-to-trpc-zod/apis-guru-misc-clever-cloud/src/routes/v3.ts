import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3LogsAppId: t.procedure.input(z.object({ appId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV3LogsAppIdDrains: t.procedure.input(z.object({ appId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV3LogsAppIdDrains: t.procedure.input(z.object({ appId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV3LogsAppIdDrainsIdOrUrl: t.procedure.input(z.object({ appId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV3LogsAppIdDrainsIdOrUrl: t.procedure
    .input(z.object({ appId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3LogsAppIdLogsChunked: t.procedure.input(z.object({ appId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV3LogsAppIdLogsSocket: t.procedure.input(z.object({ appId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
