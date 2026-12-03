import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        limit: z
          .int()
          .min(1)
          .max(500)
          .default(100)
          .meta({ examples: [10] })
          .exactOptional(),
        page_token: PageTokenSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        next_page_token: PageTokenSchema.exactOptional(),
        label_groups: z
          .array(LabelGroupResponseSchema)
          .meta({ description: 'List of label groups.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLabelGroups: t.procedure
    .input(CreateLabelGroupRequestSchema)
    .output(ResourceCreatedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelGroupsGroupId: t.procedure
    .input(
      z.object({ group_id: z.uuid().meta({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }) }),
    )
    .output(LabelGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelGroupsGroupId: t.procedure
    .input(
      z.object({ group_id: z.uuid().meta({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLabelGroupsGroupId: t.procedure
    .input(
      z.object({
        group_id: z.uuid().meta({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
        name: z.string().min(1).max(100).meta({ description: 'The new name for the label group.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelGroupsGroupIdLabels: t.procedure
    .input(
      z.object({
        group_id: z.uuid().meta({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
        limit: z
          .int()
          .min(1)
          .max(500)
          .default(100)
          .meta({ examples: [10] })
          .exactOptional(),
        page_token: PageTokenSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        next_page_token: PageTokenSchema.exactOptional(),
        labels: z
          .array(LabelResponseSchema)
          .meta({ description: 'List of labels in the specified group' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLabelGroupsGroupIdLabels: t.procedure
    .input(
      z.object({
        group_id: z.uuid().meta({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
        name: z.string().min(1).max(100).meta({ description: 'The name for the new label.' }),
      }),
    )
    .output(ResourceCreatedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelGroupsGroupIdLabelsLabelId: t.procedure
    .input(
      z.object({
        group_id: z.uuid().meta({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
        label_id: z.uuid().meta({ examples: ['33279b4f-97ac-4a6f-8932-c6a3b0974060'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLabelGroupsGroupIdLabelsLabelId: t.procedure
    .input(
      z.object({
        group_id: z.uuid().meta({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
        label_id: z.uuid().meta({ examples: ['33279b4f-97ac-4a6f-8932-c6a3b0974060'] }),
        name: z.string().min(1).max(100).meta({ description: 'The new name for the label.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
