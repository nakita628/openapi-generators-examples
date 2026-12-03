import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateSSHPublicKey = os.getActionUpdateSSHPublicKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUpdateSSHPublicKey = os.postActionUpdateSSHPublicKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
