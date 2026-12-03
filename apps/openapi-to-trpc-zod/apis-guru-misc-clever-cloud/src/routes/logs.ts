import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogsDrains: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putLogsDrainsDrainId: t.procedure.input(z.object({ drainId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLogsLogsChunkedAppId: t.procedure
    .input(z.object({ appId: z.string(), download: z.boolean().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsLogsSocketAppId: t.procedure
    .input(
      z.object({
        appId: z.string(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        filter: z.string().exactOptional(),
        deployment_id: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsAppId: t.procedure
    .input(
      z.object({
        appId: z.string(),
        limit: z.int32().exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        filter: z.string().exactOptional(),
        deployment_id: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsAppIdDrains: t.procedure.input(z.object({ appId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLogsAppIdDrains: t.procedure.input(z.object({ appId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLogsAppIdDrainsIdOrUrl: t.procedure.input(z.object({ appId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteLogsAppIdDrainsIdOrUrl: t.procedure.input(z.object({ appId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLogsAppIdSse: t.procedure.input(z.object({ appId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
