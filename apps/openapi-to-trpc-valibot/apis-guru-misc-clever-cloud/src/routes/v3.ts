import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3LogsAppId: t.procedure.input(v.object({ appId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV3LogsAppIdDrains: t.procedure.input(v.object({ appId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV3LogsAppIdDrains: t.procedure.input(v.object({ appId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV3LogsAppIdDrainsIdOrUrl: t.procedure.input(v.object({ appId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV3LogsAppIdDrainsIdOrUrl: t.procedure
    .input(v.object({ appId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3LogsAppIdLogsChunked: t.procedure.input(v.object({ appId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV3LogsAppIdLogsSocket: t.procedure.input(v.object({ appId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
