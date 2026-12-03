import { os } from '@orpc/server'
import { type } from 'arktype'

export const getChamberofcommerceChamberOfCommerceNumberCompanyinformation = os
  .route({
    method: 'GET',
    path: '/chamberofcommerce/{chamberOfCommerceNumber}/companyinformation',
    tags: ['Chamber of commerce'],
    summary: 'Acquire company information',
    description:
      '__Activity name:__ GetCompanyInformationByChamberOfCommerceNumber\n\nThis endpoint allows the user to acquire basic company information for a specific chamber of commerce number.\n',
  })
  .input(type({ chamberOfCommerceNumber: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
