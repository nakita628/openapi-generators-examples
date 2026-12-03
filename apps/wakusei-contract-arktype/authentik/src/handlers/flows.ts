import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFlowsBindings = os.getFlowsBindings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFlowsBindings = os.postFlowsBindings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFlowsBindingsFsbUuid = os.getFlowsBindingsFsbUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFlowsBindingsFsbUuid = os.putFlowsBindingsFsbUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFlowsBindingsFsbUuid = os.deleteFlowsBindingsFsbUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchFlowsBindingsFsbUuid = os.patchFlowsBindingsFsbUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFlowsBindingsFsbUuidUsedBy = os.getFlowsBindingsFsbUuidUsedBy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFlowsExecutorFlowSlug = os.getFlowsExecutorFlowSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFlowsExecutorFlowSlug = os.postFlowsExecutorFlowSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFlowsInspectorFlowSlug = os.getFlowsInspectorFlowSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFlowsInstances = os.getFlowsInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFlowsInstances = os.postFlowsInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFlowsInstancesSlug = os.getFlowsInstancesSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFlowsInstancesSlug = os.putFlowsInstancesSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFlowsInstancesSlug = os.deleteFlowsInstancesSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFlowsInstancesSlug = os.patchFlowsInstancesSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFlowsInstancesSlugDiagram = os.getFlowsInstancesSlugDiagram.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFlowsInstancesSlugExecute = os.getFlowsInstancesSlugExecute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFlowsInstancesSlugExport = os.getFlowsInstancesSlugExport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFlowsInstancesSlugUsedBy = os.getFlowsInstancesSlugUsedBy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postFlowsInstancesCacheClear = os.postFlowsInstancesCacheClear.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFlowsInstancesCacheInfo = os.getFlowsInstancesCacheInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
