import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const appRouter = t.router({
  getAppIdLogs: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['fc96e832-5472-49e4-aace-1521a7ebeaa6'] })),
        method: v.optional(v.pipe(v.string(), v.metadata({ examples: ['app:construct'] }))),
        logLevel: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
        startDate: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2025-05-25T06:06:45.954Z'] })),
        ),
        endDate: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2025-05-25T06:06:45.954Z'] })),
        ),
        offset: v.optional(v.pipe(v.number(), v.metadata({ examples: [50] }))),
        count: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        sort: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer()),
          logs: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                appId: v.string(),
                method: v.string(),
                entries: v.array(
                  v.partial(
                    v.object({
                      caller: v.string(),
                      severity: v.string(),
                      method: v.string(),
                      timestamp: v.string(),
                      args: v.array(v.string()),
                    }),
                  ),
                ),
                startTime: v.string(),
                endTime: v.string(),
                totalTime: v.pipe(v.number(), v.integer()),
                _createdAt: v.string(),
                instanceId: v.string(),
                _updatedAt: v.string(),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
