import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const sessionConfigurationsRouter = t.router({
  getSessionConfigurations: t.procedure
    .input(z.object({ type: z.enum(['mobile', 'web']).exactOptional() }))
    .output(
      z.object({
        session_configurations: z.array(
          z.object({
            type: z
              .enum(['mobile', 'web'])
              .meta({
                description: 'The session configuration type (mobile or web)',
                examples: ['web'],
              }),
            absolute_session_ttl: z
              .int()
              .min(600)
              .max(18144000)
              .meta({ description: 'Absolute session time to live in seconds', examples: [3600] }),
            idle_session_ttl: z
              .int()
              .min(60)
              .max(86400)
              .meta({ description: 'Idle session time to live in seconds', examples: [1800] }),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSessionConfigurations: t.procedure
    .input(
      z.object({
        type: z.enum(['mobile', 'web']),
        session_configuration: z.object({
          absolute_session_ttl: z
            .int()
            .min(600)
            .max(18144000)
            .meta({ description: 'Absolute session time to live in seconds', examples: [3600] }),
          idle_session_ttl: z
            .int()
            .min(60)
            .max(15552000)
            .meta({ description: 'Idle session time to live in seconds', examples: [600] }),
        }),
      }),
    )
    .output(
      z.object({
        session_configurations: z.array(
          z.object({
            type: z
              .enum(['mobile', 'web'])
              .meta({
                description: 'The session configuration type (mobile or web)',
                examples: ['web'],
              }),
            absolute_session_ttl: z
              .int()
              .min(600)
              .max(18144000)
              .meta({ description: 'Absolute session time to live in seconds', examples: [3600] }),
            idle_session_ttl: z
              .int()
              .min(60)
              .max(86400)
              .meta({ description: 'Idle session time to live in seconds', examples: [1800] }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSessionConfigurations: t.procedure
    .input(z.object({ type: z.enum(['mobile', 'web']) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
