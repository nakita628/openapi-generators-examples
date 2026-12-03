import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreatePollBodySchema,
  CreatePollResponseSchema,
  EndPollBodySchema,
  EndPollResponseSchema,
  GetPollsResponseSchema,
} from '../components'

export const getPolls = os
  .route({
    method: 'GET',
    path: '/polls',
    tags: ['Polls'],
    summary: 'Gets a list of polls that the broadcaster created.',
    description:
      'Gets a list of polls that the broadcaster created.\n\nPolls are available for 90 days after they’re created.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:polls** or **channel:manage:polls** scope.',
    successDescription: "Successfully retrieved the broadcaster's polls.",
  })
  .input(
    v.object({
      broadcaster_id: v.string(),
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      first: v.optional(v.string()),
      after: v.optional(v.string()),
    }),
  )
  .output(GetPollsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPolls = os
  .route({
    method: 'POST',
    path: '/polls',
    tags: ['Polls'],
    summary: 'Creates a poll that viewers in the broadcaster’s channel can vote on.',
    description:
      'Creates a poll that viewers in the broadcaster’s channel can vote on.\n\nThe poll begins as soon as it’s created. You may run only one poll at a time.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:polls** scope.',
    successDescription: 'Successfully created the poll.',
  })
  .input(CreatePollBodySchema)
  .output(CreatePollResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPolls = os
  .route({
    method: 'PATCH',
    path: '/polls',
    tags: ['Polls'],
    summary: 'End an active poll.',
    description:
      'Ends an active poll. You have the option to end it or end it and archive it.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:polls** scope.',
    successDescription: 'Successfully ended the poll.',
  })
  .input(EndPollBodySchema)
  .output(EndPollResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
