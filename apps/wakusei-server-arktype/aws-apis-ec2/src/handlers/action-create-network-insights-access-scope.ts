import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccessScopePathRequestSchema, TagSpecificationSchema } from '../components'

export const getActionCreateNetworkInsightsAccessScope = os
  .route({
    method: 'GET',
    path: '/#Action=CreateNetworkInsightsAccessScope',
    description:
      '<p>Creates a Network Access Scope.</p> <p>Amazon Web Services Network Access Analyzer enables cloud networking and cloud operations teams to verify that their networks on Amazon Web Services conform to their network security and governance objectives. For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/network-access-analyzer/">Amazon Web Services Network Access Analyzer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MatchPath?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AccessScopePathRequestSchema).and('unknown')).array(),
      ),
      'ExcludePath?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AccessScopePathRequestSchema).and('unknown')).array(),
      ),
      ClientToken: type('string'),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'CreateNetworkInsightsAccessScope'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateNetworkInsightsAccessScope = os
  .route({
    method: 'POST',
    path: '/#Action=CreateNetworkInsightsAccessScope',
    description:
      '<p>Creates a Network Access Scope.</p> <p>Amazon Web Services Network Access Analyzer enables cloud networking and cloud operations teams to verify that their networks on Amazon Web Services conform to their network security and governance objectives. For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/network-access-analyzer/">Amazon Web Services Network Access Analyzer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'CreateNetworkInsightsAccessScope'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
