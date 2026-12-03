import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ClassificationInclusionSchema, LinksSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const classificationInclusionsRouter = t.router({
  getClassificationInclusions: t.procedure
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
          classification_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          classification_type: v.picklist([
            'AlternateFeedType',
            'Genre',
            'Industry',
            'Language',
            'MediaRating',
          ]),
          classified_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          classified_type: v.picklist(['Series', 'Season', 'Episode']),
          q: v.string(),
          sort: v.array(v.picklist(['classification_value', 'created_at', 'position'])),
        }),
      ),
    )
    .output(
      v.partial(v.object({ data: v.array(ClassificationInclusionSchema), links: LinksSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassificationInclusionsId: t.procedure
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
    .output(v.partial(v.object({ data: ClassificationInclusionSchema, links: ResourceLinkSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
