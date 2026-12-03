import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PolicySchema, TemplateSchema } from '../components'

const t = initTRPC.create()

export const templatesDuplicateRouter = t.router({
  postTemplatesDuplicate: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the template to duplicate. Either the UUID or the urlId is acceptable.',
          ),
        ),
        title: v.optional(
          v.pipe(v.string(), v.description('Override the title of the duplicated template.')),
        ),
        collectionId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              "Identifier for the collection to place the duplicated template in. If not provided, uses the original template's collection.",
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: TemplateSchema, policies: v.array(PolicySchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
