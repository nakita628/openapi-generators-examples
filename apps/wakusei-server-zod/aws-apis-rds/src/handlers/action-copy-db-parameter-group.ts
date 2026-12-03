import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

export const getActionCopyDBParameterGroup = os
  .route({
    method: 'GET',
    path: '/#Action=CopyDBParameterGroup',
    description: 'Copies the specified DB parameter group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SourceDBParameterGroupIdentifier: z.string(),
      TargetDBParameterGroupIdentifier: z.string(),
      TargetDBParameterGroupDescription: z.string(),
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
      Action: z.literal('CopyDBParameterGroup'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCopyDBParameterGroup = os
  .route({
    method: 'POST',
    path: '/#Action=CopyDBParameterGroup',
    description: 'Copies the specified DB parameter group.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CopyDBParameterGroup'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
