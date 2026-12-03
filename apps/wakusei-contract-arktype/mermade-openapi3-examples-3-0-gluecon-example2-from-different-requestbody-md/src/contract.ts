import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  postOpinions: oc.route({ method: 'POST', path: '/opinions' }).input(type('string')),
}
