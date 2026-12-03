import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CreateLabelGroupRequestSchema,
  LabelGroupResponseSchema,
  LabelResponseSchema,
  PageTokenSchema,
  ResourceCreatedResponseSchema,
} from '../components'

const t = initTRPC.create()

export const labelGroupsRouter = t.router({
  getLabelGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [10] }),
          page_token: Schema.optionalKey(PageTokenSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_page_token: Schema.optionalKey(PageTokenSchema),
          label_groups: Schema.Array(LabelGroupResponseSchema).annotate({
            description: 'List of label groups.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLabelGroups: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLabelGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(ResourceCreatedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLabelGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
          }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'The new name for the label group.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelGroupsGroupIdLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
          }),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [10] }),
          page_token: Schema.optionalKey(PageTokenSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_page_token: Schema.optionalKey(PageTokenSchema),
          labels: Schema.Array(LabelResponseSchema).annotate({
            description: 'List of labels in the specified group',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLabelGroupsGroupIdLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
          }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'The name for the new label.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceCreatedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelGroupsGroupIdLabelsLabelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
          }),
          label_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['33279b4f-97ac-4a6f-8932-c6a3b0974060'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLabelGroupsGroupIdLabelsLabelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
          }),
          label_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['33279b4f-97ac-4a6f-8932-c6a3b0974060'],
          }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'The new name for the label.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
