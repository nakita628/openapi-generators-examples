import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

export const getActionCreateOptionGroup = os
  .route({
    method: 'GET',
    path: '/#Action=CreateOptionGroup',
    description:
      "<p>Creates a new option group. You can create up to 20 option groups.</p> <p>This command doesn't apply to RDS Custom.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      OptionGroupName: z.string(),
      EngineName: z.string(),
      MajorEngineVersion: z.string(),
      OptionGroupDescription: z.string(),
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
      Action: z.literal('CreateOptionGroup'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateOptionGroup = os
  .route({
    method: 'POST',
    path: '/#Action=CreateOptionGroup',
    description:
      "<p>Creates a new option group. You can create up to 20 option groups.</p> <p>This command doesn't apply to RDS Custom.</p>",
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateOptionGroup'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
