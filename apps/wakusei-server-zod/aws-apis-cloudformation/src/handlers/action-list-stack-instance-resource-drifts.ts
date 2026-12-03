import { os } from '@orpc/server'
import * as z from 'zod'
import { StackResourceDriftStatusSchema } from '../components'

export const getActionListStackInstanceResourceDrifts = os
  .route({
    method: 'GET',
    path: '/#Action=ListStackInstanceResourceDrifts',
    description:
      '<p>Returns drift information for resources in a stack instance.</p> <note> <p> <code>ListStackInstanceResourceDrifts</code> returns drift information for the most recent drift detection operation. If an operation is in progress, it may only return partial results.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      StackSetName: z
        .string()
        .regex(
          /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
        ),
      NextToken: z.string().min(1).max(1024).exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      StackInstanceResourceDriftStatuses: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StackResourceDriftStatusSchema).min(1).max(4),
        )
        .exactOptional(),
      StackInstanceAccount: z.string().regex(/^[0-9]{12}$/),
      StackInstanceRegion: z.string().regex(/^[a-zA-Z0-9-]{1,128}$/),
      OperationId: z
        .string()
        .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .min(1)
        .max(128),
      CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
      Action: z.literal('ListStackInstanceResourceDrifts'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListStackInstanceResourceDrifts = os
  .route({
    method: 'POST',
    path: '/#Action=ListStackInstanceResourceDrifts',
    description:
      '<p>Returns drift information for resources in a stack instance.</p> <note> <p> <code>ListStackInstanceResourceDrifts</code> returns drift information for the most recent drift detection operation. If an operation is in progress, it may only return partial results.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ListStackInstanceResourceDrifts'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
