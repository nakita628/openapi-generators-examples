import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  AddThingToBillingGroupResponseSchema,
  BillingGroupDescriptionSchema,
  CreateBillingGroupResponseSchema,
  DeleteBillingGroupResponseSchema,
  DescribeBillingGroupResponseSchema,
  ListBillingGroupsResponseSchema,
  ListThingsInBillingGroupResponseSchema,
  RemoveThingFromBillingGroupResponseSchema,
  TagSchema,
  UpdateBillingGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const billingGroupsRouter = t.router({
  putBillingGroupsAddThingToBillingGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billingGroupName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9:_-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description:
                '<p>The name of the billing group.</p> <note> <p>This call is asynchronous. It might take several seconds for the detachment to propagate.</p> </note>',
            }),
          ),
          billingGroupArn: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ARN of the billing group.' }),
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
            ).annotate({ description: 'The name of the thing to be added to the billing group.' }),
          ),
          thingArn: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ARN of the thing to be added to the billing group.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddThingToBillingGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupsBillingGroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billingGroupName: Schema.String.check(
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
    .output(Schema.toStandardSchemaV1(DescribeBillingGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingGroupsBillingGroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billingGroupName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          billingGroupProperties: Schema.optionalKey(
            Schema.Struct({
              billingGroupDescription: Schema.optionalKey(
                (() => {
                  const M0 = BillingGroupDescriptionSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The description of the billing group.',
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
            }).annotate({ description: 'The properties of a billing group.' }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(TagSchema).annotate({
              description: 'Metadata which can be used to manage the billing group.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateBillingGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBillingGroupsBillingGroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billingGroupName: Schema.String.check(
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
    .output(Schema.toStandardSchemaV1(DeleteBillingGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBillingGroupsBillingGroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billingGroupName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          billingGroupProperties: Schema.Struct({
            billingGroupDescription: Schema.optionalKey(
              (() => {
                const M0 = BillingGroupDescriptionSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'The description of the billing group.',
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
          }).annotate({ description: 'The properties of a billing group.' }),
          expectedVersion: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The expected version of the billing group. If the version of the billing group does not match the expected version specified in the request, the <code>UpdateBillingGroup</code> request is rejected with a <code>VersionConflictException</code>.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateBillingGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroups: t.procedure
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBillingGroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupsBillingGroupNameThings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billingGroupName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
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
    .output(Schema.toStandardSchemaV1(ListThingsInBillingGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBillingGroupsRemoveThingFromBillingGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billingGroupName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9:_-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The name of the billing group.' }),
          ),
          billingGroupArn: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ARN of the billing group.' }),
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
            ).annotate({
              description: 'The name of the thing to be removed from the billing group.',
            }),
          ),
          thingArn: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ARN of the thing to be removed from the billing group.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoveThingFromBillingGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
