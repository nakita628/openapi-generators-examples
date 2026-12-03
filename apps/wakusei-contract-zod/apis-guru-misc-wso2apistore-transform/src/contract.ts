import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  postJsontoxml: oc
    .route({ method: 'POST', path: '/jsontoxml' })
    .input(z.string().default('{"foo":"bar"}')),
  postXmltojson: oc.route({ method: 'POST', path: '/xmltojson' }),
}
