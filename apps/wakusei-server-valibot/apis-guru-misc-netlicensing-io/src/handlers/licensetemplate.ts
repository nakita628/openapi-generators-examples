import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(NetlicensingSchema))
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
  .input(v.object({ licenseTemplateNumber: v.string() }))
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
  .input(v.object({ licenseTemplateNumber: v.string() }))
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
    v.object({
      licenseTemplateNumber: v.string(),
      forceCascade: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
