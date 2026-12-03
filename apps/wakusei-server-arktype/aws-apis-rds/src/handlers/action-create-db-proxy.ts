import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringSchema, TagSchema, UserAuthConfigSchema } from '../components'

export const getActionCreateDBProxy = os
  .route({
    method: 'GET',
    path: '/#Action=CreateDBProxy',
    description: 'Creates a new DB proxy.',
    successDescription: 'Success',
  })
  .input(
    type({
      DBProxyName: type('string'),
      EngineFamily: type("'MYSQL' | 'POSTGRESQL' | 'SQLSERVER'"),
      Auth: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(UserAuthConfigSchema).array(),
      ),
      RoleArn: type('string'),
      VpcSubnetIds: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      'VpcSecurityGroupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      'RequireTLS?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'IdleClientTimeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'DebugLogging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Tags?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        )
        .describe(
          'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
        ),
      Action: type("'CreateDBProxy'"),
      Version: type("'2014-10-31'"),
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
  .input(type({ Action: type("'CreateDBProxy'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
