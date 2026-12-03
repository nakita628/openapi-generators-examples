import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUserinfoV2Me = os.getUserinfoV2Me.handler(async ({ input }) => { throw new Error('Not implemented') })
