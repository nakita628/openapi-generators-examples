import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDevelopers = os.getDevelopers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevelopersDeveloperId = os.getDevelopersDeveloperId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDevelopersDeveloperId = os.postDevelopersDeveloperId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDevelopersDeveloperId = os.deleteDevelopersDeveloperId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchDevelopersDeveloperId = os.patchDevelopersDeveloperId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
