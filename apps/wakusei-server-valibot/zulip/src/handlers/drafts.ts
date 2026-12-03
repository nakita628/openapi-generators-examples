import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.partial(
          v.strictObject({
            result: v.any(),
            msg: v.any(),
            ignored_parameters_unsupported: v.any(),
            count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The number of drafts the user currently has. Also the\nnumber of drafts returned under "drafts".\n',
              ),
              v.metadata({ examples: [3] }),
            ),
            drafts: v.pipe(
              v.array(DraftSchema),
              v.description(
                "Returns all of the current user's drafts, in order of last edit time\n(with the most recently edited draft appearing first).\n",
              ),
            ),
          }),
        ),
        v.metadata({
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
    ]),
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
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.partial(
          v.strictObject({
            result: v.any(),
            msg: v.any(),
            ignored_parameters_unsupported: v.any(),
            ids: v.pipe(
              v.array(v.pipe(v.number(), v.integer())),
              v.description(
                'An array of the IDs for the drafts that were just created in the same\norder as they were submitted.\n',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ result: 'success', msg: '', ids: [1, 2, 3] }] }),
      ),
    ]),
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
    v.object({
      draft_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      draft_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
