import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MatchPath: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([AccessScopePathRequestSchema, v.any()])),
        ),
      ),
      ExcludePath: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([AccessScopePathRequestSchema, v.any()])),
        ),
      ),
      ClientToken: v.string(),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('CreateNetworkInsightsAccessScope'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('CreateNetworkInsightsAccessScope'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
