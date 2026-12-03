import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLicensetemplate = os.getLicensetemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLicensetemplate = os.postLicensetemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLicensetemplateLicenseTemplateNumber =
  os.getLicensetemplateLicenseTemplateNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLicensetemplateLicenseTemplateNumber =
  os.postLicensetemplateLicenseTemplateNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLicensetemplateLicenseTemplateNumber =
  os.deleteLicensetemplateLicenseTemplateNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
