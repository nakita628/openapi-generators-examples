import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  postJsontoxml: oc.route({ method: 'POST', path: '/jsontoxml' }).input(type('string')),
  postXmltojson: oc.route({ method: 'POST', path: '/xmltojson' }),
}
