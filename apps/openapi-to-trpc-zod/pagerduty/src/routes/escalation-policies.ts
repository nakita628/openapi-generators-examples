import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AuditRecordResponseSchemaSchema,
  EscalationPolicySchema,
  PaginationSchema,
} from '../components'

const t = initTRPC.create()

export const escalationPoliciesRouter = t.router({
  getEscalationPolicies: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        query: z.string().exactOptional(),
        'user_ids[]': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'team_ids[]': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'include[]': z
          .enum(['services', 'teams', 'targets', 'escalation_rule_assignment_strategies'])
          .exactOptional(),
        sort_by: z.enum(['name', 'name:asc', 'name:desc']).default('name').exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ escalation_policies: z.array(EscalationPolicySchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEscalationPolicies: t.procedure
    .input(z.object({ escalation_policy: EscalationPolicySchema }))
    .output(z.object({ escalation_policy: EscalationPolicySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEscalationPoliciesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'include[]': z
          .enum(['services', 'teams', 'targets', 'escalation_rule_assignment_strategies'])
          .exactOptional(),
      }),
    )
    .output(z.object({ escalation_policy: EscalationPolicySchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEscalationPoliciesId: t.procedure
    .input(z.object({ id: z.string(), escalation_policy: EscalationPolicySchema }))
    .output(z.object({ escalation_policy: EscalationPolicySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEscalationPoliciesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEscalationPoliciesIdAuditRecords: t.procedure
    .input(
      z.object({
        id: z.string(),
        limit: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(AuditRecordResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
