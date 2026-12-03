import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema, TagSchema, UserAuthConfigSchema } from '../components'

export const getActionCreateDBProxy = os
  .route({
    method: 'GET',
    path: '/#Action=CreateDBProxy',
    description: 'Creates a new DB proxy.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBProxyName: z.string(),
      EngineFamily: z.enum(['MYSQL', 'POSTGRESQL', 'SQLSERVER']),
      Auth: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(UserAuthConfigSchema),
      ),
      RoleArn: z.string(),
      VpcSubnetIds: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      ),
      VpcSecurityGroupIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        )
        .exactOptional(),
      RequireTLS: z.stringbool().exactOptional(),
      IdleClientTimeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      DebugLogging: z.stringbool().exactOptional(),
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
      Action: z.literal('CreateDBProxy'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateDBProxy = os
  .route({
    method: 'POST',
    path: '/#Action=CreateDBProxy',
    description: 'Creates a new DB proxy.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateDBProxy'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
