import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionListGroupsForUser = os
  .route({
    method: 'GET',
    path: '/#Action=ListGroupsForUser',
    description:
      '<p>Lists the IAM groups that the specified IAM user belongs to.</p> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      UserName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(128),
      Marker: z
        .string()
        .regex(/[\u0020-\u00FF]+/)
        .min(1)
        .max(320)
        .exactOptional(),
      MaxItems: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      Action: z.literal('ListGroupsForUser'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListGroupsForUser = os
  .route({
    method: 'POST',
    path: '/#Action=ListGroupsForUser',
    description:
      '<p>Lists the IAM groups that the specified IAM user belongs to.</p> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxItems: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('ListGroupsForUser'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
