import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GroupSchema } from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        latitude: z.number().exactOptional(),
        longitude: z.number().exactOptional(),
        distance: z.number().min(0).max(150).default(100).exactOptional(),
        country: z.string().exactOptional(),
        region: z.string().exactOptional(),
        postal_code: z.string().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(100).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        end_index: z
          .int()
          .meta({
            description:
              'The index of the last group being returned (an integer between start_index and num_groups).',
          })
          .exactOptional(),
        groups: z.array(GroupSchema).exactOptional(),
        num_groups: z
          .int()
          .meta({ description: 'The total number of groups available.' })
          .exactOptional(),
        num_pages: z
          .int()
          .meta({ description: 'The total number of pages available.' })
          .exactOptional(),
        page: z
          .int()
          .meta({ description: 'The page number of the groups being returned.' })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ description: 'The number of groups being returned per page.' })
          .exactOptional(),
        start_index: z
          .int()
          .meta({
            description:
              'The index of the first group being returned (an integer between 1 and num_groups).',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsMultiple: t.procedure
    .input(z.object({ group_ids: z.string() }))
    .output(z.array(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsSubscribe: t.procedure
    .output(
      z.object({
        groups: z
          .array(GroupSchema)
          .meta({
            description:
              "Updated data about the groups and the current users' membership to each group.",
          })
          .exactOptional(),
        over_group_limit: z
          .boolean()
          .meta({
            description:
              "When this is true, it means that some of the membership requests weren't processed in order to keep the user from going over the 12 group limit (the membership field of the groups can be used to determine which requests were processed).\n",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupId: t.procedure
    .input(z.object({ group_id: z.string() }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdAnswers: t.procedure
    .input(z.object({ group_id: z.string(), body: z.record(z.string(), z.string()) }))
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdContact: t.procedure.input(z.object({ group_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGroupsGroupIdUnsubscribe: t.procedure
    .input(z.object({ group_id: z.string() }))
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
