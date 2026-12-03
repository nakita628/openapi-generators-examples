import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2InfoTypes = os.getV2InfoTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Name = os.getV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2Name = os.deleteV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2Name = os.patchV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2NameActivate = os.postV2NameActivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2NameCancel = os.postV2NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2NameFinish = os.postV2NameFinish.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2NameHybridInspect = os.postV2NameHybridInspect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ParentContentDeidentify = os.postV2ParentContentDeidentify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ParentContentInspect = os.postV2ParentContentInspect.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ParentContentReidentify = os.postV2ParentContentReidentify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2ParentDeidentifyTemplates = os.getV2ParentDeidentifyTemplates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ParentDeidentifyTemplates = os.postV2ParentDeidentifyTemplates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2ParentDlpJobs = os.getV2ParentDlpJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ParentDlpJobs = os.postV2ParentDlpJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ParentImageRedact = os.postV2ParentImageRedact.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ParentInfoTypes = os.getV2ParentInfoTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ParentInspectTemplates = os.getV2ParentInspectTemplates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ParentInspectTemplates = os.postV2ParentInspectTemplates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2ParentJobTriggers = os.getV2ParentJobTriggers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ParentJobTriggers = os.postV2ParentJobTriggers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ParentStoredInfoTypes = os.getV2ParentStoredInfoTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ParentStoredInfoTypes = os.postV2ParentStoredInfoTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
