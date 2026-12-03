import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PortalSessionSchema } from '../components'

const t = initTRPC.create()

export const portalSessionsRouter = t.router({
  postPortalSessions: t.procedure
    .output(
      z
        .object({
          portal_session: PortalSessionSchema.meta({
            description: 'Resource object representing portal_session\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortalSessionsPortalSessionIdActivate: t.procedure
    .input(z.object({ 'portal-session-id': z.string() }))
    .output(
      z
        .object({
          portal_session: PortalSessionSchema.meta({
            description: 'Resource object representing portal_session\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortalSessionsPortalSessionIdLogout: t.procedure
    .input(z.object({ 'portal-session-id': z.string() }))
    .output(
      z
        .object({
          portal_session: PortalSessionSchema.meta({
            description: 'Resource object representing portal_session\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortalSessionsPortalSessionId: t.procedure
    .input(z.object({ 'portal-session-id': z.string() }))
    .output(
      z
        .object({
          portal_session: PortalSessionSchema.meta({
            description: 'Resource object representing portal_session\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
