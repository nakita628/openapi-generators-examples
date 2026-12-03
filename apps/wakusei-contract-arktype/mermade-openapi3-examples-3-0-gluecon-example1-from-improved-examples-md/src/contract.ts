import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getNames: oc.route({ method: 'GET', path: '/names' }).output(type('string[]')),
}
