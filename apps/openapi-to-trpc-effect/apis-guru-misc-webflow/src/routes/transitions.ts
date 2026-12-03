import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transitionType: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransitionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransitions: t.procedure
    .input(Schema.toStandardSchemaV1(PostTransitionsSchema))
    .output(Schema.toStandardSchemaV1(TransitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsTransitions: t.procedure
    .input(Schema.toStandardSchemaV1(EmptySchema))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransitionsTransitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ transitionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransitionsTransitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ transitionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsTransitionsTransitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ transitionId: Schema.String, body: EmptySchema })),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTransitionsTransitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transitionId: Schema.String,
          assets: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                jsRemoteComponent: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^las:asset:[a-f0-9]{32}$/)),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.entries(input).every(
                  ([key, value]) =>
                    ['jsRemoteComponent'].includes(key) ||
                    Schema.is(
                      Schema.toEncoded(
                        Schema.String.check(Schema.isPattern(/^las:asset:[a-f0-9]{32}$/)),
                      ),
                    )(value),
                ),
              ),
            ),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          environment: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          environmentSecrets: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^las:secret:[a-f0-9]{32}$/))),
          ),
          inputJsonSchema: Schema.optionalKey(Schema.Struct({})),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          outputJsonSchema: Schema.optionalKey(Schema.Struct({})),
          parameters: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  cpu: Schema.optionalKey(Schema.Literals([256, 512, 1024])),
                  environment: Schema.optionalKey(
                    Schema.NullOr(Schema.Record(Schema.String, Schema.String)),
                  ),
                  environmentSecrets: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Array(
                        Schema.String.check(Schema.isPattern(/^las:secret:[a-f0-9]{32}$/)),
                      ),
                    ),
                  ),
                  imageUrl: Schema.optionalKey(Schema.String),
                  memory: Schema.optionalKey(Schema.Literals([512, 1024, 2048, 4096, 8192])),
                  secretId: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(Schema.isPattern(/^las:secret:[a-f0-9]{32}$/)),
                    ),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'cpu',
                      'environment',
                      'environmentSecrets',
                      'imageUrl',
                      'memory',
                      'secretId',
                    ].includes(key),
                  ),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({
                  assets: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        jsRemoteComponent: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^las:asset:[a-f0-9]{32}$/)),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.entries(input).every(
                          ([key, value]) =>
                            ['jsRemoteComponent'].includes(key) ||
                            Schema.is(
                              Schema.toEncoded(
                                Schema.String.check(Schema.isPattern(/^las:asset:[a-f0-9]{32}$/)),
                              ),
                            )(value),
                        ),
                      ),
                    ),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['assets'].includes(key)),
                ),
              ),
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransitionsTransitionIdExecutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          executionId: Schema.optionalKey(Schema.String),
          transitionId: Schema.String,
          status: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransitionExecutionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransitionsTransitionIdExecutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ transitionId: Schema.String, body: PostTransitionExecutionSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransitionExecutionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsTransitionsTransitionIdExecutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ transitionId: Schema.String, body: EmptySchema })),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransitionsTransitionIdExecutionsExecutionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ transitionId: Schema.String, executionId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransitionExecutionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsTransitionsTransitionIdExecutionsExecutionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transitionId: Schema.String,
          executionId: Schema.String,
          body: EmptySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTransitionsTransitionIdExecutionsExecutionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transitionId: Schema.String,
          executionId: Schema.String,
          error: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                message: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 4096, {
                    expected: 'a string of at most 4096 characters',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['message'].includes(key)),
              ),
            ),
          ),
          output: Schema.optionalKey(Schema.Struct({})),
          startTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
                ),
              ),
            ),
          ),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransitionExecutionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransitionsTransitionIdExecutionsExecutionIdHeartbeats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transitionId: Schema.String,
          executionId: Schema.String,
          body: PostHeartbeatsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsTransitionsTransitionIdExecutionsExecutionIdHeartbeats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transitionId: Schema.String,
          executionId: Schema.String,
          body: EmptySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
