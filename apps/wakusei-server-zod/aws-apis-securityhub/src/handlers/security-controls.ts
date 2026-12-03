import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      SecurityControlIds: z
        .array(NonEmptyStringSchema)
        .meta({
          description:
            ' A list of security controls (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters). The security control ID or Amazon Resource Name (ARN) is the same across standards. ',
        }),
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
    z.object({
      StandardsArn: z
        .string()
        .regex(/.*\S.*/)
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
    }),
  )
  .output(ListSecurityControlDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
