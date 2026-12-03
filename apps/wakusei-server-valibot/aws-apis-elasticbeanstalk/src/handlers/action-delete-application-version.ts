import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteApplicationVersion = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteApplicationVersion',
    description:
      '<p>Deletes the specified version from the specified application.</p> <note> <p>You cannot delete an application version that is associated with a running environment.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      VersionLabel: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      DeleteSourceBundle: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DeleteApplicationVersion'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteApplicationVersion = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteApplicationVersion',
    description:
      '<p>Deletes the specified version from the specified application.</p> <note> <p>You cannot delete an application version that is associated with a running environment.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DeleteApplicationVersion'), Version: v.literal('2010-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
