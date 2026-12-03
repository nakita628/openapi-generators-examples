import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2TemplatesNamespaceKindNameParameterSchema =
  os.getV2TemplatesNamespaceKindNameParameterSchema.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Actions = os.getV2Actions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Tasks = os.getV2Tasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Tasks = os.postV2Tasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2TasksTaskId = os.getV2TasksTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2TasksTaskIdCancel = os.postV2TasksTaskIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2TasksTaskIdRetry = os.postV2TasksTaskIdRetry.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2TasksTaskIdEvents = os.getV2TasksTaskIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2DryRun = os.postV2DryRun.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2AutocompleteProviderResource = os.postV2AutocompleteProviderResource.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2TemplatingExtensions = os.getV2TemplatingExtensions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
