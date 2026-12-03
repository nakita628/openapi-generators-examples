import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EmptySchema,
  PostWorkflowsSchema,
  WorkflowExecutionSchema,
  WorkflowExecutionsSchema,
  WorkflowSchema,
  WorkflowsSchema,
} from '../components'

const t = initTRPC.create()

export const workflowsRouter = t.router({
  getWorkflows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflows: t.procedure
    .input(Schema.toStandardSchemaV1(PostWorkflowsSchema))
    .output(Schema.toStandardSchemaV1(WorkflowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsWorkflows: t.procedure
    .input(Schema.toStandardSchemaV1(EmptySchema))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsWorkflowId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workflowId: Schema.String })))
    .output(Schema.toStandardSchemaV1(WorkflowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkflowsWorkflowId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workflowId: Schema.String })))
    .output(Schema.toStandardSchemaV1(WorkflowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsWorkflowsWorkflowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workflowId: Schema.String, body: EmptySchema })),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkflowsWorkflowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflowId: Schema.String,
          completedConfig: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                environment: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                environmentSecrets: Schema.optionalKey(
                  Schema.Array(Schema.String.check(Schema.isPattern(/^las:secret:[a-f0-9]{32}$/))),
                ),
                imageUrl: Schema.String,
                secretId: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^las:secret:[a-f0-9]{32}$/)),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['environment', 'environmentSecrets', 'imageUrl', 'secretId'].includes(key),
                ),
              ),
            ),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          errorConfig: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/,
                    ),
                  ),
                ),
                manualRetry: Schema.optionalKey(Schema.Boolean),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['email', 'manualRetry'].includes(key)),
              ),
            ),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsWorkflowIdExecutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromStartTime: Schema.optionalKey(Schema.String),
          toStartTime: Schema.optionalKey(Schema.String),
          workflowId: Schema.String,
          nextToken: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowExecutionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflowsWorkflowIdExecutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workflowId: Schema.String, input: Schema.Struct({}) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowExecutionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsWorkflowsWorkflowIdExecutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workflowId: Schema.String, body: EmptySchema })),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsWorkflowIdExecutionsExecutionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ executionId: Schema.String, workflowId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowExecutionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkflowsWorkflowIdExecutionsExecutionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ executionId: Schema.String, workflowId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowExecutionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsWorkflowsWorkflowIdExecutionsExecutionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ executionId: Schema.String, workflowId: Schema.String, body: EmptySchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkflowsWorkflowIdExecutionsExecutionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          executionId: Schema.String,
          workflowId: Schema.String,
          nextTransitionId: Schema.Union([
            Schema.String.check(Schema.isPattern(/^las:transition:[a-f0-9]{32}$/)),
            Schema.String.check(Schema.isPattern(/^las:transition:commons-[0-9A-Za-z-]+$/)),
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowExecutionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
