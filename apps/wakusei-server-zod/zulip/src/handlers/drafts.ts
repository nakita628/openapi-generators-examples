import { os } from '@orpc/server'
import * as z from 'zod'
import { DraftSchema, JsonSuccessBaseSchema, JsonSuccessSchema } from '../components'

export const getDrafts = os
  .route({
    method: 'GET',
    path: '/drafts',
    tags: ['drafts'],
    summary: 'Get drafts',
    description: 'Fetch all drafts for the current user.\n',
    successDescription: 'Success.',
  })
  .output(
    z.intersection(
      JsonSuccessBaseSchema,
      z
        .strictObject({
          result: z.any().exactOptional(),
          msg: z.any().exactOptional(),
          ignored_parameters_unsupported: z.any().exactOptional(),
          count: z
            .int()
            .meta({
              description:
                'The number of drafts the user currently has. Also the\nnumber of drafts returned under "drafts".\n',
              examples: [3],
            })
            .exactOptional(),
          drafts: z
            .array(DraftSchema)
            .meta({
              description:
                "Returns all of the current user's drafts, in order of last edit time\n(with the most recently edited draft appearing first).\n",
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              result: 'success',
              msg: '',
              count: 3,
              drafts: [
                {
                  id: 1,
                  type: 'stream',
                  to: [3],
                  topic: 'sync drafts',
                  content: "Let's add backend support for syncing drafts.",
                  timestamp: 1595479019,
                },
                {
                  id: 2,
                  type: 'private',
                  to: [4],
                  topic: '',
                  content: 'What if we made it possible to sync drafts in Zulip?',
                  timestamp: 1595479019,
                },
                {
                  id: 3,
                  type: 'private',
                  to: [4, 10],
                  topic: '',
                  content: 'What if we made it possible to sync drafts in Zulip?',
                  timestamp: 1595479019,
                },
              ],
            },
          ],
        }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDrafts = os
  .route({
    method: 'POST',
    path: '/drafts',
    tags: ['drafts'],
    summary: 'Create drafts',
    description:
      'Create one or more drafts on the server. These drafts will be automatically\nsynchronized to other clients via `drafts` events.\n',
    successDescription: 'Success.',
  })
  .output(
    z.intersection(
      JsonSuccessBaseSchema,
      z
        .strictObject({
          result: z.any().exactOptional(),
          msg: z.any().exactOptional(),
          ignored_parameters_unsupported: z.any().exactOptional(),
          ids: z
            .array(z.int())
            .meta({
              description:
                'An array of the IDs for the drafts that were just created in the same\norder as they were submitted.\n',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ result: 'success', msg: '', ids: [1, 2, 3] }] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDraftsDraftId = os
  .route({
    method: 'DELETE',
    path: '/drafts/{draft_id}',
    tags: ['drafts'],
    summary: 'Delete a draft',
    description:
      'Delete a single draft from the server. The deletion will be automatically\nsynchronized to other clients via a `drafts` event.\n',
    successDescription: 'Success.',
  })
  .input(
    z.object({
      draft_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDraftsDraftId = os
  .route({
    method: 'PATCH',
    path: '/drafts/{draft_id}',
    tags: ['drafts'],
    summary: 'Edit a draft',
    description:
      'Edit a draft on the server. The edit will be automatically\nsynchronized to other clients via `drafts` events.\n',
    successDescription: 'Success.',
  })
  .input(
    z.object({
      draft_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
