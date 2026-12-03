import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GroupSchema } from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure
    .input(
      v.object({
        name: v.optional(v.string()),
        latitude: v.optional(v.number()),
        longitude: v.optional(v.number()),
        distance: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(150)), 100),
        country: v.optional(v.string()),
        region: v.optional(v.string()),
        postal_code: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
      }),
    )
    .output(
      v.partial(
        v.object({
          end_index: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The index of the last group being returned (an integer between start_index and num_groups).',
            ),
          ),
          groups: v.array(GroupSchema),
          num_groups: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The total number of groups available.'),
          ),
          num_pages: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The total number of pages available.'),
          ),
          page: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The page number of the groups being returned.'),
          ),
          per_page: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of groups being returned per page.'),
          ),
          start_index: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The index of the first group being returned (an integer between 1 and num_groups).',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsMultiple: t.procedure
    .input(v.object({ group_ids: v.string() }))
    .output(v.array(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsSubscribe: t.procedure
    .output(
      v.partial(
        v.object({
          groups: v.pipe(
            v.array(GroupSchema),
            v.description(
              "Updated data about the groups and the current users' membership to each group.",
            ),
          ),
          over_group_limit: v.pipe(
            v.boolean(),
            v.description(
              "When this is true, it means that some of the membership requests weren't processed in order to keep the user from going over the 12 group limit (the membership field of the groups can be used to determine which requests were processed).\n",
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupId: t.procedure
    .input(v.object({ group_id: v.string() }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdAnswers: t.procedure
    .input(v.object({ group_id: v.string(), body: v.record(v.string(), v.string()) }))
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdContact: t.procedure.input(v.object({ group_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGroupsGroupIdUnsubscribe: t.procedure
    .input(v.object({ group_id: v.string() }))
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
