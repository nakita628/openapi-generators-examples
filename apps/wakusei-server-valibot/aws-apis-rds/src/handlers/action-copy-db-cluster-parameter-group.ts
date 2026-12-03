import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

export const getActionCopyDBClusterParameterGroup = os
  .route({
    method: 'GET',
    path: '/#Action=CopyDBClusterParameterGroup',
    description: 'Copies the specified DB cluster parameter group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SourceDBClusterParameterGroupIdentifier: v.string(),
      TargetDBClusterParameterGroupIdentifier: v.string(),
      TargetDBClusterParameterGroupDescription: v.string(),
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
      Action: v.literal('CopyDBClusterParameterGroup'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCopyDBClusterParameterGroup = os
  .route({
    method: 'POST',
    path: '/#Action=CopyDBClusterParameterGroup',
    description: 'Copies the specified DB cluster parameter group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('CopyDBClusterParameterGroup'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
