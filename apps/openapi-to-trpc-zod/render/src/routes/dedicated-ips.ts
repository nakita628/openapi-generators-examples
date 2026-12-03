import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DedicatedIPPOSTSchema, DedicatedIPSchema } from '../components'

const t = initTRPC.create()

export const dedicatedIpsRouter = t.router({
  getDedicatedIps: t.procedure
    .input(z.object({ ownerId: z.string(), environmentId: z.string().exactOptional() }))
    .output(z.array(DedicatedIPSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDedicatedIps: t.procedure
    .input(DedicatedIPPOSTSchema)
    .output(DedicatedIPSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDedicatedIpsDedicatedIpId: t.procedure
    .input(z.object({ dedicatedIpId: z.string() }))
    .output(DedicatedIPSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDedicatedIpsDedicatedIpId: t.procedure
    .input(z.object({ dedicatedIpId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDedicatedIpsDedicatedIpId: t.procedure
    .input(
      z.object({
        dedicatedIpId: z.string(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        environmentIds: z.array(z.string()).exactOptional(),
      }),
    )
    .output(DedicatedIPSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
