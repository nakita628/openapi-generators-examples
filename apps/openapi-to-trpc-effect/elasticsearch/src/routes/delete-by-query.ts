import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TasksTypesTaskListResponseBaseSchema, TypesTaskIdSchema } from '../components'

const t = initTRPC.create()

export const deleteByQueryRouter = t.router({
  postDeleteByQueryTaskIdRethrottle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ task_id: TypesTaskIdSchema, requests_per_second: Schema.Number }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TasksTypesTaskListResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
