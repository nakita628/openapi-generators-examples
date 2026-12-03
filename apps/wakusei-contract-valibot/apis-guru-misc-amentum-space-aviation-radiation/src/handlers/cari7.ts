import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCari7AmbientDose = os.getCari7AmbientDose.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCari7EffectiveDose = os.getCari7EffectiveDose.handler(async ({ input }) => { throw new Error('Not implemented') })
