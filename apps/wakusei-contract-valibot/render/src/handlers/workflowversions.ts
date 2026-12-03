import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWorkflowversions = os.getWorkflowversions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWorkflowversions = os.postWorkflowversions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkflowversionsWorkflowVersionId = os.getWorkflowversionsWorkflowVersionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
