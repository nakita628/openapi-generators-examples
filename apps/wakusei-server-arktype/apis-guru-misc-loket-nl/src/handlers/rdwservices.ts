import { os } from '@orpc/server'
import { type } from 'arktype'

export const getRdwservicesAdditionaltaxliability = os
  .route({
    method: 'GET',
    path: '/rdwservices/additionaltaxliability',
    tags: ['Fiscal company car'],
    summary: 'Acquire the additional tax liability by the license plate number (company car)',
    description:
      '__Activity name:__ GetAdditionalTaxliabilityByLicensePlateNumber\n\nThis endpoint allows the user to acquire values for specific properties in the company car resource. This endpoint will require a license plate number (vehicle registration number), and will return aggregated data based on its RDW-registration.\n',
  })
  .input(type({ licensePlateNumber: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
