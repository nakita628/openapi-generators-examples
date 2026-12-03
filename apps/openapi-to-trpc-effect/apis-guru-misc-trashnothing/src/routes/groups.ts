import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { GroupSchema } from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          latitude: Schema.optionalKey(Schema.Number),
          longitude: Schema.optionalKey(Schema.Number),
          distance: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(150),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          country: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          postal_code: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          end_index: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The index of the last group being returned (an integer between start_index and num_groups).',
            }),
          ),
          groups: Schema.optionalKey(Schema.Array(GroupSchema)),
          num_groups: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of groups available.',
            }),
          ),
          num_pages: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of pages available.',
            }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The page number of the groups being returned.',
            }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of groups being returned per page.',
            }),
          ),
          start_index: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The index of the first group being returned (an integer between 1 and num_groups).',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsMultiple: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ group_ids: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsSubscribe: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groups: Schema.optionalKey(
            Schema.Array(GroupSchema).annotate({
              description:
                "Updated data about the groups and the current users' membership to each group.",
            }),
          ),
          over_group_limit: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When this is true, it means that some of the membership requests weren't processed in order to keep the user from going over the 12 group limit (the membership field of the groups can be used to determine which requests were processed).\n",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdAnswers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String,
          body: Schema.Record(Schema.String, Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdContact: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdUnsubscribe: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
