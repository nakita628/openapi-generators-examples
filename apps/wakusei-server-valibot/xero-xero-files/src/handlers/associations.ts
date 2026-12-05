import { os } from '@orpc/server'
import * as v from 'valibot'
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
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 100, examples: [50] }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(100),
          ),
          v.metadata({ examples: [50] }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, examples: [2] }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          v.metadata({ examples: [2] }),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['Name', 'Size', 'CreatedDateUtc', 'AssociationDateUtc']),
            'CreatedDateUtc',
          ),
          v.metadata({ examples: ['Associations/{ObjectId}?sort=CreatedDateUtc'] }),
        ),
      ),
      direction: v.optional(
        v.pipe(
          v.picklist(['ASC', 'DESC']),
          v.metadata({ examples: ['Associations/{ObjectId}?sort=CreatedDateUtc&direction=DESC'] }),
        ),
      ),
    }),
  )
  .output(v.array(AssociationSchema))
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
    v.object({
      ObjectIds: v.pipe(
        v.unknown(),
        v.metadata({
          type: 'array',
          items: {
            type: 'string',
            format: 'uuid',
            examples: ['1270bf7c-5d18-473a-9231-1e36c4bd33ed'],
          },
        }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
