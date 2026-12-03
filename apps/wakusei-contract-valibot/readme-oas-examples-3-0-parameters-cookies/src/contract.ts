import { oc } from '@orpc/contract'

export const contract = { postPost: oc.route({ method: 'POST', path: '/post' }) }
