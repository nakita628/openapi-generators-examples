import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ActionNameTypeSchema,
  ContextEntrySchema,
  PolicyDocumentTypeSchema,
  ResourceNameTypeSchema,
} from '../components'

export const getActionSimulateCustomPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=SimulateCustomPolicy',
    description:
      '<p>Simulate how a set of IAM policies and optionally a resource-based policy works with a list of API operations and Amazon Web Services resources to determine the policies\' effective permissions. The policies are provided as strings.</p> <p>The simulation does not perform the API operations; it only checks the authorization to determine if the simulated policies allow or deny the operations. You can simulate resources that don\'t exist in your account.</p> <p>If you want to simulate existing policies that are attached to an IAM user, group, or role, use <a>SimulatePrincipalPolicy</a> instead.</p> <p>Context keys are variables that are maintained by Amazon Web Services and its services and which provide details about the context of an API query request. You can use the <code>Condition</code> element of an IAM policy to evaluate context keys. To get the list of context keys that the policies require for correct simulation, use <a>GetContextKeysForCustomPolicy</a>.</p> <p>If the output is long, you can use <code>MaxItems</code> and <code>Marker</code> parameters to paginate the results.</p> <note> <p>The IAM policy simulator evaluates statements in the identity-based policy and the inputs that you provide during simulation. The policy simulator results can differ from your live Amazon Web Services environment. We recommend that you check your policies against your live Amazon Web Services environment after testing using the policy simulator to confirm that you have the desired results. For more information about using the policy simulator, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html">Testing IAM policies with the IAM policy simulator </a>in the <i>IAM User Guide</i>.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PolicyInputList: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(PolicyDocumentTypeSchema),
      ),
      PermissionsBoundaryPolicyInputList: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PolicyDocumentTypeSchema),
        )
        .exactOptional(),
      ActionNames: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ActionNameTypeSchema),
      ),
      ResourceArns: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ResourceNameTypeSchema),
        )
        .exactOptional(),
      ResourcePolicy: z
        .string()
        .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .min(1)
        .max(131072)
        .exactOptional(),
      ResourceOwner: z.string().min(1).max(2048).exactOptional(),
      CallerArn: z.string().min(1).max(2048).exactOptional(),
      ContextEntries: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ContextEntrySchema),
        )
        .exactOptional(),
      ResourceHandlingOption: z.string().min(1).max(64).exactOptional(),
      MaxItems: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      Marker: z
        .string()
        .regex(/[\u0020-\u00FF]+/)
        .min(1)
        .max(320)
        .exactOptional(),
      Action: z.literal('SimulateCustomPolicy'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSimulateCustomPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=SimulateCustomPolicy',
    description:
      '<p>Simulate how a set of IAM policies and optionally a resource-based policy works with a list of API operations and Amazon Web Services resources to determine the policies\' effective permissions. The policies are provided as strings.</p> <p>The simulation does not perform the API operations; it only checks the authorization to determine if the simulated policies allow or deny the operations. You can simulate resources that don\'t exist in your account.</p> <p>If you want to simulate existing policies that are attached to an IAM user, group, or role, use <a>SimulatePrincipalPolicy</a> instead.</p> <p>Context keys are variables that are maintained by Amazon Web Services and its services and which provide details about the context of an API query request. You can use the <code>Condition</code> element of an IAM policy to evaluate context keys. To get the list of context keys that the policies require for correct simulation, use <a>GetContextKeysForCustomPolicy</a>.</p> <p>If the output is long, you can use <code>MaxItems</code> and <code>Marker</code> parameters to paginate the results.</p> <note> <p>The IAM policy simulator evaluates statements in the identity-based policy and the inputs that you provide during simulation. The policy simulator results can differ from your live Amazon Web Services environment. We recommend that you check your policies against your live Amazon Web Services environment after testing using the policy simulator to confirm that you have the desired results. For more information about using the policy simulator, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html">Testing IAM policies with the IAM policy simulator </a>in the <i>IAM User Guide</i>.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxItems: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('SimulateCustomPolicy'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
