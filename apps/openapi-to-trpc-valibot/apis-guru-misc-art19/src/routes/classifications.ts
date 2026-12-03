import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ClassificationSchema, LinksSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const classificationsRouter = t.router({
  getClassifications: t.procedure
    .input(
      v.partial(
        v.object({
          'ids[]': v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          'page[number]': v.pipe(v.number(), v.integer(), v.minValue(1)),
          'page[size]': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          type: v.picklist(['AlternateFeedType', 'Genre', 'Industry', 'Language', 'MediaRating']),
          q: v.string(),
          is_country: v.string(),
          sort: v.array(v.picklist(['created_at', 'updated_at', 'value'])),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(ClassificationSchema), links: LinksSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassificationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ClassificationSchema, links: ResourceLinkSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
