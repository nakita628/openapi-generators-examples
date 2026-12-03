import { os } from '@orpc/server'
import * as z from 'zod'
import { NetlicensingSchema } from '../components'

export const getLicensetemplate = os
  .route({
    method: 'GET',
    path: '/licensetemplate',
    tags: ['License Template'],
    summary: 'List License Templates',
    description: 'Return a list of all License Templates for the current Vendor',
    successDescription: 'Successful request',
  })
  .output(z.array(NetlicensingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLicensetemplate = os
  .route({
    method: 'POST',
    path: '/licensetemplate',
    tags: ['License Template'],
    summary: 'Create License Template',
    description: 'Creates a new License Template',
    successDescription: 'Successful request',
  })
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLicensetemplateLicenseTemplateNumber = os
  .route({
    method: 'GET',
    path: '/licensetemplate/{licenseTemplateNumber}',
    tags: ['License Template'],
    summary: 'Get License Template',
    description: "Return a License Template by 'licenseTemplateNumber'",
    successDescription: 'Successful request',
  })
  .input(z.object({ licenseTemplateNumber: z.string() }))
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLicensetemplateLicenseTemplateNumber = os
  .route({
    method: 'POST',
    path: '/licensetemplate/{licenseTemplateNumber}',
    tags: ['License Template'],
    summary: 'Update License Template',
    description:
      'Sets the provided properties to a License Template. Return an updated License Template',
    successDescription: 'Successful request',
  })
  .input(z.object({ licenseTemplateNumber: z.string() }))
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLicensetemplateLicenseTemplateNumber = os
  .route({
    method: 'DELETE',
    path: '/licensetemplate/{licenseTemplateNumber}',
    tags: ['License Template'],
    summary: 'Delete License Template',
    description: "Delete a License Template by 'number'.",
    successDescription: 'Successful request',
  })
  .input(
    z.object({ licenseTemplateNumber: z.string(), forceCascade: z.stringbool().exactOptional() }),
  )
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
