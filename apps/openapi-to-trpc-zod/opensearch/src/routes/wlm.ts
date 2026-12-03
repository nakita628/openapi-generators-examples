import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ query_groups: z.array(WlmCommonQueryGroupResponseSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWlmQueryGroup: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: z.string(),
        resiliency_mode: WlmCommonResiliencyModeSchema,
        resource_limits: z.union([
          z.object({ memory: z.number(), cpu: z.number().exactOptional() }),
          z.object({ memory: z.number().exactOptional(), cpu: z.number() }),
        ]),
      }),
    )
    .output(WlmCommonQueryGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWlmQueryGroupName: t.procedure
    .input(
      z.object({
        name: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ query_groups: z.array(WlmCommonQueryGroupResponseSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWlmQueryGroupName: t.procedure
    .input(
      z.object({
        name: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        resiliency_mode: WlmCommonResiliencyModeSchema.exactOptional(),
        resource_limits: WlmCommonResourceLimitsSchemaSchema.exactOptional(),
      }),
    )
    .output(WlmCommonQueryGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWlmQueryGroupName: t.procedure
    .input(
      z.object({
        name: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ acknowledged: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
