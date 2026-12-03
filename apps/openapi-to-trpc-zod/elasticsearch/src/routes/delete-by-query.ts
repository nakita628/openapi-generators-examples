import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TasksTypesTaskListResponseBaseSchema, TypesTaskIdSchema } from '../components'

const t = initTRPC.create()

export const deleteByQueryRouter = t.router({
  postDeleteByQueryTaskIdRethrottle: t.procedure
    .input(z.object({ task_id: TypesTaskIdSchema, requests_per_second: z.number() }))
    .output(TasksTypesTaskListResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
