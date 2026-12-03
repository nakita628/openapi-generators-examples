import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMailboxes = os.getMailboxes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMailboxes = os.postMailboxes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMailboxesMailboxName = os.getMailboxesMailboxName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMailboxesMailboxName = os.deleteMailboxesMailboxName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMailboxesMailboxNameAutoforward = os.putMailboxesMailboxNameAutoforward.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMailboxesMailboxNameAutoreply = os.putMailboxesMailboxNameAutoreply.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMailboxesMailboxNamePassword = os.putMailboxesMailboxNamePassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
