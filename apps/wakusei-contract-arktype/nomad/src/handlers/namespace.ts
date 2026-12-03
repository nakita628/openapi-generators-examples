import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postNamespace = os.postNamespace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNamespaceNamespaceName = os.getNamespaceNamespaceName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postNamespaceNamespaceName = os.postNamespaceNamespaceName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteNamespaceNamespaceName = os.deleteNamespaceNamespaceName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
