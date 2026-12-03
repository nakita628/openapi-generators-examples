import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  postOpinions: oc.route({ method: 'POST', path: '/opinions' }).input(v.string()),
}
