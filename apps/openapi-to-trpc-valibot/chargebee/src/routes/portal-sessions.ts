import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PortalSessionSchema } from '../components'

const t = initTRPC.create()

export const portalSessionsRouter = t.router({
  postPortalSessions: t.procedure
    .output(
      v.pipe(
        v.object({
          portal_session: v.pipe(
            PortalSessionSchema,
            v.description('Resource object representing portal_session\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortalSessionsPortalSessionIdActivate: t.procedure
    .input(v.object({ 'portal-session-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          portal_session: v.pipe(
            PortalSessionSchema,
            v.description('Resource object representing portal_session\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortalSessionsPortalSessionIdLogout: t.procedure
    .input(v.object({ 'portal-session-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          portal_session: v.pipe(
            PortalSessionSchema,
            v.description('Resource object representing portal_session\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortalSessionsPortalSessionId: t.procedure
    .input(v.object({ 'portal-session-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          portal_session: v.pipe(
            PortalSessionSchema,
            v.description('Resource object representing portal_session\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
