import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { Client2Schema, ClientSchema } from '../components'

const t = initTRPC.create()

export const clientsRouter = t.router({
  getClients: t.procedure
    .input(
      v.object({
        paginated: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 10),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(v.array(ClientSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientsVerify: t.procedure
    .input(
      v.strictObject({
        token: v.pipe(v.string(), v.description('A JWT that represents the active client.')),
      }),
    )
    .output(ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClientsClientId: t.procedure
    .input(v.object({ client_id: v.string() }))
    .output(ClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientsClientIdRevoke: t.procedure
    .input(v.object({ client_id: v.string() }))
    .output(Client2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
