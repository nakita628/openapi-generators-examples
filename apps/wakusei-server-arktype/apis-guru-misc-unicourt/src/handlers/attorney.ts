import { os } from '@orpc/server'
import { type } from 'arktype'
import { AttorneySchema, PartyAttorneyAssociationsSchema } from '../components'

export const getAttorneyAttorneyId = os
  .route({
    method: 'GET',
    path: '/attorney/{attorneyId}',
    tags: ['Case Docket API'],
    summary: 'Gets details for a requested Attorney ID.',
    description: 'Retrieve the attorney with the specified attorneyId value.',
    successDescription: 'The request is recieved.',
  })
  .input(
    type({
      attorneyId: type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
    }),
  )
  .output(AttorneySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAttorneyAttorneyIdAssociatedParties = os
  .route({
    method: 'GET',
    path: '/attorney/{attorneyId}/associatedParties',
    tags: ['Case Docket API'],
    summary: 'Gets Associated Party details for a requested Attorney ID.',
    description:
      'Retrieve the parties represented by the attorney with the specified attorneyId value.',
    successDescription: 'The request is recieved.',
  })
  .input(
    type({
      attorneyId: type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PartyAttorneyAssociationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
