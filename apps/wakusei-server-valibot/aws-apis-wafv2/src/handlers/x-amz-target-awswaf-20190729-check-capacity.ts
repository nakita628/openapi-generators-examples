import { os } from '@orpc/server'
import { CheckCapacityRequestSchema, CheckCapacityResponseSchema } from '../components'

export const postXAmzTargetAWSWAF20190729CheckCapacity = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.CheckCapacity',
    description:
      '<p>Returns the web ACL capacity unit (WCU) requirements for a specified scope and set of rules. You can use this to check the capacity requirements for the rules you want to use in a <a>RuleGroup</a> or <a>WebACL</a>. </p> <p>WAF uses WCUs to calculate and control the operating resources that are used to run your rules, rule groups, and web ACLs. WAF calculates capacity differently for each rule type, to reflect the relative cost of each rule. Simple rules that cost little to run use fewer WCUs than more complex rules that use more processing power. Rule group capacity is fixed at creation, which helps users plan their web ACL WCU usage when they use a rule group. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html">WAF web ACL capacity units (WCU)</a> in the <i>WAF Developer Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(CheckCapacityRequestSchema)
  .output(CheckCapacityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
