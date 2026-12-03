import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({ transitionType: v.string(), nextToken: v.string(), maxResults: v.string() }),
      ),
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
    .input(v.object({ transitionId: v.string() }))
    .output(TransitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransitionsTransitionId: t.procedure
    .input(v.object({ transitionId: v.string() }))
    .output(TransitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsTransitionsTransitionId: t.procedure
    .input(v.object({ transitionId: v.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTransitionsTransitionId: t.procedure
    .input(
      v.object({
        transitionId: v.string(),
        assets: v.optional(
          v.pipe(
            v.partial(
              v.looseObject({
                jsRemoteComponent: v.pipe(v.string(), v.regex(/^las:asset:[a-f0-9]{32}$/)),
              }),
            ),
            v.check((input) =>
              Object.entries(input).every(
                ([key, value]) =>
                  ['jsRemoteComponent'].includes(key) ||
                  v.safeParse(v.pipe(v.string(), v.regex(/^las:asset:[a-f0-9]{32}$/)), value)
                    .success,
              ),
            ),
          ),
        ),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        environment: v.optional(v.record(v.string(), v.string())),
        environmentSecrets: v.optional(
          v.array(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
        ),
        inputJsonSchema: v.optional(v.object({})),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        outputJsonSchema: v.optional(v.object({})),
        parameters: v.optional(
          v.union([
            v.partial(
              v.strictObject({
                cpu: v.union([v.literal(256), v.literal(512), v.literal(1024)]),
                environment: v.nullable(v.record(v.string(), v.string())),
                environmentSecrets: v.nullable(
                  v.array(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
                ),
                imageUrl: v.string(),
                memory: v.union([
                  v.literal(512),
                  v.literal(1024),
                  v.literal(2048),
                  v.literal(4096),
                  v.literal(8192),
                ]),
                secretId: v.nullable(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
              }),
            ),
            v.partial(
              v.strictObject({
                assets: v.pipe(
                  v.partial(
                    v.looseObject({
                      jsRemoteComponent: v.pipe(v.string(), v.regex(/^las:asset:[a-f0-9]{32}$/)),
                    }),
                  ),
                  v.check((input) =>
                    Object.entries(input).every(
                      ([key, value]) =>
                        ['jsRemoteComponent'].includes(key) ||
                        v.safeParse(v.pipe(v.string(), v.regex(/^las:asset:[a-f0-9]{32}$/)), value)
                          .success,
                    ),
                  ),
                ),
              }),
            ),
          ]),
        ),
      }),
    )
    .output(TransitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransitionsTransitionIdExecutions: t.procedure
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        order: v.optional(v.string()),
        executionId: v.optional(v.string()),
        transitionId: v.string(),
        status: v.optional(v.string()),
        maxResults: v.optional(v.string()),
        sortBy: v.optional(v.string()),
      }),
    )
    .output(TransitionExecutionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransitionsTransitionIdExecutions: t.procedure
    .input(v.object({ transitionId: v.string(), body: PostTransitionExecutionSchema }))
    .output(TransitionExecutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsTransitionsTransitionIdExecutions: t.procedure
    .input(v.object({ transitionId: v.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransitionsTransitionIdExecutionsExecutionId: t.procedure
    .input(v.object({ transitionId: v.string(), executionId: v.string() }))
    .output(TransitionExecutionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsTransitionsTransitionIdExecutionsExecutionId: t.procedure
    .input(v.object({ transitionId: v.string(), executionId: v.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTransitionsTransitionIdExecutionsExecutionId: t.procedure
    .input(
      v.object({
        transitionId: v.string(),
        executionId: v.string(),
        error: v.optional(v.strictObject({ message: v.pipe(v.string(), v.maxCodePoints(4096)) })),
        output: v.optional(v.object({})),
        startTime: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
        ),
        status: v.optional(v.string()),
      }),
    )
    .output(TransitionExecutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransitionsTransitionIdExecutionsExecutionIdHeartbeats: t.procedure
    .input(
      v.object({ transitionId: v.string(), executionId: v.string(), body: PostHeartbeatsSchema }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsTransitionsTransitionIdExecutionsExecutionIdHeartbeats: t.procedure
    .input(v.object({ transitionId: v.string(), executionId: v.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
