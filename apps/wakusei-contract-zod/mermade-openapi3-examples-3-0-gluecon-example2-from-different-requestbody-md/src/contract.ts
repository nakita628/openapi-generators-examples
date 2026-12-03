import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  postOpinions: oc.route({ method: 'POST', path: '/opinions' }).input(z.string()),
}
