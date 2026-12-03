import { os } from '@orpc/server'
import * as v from 'valibot'

export const getChamberofcommerceChamberOfCommerceNumberCompanyinformation = os
  .route({
    method: 'GET',
    path: '/chamberofcommerce/{chamberOfCommerceNumber}/companyinformation',
    tags: ['Chamber of commerce'],
    summary: 'Acquire company information',
    description:
      '__Activity name:__ GetCompanyInformationByChamberOfCommerceNumber\n\nThis endpoint allows the user to acquire basic company information for a specific chamber of commerce number.\n',
  })
  .input(v.object({ chamberOfCommerceNumber: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
