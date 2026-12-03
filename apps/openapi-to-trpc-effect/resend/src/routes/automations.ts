import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AutomationConnectionSchema,
  AutomationRunSchema,
  AutomationSchema,
  AutomationStepSchema,
  CancelAutomationRunResponseSchema,
  CreateAutomationRequestSchema,
  CreateAutomationResponseSchema,
  DeleteAutomationResponseSchema,
  DuplicateAutomationResponseSchema,
  ListAutomationRunsResponseSchema,
  ListAutomationsResponseSchema,
  PatchAutomationResponseSchema,
  StopAutomationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const automationsRouter = t.router({
  getAutomations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAutomationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomations: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAutomationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAutomationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsAutomationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ automation_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutomationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsAutomationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ automation_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteAutomationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAutomationsAutomationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          automation_id: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'The name of the automation.' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['enabled', 'disabled']).annotate({
              description: 'The status of the automation.',
            }),
          ),
          steps: Schema.optionalKey(
            Schema.Array(AutomationStepSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(150))
              .annotate({
                description:
                  'The steps that compose the automation workflow. Must be provided together with `connections`.',
              }),
          ),
          connections: Schema.optionalKey(
            Schema.Array(AutomationConnectionSchema).annotate({
              description:
                'The connections between steps in the automation graph. Must be provided together with `steps`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatchAutomationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationsAutomationIdDuplicate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ automation_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DuplicateAutomationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationsAutomationIdStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ automation_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StopAutomationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsAutomationIdRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          automation_id: Schema.String.check(Schema.isUUID()),
          status: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAutomationRunsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsAutomationIdRunsRunId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          automation_id: Schema.String.check(Schema.isUUID()),
          run_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutomationRunSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationsAutomationIdRunsRunIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          automation_id: Schema.String.check(Schema.isUUID()),
          run_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CancelAutomationRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
