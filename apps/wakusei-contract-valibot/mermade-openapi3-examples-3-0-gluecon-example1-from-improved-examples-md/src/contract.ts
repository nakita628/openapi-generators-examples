import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getNames: oc.route({ method: 'GET', path: '/names' }).output(v.array(v.string())),
}
