import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      DBProxyName: type('string')
        .and(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      DBProxyEndpointName: type('string')
        .and(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      VpcSubnetIds: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      'VpcSecurityGroupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      'TargetRole?': type("'READ_WRITE' | 'READ_ONLY'"),
      'Tags?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        )
        .describe(
          'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
        ),
      Action: type("'CreateDBProxyEndpoint'"),
      Version: type("'2014-10-31'"),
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
  .input(type({ Action: type("'CreateDBProxyEndpoint'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
