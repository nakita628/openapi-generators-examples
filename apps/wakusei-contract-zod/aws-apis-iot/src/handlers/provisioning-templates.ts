import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postProvisioningTemplatesTemplateNameProvisioningClaim =
  os.postProvisioningTemplatesTemplateNameProvisioningClaim.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProvisioningTemplates = os.getProvisioningTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProvisioningTemplates = os.postProvisioningTemplates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProvisioningTemplatesTemplateNameVersions =
  os.getProvisioningTemplatesTemplateNameVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProvisioningTemplatesTemplateNameVersions =
  os.postProvisioningTemplatesTemplateNameVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProvisioningTemplatesTemplateName = os.getProvisioningTemplatesTemplateName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteProvisioningTemplatesTemplateName =
  os.deleteProvisioningTemplatesTemplateName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchProvisioningTemplatesTemplateName =
  os.patchProvisioningTemplatesTemplateName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProvisioningTemplatesTemplateNameVersionsVersionId =
  os.getProvisioningTemplatesTemplateNameVersionsVersionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteProvisioningTemplatesTemplateNameVersionsVersionId =
  os.deleteProvisioningTemplatesTemplateNameVersionsVersionId.handler(async ({ input }) => { throw new Error('Not implemented') })
