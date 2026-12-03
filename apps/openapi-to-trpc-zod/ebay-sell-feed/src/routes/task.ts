import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateTaskRequestSchema, TaskCollectionSchema, TaskSchema } from '../components'

const t = initTRPC.create()

export const taskRouter = t.router({
  getTask: t.procedure
    .input(
      z.object({
        date_range: z.string().exactOptional(),
        feed_type: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        look_back_days: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        schedule_id: z.string().exactOptional(),
      }),
    )
    .output(TaskCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTask: t.procedure
    .input(CreateTaskRequestSchema.meta({ description: 'description not needed' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaskTaskId: t.procedure
    .input(z.object({ task_id: z.string() }))
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaskTaskIdDownloadInputFile: t.procedure.input(z.object({ task_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTaskTaskIdDownloadResultFile: t.procedure
    .input(z.object({ task_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaskTaskIdUploadFile: t.procedure
    .input(z.object({ task_id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
