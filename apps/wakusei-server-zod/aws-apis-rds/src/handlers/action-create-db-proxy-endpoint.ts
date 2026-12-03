import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema, TagSchema } from '../components'

export const getActionCreateDBProxyEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=CreateDBProxyEndpoint',
    description:
      "Creates a <code>DBProxyEndpoint</code>. Only applies to proxies that are associated with Aurora DB clusters. You can use DB proxy endpoints to specify read/write or read-only access to the DB cluster. You can also use DB proxy endpoints to access a DB proxy through a different VPC than the proxy's default VPC.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBProxyName: z
        .string()
        .regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
        .min(1)
        .max(63),
      DBProxyEndpointName: z
        .string()
        .regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
        .min(1)
        .max(63),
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
      TargetRole: z.enum(['READ_WRITE', 'READ_ONLY']).exactOptional(),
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
      Action: z.literal('CreateDBProxyEndpoint'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateDBProxyEndpoint = os
  .route({
    method: 'POST',
    path: '/#Action=CreateDBProxyEndpoint',
    description:
      "Creates a <code>DBProxyEndpoint</code>. Only applies to proxies that are associated with Aurora DB clusters. You can use DB proxy endpoints to specify read/write or read-only access to the DB cluster. You can also use DB proxy endpoints to access a DB proxy through a different VPC than the proxy's default VPC.",
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateDBProxyEndpoint'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
