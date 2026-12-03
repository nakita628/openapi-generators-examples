import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

export const getActionCopyDBParameterGroup = os
  .route({
    method: 'GET',
    path: '/#Action=CopyDBParameterGroup',
    description: 'Copies the specified DB parameter group.',
    successDescription: 'Success',
  })
  .input(
    type({
      SourceDBParameterGroupIdentifier: type('string'),
      TargetDBParameterGroupIdentifier: type('string'),
      TargetDBParameterGroupDescription: type('string'),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: type("'CopyDBParameterGroup'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCopyDBParameterGroup = os
  .route({
    method: 'POST',
    path: '/#Action=CopyDBParameterGroup',
    description: 'Copies the specified DB parameter group.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CopyDBParameterGroup'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
