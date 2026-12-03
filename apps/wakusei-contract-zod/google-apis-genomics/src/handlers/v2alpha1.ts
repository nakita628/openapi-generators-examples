import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV2alpha1PipelinesRun = os.postV2alpha1PipelinesRun.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2alpha1WorkersIdCheckIn = os.postV2alpha1WorkersIdCheckIn.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2alpha1IdCheckIn = os.postV2alpha1IdCheckIn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2alpha1Name = os.getV2alpha1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2alpha1NameCancel = os.postV2alpha1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
