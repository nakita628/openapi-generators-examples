import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ 'outputFormat?': type('string') }))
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
      type({
        password: type('string'),
        'outputFormat?': type('string'),
        'penalty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'reqId?': type('string'),
      }),
    )
    .output(EcSchema),
}
