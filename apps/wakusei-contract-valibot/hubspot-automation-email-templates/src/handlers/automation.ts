import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAutomationEmailTemplates202609 = os.getAutomationEmailTemplates202609.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAutomationEmailTemplates202609 = os.postAutomationEmailTemplates202609.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAutomationEmailTemplates202609Folders =
  os.getAutomationEmailTemplates202609Folders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAutomationEmailTemplates202609TemplateId =
  os.getAutomationEmailTemplates202609TemplateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAutomationEmailTemplates202609TemplateId =
  os.patchAutomationEmailTemplates202609TemplateId.handler(async ({ input }) => { throw new Error('Not implemented') })
