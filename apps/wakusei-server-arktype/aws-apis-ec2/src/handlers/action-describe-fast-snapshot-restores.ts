import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

export const getActionDescribeFastSnapshotRestores = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeFastSnapshotRestores',
    description: 'Describes the state of fast snapshot restores for your snapshots.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 200'),
      'NextToken?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DescribeFastSnapshotRestores'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeFastSnapshotRestores = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeFastSnapshotRestores',
    description: 'Describes the state of fast snapshot restores for your snapshots.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeFastSnapshotRestores'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
