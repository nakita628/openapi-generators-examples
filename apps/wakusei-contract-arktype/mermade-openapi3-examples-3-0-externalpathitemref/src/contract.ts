import { oc } from '@orpc/contract'

export const contract = {
  getTest: oc.route({ method: 'GET', path: '/test' }),
  getTest2: oc.route({ method: 'GET', path: '/test2' }),
}
