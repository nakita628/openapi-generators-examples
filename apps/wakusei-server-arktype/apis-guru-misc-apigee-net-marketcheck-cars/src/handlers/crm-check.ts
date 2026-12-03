import { os } from '@orpc/server'
import { type } from 'arktype'
import { CRMResponseSchema } from '../components'

export const getCrmCheckCarVin = os
  .route({
    method: 'GET',
    path: '/crm_check/car/{vin}',
    tags: ['CRM Cleanse API'],
    summary: 'CRM check of a particular vin',
    description: 'Check whether particular vin has had a listing after stipulated date or not',
    successDescription: 'CRM check for given vin',
  })
  .input(
    type({
      vin: type('string').narrow(
        (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
      ),
      'api_key?': type('string'),
      sale_date: type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
    }),
  )
  .output(CRMResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
