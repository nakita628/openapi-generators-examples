import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

export const getActionCopyOptionGroup = os
  .route({
    method: 'GET',
    path: '/#Action=CopyOptionGroup',
    description: 'Copies the specified option group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SourceOptionGroupIdentifier: v.string(),
      TargetOptionGroupIdentifier: v.string(),
      TargetOptionGroupDescription: v.string(),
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
      Action: v.literal('CopyOptionGroup'),
      Version: v.literal('2014-10-31'),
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
  .input(v.object({ Action: v.literal('CopyOptionGroup'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
