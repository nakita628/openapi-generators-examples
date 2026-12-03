import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CheckSchema, OCSMetaSchema, RuleSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobal: t.procedure
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.array(RuleSchema)) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobal: t.procedure
    .input(
      z.object({
        class: z.string().min(1).meta({ description: 'Operation class to execute' }),
        name: z.string().meta({ description: 'Name of the workflow rule' }),
        checks: z
          .array(CheckSchema)
          .meta({ description: 'List of conditions that need to apply for the rule to match' }),
        operation: z.string().meta({ description: 'Operation class to execute on match' }),
        entity: z.string().meta({ description: 'The matched entity' }),
        events: z
          .array(z.string().min(1))
          .meta({ description: 'The list of events on which the rule should be validated' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RuleSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.union([RuleSchema, z.array(z.any()).max(0)]),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string().meta({ description: 'Name of the workflow rule' }),
        checks: z
          .array(CheckSchema)
          .meta({ description: 'List of conditions that need to apply for the rule to match' }),
        operation: z.string().meta({ description: 'Operation action to execute on match' }),
        entity: z.string().meta({ description: 'The matched entity' }),
        events: z
          .array(z.string().min(1))
          .meta({ description: 'The list of events on which the rule should be validated' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RuleSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.boolean() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUser: t.procedure
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.array(RuleSchema)) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsWorkflowengineApiV1WorkflowsUser: t.procedure
    .input(
      z.object({
        class: z.string().min(1).meta({ description: 'Operation class to execute' }),
        name: z.string().meta({ description: 'Name of the workflow rule' }),
        checks: z
          .array(CheckSchema)
          .meta({ description: 'List of conditions that need to apply for the rule to match' }),
        operation: z.string().meta({ description: 'Operation class to execute on match' }),
        entity: z.string().meta({ description: 'The matched entity' }),
        events: z
          .array(z.string().min(1))
          .meta({ description: 'The list of events on which the rule should be validated' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RuleSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.union([RuleSchema, z.array(z.any()).max(0)]),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string().meta({ description: 'Name of the workflow rule' }),
        checks: z
          .array(CheckSchema)
          .meta({ description: 'List of conditions that need to apply for the rule to match' }),
        operation: z.string().meta({ description: 'Operation action to execute on match' }),
        entity: z.string().meta({ description: 'The matched entity' }),
        events: z
          .array(z.string().min(1))
          .meta({ description: 'The list of events on which the rule should be validated' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RuleSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.boolean() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
