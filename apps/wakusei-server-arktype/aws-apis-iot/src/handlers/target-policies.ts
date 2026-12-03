import { os } from '@orpc/server'
import { type } from 'arktype'

export const postTargetPoliciesPolicyName = os
  .route({
    method: 'POST',
    path: '/target-policies/{policyName}',
    description:
      '<p>Detaches a policy from the specified target.</p> <note> <p>Because of the distributed nature of Amazon Web Services, it can take up to five minutes after a policy is detached before it\'s ready to be deleted.</p> </note> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DetachPolicy</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      policyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      target: type('string').describe('The target from which the policy will be detached.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTargetPoliciesPolicyName = os
  .route({
    method: 'PUT',
    path: '/target-policies/{policyName}',
    description:
      '<p>Attaches the specified policy to the specified principal (certificate or other credential).</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">AttachPolicy</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      policyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      target: type('string').describe(
        'The <a href="https://docs.aws.amazon.com/iot/latest/developerguide/security-iam.html">identity</a> to which the policy is attached. For example, a thing group or a certificate.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
