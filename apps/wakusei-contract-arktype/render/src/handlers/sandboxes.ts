import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSandboxes = os.getSandboxes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSandboxes = os.postSandboxes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSandboxesSandboxId = os.getSandboxesSandboxId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSandboxesSandboxIdExecs = os.getSandboxesSandboxIdExecs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSandboxesSandboxIdExecsExecId = os.getSandboxesSandboxIdExecsExecId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSandboxesSandboxIdTerminate = os.postSandboxesSandboxIdTerminate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSandboxesSandboxIdSuspend = os.postSandboxesSandboxIdSuspend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSandboxesSandboxIdSnapshots = os.postSandboxesSandboxIdSnapshots.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSandboxesSandboxIdRunsOperationToken =
  os.postSandboxesSandboxIdRunsOperationToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSandboxesSandboxIdFilesOperationToken =
  os.postSandboxesSandboxIdFilesOperationToken.handler(async ({ input }) => { throw new Error('Not implemented') })
