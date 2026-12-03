import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PolicySchema, StarSchema } from '../components'

const t = initTRPC.create()

export const starsCreateRouter = t.router({
  postStarsCreate: t.procedure
    .input(
      v.partial(
        v.object({
          documentId: v.pipe(
            v.string(),
            v.description(
              'Identifier for the document to star. Either the UUID or the urlId is acceptable.',
            ),
          ),
          collectionId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          index: v.string(),
        }),
      ),
    )
    .output(v.partial(v.object({ data: StarSchema, policies: v.array(PolicySchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
