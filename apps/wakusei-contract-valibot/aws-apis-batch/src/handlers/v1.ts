import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1Canceljob = os.postV1Canceljob.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Createcomputeenvironment = os.postV1Createcomputeenvironment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1Createjobqueue = os.postV1Createjobqueue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Createschedulingpolicy = os.postV1Createschedulingpolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1Deletecomputeenvironment = os.postV1Deletecomputeenvironment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1Deletejobqueue = os.postV1Deletejobqueue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Deleteschedulingpolicy = os.postV1Deleteschedulingpolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1Deregisterjobdefinition = os.postV1Deregisterjobdefinition.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1Describecomputeenvironments = os.postV1Describecomputeenvironments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1Describejobdefinitions = os.postV1Describejobdefinitions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1Describejobqueues = os.postV1Describejobqueues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Describejobs = os.postV1Describejobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Describeschedulingpolicies = os.postV1Describeschedulingpolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1Listjobs = os.postV1Listjobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Listschedulingpolicies = os.postV1Listschedulingpolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1TagsResourceArn = os.getV1TagsResourceArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TagsResourceArn = os.postV1TagsResourceArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Registerjobdefinition = os.postV1Registerjobdefinition.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1Submitjob = os.postV1Submitjob.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Terminatejob = os.postV1Terminatejob.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1TagsResourceArnTagKeys = os.deleteV1TagsResourceArnTagKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1Updatecomputeenvironment = os.postV1Updatecomputeenvironment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1Updatejobqueue = os.postV1Updatejobqueue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Updateschedulingpolicy = os.postV1Updateschedulingpolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
