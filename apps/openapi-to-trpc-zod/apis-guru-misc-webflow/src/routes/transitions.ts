import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EmptySchema,
  PostHeartbeatsSchema,
  PostTransitionExecutionSchema,
  PostTransitionsSchema,
  TransitionExecutionSchema,
  TransitionExecutionsSchema,
  TransitionSchema,
  TransitionsSchema,
} from '../components'

const t = initTRPC.create()

export const transitionsRouter = t.router({
  getTransitions: t.procedure
    .input(
      z.object({
        transitionType: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
      }),
    )
    .output(TransitionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransitions: t.procedure
    .input(PostTransitionsSchema)
    .output(TransitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsTransitions: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransitionsTransitionId: t.procedure
    .input(z.object({ transitionId: z.string() }))
    .output(TransitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransitionsTransitionId: t.procedure
    .input(z.object({ transitionId: z.string() }))
    .output(TransitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsTransitionsTransitionId: t.procedure
    .input(z.object({ transitionId: z.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTransitionsTransitionId: t.procedure
    .input(
      z.object({
        transitionId: z.string(),
        assets: z
          .looseObject({
            jsRemoteComponent: z
              .string()
              .regex(/^las:asset:[a-f0-9]{32}$/)
              .exactOptional(),
          })
          .refine((val) =>
            Object.entries(val).every(
              ([key, value]) =>
                ['jsRemoteComponent'].includes(key) ||
                z
                  .string()
                  .regex(/^las:asset:[a-f0-9]{32}$/)
                  .safeParse(value).success,
            ),
          )
          .exactOptional(),
        description: z.string().max(4096).nullable().exactOptional(),
        environment: z.record(z.string(), z.string()).exactOptional(),
        environmentSecrets: z.array(z.string().regex(/^las:secret:[a-f0-9]{32}$/)).exactOptional(),
        inputJsonSchema: z.object({}).exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
        outputJsonSchema: z.object({}).exactOptional(),
        parameters: z
          .union([
            z.strictObject({
              cpu: z.union([z.literal(256), z.literal(512), z.literal(1024)]).exactOptional(),
              environment: z.record(z.string(), z.string()).nullable().exactOptional(),
              environmentSecrets: z
                .array(z.string().regex(/^las:secret:[a-f0-9]{32}$/))
                .nullable()
                .exactOptional(),
              imageUrl: z.string().exactOptional(),
              memory: z
                .union([
                  z.literal(512),
                  z.literal(1024),
                  z.literal(2048),
                  z.literal(4096),
                  z.literal(8192),
                ])
                .exactOptional(),
              secretId: z
                .string()
                .regex(/^las:secret:[a-f0-9]{32}$/)
                .nullable()
                .exactOptional(),
            }),
            z.strictObject({
              assets: z
                .looseObject({
                  jsRemoteComponent: z
                    .string()
                    .regex(/^las:asset:[a-f0-9]{32}$/)
                    .exactOptional(),
                })
                .refine((val) =>
                  Object.entries(val).every(
                    ([key, value]) =>
                      ['jsRemoteComponent'].includes(key) ||
                      z
                        .string()
                        .regex(/^las:asset:[a-f0-9]{32}$/)
                        .safeParse(value).success,
                  ),
                )
                .exactOptional(),
            }),
          ])
          .exactOptional(),
      }),
    )
    .output(TransitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransitionsTransitionIdExecutions: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        order: z.string().exactOptional(),
        executionId: z.string().exactOptional(),
        transitionId: z.string(),
        status: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
        sortBy: z.string().exactOptional(),
      }),
    )
    .output(TransitionExecutionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransitionsTransitionIdExecutions: t.procedure
    .input(z.object({ transitionId: z.string(), body: PostTransitionExecutionSchema }))
    .output(TransitionExecutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsTransitionsTransitionIdExecutions: t.procedure
    .input(z.object({ transitionId: z.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransitionsTransitionIdExecutionsExecutionId: t.procedure
    .input(z.object({ transitionId: z.string(), executionId: z.string() }))
    .output(TransitionExecutionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsTransitionsTransitionIdExecutionsExecutionId: t.procedure
    .input(z.object({ transitionId: z.string(), executionId: z.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTransitionsTransitionIdExecutionsExecutionId: t.procedure
    .input(
      z.object({
        transitionId: z.string(),
        executionId: z.string(),
        error: z.strictObject({ message: z.string().max(4096) }).exactOptional(),
        output: z.object({}).exactOptional(),
        startTime: z
          .string()
          .regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          )
          .nullable()
          .exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .output(TransitionExecutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransitionsTransitionIdExecutionsExecutionIdHeartbeats: t.procedure
    .input(
      z.object({ transitionId: z.string(), executionId: z.string(), body: PostHeartbeatsSchema }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsTransitionsTransitionIdExecutionsExecutionIdHeartbeats: t.procedure
    .input(z.object({ transitionId: z.string(), executionId: z.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
