import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      ObjectId: type('string.uuid'),
      'pagesize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'sort?': type("'Name' | 'Size' | 'CreatedDateUtc' | 'AssociationDateUtc'"),
      'direction?': type("'ASC' | 'DESC'"),
    }),
  )
  .output(type(AssociationSchema).array())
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
    type({
      ObjectIds: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
