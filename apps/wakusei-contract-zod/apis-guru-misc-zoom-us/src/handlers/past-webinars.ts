import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPastWebinarsWebinarUUIDAbsentees = os.getPastWebinarsWebinarUUIDAbsentees.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPastWebinarsWebinarIdFiles = os.getPastWebinarsWebinarIdFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPastWebinarsWebinarIdInstances = os.getPastWebinarsWebinarIdInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPastWebinarsWebinarIdParticipants = os.getPastWebinarsWebinarIdParticipants.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPastWebinarsWebinarIdPolls = os.getPastWebinarsWebinarIdPolls.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPastWebinarsWebinarIdQa = os.getPastWebinarsWebinarIdQa.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
