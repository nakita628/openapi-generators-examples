import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'name?': type('string'),
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'distance?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 150'),
      'country?': type('string'),
      'region?': type('string'),
      'postal_code?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(
    type({
      'end_index?': type('number.integer').describe(
        'The index of the last group being returned (an integer between start_index and num_groups).',
      ),
      'groups?': type(GroupSchema).array(),
      'num_groups?': type('number.integer').describe('The total number of groups available.'),
      'num_pages?': type('number.integer').describe('The total number of pages available.'),
      'page?': type('number.integer').describe('The page number of the groups being returned.'),
      'per_page?': type('number.integer').describe('The number of groups being returned per page.'),
      'start_index?': type('number.integer').describe(
        'The index of the first group being returned (an integer between 1 and num_groups).',
      ),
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
  .input(type({ group_ids: type('string') }))
  .output(type(GroupSchema).array())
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
    type({
      'groups?': type(GroupSchema)
        .array()
        .describe("Updated data about the groups and the current users' membership to each group."),
      'over_group_limit?': type('boolean').describe(
        "When this is true, it means that some of the membership requests weren't processed in order to keep the user from going over the 12 group limit (the membership field of the groups can be used to determine which requests were processed).\n",
      ),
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
  .input(type({ group_id: type('string') }))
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
  .input(type({ group_id: type('string') }))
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
  .input(type({ group_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsGroupIdUnsubscribe = os
  .route({
    method: 'POST',
    path: '/groups/{group_id}/unsubscribe',
    tags: ['groups'],
    summary: 'Leave a group',
    successDescription: "Updated data about the group and the current users' membership.",
  })
  .input(type({ group_id: type('string') }))
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
