import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TasksTypesTaskListResponseBaseSchema, TypesTaskIdSchema } from '../components'

const t = initTRPC.create()

export const deleteByQueryRouter = t.router({
  postDeleteByQueryTaskIdRethrottle: t.procedure
    .input(v.object({ task_id: TypesTaskIdSchema, requests_per_second: v.number() }))
    .output(TasksTypesTaskListResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
