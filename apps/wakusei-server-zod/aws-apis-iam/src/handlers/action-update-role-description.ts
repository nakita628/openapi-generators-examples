import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionUpdateRoleDescription = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateRoleDescription',
    description:
      '<p>Use <a>UpdateRole</a> instead.</p> <p>Modifies only the description of a role. This operation performs the same function as the <code>Description</code> parameter in the <code>UpdateRole</code> operation.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      RoleName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(64),
      Description: z
        .string()
        .regex(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/)
        .max(1000),
      Action: z.literal('UpdateRoleDescription'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateRoleDescription = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateRoleDescription',
    description:
      '<p>Use <a>UpdateRole</a> instead.</p> <p>Modifies only the description of a role. This operation performs the same function as the <code>Description</code> parameter in the <code>UpdateRole</code> operation.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('UpdateRoleDescription'), Version: z.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
