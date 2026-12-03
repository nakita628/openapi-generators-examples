import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      vin: z.string().min(10),
      api_key: z.string().exactOptional(),
      sale_date: z.string().min(8),
    }),
  )
  .output(CRMResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
