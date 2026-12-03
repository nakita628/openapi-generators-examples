import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommonAcknowledgedResponseBaseSchema,
  CommonDurationSchema,
  CommonIdSchema,
  CommonInlineScriptSchema,
  CommonStoredScriptSchema,
  CommonStringOrStringArraySchema,
  CommonTResultSchema,
  CoreScriptsPainlessExecutePainlessContextSetupSchema,
} from '../components'

const t = initTRPC.create()

export const scriptsRouter = t.router({
  getScriptsId: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.object({
        _id: CommonIdSchema,
        found: v.boolean(),
        script: v.optional(CommonStoredScriptSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScriptsId: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        context: v.optional(v.string()),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        script: CommonStoredScriptSchema,
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsId: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        context: v.optional(v.string()),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        script: CommonStoredScriptSchema,
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScriptsId: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScriptsIdContext: t.procedure
    .input(
      v.object({
        context: v.string(),
        id: CommonIdSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        script: CommonStoredScriptSchema,
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsIdContext: t.procedure
    .input(
      v.object({
        context: v.string(),
        id: CommonIdSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        script: CommonStoredScriptSchema,
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsPainlessExecute: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        context: v.optional(
          v.pipe(v.string(), v.description('The context that the script should run in.')),
        ),
        context_setup: v.optional(CoreScriptsPainlessExecutePainlessContextSetupSchema),
        script: v.optional(CommonInlineScriptSchema),
      }),
    )
    .output(v.object({ result: CommonTResultSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsPainlessExecute: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        context: v.optional(
          v.pipe(v.string(), v.description('The context that the script should run in.')),
        ),
        context_setup: v.optional(CoreScriptsPainlessExecutePainlessContextSetupSchema),
        script: v.optional(CommonInlineScriptSchema),
      }),
    )
    .output(v.object({ result: CommonTResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
