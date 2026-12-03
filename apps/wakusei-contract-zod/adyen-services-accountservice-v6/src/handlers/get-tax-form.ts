import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postGetTaxForm = os.postGetTaxForm.handler(async ({ input }) => { throw new Error('Not implemented') })
