import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const collectionsMoveRouter = t.router({
  postCollectionsMove: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the collection.'),
        ),
        index: v.pipe(
          v.string(),
          v.description(
            'The fractional index to move the collection to, used for ordering in the sidebar.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          data: v.partial(
            v.object({
              index: v.pipe(
                v.string(),
                v.description('The fractional index the collection was moved to.'),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
