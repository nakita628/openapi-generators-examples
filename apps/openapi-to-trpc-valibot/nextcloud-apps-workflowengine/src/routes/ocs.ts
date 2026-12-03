import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CheckSchema, OCSMetaSchema, RuleSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobal: t.procedure
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.array(RuleSchema)) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobal: t.procedure
    .input(
      v.object({
        class: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Operation class to execute'),
        ),
        name: v.pipe(v.string(), v.description('Name of the workflow rule')),
        checks: v.pipe(
          v.array(CheckSchema),
          v.description('List of conditions that need to apply for the rule to match'),
        ),
        operation: v.pipe(v.string(), v.description('Operation class to execute on match')),
        entity: v.pipe(v.string(), v.description('The matched entity')),
        events: v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1))),
          v.description('The list of events on which the rule should be validated'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RuleSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.union([RuleSchema, v.pipe(v.array(v.any()), v.maxLength(0))]),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        name: v.pipe(v.string(), v.description('Name of the workflow rule')),
        checks: v.pipe(
          v.array(CheckSchema),
          v.description('List of conditions that need to apply for the rule to match'),
        ),
        operation: v.pipe(v.string(), v.description('Operation action to execute on match')),
        entity: v.pipe(v.string(), v.description('The matched entity')),
        events: v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1))),
          v.description('The list of events on which the rule should be validated'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RuleSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.boolean() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUser: t.procedure
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.array(RuleSchema)) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsWorkflowengineApiV1WorkflowsUser: t.procedure
    .input(
      v.object({
        class: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Operation class to execute'),
        ),
        name: v.pipe(v.string(), v.description('Name of the workflow rule')),
        checks: v.pipe(
          v.array(CheckSchema),
          v.description('List of conditions that need to apply for the rule to match'),
        ),
        operation: v.pipe(v.string(), v.description('Operation class to execute on match')),
        entity: v.pipe(v.string(), v.description('The matched entity')),
        events: v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1))),
          v.description('The list of events on which the rule should be validated'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RuleSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.union([RuleSchema, v.pipe(v.array(v.any()), v.maxLength(0))]),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        name: v.pipe(v.string(), v.description('Name of the workflow rule')),
        checks: v.pipe(
          v.array(CheckSchema),
          v.description('List of conditions that need to apply for the rule to match'),
        ),
        operation: v.pipe(v.string(), v.description('Operation action to execute on match')),
        entity: v.pipe(v.string(), v.description('The matched entity')),
        events: v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1))),
          v.description('The list of events on which the rule should be validated'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RuleSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.boolean() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
