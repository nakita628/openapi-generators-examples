import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

export const getActionCopyOptionGroup = os
  .route({
    method: 'GET',
    path: '/#Action=CopyOptionGroup',
    description: 'Copies the specified option group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SourceOptionGroupIdentifier: z.string(),
      TargetOptionGroupIdentifier: z.string(),
      TargetOptionGroupDescription: z.string(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSchema, z.any())),
        )
        .meta({
          description:
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
        })
        .exactOptional(),
      Action: z.literal('CopyOptionGroup'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCopyOptionGroup = os
  .route({
    method: 'POST',
    path: '/#Action=CopyOptionGroup',
    description: 'Copies the specified option group.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CopyOptionGroup'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
