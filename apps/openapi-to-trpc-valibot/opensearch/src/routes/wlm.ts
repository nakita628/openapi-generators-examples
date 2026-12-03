import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommonStringOrStringArraySchema,
  WlmCommonQueryGroupResponseSchema,
  WlmCommonResiliencyModeSchema,
  WlmCommonResourceLimitsSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const wlmRouter = t.router({
  getWlmQueryGroup: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.partial(v.object({ query_groups: v.array(WlmCommonQueryGroupResponseSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWlmQueryGroup: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        name: v.string(),
        resiliency_mode: WlmCommonResiliencyModeSchema,
        resource_limits: v.union([
          v.object({ memory: v.number(), cpu: v.optional(v.number()) }),
          v.object({ memory: v.optional(v.number()), cpu: v.number() }),
        ]),
      }),
    )
    .output(WlmCommonQueryGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWlmQueryGroupName: t.procedure
    .input(
      v.object({
        name: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.partial(v.object({ query_groups: v.array(WlmCommonQueryGroupResponseSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWlmQueryGroupName: t.procedure
    .input(
      v.object({
        name: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        resiliency_mode: v.optional(WlmCommonResiliencyModeSchema),
        resource_limits: v.optional(WlmCommonResourceLimitsSchemaSchema),
      }),
    )
    .output(WlmCommonQueryGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWlmQueryGroupName: t.procedure
    .input(
      v.object({
        name: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.partial(v.object({ acknowledged: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
