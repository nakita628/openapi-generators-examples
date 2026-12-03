import { initTRPC, TRPCError } from '@trpc/server'
import { GetTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  getTasksId: t.procedure.output(GetTaskResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
