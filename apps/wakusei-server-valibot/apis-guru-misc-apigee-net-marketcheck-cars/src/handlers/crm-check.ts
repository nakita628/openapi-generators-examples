import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      vin: v.pipe(v.string(), v.minCodePoints(10)),
      api_key: v.optional(v.string()),
      sale_date: v.pipe(v.string(), v.minCodePoints(8)),
    }),
  )
  .output(CRMResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
