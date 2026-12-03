import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ClientPutSchema, ClientResponseSchema, ClientsResponseSchema } from '../components'

const t = initTRPC.create()

export const clientsRouter = t.router({
  getClientsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ClientResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClientsId: t.procedure
    .input(z.object({ id: z.string(), client: ClientPutSchema }))
    .output(ClientResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClientsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ClientResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchClientsId: t.procedure
    .input(z.object({ id: z.string(), client: ClientPutSchema }))
    .output(ClientResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClientsIdVerify: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ClientResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClientsIdUnverify: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ClientResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClients: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
        firezone_id: z.string().exactOptional(),
        actor_id: z.uuid().exactOptional(),
        online: z.boolean().exactOptional(),
        last_seen_before: z.iso.datetime({ offset: true }).exactOptional(),
        last_seen_after: z.iso.datetime({ offset: true }).exactOptional(),
        client_type: z.enum(['headless', 'gui', 'apple', 'android']).exactOptional(),
      }),
    )
    .output(ClientsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
