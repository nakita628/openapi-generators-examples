import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RemoteServerConfigurationFileEntitySchema, RemoteServerEntitySchema } from '../components'

const t = initTRPC.create()

export const remoteServersRouter = t.router({
  getRemoteServers: t.procedure
    .input(z.object({ cursor: z.string().exactOptional(), per_page: z.int32().exactOptional() }))
    .output(z.array(RemoteServerEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRemoteServers: t.procedure.output(RemoteServerEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRemoteServersId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(RemoteServerEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRemoteServersId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRemoteServersId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(RemoteServerEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRemoteServersIdConfigurationFile: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(RemoteServerConfigurationFileEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRemoteServersIdConfigurationFile: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(RemoteServerConfigurationFileEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
