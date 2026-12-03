import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const sessionConfigurationsRouter = t.router({
  getSessionConfigurations: t.procedure
    .input(v.partial(v.object({ type: v.picklist(['mobile', 'web']) })))
    .output(
      v.object({
        session_configurations: v.array(
          v.object({
            type: v.pipe(
              v.picklist(['mobile', 'web']),
              v.description('The session configuration type (mobile or web)'),
              v.metadata({ examples: ['web'] }),
            ),
            absolute_session_ttl: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(600), v.maxValue(18144000)),
              v.description('Absolute session time to live in seconds'),
              v.metadata({ examples: [3600] }),
            ),
            idle_session_ttl: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(86400)),
              v.description('Idle session time to live in seconds'),
              v.metadata({ examples: [1800] }),
            ),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSessionConfigurations: t.procedure
    .input(
      v.object({
        type: v.picklist(['mobile', 'web']),
        session_configuration: v.object({
          absolute_session_ttl: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(600), v.maxValue(18144000)),
            v.description('Absolute session time to live in seconds'),
            v.metadata({ examples: [3600] }),
          ),
          idle_session_ttl: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(15552000)),
            v.description('Idle session time to live in seconds'),
            v.metadata({ examples: [600] }),
          ),
        }),
      }),
    )
    .output(
      v.object({
        session_configurations: v.array(
          v.object({
            type: v.pipe(
              v.picklist(['mobile', 'web']),
              v.description('The session configuration type (mobile or web)'),
              v.metadata({ examples: ['web'] }),
            ),
            absolute_session_ttl: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(600), v.maxValue(18144000)),
              v.description('Absolute session time to live in seconds'),
              v.metadata({ examples: [3600] }),
            ),
            idle_session_ttl: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(86400)),
              v.description('Idle session time to live in seconds'),
              v.metadata({ examples: [1800] }),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSessionConfigurations: t.procedure
    .input(v.object({ type: v.picklist(['mobile', 'web']) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
