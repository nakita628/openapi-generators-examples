import { os } from '@orpc/server'
import * as v from 'valibot'

export const postAuthPoll = os
  .route({
    method: 'POST',
    path: '/auth/poll',
    tags: ['auth'],
    summary: 'Poll whether an authentication request was confirmed',
    description:
      "Using the token acquired in the `start` endpoint, you can start polling this endpoint once every 10 seconds.\n\nWhen the user has confirmed the authentication request on their end, this endpoint will return the user's API key that you can use in subsequent authenticated endpoints. Note that it'll do so only once, subsequent requests after the initial 200 response will return a 404.\n\nFor as long as the user did not yet confirm their authentication request, this endpoint will return a 403.\n",
    successDescription: 'The user confirmed the authentication request',
  })
  .input(v.partial(v.object({ token: v.string() })))
  .output(
    v.partial(
      v.object({
        apikey: v.pipe(v.string(), v.description("The user's API key")),
        username: v.pipe(v.string(), v.description("The user's username")),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthStart = os
  .route({
    method: 'POST',
    path: '/auth/start',
    tags: ['auth'],
    summary: 'Start an authentication request',
    description:
      "If you want to access the TVmaze API on behalf of a user without querying them for their password, use this endpoint.\n\nTo get started, send a POST request containing the user's email address. The response will contain a `token`, which you can use as input to the `poll` endpoint. The user will receive an email prompting them to confirm the authentication request.\n\nAlternatively, if you expect the user to be logged in to TVmaze on the device they are currently interacting with, you can set `email_confirmation` to false and redirect them to the `confirm_url` URL. If they are logged in to TVmaze, they will be able to confirm the authentication request instantly.\n",
    successDescription: 'The authentication request was succesfully started',
  })
  .input(
    v.object({
      email: v.optional(v.pipe(v.string(), v.description("The user's email address"))),
      email_confirmation: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Whether to email the user a confirmation link'),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        confirm_url: v.pipe(
          v.string(),
          v.description('URL where the user can confirm the authentication request'),
        ),
        token: v.pipe(
          v.string(),
          v.description('Authentication token to use in the `poll` endpoint'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthValidate = os
  .route({
    method: 'GET',
    path: '/auth/validate',
    tags: ['auth'],
    summary: 'Validate your authentication credentials',
    description:
      "If the credentials supplied as HTTP basic are valid, the user's level of premium - if any - is returned.",
    successDescription: 'The supplied credentials are valid',
  })
  .output(
    v.partial(
      v.object({
        premium: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The user's premium level; 1 for Bronze, 2 for Silver, 3 for Gold; or 0 for none",
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
