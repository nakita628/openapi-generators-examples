import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ClientSchema, FileSchema } from '../components'

const t = initTRPC.create()

export const clientsRouter = t.router({
  getClients: t.procedure
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(
      z.object({
        clients: z.array(ClientSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClients: t.procedure
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClientsIdClient: t.procedure
    .input(z.object({ id_client: z.int(), expand: z.string().exactOptional() }))
    .output(ClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClientsIdClient: t.procedure
    .input(z.object({ id_client: z.int(), expand: z.string().exactOptional() }))
    .output(ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClientsIdClient: t.procedure
    .input(z.object({ id_client: z.int(), expand: z.string().exactOptional() }))
    .output(ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientsIdClientLogo: t.procedure
    .input(z.object({ id_client: z.int(), expand: z.string().exactOptional() }))
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClientsIdClientLogo: t.procedure
    .input(z.object({ id_client: z.int(), expand: z.string().exactOptional() }))
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
