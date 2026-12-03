import { os } from '@orpc/server'
import { type } from 'arktype'
import { LicenseTemplateInfoSchema, LicensesTemplateListEntrySchema } from '../components'

export const getLicenses = os
  .route({
    method: 'GET',
    path: '/licenses',
    tags: ['miscellaneous'],
    summary: 'Returns a list of all license templates',
    successDescription: 'LicenseTemplateList',
  })
  .output(type(LicensesTemplateListEntrySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLicensesName = os
  .route({
    method: 'GET',
    path: '/licenses/{name}',
    tags: ['miscellaneous'],
    summary: 'Returns information about a license template',
    successDescription: 'LicenseTemplateInfo',
  })
  .input(type({ name: type('string') }))
  .output(LicenseTemplateInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
