import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const tasksRouter = t.router({
  getTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uids: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3'] })),
          indexUids: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['books'] })),
          types: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['documentAdditionOrUpdate'] }),
          ),
          statuses: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['failed'] })),
          beforeEnqueuedAt: Schema.optionalKey(Schema.String),
          afterEnqueuedAt: Schema.optionalKey(Schema.String),
          beforeStartedAt: Schema.optionalKey(Schema.String),
          afterStartedAt: Schema.optionalKey(Schema.String),
          beforeFinishedAt: Schema.optionalKey(Schema.String),
          afterFinishedAt: Schema.optionalKey(Schema.String),
          canceledBy: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2'] })),
          from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uids: Schema.optionalKey(Schema.String),
          indexUids: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['books'] })),
          types: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['documentAdditionOrUpdate'] }),
          ),
          statuses: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['failed'] })),
          beforeEnqueuedAt: Schema.optionalKey(Schema.String),
          afterEnqueuedAt: Schema.optionalKey(Schema.String),
          beforeStartedAt: Schema.optionalKey(Schema.String),
          afterStartedAt: Schema.optionalKey(Schema.String),
          beforeFinishedAt: Schema.optionalKey(Schema.String),
          afterFinishedAt: Schema.optionalKey(Schema.String),
          canceledBy: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2'] })),
          from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasks0: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTasksCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uids: Schema.optionalKey(Schema.String),
          indexUids: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['books'] })),
          types: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['documentAdditionOrUpdate'] }),
          ),
          statuses: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['failed'] })),
          beforeEnqueuedAt: Schema.optionalKey(Schema.String),
          afterEnqueuedAt: Schema.optionalKey(Schema.String),
          beforeStartedAt: Schema.optionalKey(Schema.String),
          afterStartedAt: Schema.optionalKey(Schema.String),
          beforeFinishedAt: Schema.optionalKey(Schema.String),
          afterFinishedAt: Schema.optionalKey(Schema.String),
          canceledBy: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2'] })),
          from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
