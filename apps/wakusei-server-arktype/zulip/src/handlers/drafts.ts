import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type(JsonSuccessBaseSchema).and(
      type({
        'result?': 'unknown',
        'msg?': 'unknown',
        'ignored_parameters_unsupported?': 'unknown',
        'count?': type('number.integer').describe(
          'The number of drafts the user currently has. Also the\nnumber of drafts returned under "drafts".\n',
        ),
        'drafts?': type(DraftSchema)
          .array()
          .describe(
            "Returns all of the current user's drafts, in order of last edit time\n(with the most recently edited draft appearing first).\n",
          ),
        '+': 'reject',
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
    type(JsonSuccessBaseSchema).and(
      type({
        'result?': 'unknown',
        'msg?': 'unknown',
        'ignored_parameters_unsupported?': 'unknown',
        'ids?': type('number.integer[]').describe(
          'An array of the IDs for the drafts that were just created in the same\norder as they were submitted.\n',
        ),
        '+': 'reject',
      }),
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
    type({
      draft_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      draft_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
