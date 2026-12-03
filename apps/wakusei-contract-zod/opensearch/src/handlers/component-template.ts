import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getComponentTemplate = os.getComponentTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getComponentTemplateName = os.getComponentTemplateName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postComponentTemplateName = os.postComponentTemplateName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putComponentTemplateName = os.putComponentTemplateName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteComponentTemplateName = os.deleteComponentTemplateName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
