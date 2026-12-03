import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EventSchema, VirtualCircuitSchema, VirtualCircuitUpdateInputSchema } from '../components'

const t = initTRPC.create()

export const virtualCircuitsRouter = t.router({
  getVirtualCircuitsIdEvents: t.procedure
    .input(
      z.object({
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
  getVirtualCircuitsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(VirtualCircuitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVirtualCircuitsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        body: VirtualCircuitUpdateInputSchema,
      }),
    )
    .output(VirtualCircuitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVirtualCircuitsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(VirtualCircuitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
