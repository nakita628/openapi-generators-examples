import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DraftSchema, JsonSuccessBaseSchema, JsonSuccessSchema } from '../components'

const t = initTRPC.create()

export const draftsRouter = t.router({
  getDrafts: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrafts: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDraftsDraftId: t.procedure
    .input(z.object({ draft_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDraftsDraftId: t.procedure
    .input(z.object({ draft_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
