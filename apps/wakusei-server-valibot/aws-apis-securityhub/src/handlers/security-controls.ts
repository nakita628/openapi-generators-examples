import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      SecurityControlIds: v.pipe(
        v.array(NonEmptyStringSchema),
        v.description(
          ' A list of security controls (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters). The security control ID or Amazon Resource Name (ARN) is the same across standards. ',
        ),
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
    v.object({
      StandardsArn: v.optional(v.pipe(v.string(), v.regex(/.*\S.*/))),
      NextToken: v.optional(v.string()),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
    }),
  )
  .output(ListSecurityControlDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
