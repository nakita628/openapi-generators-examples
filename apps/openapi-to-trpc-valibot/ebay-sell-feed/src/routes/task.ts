import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreateTaskRequestSchema, TaskCollectionSchema, TaskSchema } from '../components'

const t = initTRPC.create()

export const taskRouter = t.router({
  getTask: t.procedure
    .input(
      v.partial(
        v.object({
          date_range: v.string(),
          feed_type: v.string(),
          limit: v.string(),
          look_back_days: v.string(),
          offset: v.string(),
          schedule_id: v.string(),
        }),
      ),
    )
    .output(TaskCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTask: t.procedure
    .input(v.pipe(CreateTaskRequestSchema, v.description('description not needed')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaskTaskId: t.procedure
    .input(v.object({ task_id: v.string() }))
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaskTaskIdDownloadInputFile: t.procedure.input(v.object({ task_id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTaskTaskIdDownloadResultFile: t.procedure
    .input(v.object({ task_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaskTaskIdUploadFile: t.procedure
    .input(v.object({ task_id: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
