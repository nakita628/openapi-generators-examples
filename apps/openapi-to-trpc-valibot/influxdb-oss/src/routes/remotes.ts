import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  RemoteConnectionCreationRequestSchema,
  RemoteConnectionSchema,
  RemoteConnectionsSchema,
} from '../components'

const t = initTRPC.create()

export const remotesRouter = t.router({
  getRemotes: t.procedure
    .input(
      v.object({
        orgID: v.string(),
        name: v.optional(v.string()),
        remoteURL: v.optional(v.pipe(v.string(), v.url())),
      }),
    )
    .output(RemoteConnectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRemotes: t.procedure
    .input(RemoteConnectionCreationRequestSchema)
    .output(RemoteConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRemotesRemoteID: t.procedure
    .input(v.object({ remoteID: v.string() }))
    .output(RemoteConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRemotesRemoteID: t.procedure.input(v.object({ remoteID: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRemotesRemoteID: t.procedure
    .input(
      v.object({
        remoteID: v.string(),
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        remoteURL: v.optional(v.pipe(v.string(), v.url())),
        remoteAPIToken: v.optional(v.string()),
        remoteOrgID: v.optional(v.string()),
        allowInsecureTLS: v.optional(v.boolean(), false),
      }),
    )
    .output(RemoteConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
