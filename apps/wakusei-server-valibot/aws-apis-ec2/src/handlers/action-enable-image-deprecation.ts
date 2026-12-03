import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionEnableImageDeprecation = os
  .route({
    method: 'GET',
    path: '/#Action=EnableImageDeprecation',
    description:
      '<p>Enables deprecation of the specified AMI at the specified date and time.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-deprecate.html">Deprecate an AMI</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ImageId: v.string(),
      DeprecateAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('EnableImageDeprecation'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionEnableImageDeprecation = os
  .route({
    method: 'POST',
    path: '/#Action=EnableImageDeprecation',
    description:
      '<p>Enables deprecation of the specified AMI at the specified date and time.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-deprecate.html">Deprecate an AMI</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('EnableImageDeprecation'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
