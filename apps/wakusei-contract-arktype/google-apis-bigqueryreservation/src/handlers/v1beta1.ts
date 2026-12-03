import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1Name = os.getV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta1Name = os.deleteV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta1Name = os.patchV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameMove = os.postV1beta1NameMove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameSplit = os.postV1beta1NameSplit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentAssignments = os.getV1beta1ParentAssignments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentAssignments = os.postV1beta1ParentAssignments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentCapacityCommitments = os.getV1beta1ParentCapacityCommitments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentCapacityCommitments = os.postV1beta1ParentCapacityCommitments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentCapacityCommitmentsMerge =
  os.postV1beta1ParentCapacityCommitmentsMerge.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentReservations = os.getV1beta1ParentReservations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentReservations = os.postV1beta1ParentReservations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentSearchAssignments = os.getV1beta1ParentSearchAssignments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
