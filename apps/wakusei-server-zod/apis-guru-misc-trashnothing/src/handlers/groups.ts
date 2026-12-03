import { os } from '@orpc/server'
import * as z from 'zod'
import { GroupSchema } from '../components'

export const getGroups = os
  .route({
    method: 'GET',
    path: '/groups',
    tags: ['groups'],
    summary: 'Search groups',
    successDescription: 'The groups and paging data.',
  })
  .input(
    z.object({
      name: z.string().exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      distance: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(150),
        )
        .default(100)
        .exactOptional(),
      country: z.string().exactOptional(),
      region: z.string().exactOptional(),
      postal_code: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsMultiple = os
  .route({
    method: 'GET',
    path: '/groups/multiple',
    tags: ['groups'],
    summary: 'Retrieve multiple groups',
    successDescription: 'The groups.',
  })
  .input(z.object({ group_ids: z.string() }))
  .output(z.array(GroupSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsSubscribe = os
  .route({
    method: 'POST',
    path: '/groups/subscribe',
    tags: ['groups'],
    summary: 'Join groups',
    description:
      "Request membership to one or more groups. <br /><br /> NOTE: Any group with a has_questions field set to true will also require answers to the groups' new member questionnaire to be submitted.  Groups waiting for answers will have their membership field set to 'pending-questions'.  And the questionnaire that needs to be answered can be found in the membership.questionnaire field of the group after a subscribe request is made to that group.\n",
    successDescription: 'The groups with updated membership data.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGroupId = os
  .route({
    method: 'GET',
    path: '/groups/{group_id}',
    tags: ['groups'],
    summary: 'Retrieve a group',
    successDescription: 'The group.',
  })
  .input(z.object({ group_id: z.string() }))
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsGroupIdAnswers = os
  .route({
    method: 'POST',
    path: '/groups/{group_id}/answers',
    tags: ['groups'],
    summary: 'Submit group answers',
    description:
      'Submits answers to a groups\' membership questionnaire. <br /><br /> The request body should be a JSON object mapping each question from the group membership.questionnaire.questions field to an answer (eg. {"Where do you live?": "New York City"} ). All questions are required so no null or empty string answers are allowed.\n',
    successDescription: 'The updated group.',
  })
  .input(z.object({ group_id: z.string() }))
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsGroupIdContact = os
  .route({
    method: 'POST',
    path: '/groups/{group_id}/contact',
    tags: ['groups'],
    summary: 'Contact group moderators',
    successDescription: 'Message was sent to moderators.',
  })
  .input(z.object({ group_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsGroupIdUnsubscribe = os
  .route({
    method: 'POST',
    path: '/groups/{group_id}/unsubscribe',
    tags: ['groups'],
    summary: 'Leave a group',
    successDescription: "Updated data about the group and the current users' membership.",
  })
  .input(z.object({ group_id: z.string() }))
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
