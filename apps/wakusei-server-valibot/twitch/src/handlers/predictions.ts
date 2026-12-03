import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreatePredictionBodySchema,
  CreatePredictionResponseSchema,
  EndPredictionBodySchema,
  EndPredictionResponseSchema,
  GetPredictionsResponseSchema,
} from '../components'

export const getPredictions = os
  .route({
    method: 'GET',
    path: '/predictions',
    tags: ['Predictions'],
    summary: 'Gets a list of Channel Points Predictions that the broadcaster created.',
    description:
      'Gets a list of Channel Points Predictions that the broadcaster created.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:predictions** or **channel:manage:predictions** scope.',
    successDescription: 'Successfully retrieved the list of predictions.',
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
  .output(GetPredictionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPredictions = os
  .route({
    method: 'POST',
    path: '/predictions',
    tags: ['Predictions'],
    summary: 'Create a Channel Points Prediction.',
    description:
      'Creates a Channel Points Prediction.\n\nWith a Channel Points Prediction, the broadcaster poses a question and viewers try to predict the outcome. The prediction runs as soon as it’s created. The broadcaster may run only one prediction at a time.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:predictions** scope.',
    successDescription: 'Successfully created the Channel Points Prediction.',
  })
  .input(CreatePredictionBodySchema)
  .output(CreatePredictionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPredictions = os
  .route({
    method: 'PATCH',
    path: '/predictions',
    tags: ['Predictions'],
    summary: 'Locks, resolves, or cancels a Channel Points Prediction.',
    description:
      'Locks, resolves, or cancels a Channel Points Prediction.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:predictions** scope.',
    successDescription: 'Successfully ended the prediction.',
  })
  .input(EndPredictionBodySchema)
  .output(EndPredictionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
