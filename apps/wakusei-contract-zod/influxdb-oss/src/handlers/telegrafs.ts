import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTelegrafs = os.getTelegrafs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTelegrafs = os.postTelegrafs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTelegrafsTelegrafID = os.getTelegrafsTelegrafID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTelegrafsTelegrafID = os.putTelegrafsTelegrafID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTelegrafsTelegrafID = os.deleteTelegrafsTelegrafID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTelegrafsTelegrafIDLabels = os.getTelegrafsTelegrafIDLabels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTelegrafsTelegrafIDLabels = os.postTelegrafsTelegrafIDLabels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTelegrafsTelegrafIDLabelsLabelID =
  os.deleteTelegrafsTelegrafIDLabelsLabelID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTelegrafsTelegrafIDMembers = os.getTelegrafsTelegrafIDMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTelegrafsTelegrafIDMembers = os.postTelegrafsTelegrafIDMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTelegrafsTelegrafIDMembersUserID =
  os.deleteTelegrafsTelegrafIDMembersUserID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTelegrafsTelegrafIDOwners = os.getTelegrafsTelegrafIDOwners.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTelegrafsTelegrafIDOwners = os.postTelegrafsTelegrafIDOwners.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTelegrafsTelegrafIDOwnersUserID =
  os.deleteTelegrafsTelegrafIDOwnersUserID.handler(async ({ input }) => { throw new Error('Not implemented') })
