import { os } from '@orpc/server'
import { type } from 'arktype'
import { NetlicensingSchema } from '../components'

export const getLicense = os
  .route({
    method: 'GET',
    path: '/license',
    tags: ['License'],
    summary: 'List Licenses',
    description: 'Return a list of all Licenses for the current Vendor',
    successDescription: 'Successful request',
  })
  .output(type(NetlicensingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLicense = os
  .route({
    method: 'POST',
    path: '/license',
    tags: ['License'],
    summary: 'Create License',
    description: 'Creates a new License',
    successDescription: 'Successful request',
  })
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLicenseLicenseNumber = os
  .route({
    method: 'GET',
    path: '/license/{licenseNumber}',
    tags: ['License'],
    summary: 'Get License',
    description: "Get License by a 'licenseNumber'",
    successDescription: 'Successful request',
  })
  .input(type({ licenseNumber: type('string') }))
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLicenseLicenseNumber = os
  .route({
    method: 'POST',
    path: '/license/{licenseNumber}',
    tags: ['License'],
    summary: 'Update License',
    description: "Update License by a 'licenseNumber'",
    successDescription: 'Successful request',
  })
  .input(type({ licenseNumber: type('string') }))
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLicenseLicenseNumber = os
  .route({
    method: 'DELETE',
    path: '/license/{licenseNumber}',
    tags: ['License'],
    summary: 'Delete License',
    description: "Delete License by a 'licenseNumber'",
    successDescription: 'Successful request',
  })
  .input(type({ licenseNumber: type('string') }))
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
