import { os } from '@orpc/server'
import { GetComplianceDetailRequestSchema, GetComplianceDetailResponseSchema } from '../components'

export const postXAmzTargetAWSFMS20180101GetComplianceDetail = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail',
    description:
      "<p>Returns detailed compliance information about the specified member account. Details include resources that are in and out of compliance with the specified policy. </p> <ul> <li> <p>Resources are considered noncompliant for WAF and Shield Advanced policies if the specified policy has not been applied to them.</p> </li> <li> <p>Resources are considered noncompliant for security group policies if they are in scope of the policy, they violate one or more of the policy rules, and remediation is disabled or not possible.</p> </li> <li> <p>Resources are considered noncompliant for Network Firewall policies if a firewall is missing in the VPC, if the firewall endpoint isn't set up in an expected Availability Zone and subnet, if a subnet created by the Firewall Manager doesn't have the expected route table, and for modifications to a firewall policy that violate the Firewall Manager policy's rules.</p> </li> <li> <p>Resources are considered noncompliant for DNS Firewall policies if a DNS Firewall rule group is missing from the rule group associations for the VPC. </p> </li> </ul>",
    successDescription: 'Success',
  })
  .input(GetComplianceDetailRequestSchema)
  .output(GetComplianceDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
