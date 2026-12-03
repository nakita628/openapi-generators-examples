import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PolicyCreateRequestSchema,
  PolicyListResponseSchema,
  PolicyResponseSchema,
  PolicyUpdateParamsSchema,
} from '../components'

const t = initTRPC.create()

export const policiesRouter = t.router({
  getPoliciesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesId: t.procedure
    .input(z.object({ id: z.string(), policy: PolicyUpdateParamsSchema }))
    .output(PolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesId: t.procedure
    .input(z.object({ id: z.string(), policy: PolicyUpdateParamsSchema }))
    .output(PolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPolicies: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        resource_id: z.string().exactOptional(),
      }),
    )
    .output(PolicyListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPolicies: t.procedure
    .input(PolicyCreateRequestSchema)
    .output(PolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
