import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EventListSchema,
  EventSchema,
  InterconnectionModeSchema,
  InterconnectionPortListSchema,
  InterconnectionPortSchema,
  InterconnectionSchema,
  VirtualCircuitCreateInputSchema,
  VirtualCircuitListSchema,
  VirtualCircuitSchema,
} from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnectionsConnectionId: t.procedure
    .input(
      z.object({
        connection_id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(InterconnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsConnectionId: t.procedure
    .input(
      z.object({
        connection_id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        contact_email: z.string().exactOptional(),
        description: z.string().exactOptional(),
        mode: InterconnectionModeSchema.exactOptional(),
        name: z.string().exactOptional(),
        redundancy: z
          .string()
          .meta({
            description:
              "Updating from 'redundant' to 'primary' will remove a secondary port, while updating from 'primary' to 'redundant' will add one.",
          })
          .exactOptional(),
        tags: z.array(z.string()).exactOptional(),
      }),
    )
    .output(InterconnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsConnectionId: t.procedure
    .input(
      z.object({
        connection_id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(InterconnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsConnectionIdEvents: t.procedure
    .input(
      z.object({
        connection_id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        page: z.int32().min(1).max(100000).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
      }),
    )
    .output(EventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsConnectionIdPorts: t.procedure
    .input(z.object({ connection_id: z.uuid() }))
    .output(InterconnectionPortListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsConnectionIdVirtualCircuits: t.procedure
    .input(z.object({ connection_id: z.uuid() }))
    .output(VirtualCircuitListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsConnectionIdPortsId: t.procedure
    .input(
      z.object({
        connection_id: z.uuid(),
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(InterconnectionPortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsConnectionIdPortsIdEvents: t.procedure
    .input(
      z.object({
        connection_id: z.uuid(),
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        page: z.int32().min(1).max(100000).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
      }),
    )
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsConnectionIdPortsPortIdVirtualCircuits: t.procedure
    .input(
      z.object({
        connection_id: z.uuid(),
        port_id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(VirtualCircuitListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsConnectionIdPortsPortIdVirtualCircuits: t.procedure
    .input(
      z.object({
        connection_id: z.uuid(),
        port_id: z.uuid(),
        body: VirtualCircuitCreateInputSchema,
      }),
    )
    .output(VirtualCircuitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
