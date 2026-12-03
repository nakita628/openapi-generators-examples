import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MatchPath: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(AccessScopePathRequestSchema, z.any())),
        )
        .exactOptional(),
      ExcludePath: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(AccessScopePathRequestSchema, z.any())),
        )
        .exactOptional(),
      ClientToken: z.string(),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('CreateNetworkInsightsAccessScope'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('CreateNetworkInsightsAccessScope'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
