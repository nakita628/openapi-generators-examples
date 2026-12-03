import { oc } from '@orpc/contract'

export const contract = { getAnything: oc.route({ method: 'GET', path: '/anything' }) }
