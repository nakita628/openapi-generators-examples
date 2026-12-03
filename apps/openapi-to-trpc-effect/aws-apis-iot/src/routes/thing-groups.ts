import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  AddThingToThingGroupResponseSchema,
  AttributePayloadSchema,
  CreateThingGroupResponseSchema,
  DeleteThingGroupResponseSchema,
  DescribeThingGroupResponseSchema,
  ListThingGroupsResponseSchema,
  ListThingsInThingGroupResponseSchema,
  RemoveThingFromThingGroupResponseSchema,
  TagSchema,
  ThingGroupDescriptionSchema,
  ThingGroupNameSchema,
  UpdateThingGroupResponseSchema,
  UpdateThingGroupsForThingResponseSchema,
} from '../components'

const t = initTRPC.create()

export const thingGroupsRouter = t.router({
  putThingGroupsAddThingToThingGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thingGroupName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9:_-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The name of the group to which you are adding a thing.' }),
          ),
          thingGroupArn: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ARN of the group to which you are adding a thing.',
            }),
          ),
          thingName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9:_-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The name of the thing to add to a group.' }),
          ),
          thingArn: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ARN of the thing to add to a group.' }),
          ),
          overrideDynamicGroups: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddThingToThingGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingGroupsThingGroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thingGroupName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeThingGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postThingGroupsThingGroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thingGroupName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          parentGroupName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9:_-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The name of the parent thing group.' }),
          ),
          thingGroupProperties: Schema.optionalKey(
            Schema.Struct({
              thingGroupDescription: Schema.optionalKey(
                (() => {
                  const M0 = ThingGroupDescriptionSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The thing group description.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              attributePayload: Schema.optionalKey(
                (() => {
                  const M0 = AttributePayloadSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The thing group attributes in JSON format.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Thing group properties.' }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(TagSchema).annotate({
              description: 'Metadata which can be used to manage the thing group.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateThingGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteThingGroupsThingGroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thingGroupName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          expectedVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteThingGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchThingGroupsThingGroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thingGroupName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          thingGroupProperties: Schema.Struct({
            thingGroupDescription: Schema.optionalKey(
              (() => {
                const M0 = ThingGroupDescriptionSchema
                const M1 = Schema.Unknown.annotate({ description: 'The thing group description.' })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            attributePayload: Schema.optionalKey(
              (() => {
                const M0 = AttributePayloadSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'The thing group attributes in JSON format.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({ description: 'Thing group properties.' }),
          expectedVersion: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The expected version of the thing group. If this does not match the version of the thing group being updated, the update will fail.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateThingGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            ),
          ),
          parentGroup: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9:_-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          namePrefixFilter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9:_-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          recursive: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListThingGroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingGroupsThingGroupNameThings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thingGroupName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          recursive: Schema.optionalKey(Schema.Boolean),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListThingsInThingGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putThingGroupsRemoveThingFromThingGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thingGroupName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9:_-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The group name.' }),
          ),
          thingGroupArn: Schema.optionalKey(
            Schema.String.annotate({ description: 'The group ARN.' }),
          ),
          thingName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9:_-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The name of the thing to remove from the group.' }),
          ),
          thingArn: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ARN of the thing to remove from the group.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoveThingFromThingGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putThingGroupsUpdateThingGroupsForThing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thingName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9:_-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The thing whose group memberships will be updated.' }),
          ),
          thingGroupsToAdd: Schema.optionalKey(
            Schema.Array(ThingGroupNameSchema).annotate({
              description: 'The groups to which the thing will be added.',
            }),
          ),
          thingGroupsToRemove: Schema.optionalKey(
            Schema.Array(ThingGroupNameSchema).annotate({
              description: 'The groups from which the thing will be removed.',
            }),
          ),
          overrideDynamicGroups: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateThingGroupsForThingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
