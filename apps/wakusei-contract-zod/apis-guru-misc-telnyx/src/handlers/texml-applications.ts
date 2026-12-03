import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTexmlApplications = os.getTexmlApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTexmlApplications = os.postTexmlApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTexmlApplicationsId = os.getTexmlApplicationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTexmlApplicationsId = os.deleteTexmlApplicationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchTexmlApplicationsId = os.patchTexmlApplicationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
