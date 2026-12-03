import { os } from '@orpc/server'
import * as z from 'zod'
import { AssociationSchema } from '../components'

export const getAssociationsObjectId = os
  .route({
    method: 'GET',
    path: '/Associations/{ObjectId}',
    tags: ['Files'],
    summary: 'Retrieves an association object using a unique object ID',
    description: 'By passing in the appropriate options, you can retrieve an association',
    successDescription: 'search results matching criteria',
  })
  .input(
    z.object({
      ObjectId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      pagesize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(100),
        )
        .meta({ examples: [50] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssociationsCount = os
  .route({
    method: 'GET',
    path: '/Associations/Count',
    tags: ['Files'],
    summary: 'Retrieves a count of associations for a list of objects.',
    description:
      'By passing in the appropriate options, you can retrieve the association count for objects',
    successDescription: 'A dictionary of the object Ids and associations count',
  })
  .input(
    z.object({
      ObjectIds: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid().meta({ examples: ['1270bf7c-5d18-473a-9231-1e36c4bd33ed'] })),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
