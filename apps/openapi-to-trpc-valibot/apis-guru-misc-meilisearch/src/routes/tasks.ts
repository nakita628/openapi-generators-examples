import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const tasksRouter = t.router({
  getTasks: t.procedure
    .input(
      v.partial(
        v.object({
          uids: v.pipe(v.string(), v.metadata({ examples: ['3'] })),
          indexUids: v.pipe(v.string(), v.metadata({ examples: ['books'] })),
          types: v.pipe(v.string(), v.metadata({ examples: ['documentAdditionOrUpdate'] })),
          statuses: v.pipe(v.string(), v.metadata({ examples: ['failed'] })),
          beforeEnqueuedAt: v.string(),
          afterEnqueuedAt: v.string(),
          beforeStartedAt: v.string(),
          afterStartedAt: v.string(),
          beforeFinishedAt: v.string(),
          afterFinishedAt: v.string(),
          canceledBy: v.string(),
          limit: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
          from: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasks: t.procedure
    .input(
      v.partial(
        v.object({
          uids: v.string(),
          indexUids: v.pipe(v.string(), v.metadata({ examples: ['books'] })),
          types: v.pipe(v.string(), v.metadata({ examples: ['documentAdditionOrUpdate'] })),
          statuses: v.pipe(v.string(), v.metadata({ examples: ['failed'] })),
          beforeEnqueuedAt: v.string(),
          afterEnqueuedAt: v.string(),
          beforeStartedAt: v.string(),
          afterStartedAt: v.string(),
          beforeFinishedAt: v.string(),
          afterFinishedAt: v.string(),
          canceledBy: v.string(),
          limit: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
          from: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasks0: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTasksCancel: t.procedure
    .input(
      v.partial(
        v.object({
          uids: v.string(),
          indexUids: v.pipe(v.string(), v.metadata({ examples: ['books'] })),
          types: v.pipe(v.string(), v.metadata({ examples: ['documentAdditionOrUpdate'] })),
          statuses: v.pipe(v.string(), v.metadata({ examples: ['failed'] })),
          beforeEnqueuedAt: v.string(),
          afterEnqueuedAt: v.string(),
          beforeStartedAt: v.string(),
          afterStartedAt: v.string(),
          beforeFinishedAt: v.string(),
          afterFinishedAt: v.string(),
          canceledBy: v.string(),
          limit: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
          from: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
