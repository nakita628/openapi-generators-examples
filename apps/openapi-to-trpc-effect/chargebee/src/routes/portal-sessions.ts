import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PortalSessionSchema } from '../components'

const t = initTRPC.create()

export const portalSessionsRouter = t.router({
  postPortalSessions: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portal_session: PortalSessionSchema.annotate({
            description: 'Resource object representing portal_session\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortalSessionsPortalSessionIdActivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'portal-session-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portal_session: PortalSessionSchema.annotate({
            description: 'Resource object representing portal_session\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortalSessionsPortalSessionIdLogout: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'portal-session-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portal_session: PortalSessionSchema.annotate({
            description: 'Resource object representing portal_session\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortalSessionsPortalSessionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'portal-session-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portal_session: PortalSessionSchema.annotate({
            description: 'Resource object representing portal_session\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
