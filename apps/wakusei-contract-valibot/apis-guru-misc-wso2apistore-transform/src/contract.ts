import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  postJsontoxml: oc
    .route({ method: 'POST', path: '/jsontoxml' })
    .input(v.optional(v.string(), '{"foo":"bar"}')),
  postXmltojson: oc.route({ method: 'POST', path: '/xmltojson' }),
}
