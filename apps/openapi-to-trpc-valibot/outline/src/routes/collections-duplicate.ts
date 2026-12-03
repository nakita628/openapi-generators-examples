import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CollectionSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const collectionsDuplicateRouter = t.router({
  postCollectionsDuplicate: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the collection to duplicate.'),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description(
              "An optional name for the new collection. If omitted, the original collection's name is reused.",
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CollectionSchema, policies: v.array(PolicySchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
