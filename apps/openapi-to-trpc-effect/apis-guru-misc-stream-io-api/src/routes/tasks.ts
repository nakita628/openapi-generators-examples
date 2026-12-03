import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  getTasksId: t.procedure.output(Schema.toStandardSchemaV1(GetTaskResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
