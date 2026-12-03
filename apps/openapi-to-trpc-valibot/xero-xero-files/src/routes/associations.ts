import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AssociationSchema } from '../components'

const t = initTRPC.create()

export const AssociationsRouter = t.router({
  getAssociationsObjectId: t.procedure
    .input(
      v.object({
        ObjectId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        pagesize: v.optional(
          v.pipe(v.pipe(v.number(), v.integer(), v.maxValue(100)), v.metadata({ examples: [50] })),
        ),
        page: v.optional(
          v.pipe(v.pipe(v.number(), v.integer(), v.minValue(1)), v.metadata({ examples: [2] })),
        ),
        sort: v.pipe(
          v.optional(
            v.picklist(['Name', 'Size', 'CreatedDateUtc', 'AssociationDateUtc']),
            'CreatedDateUtc',
          ),
          v.metadata({ examples: ['Associations/{ObjectId}?sort=CreatedDateUtc'] }),
        ),
        direction: v.optional(
          v.pipe(
            v.picklist(['ASC', 'DESC']),
            v.metadata({
              examples: ['Associations/{ObjectId}?sort=CreatedDateUtc&direction=DESC'],
            }),
          ),
        ),
      }),
    )
    .output(v.array(AssociationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationsCount: t.procedure
    .input(
      v.object({
        ObjectIds: v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1270bf7c-5d18-473a-9231-1e36c4bd33ed'] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({}),
        v.metadata({
          examples: [
            '{ "19d4fc59-e799-410f-912b-03d4ab294d73": 2, "82195976-5175-45d4-926e-807ff10892e7": 1, "a8547af2-2900-4879-98b8-f1a780c78feb": 0}',
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
