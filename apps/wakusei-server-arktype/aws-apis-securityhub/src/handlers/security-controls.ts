import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BatchGetSecurityControlsResponseSchema,
  ListSecurityControlDefinitionsResponseSchema,
  NonEmptyStringSchema,
} from '../components'

export const postSecurityControlsBatchGet = os
  .route({
    method: 'POST',
    path: '/securityControls/batchGet',
    description:
      ' Provides details about a batch of security controls for the current Amazon Web Services account and Amazon Web Services Region. ',
    successDescription: 'Success',
  })
  .input(
    type({
      SecurityControlIds: type(NonEmptyStringSchema)
        .array()
        .describe(
          ' A list of security controls (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters). The security control ID or Amazon Resource Name (ARN) is the same across standards. ',
        ),
    }),
  )
  .output(BatchGetSecurityControlsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityControlsDefinitions = os
  .route({
    method: 'GET',
    path: '/securityControls/definitions',
    description: ' Lists all of the security controls that apply to a specified standard. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'StandardsArn?': type('string').and(/.*\S.*/),
      'NextToken?': type('string'),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(ListSecurityControlDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
