import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { AboutSchema, EcSchema } from './components'

export const contract = {
  getAbout: oc
    .route({
      method: 'GET',
      path: '/about',
      summary:
        'Metadata about this API&#58; version number, release date and available languages.\n\nMetadata requests are NOT billed.\n',
      successDescription:
        '**The metadata about this API&#58; version number, release date and available languages.**\n',
    })
    .input(v.object({ outputFormat: v.optional(v.string()) }))
    .output(AboutSchema),
  getEc: oc
    .route({
      method: 'GET',
      path: '/ec',
      summary:
        'The entropy calculator - alias ec -, analyzes a password and calculates its entropy.\n\nEntropy calculator requests are billed.\n',
      successDescription: 'The password analysis, including the calculated entropy.',
    })
    .input(
      v.object({
        password: v.string(),
        outputFormat: v.optional(v.string()),
        penalty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        reqId: v.optional(v.string()),
      }),
    )
    .output(EcSchema),
}
