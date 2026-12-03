import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionUpdateRoleDescription = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateRoleDescription',
    description:
      '<p>Use <a>UpdateRole</a> instead.</p> <p>Modifies only the description of a role. This operation performs the same function as the <code>Description</code> parameter in the <code>UpdateRole</code> operation.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      Description: v.pipe(
        v.string(),
        v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/),
        v.maxCodePoints(1000),
      ),
      Action: v.literal('UpdateRoleDescription'),
      Version: v.literal('2010-05-08'),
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
  .input(v.object({ Action: v.literal('UpdateRoleDescription'), Version: v.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
