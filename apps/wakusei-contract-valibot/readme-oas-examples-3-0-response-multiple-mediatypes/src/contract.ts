import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  postMultipleTypesMultipleExamples: oc
    .route({
      method: 'POST',
      path: '/multiple-types-multiple-examples',
      summary: 'Multiple response types with multiple examples',
    })
    .input(
      v.partial(
        v.object({
          'string (format: date)': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          'string (format: date-time)': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'string (format: string)': v.string(),
        }),
      ),
    ),
  postMultipleTypesSingleExample: oc
    .route({
      method: 'POST',
      path: '/multiple-types-single-example',
      summary: 'Multiple response types with a single example',
    })
    .input(
      v.partial(
        v.object({
          'string (format: date)': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          'string (format: date-time)': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'string (format: string)': v.string(),
        }),
      ),
    ),
  getSingleTypeMultipleExamples: oc.route({
    method: 'GET',
    path: '/single-type-multiple-examples',
    summary: 'Single media type with multiple examples',
  }),
  getSingleTypeSingleExample: oc.route({
    method: 'GET',
    path: '/single-type-single-example',
    summary: 'Single media type with a single example',
  }),
}
