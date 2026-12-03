import { os } from '@orpc/server'
import { OBReadBeneficiary5Schema } from '../components'

export const getBeneficiaries = os
  .route({
    method: 'GET',
    path: '/beneficiaries',
    tags: ['Beneficiaries'],
    summary: 'Get Beneficiaries',
    successDescription: 'Beneficiaries Read',
  })
  .output(OBReadBeneficiary5Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
