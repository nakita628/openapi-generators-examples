import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  PolicyCreateRequestSchema,
  PolicyListResponseSchema,
  PolicyResponseSchema,
  PolicyUpdateParamsSchema,
} from '../components'

const t = initTRPC.create()

export const policiesRouter = t.router({
  getPoliciesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(PolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesId: t.procedure
    .input(v.object({ id: v.string(), policy: PolicyUpdateParamsSchema }))
    .output(PolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(PolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesId: t.procedure
    .input(v.object({ id: v.string(), policy: PolicyUpdateParamsSchema }))
    .output(PolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPolicies: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
          group_id: v.string(),
          resource_id: v.string(),
        }),
      ),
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
