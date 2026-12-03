import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  RemoteConnectionCreationRequestSchema,
  RemoteConnectionSchema,
  RemoteConnectionsSchema,
} from '../components'

const t = initTRPC.create()

export const remotesRouter = t.router({
  getRemotes: t.procedure
    .input(
      z.object({
        orgID: z.string(),
        name: z.string().exactOptional(),
        remoteURL: z.url().exactOptional(),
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
    .input(z.object({ remoteID: z.string() }))
    .output(RemoteConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRemotesRemoteID: t.procedure.input(z.object({ remoteID: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRemotesRemoteID: t.procedure
    .input(
      z.object({
        remoteID: z.string(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        remoteURL: z.url().exactOptional(),
        remoteAPIToken: z.string().exactOptional(),
        remoteOrgID: z.string().exactOptional(),
        allowInsecureTLS: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(RemoteConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
