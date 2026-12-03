import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DedicatedIPPOSTSchema, DedicatedIPSchema } from '../components'

const t = initTRPC.create()

export const dedicatedIpsRouter = t.router({
  getDedicatedIps: t.procedure
    .input(v.object({ ownerId: v.string(), environmentId: v.optional(v.string()) }))
    .output(v.array(DedicatedIPSchema))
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
    .input(v.object({ dedicatedIpId: v.string() }))
    .output(DedicatedIPSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDedicatedIpsDedicatedIpId: t.procedure
    .input(v.object({ dedicatedIpId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDedicatedIpsDedicatedIpId: t.procedure
    .input(
      v.object({
        dedicatedIpId: v.string(),
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        environmentIds: v.optional(v.array(v.string())),
      }),
    )
    .output(DedicatedIPSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
