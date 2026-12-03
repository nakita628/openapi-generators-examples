import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      OptionGroupName: v.string(),
      EngineName: v.string(),
      MajorEngineVersion: v.string(),
      OptionGroupDescription: v.string(),
      Tags: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
          v.description(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        ),
      ),
      Action: v.literal('CreateOptionGroup'),
      Version: v.literal('2014-10-31'),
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
  .input(v.object({ Action: v.literal('CreateOptionGroup'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
