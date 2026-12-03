import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccountSchema, InstitutionSchema } from '../components'

export const getInstitutionsId = os
  .route({
    method: 'GET',
    path: '/institutions/{id}',
    tags: ['Institutions'],
    summary: 'Get institution',
    description: 'Gets an institution by its ID.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(InstitutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstitutionsId = os
  .route({
    method: 'PUT',
    path: '/institutions/{id}',
    tags: ['Institutions'],
    summary: 'Update institution',
    description: 'Updates the title and currency code for an institution.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'currency_code?': type('string').describe('A new currency code for the institution.'),
      'title?': type('string').describe('A new title for the institution.'),
    }),
  )
  .output(InstitutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInstitutionsId = os
  .route({
    method: 'DELETE',
    path: '/institutions/{id}',
    tags: ['Institutions'],
    summary: 'Delete institution',
    description:
      'Deletes an institution and all data within. Alternatively, another institution can be provided to merge the data into to avoid losing it.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'merge_into_institution_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstitutionsIdAccounts = os
  .route({
    method: 'GET',
    path: '/institutions/{id}/accounts',
    tags: ['Accounts'],
    summary: 'List accounts in institution',
    description: 'Lists accounts belonging to an institution by its ID.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(AccountSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
