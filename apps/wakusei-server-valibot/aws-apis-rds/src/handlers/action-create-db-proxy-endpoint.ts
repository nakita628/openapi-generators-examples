import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      DBProxyName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
        v.minCodePoints(1),
        v.maxCodePoints(63),
      ),
      DBProxyEndpointName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
        v.minCodePoints(1),
        v.maxCodePoints(63),
      ),
      VpcSubnetIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
      VpcSecurityGroupIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      ),
      TargetRole: v.optional(v.picklist(['READ_WRITE', 'READ_ONLY'])),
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
      Action: v.literal('CreateDBProxyEndpoint'),
      Version: v.literal('2014-10-31'),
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
  .input(v.object({ Action: v.literal('CreateDBProxyEndpoint'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
