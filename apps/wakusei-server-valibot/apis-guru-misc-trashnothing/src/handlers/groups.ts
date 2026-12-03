import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      name: v.optional(v.string()),
      latitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      longitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      distance: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 150 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
              v.maxValue(150),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      country: v.optional(v.string()),
      region: v.optional(v.string()),
      postal_code: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsMultiple = os
  .route({
    method: 'GET',
    path: '/groups/multiple',
    tags: ['groups'],
    summary: 'Retrieve multiple groups',
    successDescription: 'The groups.',
  })
  .input(v.object({ group_ids: v.string() }))
  .output(v.array(GroupSchema))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGroupId = os
  .route({
    method: 'GET',
    path: '/groups/{group_id}',
    tags: ['groups'],
    summary: 'Retrieve a group',
    successDescription: 'The group.',
  })
  .input(v.object({ group_id: v.string() }))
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
  .input(v.object({ group_id: v.string() }))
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
  .input(v.object({ group_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsGroupIdUnsubscribe = os
  .route({
    method: 'POST',
    path: '/groups/{group_id}/unsubscribe',
    tags: ['groups'],
    summary: 'Leave a group',
    successDescription: "Updated data about the group and the current users' membership.",
  })
  .input(v.object({ group_id: v.string() }))
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
