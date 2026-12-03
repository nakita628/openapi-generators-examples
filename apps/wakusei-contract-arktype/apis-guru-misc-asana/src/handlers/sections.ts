import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSectionsSectionGid = os.getSectionsSectionGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSectionsSectionGid = os.putSectionsSectionGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSectionsSectionGid = os.deleteSectionsSectionGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSectionsSectionGidAddTask = os.postSectionsSectionGidAddTask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSectionsSectionGidTasks = os.getSectionsSectionGidTasks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
