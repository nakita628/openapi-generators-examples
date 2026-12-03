import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .input(z.object({ outputFormat: z.string().exactOptional() }))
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
      z.object({
        password: z.string(),
        outputFormat: z.string().exactOptional(),
        penalty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        reqId: z.string().exactOptional(),
      }),
    )
    .output(EcSchema),
}
