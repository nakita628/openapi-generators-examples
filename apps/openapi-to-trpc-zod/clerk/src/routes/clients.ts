import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { Client2Schema, ClientSchema } from '../components'

const t = initTRPC.create()

export const clientsRouter = t.router({
  getClients: t.procedure
    .input(
      z.object({
        paginated: z.boolean().exactOptional(),
        limit: z.int().min(1).max(500).default(10).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(z.array(ClientSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientsVerify: t.procedure
    .input(
      z.strictObject({
        token: z.string().meta({ description: 'A JWT that represents the active client.' }),
      }),
    )
    .output(ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClientsClientId: t.procedure
    .input(z.object({ client_id: z.string() }))
    .output(ClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientsClientIdRevoke: t.procedure
    .input(z.object({ client_id: z.string() }))
    .output(Client2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
