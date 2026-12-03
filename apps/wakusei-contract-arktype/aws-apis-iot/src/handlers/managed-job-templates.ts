import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getManagedJobTemplatesTemplateName = os.getManagedJobTemplatesTemplateName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getManagedJobTemplates = os.getManagedJobTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
