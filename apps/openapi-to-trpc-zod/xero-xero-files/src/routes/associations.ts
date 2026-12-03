import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AssociationSchema } from '../components'

const t = initTRPC.create()

export const AssociationsRouter = t.router({
  getAssociationsObjectId: t.procedure
    .input(
      z.object({
        ObjectId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        pagesize: z
          .int()
          .max(100)
          .meta({ examples: [50] })
          .exactOptional(),
        page: z
          .int()
          .min(1)
          .meta({ examples: [2] })
          .exactOptional(),
        sort: z
          .enum(['Name', 'Size', 'CreatedDateUtc', 'AssociationDateUtc'])
          .default('CreatedDateUtc')
          .meta({ examples: ['Associations/{ObjectId}?sort=CreatedDateUtc'] })
          .exactOptional(),
        direction: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['Associations/{ObjectId}?sort=CreatedDateUtc&direction=DESC'] })
          .exactOptional(),
      }),
    )
    .output(z.array(AssociationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationsCount: t.procedure
    .input(
      z.object({
        ObjectIds: z.array(z.uuid().meta({ examples: ['1270bf7c-5d18-473a-9231-1e36c4bd33ed'] })),
      }),
    )
    .output(
      z
        .object({})
        .meta({
          examples: [
            '{ "19d4fc59-e799-410f-912b-03d4ab294d73": 2, "82195976-5175-45d4-926e-807ff10892e7": 1, "a8547af2-2900-4879-98b8-f1a780c78feb": 0}',
          ],
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
