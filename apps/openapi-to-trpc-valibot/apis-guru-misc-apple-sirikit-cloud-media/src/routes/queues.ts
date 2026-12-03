import { initTRPC, TRPCError } from '@trpc/server'
import {
  PlayMediaRequestSchema,
  QueueSchema,
  UpdateActivityRequestSchema,
  UpdateActivityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const queuesRouter = t.router({
  postQueuesPlayMedia: t.procedure
    .input(PlayMediaRequestSchema)
    .output(QueueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueuesUpdateActivity: t.procedure
    .input(UpdateActivityRequestSchema)
    .output(UpdateActivityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
