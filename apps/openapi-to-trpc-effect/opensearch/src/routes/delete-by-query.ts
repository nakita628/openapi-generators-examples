import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CommonStringOrStringArraySchema,
  CommonTaskIdSchema,
  TasksCommonTaskListResponseBaseSchema,
} from '../components'

const t = initTRPC.create()

export const deleteByQueryRouter = t.router({
  postDeleteByQueryTaskIdRethrottle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_id: CommonTaskIdSchema,
          requests_per_second: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TasksCommonTaskListResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
