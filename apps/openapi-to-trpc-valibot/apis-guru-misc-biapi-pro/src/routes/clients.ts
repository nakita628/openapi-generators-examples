import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ClientSchema, FileSchema } from '../components'

const t = initTRPC.create()

export const clientsRouter = t.router({
  getClients: t.procedure
    .input(v.partial(v.object({ expand: v.string() })))
    .output(
      v.object({
        clients: v.array(ClientSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClients: t.procedure
    .input(v.partial(v.object({ expand: v.string() })))
    .output(ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClientsIdClient: t.procedure
    .input(v.object({ id_client: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }))
    .output(ClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClientsIdClient: t.procedure
    .input(v.object({ id_client: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }))
    .output(ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClientsIdClient: t.procedure
    .input(v.object({ id_client: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }))
    .output(ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientsIdClientLogo: t.procedure
    .input(v.object({ id_client: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }))
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClientsIdClientLogo: t.procedure
    .input(v.object({ id_client: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }))
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
