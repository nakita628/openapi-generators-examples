import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getNames: oc.route({ method: 'GET', path: '/names' }).output(z.array(z.string())),
}
