import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSandbox = os.postSandbox.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSandbox = os.putSandbox.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSandboxSandboxId = os.getSandboxSandboxId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSandboxSandboxId = os.deleteSandboxSandboxId.handler(async ({ input }) => { throw new Error('Not implemented') })
