import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getJobtemplates = os.getJobtemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postJobtemplates = os.postJobtemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobtemplatesTemplateId = os.getJobtemplatesTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteJobtemplatesTemplateId = os.deleteJobtemplatesTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
