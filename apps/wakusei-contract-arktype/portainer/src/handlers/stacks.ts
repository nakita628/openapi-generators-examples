import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStacks = os.getStacks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStacksId = os.getStacksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putStacksId = os.putStacksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteStacksId = os.deleteStacksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putStacksIdAssociate = os.putStacksIdAssociate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStacksIdFile = os.getStacksIdFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStacksIdGit = os.postStacksIdGit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putStacksIdGitRedeploy = os.putStacksIdGitRedeploy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStacksIdMigrate = os.postStacksIdMigrate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStacksIdStart = os.postStacksIdStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStacksIdStop = os.postStacksIdStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStacksCreateKubernetesRepository = os.postStacksCreateKubernetesRepository.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStacksCreateKubernetesString = os.postStacksCreateKubernetesString.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStacksCreateKubernetesUrl = os.postStacksCreateKubernetesUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStacksCreateStandaloneFile = os.postStacksCreateStandaloneFile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStacksCreateStandaloneRepository = os.postStacksCreateStandaloneRepository.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStacksCreateStandaloneString = os.postStacksCreateStandaloneString.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStacksCreateSwarmFile = os.postStacksCreateSwarmFile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStacksCreateSwarmRepository = os.postStacksCreateSwarmRepository.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStacksCreateSwarmString = os.postStacksCreateSwarmString.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteStacksNameName = os.deleteStacksNameName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStacksWebhooksWebhookID = os.postStacksWebhooksWebhookID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
