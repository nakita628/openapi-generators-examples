import { os } from '@orpc/server'
import { RecommendedRulesRequestSchema, RecommendedRulesSchema } from '../components'

export const postMicroSegRecommendedRules = os
  .route({
    method: 'POST',
    path: '/micro-seg/recommended-rules',
    tags: ['Microsegmentation'],
    summary: 'Get logical recommended rules',
    description:
      'Get recommended firewall rules based on the flow data gathered by vRealize Network Insight.\nThis API provides service to retrieve recommended rules based on flow traffic that is observed between\ntwo groups OR for a single group based on all the inbound and outboud traffic for that group.\nIn case two groups are provided, both the groups should be of same type.\nCurrently supported groups are Application, Tier, NSXSecurityGroup, EC2SecurityGroup.',
    successDescription: 'Success',
  })
  .input(RecommendedRulesRequestSchema)
  .output(RecommendedRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMicroSegRecommendedRulesNsx = os
  .route({
    method: 'POST',
    path: '/micro-seg/recommended-rules/nsx',
    tags: ['Microsegmentation'],
    summary: 'Export recommended rules for NSX-V',
    description:
      'Export recommended firewall rules based on the flow data gathered by vRealize Network Insight in NSX-V compatible\nformat',
    successDescription: 'Success',
  })
  .input(RecommendedRulesRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
