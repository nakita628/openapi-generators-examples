import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWebsocketAttach = os.getWebsocketAttach.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebsocketExec = os.getWebsocketExec.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebsocketKubernetesShell = os.getWebsocketKubernetesShell.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWebsocketPod = os.getWebsocketPod.handler(async ({ input }) => { throw new Error('Not implemented') })
