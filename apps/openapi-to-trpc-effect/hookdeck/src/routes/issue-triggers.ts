import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeletedIssueTriggerResponseSchema,
  IssueTriggerBackpressureConfigsSchema,
  IssueTriggerChannelsSchema,
  IssueTriggerDeliveryConfigsSchema,
  IssueTriggerPaginatedResultSchema,
  IssueTriggerSchema,
  IssueTriggerTransformationConfigsSchema,
  IssueTypeSchema,
  OperatorsSchema,
} from '../components'

const t = initTRPC.create()

export const issueTriggersRouter = t.router({
  getIssueTriggers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Filter by issue trigger name' }),
          ),
          type: Schema.optionalKey(Schema.Union([IssueTypeSchema, Schema.Array(IssueTypeSchema)])),
          disabled_at: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]).annotate({ description: 'Date when the issue trigger was disabled' }),
          ),
          order_by: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['created_at', 'type']),
              Schema.Array(Schema.Literals(['created_at', 'type'])).check(
                Schema.isBetweenLength(2, 2),
              ),
            ]).annotate({ description: 'Sort key(s)' }),
          ),
          dir: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['asc', 'desc']),
              Schema.Array(Schema.Literals(['asc', 'desc'])).check(Schema.isBetweenLength(2, 2)),
            ]).annotate({ description: 'Sort direction(s)' }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(255),
            ).annotate({ description: 'Result set size' }),
          ),
          next: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The ID to provide in the query to get the next set of results',
            }),
          ),
          prev: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The ID to provide in the query to get the previous set of results',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueTriggerPaginatedResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIssueTriggers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            type: IssueTypeSchema,
            configs: Schema.optionalKey(
              Schema.Union([
                IssueTriggerDeliveryConfigsSchema,
                IssueTriggerTransformationConfigsSchema,
                IssueTriggerBackpressureConfigsSchema,
              ]).annotate({
                description: 'Configuration object for the specific issue type selected',
              }),
            ),
            channels: IssueTriggerChannelsSchema,
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Required unique name to use as reference when using the API',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['type', 'configs', 'channels', 'name'].includes(key),
            ),
          ),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueTriggerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssueTriggers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            type: IssueTypeSchema,
            configs: Schema.optionalKey(
              Schema.Union([
                IssueTriggerDeliveryConfigsSchema,
                IssueTriggerTransformationConfigsSchema,
                IssueTriggerBackpressureConfigsSchema,
              ]).annotate({
                description: 'Configuration object for the specific issue type selected',
              }),
            ),
            channels: IssueTriggerChannelsSchema,
            name: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ),
              ).annotate({
                description: 'Optional unique name to use as reference when using the API',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['type', 'configs', 'channels', 'name'].includes(key),
            ),
          ),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueTriggerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTriggersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Issue trigger ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIssueTriggersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'Issue trigger ID' }),
          configs: Schema.optionalKey(
            Schema.Union([
              IssueTriggerDeliveryConfigsSchema,
              IssueTriggerTransformationConfigsSchema,
              IssueTriggerBackpressureConfigsSchema,
            ]).annotate({
              description: 'Configuration object for the specific issue type selected',
            }),
          ),
          channels: Schema.optionalKey(IssueTriggerChannelsSchema),
          disabled_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Date when the issue trigger was disabled' }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({
              description: 'Optional unique name to use as reference when using the API',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueTriggerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIssueTriggersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Issue trigger ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletedIssueTriggerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIssueTriggersIdDisable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Issue trigger ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueTriggerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIssueTriggersIdEnable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Issue trigger ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueTriggerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
