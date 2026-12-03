import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putQuantumTaskQuantumTaskArnCancel = os.putQuantumTaskQuantumTaskArnCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postQuantumTask = os.postQuantumTask.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuantumTaskQuantumTaskArn = os.getQuantumTaskQuantumTaskArn.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
