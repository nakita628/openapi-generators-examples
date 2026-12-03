import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ClusterStatusResponseSchema,
  HealthCheckResponseSchema,
  TaskDeleteResponseSchema,
  TaskResponseSchema,
  TaskSchema,
  TasksResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1StatusCluster: t.procedure
    .output(Schema.toStandardSchemaV1(ClusterStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Health: t.procedure
    .output(Schema.toStandardSchemaV1(HealthCheckResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tasks: t.procedure.output(Schema.toStandardSchemaV1(TasksResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Tasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          run: Schema.optionalKey(Schema.Literals(['now', 'inspect'])),
          task: TaskSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TasksName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String.annotate({ jsonSchemaExamples: ['taskA'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TasksName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String.annotate({ jsonSchemaExamples: ['taskA'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
